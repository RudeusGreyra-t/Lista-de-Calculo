/* ======================= MODO CLARO/ESCURO & NAVBAR FLUTUANTE ======================= */
const themeBtn = document.getElementById('themeToggle');
const themeBtnFloat = document.getElementById('themeToggleFloat');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const toggleAllAnswersFloat = document.getElementById('toggleAllAnswersFloat');
const floatingBar = document.getElementById('floatingBar');
const root = document.documentElement;

let isDark = localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);

function applyTheme(dark) {
    if(dark) {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        root.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    }
}
applyTheme(isDark);

themeBtn.addEventListener('click', () => { isDark = !isDark; applyTheme(isDark); });
themeBtnFloat.addEventListener('click', () => { isDark = !isDark; applyTheme(isDark); });

toggleAllAnswersFloat.addEventListener('click', () => {
    document.getElementById('toggleAllAnswers').click();
});

window.addEventListener('scroll', () => {
    floatingBar.classList.toggle('visible', window.scrollY > 280);
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ======================= WEBTEX & HELPERS ======================= */
function parseWebTex(text) {
  if (!text) return "";
  // Mantém a div com rolagem horizontal para equações de bloco e aumenta a fonte, deixando o MathJax renderizar nativamente
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (m, tex) => `<div class="webtex-block" style="overflow-x: auto; text-align: center; margin: 20px 0; font-size: 1.25em;">$$ ${tex.trim()} $$</div>`);
  return text;
}

function difClass(dif){
  return "dif-" + (dif || "medio").toLowerCase().replace(/\s+/g,"").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
}
function origemCategoria(origem){
  if(!origem) return "Outros";
  if(origem.startsWith("Prova antiga")) return "Prova antiga";
  if(origem.startsWith("Dado em aula")) return "Dado em aula";
  if(origem.startsWith("Gerado a partir")) return "Listas de IA"; 
  if(origem === "Provas") return "Provas";
  if(origem === "Aula de revisão") return "Aula de revisão";
  return origem;
}
function origCSSClass(origem){
  if(!origem) return "orig-ia";
  if(origem.startsWith("Lista Oficial") || /^Lista \d/.test(origem)) return "orig-prova";
  if(origem.startsWith("Prova antiga") || origem === "Provas") return "orig-prova";
  if(origem.startsWith("Dado em aula") || origem.includes("revisão")) return "orig-aula";
  return "orig-ia";
}

/* ======================= CONTROLE DE MATÉRIAS E ESTADO ======================= */
const DEFAULT_COURSE = "calc2";
// Na virada para o 2º período, todo mundo abre direto em Cálculo 2 uma vez;
// depois disso, a última matéria escolhida volta a ser lembrada.
if (localStorage.getItem("periodo_atual") !== "2") {
  localStorage.setItem("selected_course", DEFAULT_COURSE);
  localStorage.setItem("periodo_atual", "2");
}
let currentCourseKey = localStorage.getItem("selected_course") || DEFAULT_COURSE;
let DATA = [];
let SECTION_ORDER = [];
let SECTION_TITLES = {};
let SECTION_ETAPAS = {};
let ORIGIN_CONFIG = {};
let reviewedMap = {};
let selectedOrigens = new Set();
let selectedDificuldades = new Set();
let sectionSubtopicos = {};
let currentStatusFilter = "all";
let currentEtapaFilter = "P2"; // Valor padrão
let isSequentialMode = false;
let allAnswersShown = false;

function loadCourse(courseKey) {
  if (!window.COURSES_DATA || !window.COURSES_DATA[courseKey]) {
    courseKey = Object.keys(window.COURSES_DATA)[0];
  }
  currentCourseKey = courseKey;
  localStorage.setItem("selected_course", courseKey);
  
  const course = window.COURSES_DATA[courseKey];
  const icon = course.icon || "📐";
  document.getElementById("pageTitle").textContent = `Lista de Revisão: ${course.name}`;
  document.getElementById("floatingCourseTitle").textContent = `${icon} ${course.name}`;
  buildCoursePicker();
  currentEtapaFilter = course.defaultEtapa || "P2";

  DATA = course.topics;
  SECTION_ORDER = course.sections.map(s => s.id);
  SECTION_TITLES = {};
  SECTION_ETAPAS = {};
  
  course.sections.forEach(s => {
      SECTION_TITLES[s.id] = s.title;
      SECTION_ETAPAS[s.id] = s.etapa || "P1";
  });

  ORIGIN_CONFIG = course.originConfig || {};

  reviewedMap = JSON.parse(localStorage.getItem(`revisados_${courseKey}`) || "{}");
  isSequentialMode = false;

  initFilters();
  buildNav();
  buildContent();
  
  document.querySelectorAll(".etapa-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.etapa === currentEtapaFilter);
  });
  
  updateUIForEtapa();
  applyFilters();
}

