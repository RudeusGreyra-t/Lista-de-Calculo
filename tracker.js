/* =====================================================================
   MODO ACOMPANHAMENTO — tracker do recesso (Cálculo 2)
   - O site continua no modo clássico até alguém entrar com uma palavra-chave.
   - A palavra-chave nunca sai do aparelho: vira um SHA-256, que é o
     "endereço" do progresso no Firestore (projeto lista-de-calculo).
   - Cada item marcado: { s: "ok" | "er" | null, fd: 1º dia feito, t: hora }
   - "errei" conta como feito (não trava a meta); só fica visível na lista "Errei e posso rever".
   ===================================================================== */
(function () {
  "use strict";

  const FB = { apiKey: "AIzaSyClUDla7tR4bgSDQlCEzKJOMfp801SVSRg", projectId: "lista-de-calculo-dfa95" };
  const DOC_URL = (id) =>
    `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/trackers/${id}?key=${FB.apiKey}`;
  const LS_ID = "trk_id";
  const LS_STATE = (id) => `trk_state_${id}`;
  const LS_PENDING = (id) => `trk_pending_${id}`;

  /* ---------------- PLANO DO RECESSO ---------------- */
  const R = (p, a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(`${p}-${String(i).padStart(3, "0")}`); return r; };
  const PLAN = {
    titulo: "Revisão do recesso · Cálculo 2",
    visivelDesde: "2026-12-18",   // a linha do tempo começa aqui; as metas só valem dentro do recesso
    inicio: "2026-12-23",
    fim: "2027-01-19",
    feriados: ["2026-12-25", "2027-01-01"],
    etapas: [
      { ini: "2026-12-23", fim: "2026-12-24", nome: "Derivadas parciais",
        aquec: { label: "Aquecimento · Cálculo 1", course: "calc1", ids: ["DER-PRO-002", "DER-PRO-004", "P1-OFI-003", "DER-CAD-002", "DER-CAD-003", "DER-CAD-004", "DER-CAD-006"] },
        main: { course: "calc2", ids: [...R("DP-CALC", 1, 14), "DP-IMP-001", "DP-ORD-001", "DP-ORD-002"] } },
      { ini: "2026-12-28", fim: "2026-12-31", nome: "Plano tangente, C¹ e limites diretos",
        aquec: { label: "Aquecimento · Cálculo 1", course: "calc1", ids: ["RET-TAN-001", "RET-TAN-003"] },
        main: { course: "calc2", ids: [...R("PT", 1, 5), "DP-GEO-001", ...R("DIF-C1", 1, 5), ...R("LIM-DIR", 1, 6), "LIM-DEF-001"] } },
      { ini: "2027-01-04", fim: "2027-01-08", nome: "Domínio, curvas de nível e superfícies",
        aquec: { label: "Pré-requisito · gráficos no plano", course: "calc2", ids: R("GRA", 1, 8) },
        main: { course: "calc2", ids: [...R("DOM", 1, 3), ...R("DOM-IMG", 1, 4), ...R("NIV", 1, 6), ...R("SUP", 1, 3)] } },
      { ini: "2027-01-11", fim: "2027-01-15", nome: "Caminhos, confronto e continuidade",
        aquec: { label: "Aquecimento · Cálculo 1", course: "calc1", ids: ["LIM-FAT-001", "LIM-RAC-003", "LIM-LAT-003", "LIM-CON-001", "P1-OFI-001", "CON-PAR-003"] },
        main: { course: "calc2", ids: [...R("LIM-CAM", 1, 12), ...R("LIM-CONF", 1, 6), ...R("CONT-ORI", 1, 10), ...R("CONT-CJ", 1, 8)] } },
      { ini: "2027-01-18", fim: "2027-01-19", nome: "Diferenciabilidade + simulado",
        aquec: { label: "Aquecimento · Cálculo 1", course: "calc1", ids: ["P1-OFI-002", "DER-DEF-002"] },
        main: { course: "calc2", ids: [...R("DIF-DEF", 1, 7), "DP-CONT-001"] } },
    ],
    assuntos: [
      { nome: "Base de Cálculo 1", test: (c) => c === "calc1" },
      { nome: "Gráficos no plano", pre: ["GRA"] },
      { nome: "Derivadas parciais", pre: ["DP-CALC", "DP-IMP", "DP-ORD"] },
      { nome: "Plano tangente e C¹", pre: ["PT", "DIF-C1", "DP-GEO"] },
      { nome: "Limites diretos", pre: ["LIM-DIR", "LIM-DEF"] },
      { nome: "Domínio e imagem", pre: ["DOM", "DOM-IMG"] },
      { nome: "Curvas de nível e superfícies", pre: ["NIV", "SUP"] },
      { nome: "Limites por caminhos", pre: ["LIM-CAM"] },
      { nome: "Confronto e polares", pre: ["LIM-CONF"] },
      { nome: "Continuidade", pre: ["CONT-ORI", "CONT-CJ"] },
      { nome: "Diferenciabilidade (definição)", pre: ["DIF-DEF", "DP-CONT"] },
    ],
  };

  /* ---------------- DATAS ---------------- */
  const pad = (n) => String(n).padStart(2, "0");
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
  const ddmm = (s) => s.slice(8, 10) + "/" + s.slice(5, 7);
  function hoje() {
    const q = new URLSearchParams(location.search).get("hoje");
    return q && /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : ymd(new Date());
  }
  const isStudyDay = (s) => { const w = parse(s).getDay(); return w !== 0 && w !== 6 && !PLAN.feriados.includes(s); };
  function daysBetween(a, b) { const r = []; for (let s = a; s <= b; s = addDays(s, 1)) r.push(s); return r; }
  const ALL_DAYS = daysBetween(PLAN.inicio, PLAN.fim);          // dias do recesso
  const VIEW_DAYS = daysBetween(PLAN.visivelDesde, PLAN.fim);  // dias mostrados na linha do tempo

  /* ---------------- ITENS DO PLANO ---------------- */
  function findEx(course, id) {
    const c = (window.COURSES_DATA || {})[course];
    if (!c) return null;
    for (const g of c.topics) for (const e of g.exercicios) if (e.id === id) return e;
    return null;
  }
  // chaves no mesmo formato do site: card simples = id; card com itens = id-<item.id || índice>
  function itemKeys(course, id) {
    const e = findEx(course, id);
    if (e && e.itens && e.itens.length) return e.itens.map((it, i) => `${course}:${id}-${it.id || i}`);
    return [`${course}:${id}`];
  }
  let PLAN_KEYS = null; // Set de todas as chaves
  let CARD_KEYS = null; // "course:id" -> [chaves]
  function buildPlanIndex() {
    PLAN_KEYS = new Set(); CARD_KEYS = {};
    PLAN.etapas.forEach((et) => {
      [et.aquec, et.main].forEach((b) => {
        b.cards = b.ids.map((id) => {
          const keys = itemKeys(b.course, id);
          CARD_KEYS[`${b.course}:${id}`] = keys;
          keys.forEach((k) => PLAN_KEYS.add(k));
          return { course: b.course, id, keys };
        });
        b.total = b.cards.reduce((n, c) => n + c.keys.length, 0);
      });
      et.total = et.aquec.total + et.main.total;
      et.dias = daysBetween(et.ini, et.fim).filter(isStudyDay);
    });
  }

  /* ---------------- ESTADO ---------------- */
  let trkId = null;
  let items = {};
  let syncState = "idle"; // idle | saving | saved | offline | error
  let saveTimer = null;

  const isDone = (k) => !!(items[k] && items[k].s);
  function loadLocal(id) { try { return JSON.parse(localStorage.getItem(LS_STATE(id)) || "{}"); } catch (e) { return {}; } }
  function saveLocal() { try { localStorage.setItem(LS_STATE(trkId), JSON.stringify(items)); } catch (e) {} }
  function merge(a, b) {
    const out = { ...a };
    Object.entries(b || {}).forEach(([k, v]) => { if (!out[k] || (v && v.t > out[k].t)) out[k] = v; });
    return out;
  }

  async function sha256(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  const idFromPass = (pass) => sha256("lista-de-calculo|recesso|" + pass.trim());
  // Palavras-chave que também pedem senha (guardadas só como código, nunca como texto).
  // O progresso passa a ficar num endereço gerado por palavra-chave + senha; o antigo é esvaziado.
  const PROTEGIDAS = new Set(["41696cb3ec26a95c6db3eebc97b5b0f62bc55fccd4b027d26c03404d4dea39fb"]);
  const idWithSenha = (pass, senha) => sha256("lista-de-calculo|recesso|" + pass.trim() + "|senha|" + senha);

  // Firestore via REST (sem SDK)
  async function remoteGet(id) {
    const r = await fetch(DOC_URL(id), { cache: "no-store" });
    if (r.status === 404) return null;
    if (!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json();
    try { return JSON.parse(j.fields.items.stringValue || "{}"); } catch (e) { return {}; }
  }
  async function remotePut(id, data, marcarMigrado) {
    if (PROTEGIDAS.has(id) && !marcarMigrado) throw new Error("endereço antigo bloqueado");
    const body = { fields: {
      items: { stringValue: JSON.stringify(marcarMigrado ? { _migrado: { s: null, t: Date.now() } } : data) },
      updatedAt: { timestampValue: new Date().toISOString() },
      v: { integerValue: "1" } } };
    const r = await fetch(DOC_URL(id), { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error("HTTP " + r.status);
  }

  function setSync(s) { syncState = s; renderHeader(); }
  function scheduleSave() {
    try { localStorage.setItem(LS_PENDING(trkId), "1"); } catch (e) {}
    clearTimeout(saveTimer);
    setSync("saving");
    saveTimer = setTimeout(() => { saveTimer = null; flush(); }, 1200);
  }
  // um envio por vez: evita que um envio antigo chegue depois de um novo e apague marcações
  let flushing = null, flushAgain = false;
  async function flush() {
    if (!trkId) return;
    if (flushing) { flushAgain = true; return flushing; }
    const id = trkId;
    flushing = (async () => {
      try {
        const remote = await remoteGet(id);
        items = merge(items, remote || {});
        saveLocal();
        await remotePut(id, items);
        if (id !== trkId) return;
        if (!saveTimer && !flushAgain) { try { localStorage.removeItem(LS_PENDING(id)); } catch (e) {} setSync("saved"); }
        refreshAll();
      } catch (e) {
        if (id === trkId) setSync("offline");
      }
    })();
    try { await flushing; } finally {
      flushing = null;
      if (flushAgain) { flushAgain = false; await flush(); }
    }
  }
  async function pull() {
    if (!trkId) return;
    const id = trkId;
    try {
      const remote = await remoteGet(id);
      if (id !== trkId) return;
      items = merge(items, remote || {});
      saveLocal();
      if (localStorage.getItem(LS_PENDING(id))) await flush();
      else setSync("saved");
      refreshAll();
    } catch (e) { if (id === trkId) setSync("offline"); }
  }

  function mark(key, s) {
    const prev = items[key];
    const now = Date.now();
    if (prev && prev.s === s) items[key] = { s: null, t: now };            // clicar de novo desmarca
    else items[key] = { s, fd: (prev && prev.s && prev.fd) || hoje(), t: now };
    saveLocal(); scheduleSave(); refreshAll();
  }

  /* ---------------- CABEÇALHO ---------------- */
  let headerBox = null;
  function ensureHeader() {
    if (headerBox) return;
    const themeBtn = document.getElementById("themeToggle");
    const right = document.createElement("div");
    right.className = "trk-right";
    themeBtn.parentNode.insertBefore(right, themeBtn);
    right.appendChild(themeBtn);
    headerBox = document.createElement("div");
    headerBox.className = "trk-header";
    right.insertBefore(headerBox, themeBtn);
  }
  const panelOpen = () => document.body.classList.contains("trk-panel-open");
  function renderHeader() {
    ensureHeader();
    if (!trkId) {
      headerBox.innerHTML = `<button class="btn" id="trkLoginBtn" title="Entrar no modo acompanhamento">🔑 Entrar</button>`;
      headerBox.querySelector("#trkLoginBtn").onclick = openLogin;
      renderFloat();
      return;
    }
    const sync = { idle: "", saving: "salvando…", saved: "☁️ salvo na nuvem", offline: "⚠️ sem conexão · salvo neste aparelho", error: "⚠️ erro ao salvar" }[syncState] || "";
    headerBox.innerHTML = `
      <span class="trk-sync">${sync}</span>
      <button class="btn primary" id="trkPanelBtn">${panelOpen() ? "📋 Voltar à lista" : "📊 Painel do recesso"}</button>
      <button class="btn btn-subtle" id="trkLogoutBtn" title="Voltar ao modo clássico neste aparelho">Sair</button>`;
    headerBox.querySelector("#trkPanelBtn").onclick = () => togglePanel();
    headerBox.querySelector("#trkLogoutBtn").onclick = logout;
    renderFloat();
  }
  function renderFloat() {
    const top = document.getElementById("scrollTopBtn");
    if (!top) return;
    let b = document.getElementById("trkPanelFloat");
    if (!trkId) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement("button");
      b.id = "trkPanelFloat"; b.className = "btn";
      b.onclick = () => togglePanel();
      top.parentNode.insertBefore(b, top);
    }
    b.textContent = panelOpen() ? "📋 Lista" : "📊 Painel";
  }

  /* ---------------- LOGIN ---------------- */
  function openLogin() {
    const ov = document.createElement("div");
    ov.className = "trk-overlay";
    ov.innerHTML = `
      <form class="trk-modal" autocomplete="off">
        <h3>🔑 Modo acompanhamento</h3>
        <p>Digite a sua palavra-chave. Use a mesma em todos os seus aparelhos para ver o mesmo progresso. Ela não é enviada a lugar nenhum: só um código gerado a partir dela.</p>
        <input type="password" id="trkPass" placeholder="palavra-chave" autocomplete="current-password">
        <div class="trk-err" id="trkErr"></div>
        <div class="trk-actions">
          <button type="button" class="btn" id="trkCancel">Cancelar</button>
          <button type="submit" class="btn primary" id="trkGo">Entrar</button>
        </div>
      </form>`;
    document.body.appendChild(ov);
    const form = ov.querySelector("form"), inp = ov.querySelector("#trkPass"), err = ov.querySelector("#trkErr"), go = ov.querySelector("#trkGo");
    const close = () => ov.remove();
    ov.querySelector("#trkCancel").onclick = close;
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    inp.addEventListener("input", () => { err.textContent = ""; });
    setTimeout(() => inp.focus(), 30);
    let pendingNew = null;
    form.onsubmit = async (e) => {
      e.preventDefault();
      const pass = inp.value;
      if (pass.trim().length < 4) { err.textContent = "Use pelo menos 4 caracteres."; return; }
      go.disabled = true; err.textContent = "Conectando…";
      try {
        const id = await idFromPass(pass);
        if (PROTEGIDAS.has(id)) { go.disabled = false; err.textContent = ""; return askSenha(ov, pass, id, close); }
        if (pendingNew === id) { await remotePut(id, loadLocal(id)); close(); return login(id); }
        const remote = await remoteGet(id);
        if (remote === null) {
          pendingNew = id;
          err.textContent = "Nenhum progresso com essa palavra-chave. Clique em “Criar painel” para começar um novo (ou corrija a palavra).";
          go.textContent = "Criar painel"; go.disabled = false;
          inp.oninput = () => { pendingNew = null; go.textContent = "Entrar"; err.textContent = ""; };
          return;
        }
        close(); login(id, remote);
      } catch (ex) {
        go.disabled = false;
        err.textContent = "Não consegui falar com o servidor. Verifique a internet e tente de novo.";
      }
    };
  }

  // 2º passo para palavras-chave protegidas: senha (e, na primeira vez, confirmação + migração)
  async function askSenha(ov, pass, oldId, close) {
    const old = await remoteGet(oldId);
    const primeiraVez = !(old && old._migrado);
    const form = ov.querySelector("form");
    form.innerHTML = `
      <h3>🔒 Senha</h3>
      <p>${primeiraVez ? "Esta palavra-chave agora é protegida. Crie uma senha (mínimo de 6 caracteres) e digite-a duas vezes. Ela será pedida em todos os aparelhos." : "Esta palavra-chave é protegida. Digite a sua senha."}</p>
      <input type="password" id="trkSenha" placeholder="senha" autocomplete="${primeiraVez ? "new-password" : "current-password"}">
      ${primeiraVez ? `<input type="password" id="trkSenha2" placeholder="repita a senha" autocomplete="new-password" style="margin-top:8px">` : ""}
      <div class="trk-err" id="trkErr"></div>
      <div class="trk-actions">
        <button type="button" class="btn" id="trkCancel">Cancelar</button>
        <button type="submit" class="btn primary" id="trkGo">Entrar</button>
      </div>`;
    const err = form.querySelector("#trkErr"), go = form.querySelector("#trkGo");
    form.querySelector("#trkCancel").onclick = close;
    form.querySelectorAll("input").forEach((i) => i.addEventListener("input", () => { err.textContent = ""; }));
    setTimeout(() => form.querySelector("#trkSenha").focus(), 30);
    form.onsubmit = async (e) => {
      e.preventDefault();
      const senha = form.querySelector("#trkSenha").value;
      if (primeiraVez) {
        if (senha.length < 6) { err.textContent = "Use pelo menos 6 caracteres."; return; }
        if (senha !== form.querySelector("#trkSenha2").value) { err.textContent = "As duas senhas não são iguais."; return; }
      }
      go.disabled = true; err.textContent = "Conectando…";
      try {
        const id = await idWithSenha(pass, senha);
        const remote = await remoteGet(id);
        if (remote !== null) { close(); return login(id, remote); }
        if (!primeiraVez) { go.disabled = false; err.textContent = "Senha incorreta."; return; }
        // primeira vez: leva o progresso antigo para o endereço novo e esvazia o antigo
        const dados = merge(old || {}, loadLocal(oldId));
        await remotePut(id, dados);
        await remotePut(oldId, null, true);
        try { localStorage.removeItem(LS_STATE(oldId)); localStorage.removeItem(LS_PENDING(oldId)); } catch (x) {}
        close(); login(id, dados);
      } catch (ex) {
        go.disabled = false;
        err.textContent = "Não consegui falar com o servidor. Verifique a internet e tente de novo.";
      }
    };
  }

  function login(id, remote) {
    trkId = id;
    try { localStorage.setItem(LS_ID, id); } catch (e) {}
    items = merge(loadLocal(id), remote || {});
    saveLocal();
    document.body.classList.add("trk-on");
    setSync(remote ? "saved" : "idle");
    decorate();
    openPanel();
    if (!remote) pull();
    else if (localStorage.getItem(LS_PENDING(id))) scheduleSave();   // havia marcações feitas sem internet
  }
  async function logout() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; await flush(); } // salva o que estiver pendente antes de sair
    trkId = null; items = {}; navCtx = null; renderNav();
    try { localStorage.removeItem(LS_ID); } catch (e) {}
    document.body.classList.remove("trk-on");
    closePanel();
    document.querySelectorAll(".trk-row").forEach((c) => c.remove());
    document.querySelectorAll(".trk-foot").forEach((f) => f.classList.remove("trk-foot"));
    renderHeader();
  }

  /* ---------------- CONTROLES NOS CARDS ---------------- */
  function courseNow() { try { return currentCourseKey; } catch (e) { return null; } }
  function ctrlHTML(key) {
    const it = items[key] || {};
    return `
      <span class="trk-ask">${it.s ? "" : "Como foi?"}</span>
      <button type="button" data-act="ok" class="${it.s === "ok" ? "on-ok" : ""}" title="${it.s === "ok" ? "Clique de novo para desfazer" : "Marcar como certa"}">✓ Acertei</button>
      <button type="button" data-act="er" class="${it.s === "er" ? "on-er" : ""}" title="${it.s === "er" ? "Clique de novo para desfazer" : "Marcar como errada"}">✗ Errei</button>
      ${it.s ? `<span class="trk-when">${it.s === "ok" ? "feita" : "errada"} em ${ddmm(it.fd || hoje())} · clique de novo no botão para desfazer</span>` : ""}`;
  }
  function mirrorReviewed(foot, key) {
    const cb = foot.querySelector(".main-reviewed-cb, .sub-reviewed-cb");
    if (cb && cb.checked !== isDone(key)) { cb.checked = isDone(key); cb.dispatchEvent(new Event("change")); }
  }
  // a linha "Como foi?" fica DEPOIS da resposta/resolução: resolve, confere, marca
  function attach(foot, key, after) {
    foot.classList.add("trk-foot");
    const host = after.parentNode;
    let row = [...host.children].find((c) => c.classList.contains("trk-row"));
    let box = row && row.querySelector(".trk-ctrl");
    if (!box) {
      row = document.createElement("div");
      row.className = "trk-row";
      box = document.createElement("div");
      box.className = "trk-ctrl";
      box.dataset.key = key;
      box._foot = foot;
      row.appendChild(box);
      after.insertAdjacentElement("afterend", row);
      box.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-act]");
        if (!b) return;
        mark(key, b.dataset.act);
      });
    }
    box.innerHTML = ctrlHTML(key);
    mirrorReviewed(foot, key);
  }
  function decorate() {
    if (!trkId || !CARD_KEYS) return;
    const course = courseNow();
    document.querySelectorAll(".card[id^='ex-']").forEach((card) => {
      const id = card.id.slice(3);
      const keys = CARD_KEYS[`${course}:${id}`];
      if (!keys) return;
      const subs = card.querySelectorAll(".sub-item");
      if (subs.length) {
        subs.forEach((sub) => {
          const key = `${course}:${sub.id.slice(4)}`;
          const foot = sub.querySelector(".sub-foot");
          const resp = sub.querySelector(":scope > .resposta") || foot;
          if (foot && PLAN_KEYS.has(key)) attach(foot, key, resp);
        });
      } else {
        const foot = card.querySelector(":scope > .card-foot");
        const resp = card.querySelector(":scope > .resposta") || foot;
        if (foot) attach(foot, keys[0], resp);
      }
    });
  }
  function refreshCards() {
    document.querySelectorAll(".trk-ctrl").forEach((box) => {
      box.innerHTML = ctrlHTML(box.dataset.key);
      if (box._foot) mirrorReviewed(box._foot, box.dataset.key);
    });
  }

  /* ---------------- PAINEL ---------------- */
  let panel = null;
  const openStages = new Set();
  function ensurePanel() {
    if (panel) return;
    panel = document.createElement("section");
    panel.id = "trackerPanel";
    const nav = document.getElementById("indexNav");
    nav.parentNode.insertBefore(panel, nav);
    panel.addEventListener("click", (e) => {
      const chip = e.target.closest(".trk-chip");
      if (chip) return openFromPanel(chip.dataset.list, chip.dataset.course, chip.dataset.id);
      const hd = e.target.closest(".trk-stage-hd");
      if (hd) {
        const i = +hd.dataset.i;
        openStages.has(i) ? openStages.delete(i) : openStages.add(i);
        hd.parentElement.classList.toggle("open", openStages.has(i));
        hd.querySelector(".caret").textContent = openStages.has(i) ? "▾" : "▸";
      }
      if (e.target.id === "trkExport") exportBackup();
      if (e.target.id === "trkImport") importBackup();
    });
  }
  let panelScroll = 0;
  function openPanel() { ensurePanel(); renderPanel(); document.body.classList.add("trk-panel-open"); renderHeader(); renderNav(); window.scrollTo({ top: panelScroll, behavior: "instant" }); }
  function closePanel() { if (panelOpen()) panelScroll = window.scrollY; document.body.classList.remove("trk-panel-open"); renderHeader(); renderNav(); }
  function togglePanel() { panelOpen() ? closePanel() : openPanel(); }

  /* ---------------- BARRA DE NAVEGAÇÃO (etapa / lista de erradas) ---------------- */
  let navCtx = null;   // { label, list: [{course,id}], pos }
  let reverList = [];
  function listFor(listId) {
    if (listId === "rever") return { label: "Errei e posso rever", list: reverList.slice() };
    const et = PLAN.etapas[+String(listId).slice(1)];
    return et ? { label: et.nome, list: [...et.aquec.cards, ...et.main.cards].map((c) => ({ course: c.course, id: c.id })) } : null;
  }
  function openFromPanel(listId, course, id) {
    const ctx = listFor(listId);
    if (ctx) { ctx.pos = Math.max(0, ctx.list.findIndex((c) => c.course === course && c.id === id)); navCtx = ctx; }
    jumpTo(course, id);
  }
  function navGo(delta) {
    if (!navCtx) return;
    const pos = navCtx.pos + delta;
    if (pos < 0 || pos >= navCtx.list.length) return;
    navCtx.pos = pos;
    const c = navCtx.list[pos];
    jumpTo(c.course, c.id);
  }
  function renderNav() {
    let bar = document.getElementById("trkNav");
    const show = trkId && navCtx && !panelOpen();
    document.body.classList.toggle("trk-nav-on", !!show);
    if (!show) { if (bar) bar.remove(); return; }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "trkNav";
      document.body.appendChild(bar);
      bar.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-nav]");
        if (!b) return;
        const a = b.dataset.nav;
        if (a === "prev") navGo(-1);
        else if (a === "next") navGo(1);
        else if (a === "panel") openPanel();
        else if (a === "close") { navCtx = null; renderNav(); }
      });
    }
    const n = navCtx.list.length, i = navCtx.pos, c = navCtx.list[i];
    const keys = CARD_KEYS[`${c.course}:${c.id}`] || [];
    const st = chipClass(keys);
    bar.innerHTML = `
      <span class="trk-nav-lbl" title="${navCtx.label}">${navCtx.label}</span>
      <span class="trk-nav-pos"><b class="${st}">${c.id}</b> · ${i + 1} de ${n}</span>
      <button type="button" class="btn" data-nav="prev" ${i === 0 ? "disabled" : ""} title="Questão anterior">◀</button>
      <button type="button" class="btn primary" data-nav="next" ${i === n - 1 ? "disabled" : ""} title="Próxima questão">Próxima ▶</button>
      <button type="button" class="btn" data-nav="panel">📊 Painel</button>
      <button type="button" class="btn btn-subtle" data-nav="close" title="Fechar a barra">✕</button>`;
  }

  function jumpTo(course, id) {
    closePanel();
    if (courseNow() !== course) loadCourse(course);
    const card = document.getElementById("ex-" + id);
    if (!card) return;
    // só mexe nos filtros se o card estiver escondido por eles
    if (card.offsetParent === null) {
      document.getElementById("resetFilters").click();
      if (card.offsetParent === null) {
        const btn = document.querySelector(`.etapa-btn[data-etapa="${card.dataset.etapa}"]`);
        if (btn && !btn.classList.contains("active")) btn.click();
      }
    }
    setTimeout(() => {
      const y = card.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: "instant" });
      card.classList.add("trk-flash");
      setTimeout(() => card.classList.remove("trk-flash"), 1800);
    }, 60);
  }

  function stats() {
    const t = hoje();
    const done = [...PLAN_KEYS].filter(isDone);
    const total = PLAN_KEYS.size;
    const studyAll = ALL_DAYS.filter(isStudyDay);
    // meta acumulada até o fim do dia D
    const plannedThrough = (D) => PLAN.etapas.reduce((n, et) => n + et.total * et.dias.filter((d) => d <= D).length / et.dias.length, 0);
    const goalOf = (D) => { const et = PLAN.etapas.find((e) => e.dias.includes(D)); return et ? et.total / et.dias.length : 0; };
    const doneOn = {};
    done.forEach((k) => { const d = items[k].fd; if (d) doneOn[d] = (doneOn[d] || 0) + 1; });
    const restStudy = studyAll.filter((d) => d >= t);
    const restCorridos = t > PLAN.fim ? 0 : daysBetween(t < PLAN.inicio ? PLAN.inicio : t, PLAN.fim).length;
    return { t, done: done.length, total, plannedThrough, goalOf, doneOn, restStudy, restCorridos };
  }

  function chipClass(keys) {
    const st = keys.map((k) => (items[k] && items[k].s) || null);
    if (st.some((s) => s === "er")) return "er";
    if (st.every((s) => s === "ok")) return "ok";
    if (st.some((s) => s)) return "pa";
    return "";
  }
  function blockHTML(b, label, warm, listId) {
    const d = b.cards.reduce((n, c) => n + c.keys.filter(isDone).length, 0);
    const pct = b.total ? Math.round((d / b.total) * 100) : 0;
    const chips = b.cards.map((c) =>
      `<button type="button" class="trk-chip ${chipClass(c.keys)}" data-list="${listId}" data-course="${c.course}" data-id="${c.id}" title="Abrir ${c.id}">${c.id}${c.keys.length > 1 ? " ×" + c.keys.length : ""}</button>`).join("");
    return `<div class="trk-block ${warm ? "warm" : ""}">
      <div class="trk-block-row"><span class="lbl">${label}</span><div class="trk-bar"><div class="${d === b.total ? "full" : ""}" style="width:${pct}%"></div></div><span class="cnt">${d} de ${b.total}</span></div>
      <div class="trk-chips">${chips}</div></div>`;
  }

  function renderPanel() {
    if (!panel || !trkId) return;
    const S = stats();
    const t = S.t;
    const antes = t < PLAN.inicio, depois = t > PLAN.fim;
    const dayN = antes ? 0 : depois ? ALL_DAYS.length : ALL_DAYS.indexOf(t) + 1;
    const metaHoje = Math.round(S.plannedThrough(t));
    const faltamMeta = Math.max(0, metaHoje - S.done);
    const restantes = S.total - S.done;
    const ritmo = S.restStudy.length ? Math.ceil(restantes / S.restStudy.length) : restantes;

    // métricas
    let m1, m3cls = "", m3;
    if (antes) {
      const n = daysBetween(t, PLAN.inicio).length - 1;
      m1 = `<div class="trk-ml">O recesso começa em</div><div class="trk-mv">${n} dia${n === 1 ? "" : "s"}</div><div class="trk-ml">${ddmm(PLAN.inicio)} a ${ddmm(PLAN.fim)}</div>`;
    } else if (depois) {
      m1 = `<div class="trk-ml">Recesso</div><div class="trk-mv">encerrado</div><div class="trk-ml">${ddmm(PLAN.inicio)} a ${ddmm(PLAN.fim)}</div>`;
    } else {
      m1 = `<div class="trk-ml">Hoje é</div><div class="trk-mv">Dia ${dayN} de ${ALL_DAYS.length}</div><div class="trk-ml">do recesso (${ddmm(t)})</div>`;
    }
    if (antes) {
      m3cls = S.done > 0 ? "good" : "";
      m3 = `<div class="trk-ml">Adiantado antes do recesso</div><div class="trk-mv">${S.done} ${S.done === 1 ? "questão" : "questões"}</div><div class="trk-ml">as metas começam em ${ddmm(PLAN.inicio)}</div>`;
    } else {
      m3cls = faltamMeta > 0 ? "warn" : "good";
      const extra = S.done - metaHoje;
      m3 = `<div class="trk-ml">Meta até hoje</div><div class="trk-mv">${S.done} de ${metaHoje}</div><div class="trk-ml">${faltamMeta > 0 ? `faltam ${faltamMeta} para ficar em dia` : extra > 0 ? `em dia · adiantado em ${extra}` : "em dia"}</div>`;
    }
    const metrics = `
      <div class="trk-metrics">
        <div class="trk-m">${m1}</div>
        <div class="trk-m"><div class="trk-ml">Dias de estudo que restam</div><div class="trk-mv">${S.restStudy.length} <small>(${S.restCorridos} corridos)</small></div><div class="trk-ml">${antes ? `do recesso, seg a sex, de ${ddmm(PLAN.inicio)} a ${ddmm(PLAN.fim)}` : `seg a sex, até ${ddmm(PLAN.fim)}`}</div></div>
        <div class="trk-m ${m3cls}">${m3}</div>
        <div class="trk-m"><div class="trk-ml">Ritmo necessário</div><div class="trk-mv">${restantes === 0 ? "concluído 🎉" : depois ? "—" : `${ritmo} por dia`}</div><div class="trk-ml">${restantes === 0 ? `${S.total} de ${S.total} questões` : depois ? `ficaram ${restantes} sem fazer` : `para fechar até ${ddmm(PLAN.fim)}`}</div></div>
      </div>`;

    // linha do tempo
    const usedPct = Math.round((dayN / ALL_DAYS.length) * 100);
    const donePct = Math.round((S.done / S.total) * 100);
    const days = VIEW_DAYS.map((d) => {
      const sep = d === PLAN.inicio ? `<span class="trk-sep" title="início do recesso">recesso →</span>` : "";
      let cls = "";
      if (d < PLAN.inicio) {                       // antes do recesso: sem meta
        const n = S.doneOn[d] || 0;
        cls = !isStudyDay(d) && !n ? "off" : n ? "pre" : "";
        if (d === t) cls += " today";
        return `<div class="trk-day ${cls}" title="${ddmm(d)}: ${n} feitas · antes do recesso, sem meta">${+d.slice(8)}</div>`;
      }
      if (!isStudyDay(d)) cls = (S.doneOn[d] || 0) > 0 ? "pre" : "off";   // dia livre: azul se estudou
      else if (d < t) { const n = S.doneOn[d] || 0; cls = n === 0 ? "miss" : n >= Math.round(S.goalOf(d)) ? "ok" : "low"; }
      else if (d === t) { const n = S.doneOn[d] || 0; cls = n === 0 ? "" : n >= Math.round(S.goalOf(d)) ? "ok" : "low"; }
      if (d === t) cls += " today";
      const tip = isStudyDay(d) ? `${ddmm(d)}: ${S.doneOn[d] || 0} feitas · meta do dia ${Math.round(S.goalOf(d))}` : `${ddmm(d)}: livre · ${S.doneOn[d] || 0} feitas (sem meta)`;
      return `${sep}<div class="trk-day ${cls}" title="${tip}">${+d.slice(8)}</div>`;
    }).join("");
    const extraAntes = antes ? ` Os dias antes de ${ddmm(PLAN.inicio)} não têm meta: o que você fizer neles adianta o plano.${S.done ? ` Você já adiantou ${S.done}.` : ""}` : "";
    const timeline = `
      <div class="trk-card">
        <div class="trk-h">Seus dias de estudo</div>
        <div class="trk-sub">Cada quadrado é um dia. ${antes ? "O recesso ainda não começou." : `Você usou ${usedPct}% do tempo e resolveu ${donePct}% das questões (${S.done} de ${S.total}).`}${extraAntes}</div>
        <div class="trk-days">${days}</div>
        <div class="trk-legend">
          <span><span class="sw" style="background:var(--accent);border-color:transparent"></span>estudou num dia sem meta</span>
          <span><span class="sw" style="background:var(--trk-ok-solid);border-color:transparent"></span>bateu a meta do dia</span>
          <span><span class="sw" style="background:var(--trk-wa-solid);border-color:transparent"></span>estudou, abaixo da meta</span>
          <span><span class="sw" style="background:var(--trk-er-bg);border-color:transparent"></span>não estudou</span>
          <span><span class="sw" style="background:var(--trk-neutral);border-color:transparent"></span>fim de semana ou feriado</span>
          <span><span class="sw" style="outline:2px solid var(--accent);border-color:transparent"></span>hoje</span>
        </div>
      </div>`;

    // etapas
    const etapaAtual = PLAN.etapas.findIndex((et) => t >= et.ini && t <= et.fim);
    const proxima = etapaAtual >= 0 ? etapaAtual : PLAN.etapas.findIndex((et) => et.ini > t);
    if (!openStages.size && !renderPanel.inited) { openStages.add(proxima >= 0 ? proxima : 0); renderPanel.inited = true; }
    const stages = PLAN.etapas.map((et, i) => {
      const d = [...et.aquec.cards, ...et.main.cards].reduce((n, c) => n + c.keys.filter(isDone).length, 0);
      let tag = "";
      if (d === et.total) tag = `<span class="tag ok">· concluída</span>`;
      else if (t > et.fim) tag = `<span class="tag wa">· ${et.total - d} ficaram para trás</span>`;
      else if (i === etapaAtual) tag = `<span class="tag ac">· você está aqui</span>`;
      else if (antes && i === 0) tag = `<span class="tag ac">· começa em ${ddmm(et.ini)}</span>`;
      const open = openStages.has(i);
      return `<div class="trk-stage ${open ? "open" : ""} ${i === etapaAtual ? "current" : ""}">
        <div class="trk-stage-hd" data-i="${i}"><span class="caret">${open ? "▾" : "▸"}</span><span class="dates">${ddmm(et.ini)}–${ddmm(et.fim)}</span><span class="name">${et.nome}</span>${tag}</div>
        ${blockHTML(et.aquec, et.aquec.label, true, "s" + i)}
        ${blockHTML(et.main, "Cálculo 2", false, "s" + i)}
      </div>`;
    }).join("");
    const etapas = `
      <div class="trk-card">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap">
          <div class="trk-h">Etapas do plano</div>
          <div class="trk-legend"><span class="trk-chip ok" style="cursor:default">acertei</span><span class="trk-chip er" style="cursor:default">errei</span><span class="trk-chip pa" style="cursor:default">em andamento</span><span class="trk-chip" style="cursor:default">não feita</span><span>×3 = questão com 3 itens</span></div>
        </div>
        <div class="trk-sub">Cada etapa começa pelo aquecimento e depois segue para Cálculo 2. Clique numa etapa para ver as questões; clique numa questão para abri-la no site.</div>
        ${stages}
      </div>`;

    // assuntos
    const all = PLAN.etapas.flatMap((et) => [...et.aquec.cards, ...et.main.cards]);
    const topics = PLAN.assuntos.map((a) => {
      const keys = all.filter((c) => (a.test ? a.test(c.course) : c.course === "calc2" && a.pre.includes(c.id.replace(/-\d+$/, "")))).flatMap((c) => c.keys);
      const d = keys.filter(isDone).length;
      const allOk = keys.length && keys.every((k) => items[k] && items[k].s === "ok");
      const cls = allOk ? "ok" : d > 0 ? "and" : "no";
      const ic = { ok: "✔", and: "●", no: "○" }[cls];
      return `<div class="trk-topic ${cls}"><span>${ic} ${a.nome}</span><span>${d} de ${keys.length}</span></div>`;
    }).join("");
    const assuntos = `
      <div class="trk-card">
        <div class="trk-h">Assuntos</div>
        <div class="trk-sub">Quanto você já resolveu de cada assunto, independente da etapa.</div>
        <div class="trk-topics">${topics}</div>
        <div class="trk-legend" style="margin-top:10px">
          <span style="color:var(--trk-ok)">✔ dominado (tudo certo)</span>
          <span style="color:var(--trk-wa)">● começado</span>
          <span>○ não visto</span>
        </div>
      </div>`;

    // errei e posso rever (sem obrigação: só um lembrete)
    const erradas = all.filter((c) => c.keys.some((k) => items[k] && items[k].s === "er"));
    reverList = erradas.map((c) => ({ course: c.course, id: c.id }));
    const nErr = erradas.reduce((n, c) => n + c.keys.filter((k) => items[k] && items[k].s === "er").length, 0);
    const errChips = erradas.map((c) => {
      const ks = c.keys.filter((k) => items[k] && items[k].s === "er");
      const quais = c.keys.length > 1 ? " · " + ks.map((k) => k.split("-").pop().toLowerCase() + ")").join(" ") : "";
      return `<button type="button" class="trk-chip er" data-list="rever" data-course="${c.course}" data-id="${c.id}" title="Abrir ${c.id}">${c.id}${quais}</button>`;
    }).join("");
    const rever = `
      <div class="trk-card">
        <div class="trk-h">Errei e posso rever ${nErr ? `<span class="trk-count">${nErr}</span>` : ""}</div>
        <div class="trk-sub">${nErr ? "Sem obrigação: é só um lembrete. Quando refizer e acertar, troque para “acertei” no card e ela sai daqui." : "Nenhuma questão marcada como errada."}</div>
        ${nErr ? `<div class="trk-chips" style="display:flex">${errChips}</div>` : ""}
      </div>`;

    panel.innerHTML = `
      <div class="trk-top">
        <div><div class="trk-title">${PLAN.titulo}</div><div class="trk-subtitle">Progresso salvo na nuvem · mesma palavra-chave em qualquer aparelho</div></div>
      </div>
      ${metrics}${timeline}${etapas}${assuntos}${rever}
      <div class="trk-foot-actions">
        <button class="btn btn-subtle" id="trkImport" type="button">Importar backup</button>
        <button class="btn btn-subtle" id="trkExport" type="button">Exportar backup</button>
      </div>`;
  }

  function refreshAll() { refreshCards(); if (panelOpen()) renderPanel(); renderNav(); }

  /* ---------------- BACKUP ---------------- */
  function exportBackup() {
    const blob = new Blob([JSON.stringify({ app: "lista-de-calculo-recesso", v: 1, exportado: new Date().toISOString(), items }, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `progresso-recesso-${hoje()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function importBackup() {
    const inp = document.createElement("input");
    inp.type = "file"; inp.accept = "application/json,.json";
    inp.onchange = async () => {
      try {
        const j = JSON.parse(await inp.files[0].text());
        if (!j || typeof j.items !== "object") throw new Error();
        items = merge(items, j.items);
        saveLocal(); scheduleSave(); refreshAll();
        alert("Backup importado.");
      } catch (e) { alert("Arquivo de backup inválido."); }
    };
    inp.click();
  }

  /* ---------------- INTEGRAÇÃO ---------------- */
  window.Tracker = {
    onContentBuilt() { decorate(); },
    _debug: { PLAN, get items() { return items; }, stats: () => stats() },
  };

  /* ---------------- ATUALIZAÇÃO AUTOMÁTICA ----------------
     Ao mudar o site, atualize SITE_VERSION aqui E o "v" de version.json (o mesmo valor).
     Um aparelho com a página antiga em cache vê a diferença e recarrega a versão nova. */
  const SITE_VERSION = "2026-12-25-1";
  async function checkVersion() {
    try {
      const r = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) return;
      const v = (await r.json()).v;
      if (!v || v === SITE_VERSION) return;
      if (sessionStorage.getItem("trk_reload_for") === v) return;   // evita recarregar em loop
      sessionStorage.setItem("trk_reload_for", v);
      if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; await flush(); } // não perde marcações
      const q = new URLSearchParams(location.search);
      q.set("v", v);                                                 // endereço novo = sem cache
      location.replace(location.pathname + "?" + q.toString() + location.hash);
    } catch (e) {}
  }

  function init() {
    checkVersion();
    buildPlanIndex();
    let saved = localStorage.getItem(LS_ID);
    if (saved && PROTEGIDAS.has(saved)) {           // sessão antiga sem senha: sai e pede login de novo
      try { localStorage.removeItem(LS_ID); } catch (e) {}
      saved = null;
    }
    if (saved && /^[0-9a-f]{64}$/.test(saved)) {
      trkId = saved;
      items = loadLocal(saved);
      document.body.classList.add("trk-on");
      setSync("idle");
      decorate();
      pull();
    } else {
      renderHeader();
    }
    window.addEventListener("online", () => { if (trkId) pull(); });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") return;
      checkVersion();
      if (trkId) pull();
    });
  }
  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", init);
  else init();
})();