function setReviewed(map){
  try{ localStorage.setItem(`revisados_${currentCourseKey}`, JSON.stringify(map)); }catch(e){}
}

/* ======================= LÓGICA DE HERANÇA MACRO-MICRO (ETAPAS) ======================= */
function isSectionVisibleInCurrentEtapa(secId) {
    if (currentEtapaFilter === "PF") return true;
    return DATA.some(g => {
        if (g.secId !== secId) return false;
        const gEtapa = g.etapa || SECTION_ETAPAS[g.secId] || "P1";
        return gEtapa === currentEtapaFilter || gEtapa === "PF";
    });
}

function updateOriginFilterVisibility() {
    const validGroups = DATA.filter(g => {
        const gEtapa = g.etapa || SECTION_ETAPAS[g.secId] || "P1";
        return currentEtapaFilter === "PF" || gEtapa === currentEtapaFilter || gEtapa === "PF";
    });
    const origensAtuais = [...new Set(validGroups.flatMap(g => g.exercicios.map(e => origemCategoria(e.origem))))];
    
    const originDropdown = document.getElementById("dd-origem");
    if(originDropdown) {
        originDropdown.querySelectorAll('.dropdown-item').forEach(label => {
            const optName = label.textContent.trim();
            label.style.display = origensAtuais.includes(optName) ? "flex" : "none";
        });
    }
}

function updateUIForEtapa() {
    SECTION_ORDER.forEach(secId => {
        const isVisible = isSectionVisibleInCurrentEtapa(secId);
        
        // Esconde ou exibe as pílulas de navegação
        document.querySelectorAll(`.nav-pill-group[data-sec="${secId}"]`).forEach(pill => {
            pill.style.display = isVisible && !isSequentialMode ? "inline-flex" : "none";
        });

        // Atualiza a visibilidade das opções no dropdown da matéria
        const dd = document.getElementById(`dd-${secId}`);
        if (dd) {
            dd.style.display = isVisible ? "" : "none";
            dd.querySelectorAll('.dropdown-item').forEach(label => {
                const subName = label.textContent.trim();
                const group = DATA.find(g => g.secId === secId && g.subtopico === subName);
                if (group) {
                    const gEtapa = group.etapa || SECTION_ETAPAS[group.secId] || "P1";
                    const isSubVisible = currentEtapaFilter === "PF" || gEtapa === currentEtapaFilter || gEtapa === "PF";
                    label.style.display = isSubVisible ? "flex" : "none";
                }
            });
            updateDropdownButton(dd);
        }
    });
    updateOriginFilterVisibility();
}

document.querySelectorAll(".etapa-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        document.querySelectorAll(".etapa-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        currentEtapaFilter = e.target.dataset.etapa;
        
        updateUIForEtapa();
        applyFilters();
    });
});

/* INICIALIZA OS DROPDOWNS BASEADOS NAS SEÇÕES */
function initFilters() {
  const origensDisponiveis = [...new Set(DATA.flatMap(g => g.exercicios.map(e => origemCategoria(e.origem))))];
  // Se a matéria define originConfig, as origens seguem essa ordem (as demais vão para o fim)
  const ordemOrigens = Object.keys((window.COURSES_DATA[currentCourseKey] || {}).originConfig || {});
  if (ordemOrigens.length) {
    const pos = o => { const i = ordemOrigens.indexOf(o); return i === -1 ? Infinity : i; };
    origensDisponiveis.sort((a, b) => pos(a) - pos(b));
  }
  const dificuldadesDisponiveis = ["Fácil","Médio","Difícil","Muito difícil"];

  selectedOrigens = new Set(origensDisponiveis);
  selectedDificuldades = new Set(dificuldadesDisponiveis);
  sectionSubtopicos = {};

  setupDropdownWithActions("dd-origem", "Origem", origensDisponiveis, selectedOrigens);
  setupDropdownWithActions("dd-dificuldade", "Dificuldade", dificuldadesDisponiveis, selectedDificuldades);

  const dynamicSectionContainer = document.getElementById("dynamicSectionFilters");
  dynamicSectionContainer.innerHTML = "";

  SECTION_ORDER.forEach(secId => {
    const secTitle = SECTION_TITLES[secId];
    const subtopicos = [...new Set(DATA.filter(g => g.secId === secId).map(g => g.subtopico))];
    sectionSubtopicos[secId] = new Set(subtopicos);

    const details = document.createElement("details");
    details.className = "dropdown";
    details.id = `dd-${secId}`;
    dynamicSectionContainer.appendChild(details);

    setupDropdownWithActions(details.id, secTitle, subtopicos, sectionSubtopicos[secId]);
  });
}

function setupDropdownWithActions(dropdownId, title, options, selectedSet) {
  const details = document.getElementById(dropdownId);
  if (!details) return;
  details.innerHTML = `
    <summary class="dropdown-btn">${title} <span class="count"></span> ▾</summary>
    <div class="dropdown-content">
      <div class="dropdown-actions">
        <button type="button" class="select-all">Todos</button>
        <button type="button" class="deselect-all">Nenhum</button>
      </div>
      <div class="dropdown-items-container"></div>
    </div>
  `;
  
  const container = details.querySelector('.dropdown-items-container');
  options.forEach(opt => {
    const labelEl = document.createElement("label");
    labelEl.className = "dropdown-item";
    labelEl.innerHTML = `<input type="checkbox" ${selectedSet.has(opt) ? "checked" : ""}> ${opt}`;
    labelEl.querySelector("input").addEventListener("change", (e) => {
      if(e.target.checked) selectedSet.add(opt); else selectedSet.delete(opt);
      applyFilters();
      updateDropdownButton(details);
    });
    container.appendChild(labelEl);
  });

  details.querySelector('.select-all').addEventListener('click', (e) => {
    e.preventDefault();
    container.querySelectorAll('.dropdown-item').forEach(label => {
        if (label.style.display !== "none") {
            const opt = label.textContent.trim();
            selectedSet.add(opt);
            label.querySelector('input').checked = true;
        }
    });
    applyFilters();
    updateDropdownButton(details);
  });

  details.querySelector('.deselect-all').addEventListener('click', (e) => {
    e.preventDefault();
    container.querySelectorAll('.dropdown-item').forEach(label => {
        if (label.style.display !== "none") {
            const opt = label.textContent.trim();
            selectedSet.delete(opt);
            label.querySelector('input').checked = false;
        }
    });
    applyFilters();
    updateDropdownButton(details);
  });

  updateDropdownButton(details);
}

function updateDropdownButton(detailsEl) {
  if(!detailsEl) return;
  const visibleItems = Array.from(detailsEl.querySelectorAll('.dropdown-item')).filter(el => el.style.display !== 'none');
  const checkedCount = visibleItems.filter(el => el.querySelector('input').checked).length;
  const totalCount = visibleItems.length;
  const summaryCount = detailsEl.querySelector('.count');
  if(summaryCount) summaryCount.textContent = (checkedCount === totalCount && totalCount > 0) ? "" : `(${checkedCount})`;
}

/* ======================= RENDERIZAÇÃO ======================= */
function buildNavPills(container) {
  container.innerHTML = "";
  if (isSequentialMode) {
    container.style.display = "none";
    return;
  }
  container.style.display = "flex";

  SECTION_ORDER.forEach(secId => {
    const pillGroup = document.createElement("div");
    pillGroup.className = "nav-pill-group";
    pillGroup.dataset.sec = secId;
    pillGroup.innerHTML = `
      <a href="#${secId}" class="nav-pill-link">
        ${SECTION_TITLES[secId]} <span class="count nav-count-${secId}">(0/0)</span>
      </a>
      <button type="button" class="nav-pill-reset" data-sec="${secId}" title="Zerar revisões de ${SECTION_TITLES[secId]}">↺</button>
    `;
    
    const isVisible = isSectionVisibleInCurrentEtapa(secId);
    pillGroup.style.display = isVisible ? "inline-flex" : "none";
    
    container.appendChild(pillGroup);
  });
}

function buildNav() {
  buildNavPills(document.getElementById("indexNav"));
  buildNavPills(document.getElementById("floatingNav"));

  [document.getElementById("indexNav"), document.getElementById("floatingNav")].forEach(nav => {
    nav.addEventListener("click", (e) => {
      const resetBtn = e.target.closest(".nav-pill-reset");
      if (resetBtn) {
        e.preventDefault();
        const secId = resetBtn.dataset.sec;
        DATA.filter(g => g.secId === secId).flatMap(g => g.exercicios).forEach(ex => {
          
          const card = document.getElementById("ex-" + ex.id);
          if (card) {
            card.classList.remove("reviewed");
            const mainChk = card.querySelector(".main-reviewed-cb");
            if (mainChk) {
                mainChk.checked = false;
                reviewedMap[ex.id] = false;
            }
            card.querySelectorAll(".sub-reviewed-cb").forEach(chk => {
                chk.checked = false;
                reviewedMap[chk.dataset.subid] = false;
                chk.closest('.sub-item').classList.remove('reviewed');
            });
          }
        });
        setReviewed(reviewedMap);
        applyFilters();
      }
    });
  });
}

function createCard(ex, group) {
  const dc = difClass(ex.dificuldade);
  const card = document.createElement("article");
  card.className = "card " + dc;
  
  if(ex.oficial) {
      card.classList.add("card-oficial");
  }
  
  const calculatedEtapa = group.etapa || SECTION_ETAPAS[group.secId] || "P1";
  card.dataset.etapa = calculatedEtapa;
  card.dataset.secId = group.secId;
  card.dataset.subtopico = group.subtopico;
  card.dataset.origemCat = origemCategoria(ex.origem);
  card.dataset.dificuldade = ex.dificuldade;
  card.id = "ex-" + ex.id;
  
  const hasItems = ex.itens && ex.itens.length > 0;
  let itemsHtml = "";
  
  if (hasItems) {
      ex.itens.forEach((item, index) => {
          const subId = `${ex.id}-${item.id || index}`;
          const isSubRev = reviewedMap[subId];
          itemsHtml += `
            <div class="sub-item ${isSubRev ? 'reviewed' : ''}" id="sub-${subId}">
              <div class="enunciado sub-enunciado">${parseWebTex(item.enunciado)}</div>
              <div class="card-foot sub-foot">
                <button class="toggle-answer">Mostrar resposta</button>
                <label class="reviewed-toggle">
                  <input type="checkbox" class="sub-reviewed-cb" data-subid="${subId}" ${isSubRev ? "checked" : ""}> revisado
                </label>
              </div>
              <div class="resposta">
                <span class="label">Resposta</span>
                ${parseWebTex(item.resposta)}
              </div>
            </div>
          `;
      });
  }

  let svgHTML = ex.svg ? (ex.svg.trim().startsWith("<div") ? ex.svg : `<div class="svg-wrap">${ex.svg}</div>`) : "";

  let mainFootHtml = "";
  let mainAnswerHtml = "";

  if (hasItems) {
      if (ex.resposta) {
         mainFootHtml = `<div class="card-foot"><button class="toggle-answer main-toggle">Mostrar Contexto Base</button></div>`;
         mainAnswerHtml = `<div class="resposta"><span class="label">Contexto Base</span>${parseWebTex(ex.resposta)}${ex.svg && ex.svgPos === "resposta" ? svgHTML : ""}</div>`;
      }
  } else {
      mainFootHtml = `
        <div class="card-foot">
          <button class="toggle-answer">Mostrar resposta</button>
          <label class="reviewed-toggle">
            <input type="checkbox" class="main-reviewed-cb" data-id="${ex.id}" ${reviewedMap[ex.id] ? "checked" : ""}> marcar como revisado
          </label>
        </div>`;
      mainAnswerHtml = `<div class="resposta"><span class="label">Resposta final</span>${parseWebTex(ex.resposta)}${ex.svg && ex.svgPos === "resposta" ? svgHTML : ""}</div>`;
  }

  card.innerHTML = `
    <div class="card-head">
      <h4>${ex.id}</h4>
      <div class="badges-wrapper">
        <div class="badges-top">
          <span class="badge ${dc}">${ex.dificuldade}</span>
          ${ex.oficial ? `<span class="selo-oficial">${ex.oficial}</span>` : ""}
          <span class="badge rel">Relevância: ${ex.relevancia}</span>
        </div>
        <span class="badge orig ${origCSSClass(ex.origem)}">${origemCategoria(ex.origem)}</span>
      </div>
    </div>
    <div class="meta">
      <span><b>Matéria:</b> ${group.materia || SECTION_TITLES[group.secId]}</span>
      <span><b>Subtópico:</b> ${group.subtopico}</span>
      ${ex.ref ? `<span><b>Referência:</b> ${ex.ref}</span>` : ""}
    </div>
    <div class="enunciado">${parseWebTex(ex.enunciado)}</div>
    ${ex.svg && ex.svgPos !== "resposta" ? svgHTML : ""}
    ${mainFootHtml}
    ${mainAnswerHtml}
    ${hasItems ? `<div class="sub-items-container">${itemsHtml}</div>` : ""}
  `;

  card.querySelectorAll(".toggle-answer").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const respDiv = e.target.parentElement.nextElementSibling;
      const showing = respDiv.classList.toggle("show");
      if (btn.classList.contains("main-toggle")) {
          btn.textContent = showing ? "Esconder Contexto Base" : "Mostrar Contexto Base";
      } else {
          btn.textContent = showing ? "Esconder resposta" : "Mostrar resposta";
      }
      
      // Recolher a expansão (details) silenciosamente ao fechar a resposta principal
      if (!showing) {
          respDiv.querySelectorAll("details").forEach(d => d.removeAttribute("open"));
      }
    });
  });

  if (hasItems) {
      const checkCardReviewedState = () => {
          const allSubs = card.querySelectorAll('.sub-reviewed-cb');
          const allChecked = Array.from(allSubs).every(cb => cb.checked);
          card.classList.toggle("reviewed", allChecked);
      };

      card.querySelectorAll(".sub-reviewed-cb").forEach(chk => {
          chk.addEventListener("change", (e) => {
              const subId = e.target.dataset.subid;
              reviewedMap[subId] = e.target.checked;
              setReviewed(reviewedMap);
              e.target.closest('.sub-item').classList.toggle('reviewed', e.target.checked);
              checkCardReviewedState();
              applyFilters();
          });
      });
      checkCardReviewedState();
  } else {
      const mainChk = card.querySelector(".main-reviewed-cb");
      mainChk.addEventListener("change", (e) => {
          reviewedMap[ex.id] = e.target.checked;
          setReviewed(reviewedMap);
          card.classList.toggle("reviewed", e.target.checked);
          applyFilters();
      });
      card.classList.toggle("reviewed", mainChk.checked);
  }

  return card;
}

function buildContent() {
  const main = document.getElementById("mainContent");
  main.innerHTML = "";

  if (isSequentialMode) {
    const all = [];
    DATA.forEach(group => {
      group.exercicios.forEach(ex => all.push({ ex, group }));
    });

    all.sort((a, b) => {
      const numA = a.ex.numero !== undefined ? a.ex.numero : parseInt((a.ex.id.match(/\d+/) || [0])[0], 10);
      const numB = b.ex.numero !== undefined ? b.ex.numero : parseInt((b.ex.id.match(/\d+/) || [0])[0], 10);
      return numA - numB;
    });

    const seqSection = document.createElement("section");
    seqSection.className = "topic";
    seqSection.style.marginTop = "20px";

    all.forEach(item => {
      seqSection.appendChild(createCard(item.ex, item.group));
    });

    main.appendChild(seqSection);
  } else {
    SECTION_ORDER.forEach(secId => {
      const groups = DATA.filter(g => g.secId === secId);
      if(groups.length === 0) return;
      const total = groups.reduce((n,g) => n + g.exercicios.length, 0);

      const section = document.createElement("section");
      section.className = "topic";
      section.id = secId;
      section.innerHTML = `<h2>${SECTION_TITLES[secId]}</h2><div class="topic-count sec-count" data-sec="${secId}">${total} exercícios</div>`;

      groups.forEach(group => {
        const subBlock = document.createElement("div");
        subBlock.className = "subtopic-block";
        subBlock.innerHTML = `<h3 class="subtopic">${group.subtopico}</h3>`;

        group.exercicios.forEach(ex => {
          subBlock.appendChild(createCard(ex, group));
        });
        section.appendChild(subBlock);
      });
      main.appendChild(section);
    });
  }

  // Modo acompanhamento (tracker.js): adiciona os controles nos cards, se estiver ativo
  if (window.Tracker) window.Tracker.onContentBuilt();

  // Aciona a re-renderização nativa do MathJax
  if (window.MathJax && window.MathJax.typesetPromise) {
      MathJax.typesetPromise().catch(function (err) {
          console.error('MathJax rendering error:', err.message);
      });
  }
}

function updateToggleMateriasButton() {
    let allChecked = true;
    SECTION_ORDER.forEach(secId => {
        const isVisible = isSectionVisibleInCurrentEtapa(secId);
        if (!isVisible) return; 
        
        const validSubs = [...new Set(DATA.filter(g => {
            if (g.secId !== secId) return false;
            const gEtapa = g.etapa || SECTION_ETAPAS[g.secId] || "P1";
            return currentEtapaFilter === "PF" || gEtapa === currentEtapaFilter || gEtapa === "PF";
        }).map(g => g.subtopico))];
        
        let checkedCount = 0;
        validSubs.forEach(s => {
            if (sectionSubtopicos[secId] && sectionSubtopicos[secId].has(s)) checkedCount++;
        });
        
        if(checkedCount < validSubs.length) allChecked = false;
    });
    const btn = document.getElementById("toggleMaterias");
    if (btn) {
        btn.textContent = allChecked ? "Desmarcar Matérias" : "Marcar Todas as Matérias";
    }
}

/* ======================= DETECÇÃO DINÂMICA DO BOTÃO SEQUENCIAL ======================= */
function checkSequentialAvailability() {
  const btn = document.getElementById("btnToggleSequential");
  if (!btn) return;

  const validGroups = DATA.filter(g => {
      const gEtapa = g.etapa || SECTION_ETAPAS[g.secId] || "P1";
      return currentEtapaFilter === "PF" || gEtapa === currentEtapaFilter || gEtapa === "PF";
  });
  const origensAtuais = [...new Set(validGroups.flatMap(g => g.exercicios.map(e => origemCategoria(e.origem))))];

  const activeVisibleOrigens = [...selectedOrigens].filter(o => origensAtuais.includes(o));

  let isOriginSequential = false;
  if (activeVisibleOrigens.length > 0) {
      isOriginSequential = activeVisibleOrigens.every(origin => 
          ORIGIN_CONFIG[origin] && ORIGIN_CONFIG[origin].sequential === true
      );
  }

  if (isOriginSequential) {
    btn.style.display = "inline-block";
    btn.textContent = isSequentialMode ? "📑 Voltar para Visão por Tópicos" : "🔢 Ver em Ordem Sequencial";
  } else {
    btn.style.display = "none";
    if (isSequentialMode) {
      isSequentialMode = false;
      buildNav();
      buildContent();
      updateUIForEtapa();
    }
  }
}

/* ======================= FILTRAGEM ======================= */
function applyFilters() {
  const cards = document.querySelectorAll(".card");
  let visibleCount = 0, metaTotal = 0, metaReviewed = 0;

  cards.forEach(card => {
    const okOrigem = selectedOrigens.has(card.dataset.origemCat);
    const okDif = selectedDificuldades.has(card.dataset.dificuldade);
    const secId = card.dataset.secId, s = card.dataset.subtopico;
    const okTema = sectionSubtopicos[secId] && sectionSubtopicos[secId].has(s);
    
    // Filtro Micro (Subtópicos herdam a regra)
    const cardEtapa = card.dataset.etapa;
    const okEtapa = currentEtapaFilter === "PF" || cardEtapa === currentEtapaFilter || cardEtapa === "PF";

    const matchesBase = okOrigem && okDif && okTema && okEtapa;
    
    if (matchesBase) {
      const subCbs = card.querySelectorAll('.sub-reviewed-cb');
      if (subCbs.length > 0) {
          metaTotal += subCbs.length;
          subCbs.forEach(cb => { if(cb.checked) metaReviewed++; });
      } else {
          metaTotal++;
          if (card.classList.contains("reviewed")) metaReviewed++;
      }
    }

    let okStatus = true;
    if (currentStatusFilter === "pending") okStatus = !card.classList.contains("reviewed");
    if (currentStatusFilter === "reviewed") okStatus = card.classList.contains("reviewed");

    const visible = matchesBase && okStatus;
    card.classList.toggle("hidden", !visible);
    if(visible) visibleCount++;
  });

  if (!isSequentialMode) {
    document.querySelectorAll(".subtopic-block").forEach(b => {
      b.style.display = b.querySelectorAll(".card:not(.hidden)").length > 0 ? "" : "none";
    });

    SECTION_ORDER.forEach(secId => {
      const sec = document.getElementById(secId);
      if (!sec) return;
      const secCards = sec.querySelectorAll(".card");
      const visibleCardsInSec = [...secCards].filter(c => !c.classList.contains("hidden"));
      
      const isVisible = isSectionVisibleInCurrentEtapa(secId);
      sec.style.display = (visibleCardsInSec.length > 0 && isVisible) ? "" : "none";

      const totalSecBase = [...secCards].filter(c => {
        const cEtapa = c.dataset.etapa;
        const cOkEtapa = currentEtapaFilter === "PF" || cEtapa === currentEtapaFilter || cEtapa === "PF";
        return cOkEtapa && selectedOrigens.has(c.dataset.origemCat) &&
               selectedDificuldades.has(c.dataset.dificuldade) &&
               (sectionSubtopicos[c.dataset.secId] && sectionSubtopicos[c.dataset.secId].has(c.dataset.subtopico));
      }).length;

      const countEl = sec.querySelector(".sec-count");
      if (countEl) countEl.textContent = (visibleCardsInSec.length === totalSecBase) ? `${totalSecBase} exercícios` : `${visibleCardsInSec.length} de ${totalSecBase} visíveis`;

      document.querySelectorAll(`.nav-count-${secId}`).forEach(el => el.textContent = `(${visibleCardsInSec.length}/${totalSecBase})`);
    });
  }

  document.getElementById("emptyMsg").style.display = visibleCount === 0 ? "block" : "none";
  document.getElementById("progressLabel").textContent = `${metaReviewed}/${metaTotal} revisados`;
  document.getElementById("countScoped").textContent = metaReviewed;
  document.getElementById("countAll").textContent = Object.values(reviewedMap).filter(Boolean).length;
  
  updateToggleMateriasButton();
  checkSequentialAvailability();
}

/* ======================= EVENT LISTENERS GLOBAIS ======================= */
/* ======================= SELETOR DE DISCIPLINAS POR PERÍODO ======================= */
const coursePicker = document.getElementById("coursePicker");
const coursePickerBtn = document.getElementById("coursePickerBtn");
const coursePickerMenu = document.getElementById("coursePickerMenu");

function setCoursePickerOpen(open) {
  coursePicker.classList.toggle("open", open);
  coursePickerBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

function buildCoursePicker() {
  const courses = Object.entries(window.COURSES_DATA || {});
  const periodos = [...new Set(courses.map(([, c]) => c.periodo || 1))].sort((a, b) => b - a);
  const periodoAtual = periodos[0];
  const current = window.COURSES_DATA[currentCourseKey];

  document.getElementById("coursePickerLabel").textContent = `${current.icon || "📐"} ${current.name}`;

  const itemHTML = ([key, c]) => `
    <button type="button" role="menuitem" class="course-item ${key === currentCourseKey ? "active" : ""}" data-course="${key}">
      <span class="course-item-icon">${c.icon || "📐"}</span> ${c.name}
    </button>`;

  let html = "";
  periodos.forEach(p => {
    const list = courses.filter(([, c]) => (c.periodo || 1) === p);
    if (p === periodoAtual) {
      html += `<div class="course-period-label">${p}º Período (atual)</div>` + list.map(itemHTML).join("");
    } else {
      const containsCurrent = list.some(([key]) => key === currentCourseKey);
      html += `
        <details class="course-period" ${containsCurrent ? "open" : ""}>
          <summary>📁 ${p}º Período <span class="course-period-count">${list.length}</span></summary>
          <div class="course-period-items">${list.map(itemHTML).join("")}</div>
        </details>`;
    }
  });
  coursePickerMenu.innerHTML = html;
}

coursePickerBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  setCoursePickerOpen(!coursePicker.classList.contains("open"));
});

coursePickerMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  const item = e.target.closest(".course-item");
  if (!item) return;
  setCoursePickerOpen(false);
  if (item.dataset.course !== currentCourseKey) loadCourse(item.dataset.course);
});

document.addEventListener("click", () => setCoursePickerOpen(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setCoursePickerOpen(false); });

document.getElementById("btnToggleSequential").addEventListener("click", () => {
  isSequentialMode = !isSequentialMode;
  buildNav();
  buildContent();
  updateUIForEtapa();
  applyFilters();
});

document.querySelectorAll('.tray-footer-right .status-tab').forEach(tab => {
  tab.addEventListener('click', (e) => {
    document.querySelectorAll('.tray-footer-right .status-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    currentStatusFilter = e.target.dataset.status;
    applyFilters();
  });
});

document.getElementById("resetFilters").addEventListener("click", () => {
  initFilters();
  currentStatusFilter = "all";
  document.querySelectorAll('.tray-footer-right .status-tab').forEach(t => t.classList.toggle('active', t.dataset.status === "all"));
  applyFilters();
});

document.getElementById("toggleAllAnswers").addEventListener("click", (e) => {
  allAnswersShown = !allAnswersShown;
  document.querySelectorAll(".resposta").forEach(r => {
      r.classList.toggle("show", allAnswersShown);
      // Recolher expansões se estiver ocultando todas
      if (!allAnswersShown) {
          r.querySelectorAll("details").forEach(d => d.removeAttribute("open"));
      }
  });
  
  document.querySelectorAll(".toggle-answer").forEach(b => {
      if (b.classList.contains("main-toggle")) {
          b.textContent = allAnswersShown ? "Esconder Contexto Base" : "Mostrar Contexto Base";
      } else {
          b.textContent = allAnswersShown ? "Esconder resposta" : "Mostrar resposta";
      }
  });
  e.target.textContent = allAnswersShown ? "Ocultar Respostas" : "Revelar Respostas";
  toggleAllAnswersFloat.textContent = allAnswersShown ? "Ocultar" : "Respostas";
});

document.getElementById("toggleMaterias").addEventListener("click", () => {
    let allChecked = true;
    SECTION_ORDER.forEach(secId => {
        const isVisible = isSectionVisibleInCurrentEtapa(secId);
        if (!isVisible) return;
        
        const validSubs = [...new Set(DATA.filter(g => {
            if (g.secId !== secId) return false;
            const gEtapa = g.etapa || SECTION_ETAPAS[g.secId] || "P1";
            return currentEtapaFilter === "PF" || gEtapa === currentEtapaFilter || gEtapa === "PF";
        }).map(g => g.subtopico))];
        
        let checkedCount = 0;
        validSubs.forEach(s => {
            if (sectionSubtopicos[secId] && sectionSubtopicos[secId].has(s)) checkedCount++;
        });
        
        if(checkedCount < validSubs.length) allChecked = false;
    });

    if (allChecked) {
        SECTION_ORDER.forEach(secId => {
            if(isSectionVisibleInCurrentEtapa(secId)) {
                const dd = document.getElementById(`dd-${secId}`);
                if(dd) dd.querySelectorAll('.dropdown-item').forEach(label => {
                    if (label.style.display !== "none") {
                        label.querySelector('input').checked = false;
                        sectionSubtopicos[secId].delete(label.textContent.trim());
                    }
                });
            }
        });
    } else {
        SECTION_ORDER.forEach(secId => {
            if(isSectionVisibleInCurrentEtapa(secId)) {
                const dd = document.getElementById(`dd-${secId}`);
                if(dd) dd.querySelectorAll('.dropdown-item').forEach(label => {
                    if (label.style.display !== "none") {
                        label.querySelector('input').checked = true;
                        sectionSubtopicos[secId].add(label.textContent.trim());
                    }
                });
            }
        });
    }
    
    SECTION_ORDER.forEach(secId => updateDropdownButton(document.getElementById(`dd-${secId}`)));
    applyFilters();
});

// Dropdown de Limpeza
const resetBtn = document.getElementById("resetReviewedBtn");
const resetMenu = document.getElementById("resetDropdownMenu");
resetBtn.addEventListener("click", (e) => { e.stopPropagation(); resetMenu.classList.toggle("open"); });
document.addEventListener("click", (e) => { if(!resetMenu.contains(e.target)) resetMenu.classList.remove("open"); });

document.getElementById("btnClearScoped").addEventListener("click", () => {
  document.querySelectorAll(".card").forEach(card => {
    if (!card.classList.contains("hidden")) {
      card.classList.remove("reviewed");
      
      const mainChk = card.querySelector(".main-reviewed-cb");
      if (mainChk && mainChk.checked) {
          mainChk.checked = false;
          reviewedMap[mainChk.dataset.id] = false;
      }
      
      card.querySelectorAll(".sub-reviewed-cb").forEach(chk => {
          if (chk.checked) {
              chk.checked = false;
              reviewedMap[chk.dataset.subid] = false;
              chk.closest('.sub-item').classList.remove('reviewed');
          }
      });
    }
  });
  setReviewed(reviewedMap);
  applyFilters();
  resetMenu.classList.remove("open");
});

document.getElementById("btnClearAllTotal").addEventListener("click", () => {
  reviewedMap = {};
  setReviewed(reviewedMap);
  document.querySelectorAll(".card.reviewed").forEach(c => c.classList.remove("reviewed"));
  document.querySelectorAll(".reviewed-toggle input").forEach(i => i.checked = false);
  document.querySelectorAll(".sub-item.reviewed").forEach(s => s.classList.remove("reviewed"));
  applyFilters();
  resetMenu.classList.remove("open");
});

// Fechar menus ou expansões ao clicar fora ou no botão dedicado
document.addEventListener('click', (e) => {
  // Fechar dropdowns nativos
  document.querySelectorAll('details.dropdown').forEach(details => {
    if (details.open && !details.contains(e.target)) {
      details.removeAttribute('open');
    }
  });
  
  // Ação do novo botão de "Ocultar passo a passo" com smooth scroll
  if (e.target.classList.contains("close-details-btn")) {
      const details = e.target.closest("details");
      if (details) {
          details.removeAttribute("open");
          const card = details.closest(".card");
          if (card) {
              // Scroll suave de volta para o topo do cartão (compensando 80px da navbar)
              const y = card.getBoundingClientRect().top + window.scrollY - 80;
              window.scrollTo({ top: y, behavior: "smooth" });
          }
      }
  }
});

// Rolar a tela para manter o resultado principal em foco ao expandir a resolução
document.addEventListener('toggle', (e) => {
    if (e.target.tagName === 'DETAILS' && e.target.open) {
        // Pequeno atraso para garantir que o navegador renderizou a expansão
        setTimeout(() => {
            // Encontra a div '.resposta' inteira para manter o resultado no frame
            const respostaContainer = e.target.closest('.resposta') || e.target;
            // Desconta 90px para a navbar flutuante + margem de respiro
            const y = respostaContainer.getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }, 10);
    }
}, true); // useCapture = true pois o evento 'toggle' não faz bubble

/* INICIALIZAÇÃO */
window.addEventListener('DOMContentLoaded', () => {
    loadCourse(currentCourseKey);
});