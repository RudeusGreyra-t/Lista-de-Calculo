window.COURSES_DATA = window.COURSES_DATA || {};

/* ======================= HELPERS ======================= */
// LaTeX sem dobrar barras. Só dentro das fórmulas: vírgula decimal sem espaço extra e \RS = "R$ "
function MF_T(strings) {
  return strings.raw[0].replace(/\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$/g, (tex) =>
    tex.replace(/(\d),(\d)/g, "$1{,}$2").replace(/\\RS/g, () => "\\text{R\\$ }")
  ).replace(/\$\$[\s\S]*?\$\$/g, (eq) => `<div class="mf-eq">${eq}</div>`);
}

// Mesmo padrão das outras matérias: resultado em destaque + passo a passo recolhível
function MF_res(final, passos) {
  return `<div style="font-size: 1.1em; font-weight: bold; text-align: center;">${final}</div>
  <details style="margin-top: 15px; cursor: pointer; color: #64748b;">
    <summary><b>Ver resolução passo a passo</b></summary>
    <div style="margin-top: 10px; padding-left: 15px; border-left: 3px solid #cbd5e1; color: var(--text-color);">
      ${passos}
    </div>
    <div style="text-align: right; margin-top: 15px;">
      <button type="button" class="close-details-btn" style="background: transparent; border: none; color: #3b82f6; cursor: pointer; font-weight: bold; padding: 5px 0;">▴ Ocultar passo a passo</button>
    </div>
  </details>`;
}
const MF_EXTRA = `<i>Os slides só fazem a pergunta; esta resolução foi elaborada para o site.</i><br><br>`;

window.COURSES_DATA["matfin"] = {
  name: "Matemática Financeira",
  icon: "💰",
  periodo: 2,
  defaultEtapa: "P1",
  originConfig: {
    "Slides": { sequential: true }
  },
  sections: [
    { id: "juros_simples", title: "Juros Simples", etapa: "P1" },
    { id: "desconto_simples", title: "Desconto Simples", etapa: "P1" },
    { id: "juros_compostos", title: "Juros Compostos", etapa: "P1" },
    { id: "taxas_equivalentes", title: "Taxas Equivalentes", etapa: "P1" },
    { id: "inflacao", title: "Inflação", etapa: "P1" }
  ],
  topics: [

/* ======================= JUROS SIMPLES ======================= */
{materia:"Juros Simples", subtopico:"Capital, juro, taxa e montante", secId:"juros_simples", exercicios:[
  {id:"JS-001", numero:1, ref:"Aula 2 · Ex. 2.2.1", origem:"Slides", dificuldade:"Fácil", relevancia:"Média",
   enunciado:MF_T`Uma pessoa aplica R$ 4.500,00 durante um mês, à taxa de juros de 2,5% ao mês. Determine o valor dos juros produzidos pela aplicação.`,
   resposta:MF_res(MF_T`\( J = \RS 112,50 \)`,
     MF_T`Taxa em decimal: \( i = \frac{2,5}{100} = 0,025 \).<br>
      Em um único período, \( J = Ci \):
      $$ J = 4.500 \times 0,025 = 112,50 $$`)},

  {id:"JS-002", numero:2, ref:"Aula 2 · Ex. 2.2.2", origem:"Slides", dificuldade:"Fácil", relevancia:"Média",
   enunciado:MF_T`Uma aplicação inicial de R$ 2.500,00 produziu R$ 250,00 de juros ao final de um mês. Determine a taxa de juros mensal e o valor total da aplicação ao final do mês.`,
   resposta:MF_res(MF_T`\( i = 10\% \) a.m. &nbsp;e&nbsp; \( M = \RS 2.750,00 \)`,
     MF_T`Taxa = juros divididos pelo capital:
      $$ i = \frac{J}{C} = \frac{250}{2.500} = 0,10 = 10\% \text{ a.m.} $$
      Montante = capital + juros:
      $$ M = C + J = 2.500 + 250 = 2.750 $$`)},

  {id:"JS-003", numero:3, ref:"Aula 2 · Ex. 2.2.3", origem:"Slides", dificuldade:"Fácil", relevancia:"Média",
   enunciado:MF_T`Uma aplicação inicial de R$ 3.800,00 produziu R$ 114,00 de juros ao final de um mês. Determine a taxa de juros mensal e o valor total dessa aplicação.`,
   resposta:MF_res(MF_T`\( i = 3\% \) a.m. &nbsp;e&nbsp; \( M = \RS 3.914,00 \)`,
     MF_T`$$ i = \frac{J}{C} = \frac{114}{3.800} = 0,03 = 3\% \text{ a.m.} $$
      $$ M = C + J = 3.800 + 114 = 3.914 $$`)},
]},

{materia:"Juros Simples", subtopico:"Juros e montante em vários períodos", secId:"juros_simples", exercicios:[
  {id:"JS-004", numero:4, ref:"Aula 3 · Ex. 3.1.1", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Calcule os juros simples de um empréstimo de R$ 8.000,00, à taxa de 3% a.m., durante 4 meses.`,
   resposta:MF_res(MF_T`\( J = \RS 960,00 \)`,
     MF_T`Dados: \( C = 8.000 \), \( i = 0,03 \) a.m., \( t = 4 \) meses (taxa e prazo já na mesma unidade).
      $$ J = Cit = 8.000 \cdot 0,03 \cdot 4 = 960 $$`)},

  {id:"JS-005", numero:5, ref:"Aula 3 · Ex. 3.1.2", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Determine o montante obtido ao final de 5 meses de uma aplicação de R$ 6.000,00, à taxa de juros simples de 4% a.m.`,
   resposta:MF_res(MF_T`\( M = \RS 7.200,00 \)`,
     MF_T`Dados: \( C = 6.000 \), \( i = 0,04 \) a.m., \( t = 5 \) meses.
      $$ M = C(1 + it) = 6.000(1 + 0,04 \cdot 5) $$
      $$ M = 6.000 \cdot 1,20 = 7.200 $$`)},

  {id:"JS-006", numero:6, ref:"Aula 3 · Ex. 3.1.3", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Uma aplicação de R$ 12.000,00 gerou o montante de R$ 15.600,00 ao final de 2 anos, em juros simples. Determine a taxa mensal.`,
   resposta:MF_res(MF_T`\( i = 1,25\% \) a.m.`,
     MF_T`A taxa pedida é mensal, então o prazo vai para meses: \( t = 2 \) anos \( = 24 \) meses.<br>
      Juros:
      $$ J = M - C = 15.600 - 12.000 = 3.600 $$
      Isolando \( i \) em \( J = Cit \):
      $$ i = \frac{J}{Ct} = \frac{3.600}{12.000 \cdot 24} = 0,0125 = 1,25\% \text{ a.m.} $$`)},
]},

{materia:"Juros Simples", subtopico:"Imposto de renda e compra a prazo", secId:"juros_simples", exercicios:[
  {id:"JS-007", numero:7, ref:"Aula 3 · Ex. 3.1.4", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Uma aplicação dura 5 meses, em juros simples de 22% a.a., com imposto de 20% sobre os juros no resgate.`,
   itens:[
     {id:"A", enunciado:MF_T`a) Determine o montante líquido de R$ 8.000,00.`,
      resposta:MF_res(MF_T`\( M_\ell = \RS 8.586,67 \)`,
        MF_T`A taxa é anual, então \( t = \frac{5}{12} \) ano.<br>
         Juros brutos:
         $$ J = 8.000 \cdot 0,22 \cdot \frac{5}{12} \approx 733,33 $$
         O imposto leva 20% dos juros, logo sobram 80% deles:
         $$ M_\ell = C + 0,8J = 8.000 + 0,8 \cdot 733,33 \approx 8.586,67 $$`)},
     {id:"B", enunciado:MF_T`b) Qual capital produz R$ 9.500,00 líquidos?`,
      resposta:MF_res(MF_T`\( C = \RS 8.850,93 \)`,
        MF_T`Montante líquido em função do capital:
         $$ M_\ell = C\left[1 + 0,8 \cdot 0,22 \cdot \frac{5}{12}\right] = C \cdot 1,073333\ldots $$
         Fazendo \( M_\ell = 9.500 \):
         $$ C = \frac{9.500}{1,073333\ldots} \approx 8.850,93 $$`)}
   ]},

  {id:"JS-008", numero:8, ref:"Aula 3 · Ex. 3.1.5", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Um artigo custa R$ 700,00 à vista. A compra a prazo exige entrada de 20% e pagamento do restante após 45 dias, com juros simples de 8% a.m. Encontre a parcela e o total a prazo.`,
   resposta:MF_res(MF_T`Parcela: \( \RS 627,20 \) &nbsp;e&nbsp; total: \( \RS 767,20 \)`,
     MF_T`<b>1) Entrada e valor financiado:</b>
      $$ E = 0,20 \cdot 700 = 140 \qquad C = 700 - 140 = 560 $$
      <b>2) Prazo em meses:</b> \( t = \frac{45}{30} = 1,5 \) mês.<br><br>
      <b>3) Parcela</b> (os juros incidem só sobre o valor financiado):
      $$ J = 560 \cdot 0,08 \cdot 1,5 = 67,20 $$
      $$ M = 560 + 67,20 = 627,20 $$
      <b>4) Total a prazo</b> = entrada + parcela:
      $$ 140 + 627,20 = 767,20 $$`)},
]},

{materia:"Juros Simples", subtopico:"Taxas proporcionais", secId:"juros_simples", exercicios:[
  {id:"JS-009", numero:9, ref:"Aula 3 · Ex. 3.2.1", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Um banco oferece uma linha de crédito com juros simples de 2% ao mês. Qual é a taxa proporcional trimestral?`,
   resposta:MF_res(MF_T`\( i_t = 6\% \) ao trimestre`,
     MF_T`Um trimestre tem 3 meses e, em juros simples, basta multiplicar:
      $$ i_t = 3 \, i_m = 3 \cdot 2\% = 6\% $$`)},

  {id:"JS-010", numero:10, ref:"Aula 3 · Ex. 3.2.2", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Calcule o montante de R$ 5.000,00 durante 6 meses em juros simples, usando separadamente as taxas proporcionais de 20% a.a. e 5% a.t.`,
   resposta:MF_res(MF_T`\( M_a = M_t = \RS 5.500,00 \)`,
     MF_T`<b>Pela taxa anual</b>, \( t = \frac{6}{12} \) ano:
      $$ M_a = 5.000\left(1 + 0,20 \cdot \frac{6}{12}\right) = 5.500 $$
      <b>Pela taxa trimestral</b>, \( t = 2 \) trimestres:
      $$ M_t = 5.000(1 + 0,05 \cdot 2) = 5.500 $$
      Deu igual porque, no regime simples, taxas proporcionais são equivalentes.`)},
]},

{materia:"Juros Simples", subtopico:"Valor presente e valor futuro", secId:"juros_simples", exercicios:[
  {id:"JS-011", numero:11, ref:"Aula 3 · Ex. 3.3.1", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Uma dívida de R$ 25.000,00 vencerá daqui a 5 anos. Quanto aplicar hoje a juros simples de 1,2% a.m. para ter o valor integral no vencimento?`,
   resposta:MF_res(MF_T`\( V = \RS 14.534,88 \)`,
     MF_T`A taxa é mensal: \( n = 5 \cdot 12 = 60 \) meses.<br>
      De \( N = V(1 + in) \), isolando \( V \):
      $$ V = \frac{N}{1 + in} = \frac{25.000}{1 + 0,012 \cdot 60} = \frac{25.000}{1,72} \approx 14.534,88 $$`)},

  {id:"JS-012", numero:12, ref:"Aula 3 · Ex. 3.3.2", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Qual valor deve ser aplicado hoje para produzir R$ 10.500,00 daqui a 2 anos e 6 meses, sob juros simples de 13,5% a.a.?`,
   resposta:MF_res(MF_T`\( V = \RS 7.850,47 \)`,
     MF_T`A taxa é anual: \( n = 2,5 \) anos.
      $$ V = \frac{N}{1 + in} = \frac{10.500}{1 + 0,135 \cdot 2,5} = \frac{10.500}{1,3375} \approx 7.850,47 $$`)},
]},

/* ======================= DESCONTO SIMPLES ======================= */
{materia:"Desconto Simples", subtopico:"Desconto comercial (por fora)", secId:"desconto_simples", exercicios:[
  {id:"DS-001", numero:13, ref:"Aula 4 · Ex. 4.0.1", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Um banco desconta uma nota promissória com valor nominal de R$ 10.000,00, prazo de 45 dias e taxa de desconto de 6% a.m. Calcule o desconto, o valor líquido recebido e a taxa efetiva mensal simples.`,
   resposta:MF_res(MF_T`\( D = \RS 900,00 \); &nbsp; \( V = \RS 9.100,00 \); &nbsp; \( i_e \approx 6,5934\% \) a.m.`,
     MF_T`Prazo em meses: \( n = \frac{45}{30} = 1,5 \).<br><br>
      <b>1) Desconto</b> (calculado sobre o valor nominal):
      $$ D = Ndn = 10.000 \cdot 0,06 \cdot 1,5 = 900 $$
      <b>2) Valor líquido:</b>
      $$ V = N - D = 10.000 - 900 = 9.100 $$
      <b>3) Taxa efetiva:</b> é a taxa de juros que leva os 9.100 recebidos aos 10.000 pagos.
      $$ N = V(1 + i_e n) \implies i_e = \frac{N/V - 1}{n} $$
      $$ i_e = \frac{10.000/9.100 - 1}{1,5} \approx 0,065934 $$`)},

  {id:"DS-002", numero:14, ref:"Aula 4 · Para pensar", origem:"Slides", dificuldade:"Difícil", relevancia:"Baixa",
   enunciado:MF_T`No desconto comercial simples, o valor líquido após \( n \) períodos é \( V_d(n) = N(1 - dn) \). Exemplo dos slides: \( N = 10.000 \) e \( d = 10\% \) a.m.`,
   itens:[
     {id:"A", enunciado:MF_T`a) Dados os valores de \( N \), \( d \) e considerando \( n \in \mathbb{N} \), qual é o valor máximo de \( n \) que garante \( V_d(n) > 0 \)?`,
      resposta:MF_res(MF_T`O maior inteiro \( n \) menor que \( \frac{1}{d} \). No exemplo, \( n = 9 \) meses.`,
        MF_EXTRA + MF_T`Como \( N > 0 \), o sinal depende só do parêntese:
         $$ N(1 - dn) > 0 \iff 1 - dn > 0 \iff n < \frac{1}{d} $$
         No exemplo, \( \frac{1}{d} = \frac{1}{0,10} = 10 \), então \( n < 10 \). O maior inteiro é \( n = 9 \), com
         $$ V_d(9) = 10.000(1 - 0,9) = 1.000 $$
         Em \( n = 10 \) o valor líquido já é zero.`)},
     {id:"B", enunciado:MF_T`b) Como generalizar essa relação para quaisquer valores de \( N \), \( V_d \), \( d \) e \( n \) estritamente positivos?`,
      resposta:MF_res(MF_T`\( n = \frac{1}{d}\left(1 - \frac{V_d}{N}\right) \), &nbsp;e sempre \( dn < 1 \)`,
        MF_EXTRA + MF_T`Isolando \( n \) em \( V_d = N(1 - dn) \):
         $$ \frac{V_d}{N} = 1 - dn \implies n = \frac{1}{d}\left(1 - \frac{V_d}{N}\right) $$
         Como \( V_d > 0 \), o parêntese é menor que 1. Logo \( n < \frac{1}{d} \), ou seja, \( dn < 1 \).<br><br>
         O limite de prazo depende <b>só da taxa</b> \( d \), não do valor nominal \( N \).`)}
   ]},

  {id:"DS-003", numero:15, ref:"Aula 4 · Ex. 4.1.1", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Uma nota promissória de valor nominal R$ 8.500,00 foi descontada comercialmente 5 meses antes do vencimento, à taxa de 2,8% a.m. Determine o desconto comercial e o valor líquido.`,
   resposta:MF_res(MF_T`\( D_c = \RS 1.190,00 \) &nbsp;e&nbsp; \( V_d = \RS 7.310,00 \)`,
     MF_T`Dados: \( N = 8.500 \), \( d = 0,028 \) a.m., \( n = 5 \) meses.
      $$ D_c = Ndn = 8.500 \cdot 0,028 \cdot 5 = 1.190 $$
      $$ V_d = N - D_c = 8.500 - 1.190 = 7.310 $$`)},

  {id:"DS-004", numero:16, ref:"Aula 4 · Ex. 4.1.2", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Uma duplicata nominal de R$ 24.000,00 foi descontada comercialmente 9 meses antes do vencimento, a 18% a.a. Calcule o desconto e o valor líquido.`,
   resposta:MF_res(MF_T`\( D_c = \RS 3.240,00 \) &nbsp;e&nbsp; \( V_d = \RS 20.760,00 \)`,
     MF_T`A taxa é anual, então \( n = \frac{9}{12} \) ano.
      $$ D_c = Ndn = 24.000 \cdot 0,18 \cdot \frac{9}{12} = 3.240 $$
      $$ V_d = N - D_c = 24.000 - 3.240 = 20.760 $$`)},
]},

{materia:"Desconto Simples", subtopico:"Taxa de desconto e taxa efetiva", secId:"desconto_simples", exercicios:[
  {id:"DS-005", numero:17, ref:"Aula 4 · Ex. 4.2", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Mostre que, no desconto comercial simples, a taxa de desconto \( d \) e a taxa efetiva de juros simples \( i \), no mesmo período-base, satisfazem $$ d = \frac{i}{1 + ni} $$`,
   resposta:MF_res(MF_T`\( i = \frac{d}{1 - dn} \iff d = \frac{i}{1 + in} \)`,
     MF_T`Partimos de duas relações: \( V_d = N(1 - dn) \) e \( N = V_d(1 + in) \).<br>
      Substituindo a primeira na segunda:
      $$ N = N(1 - dn)(1 + in) $$
      Dividindo por \( N \) e expandindo:
      $$ 1 = 1 + in - dn - idn^2 $$
      Cancelando o 1 e dividindo tudo por \( n \):
      $$ 0 = i - d - idn $$
      <b>Isolando \( d \):</b>
      $$ d + idn = i \implies d(1 + in) = i \implies d = \frac{i}{1 + in} $$
      <b>Isolando \( i \):</b>
      $$ i(1 - dn) = d \implies i = \frac{d}{1 - dn} $$`)},
]},

{materia:"Desconto Simples", subtopico:"Desconto racional (por dentro)", secId:"desconto_simples", exercicios:[
  {id:"DS-006", numero:18, ref:"Aula 4 · Ex. 4.3.1", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Uma duplicata de valor nominal R$ 18.500,00, vencível em 9 meses, sofreu desconto racional simples de R$ 1.350,00.`,
   itens:[
     {id:"A", enunciado:MF_T`a) Determine a taxa efetiva mensal.`,
      resposta:MF_res(MF_T`\( i \approx 0,8746\% \) a.m.`,
        MF_T`Valor atual:
         $$ V_p = N - D_r = 18.500 - 1.350 = 17.150 $$
         Isolando \( i \) em \( N = V_p(1 + in) \):
         $$ i = \frac{N/V_p - 1}{n} = \frac{18.500/17.150 - 1}{9} \approx 0,008746 $$`)},
     {id:"B", enunciado:MF_T`b) (Extra) Determine a taxa comercial que produz o mesmo desconto.`,
      resposta:MF_res(MF_T`\( d \approx 0,8108\% \) a.m.`,
        MF_EXTRA + MF_T`No desconto comercial, \( D_c = Ndn \). Queremos \( D_c = 1.350 \):
         $$ d = \frac{D_c}{Nn} = \frac{1.350}{18.500 \cdot 9} \approx 0,008108 $$
         <b>Conferindo</b> pela relação entre as taxas:
         $$ d = \frac{i}{1 + in} = \frac{0,008746}{1 + 0,008746 \cdot 9} \approx 0,008108 $$`)}
   ]},

  {id:"DS-007", numero:19, ref:"Aula 4 · Ex. 4.3.2", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Calcule o desconto racional simples de um título de valor nominal R$ 15.000,00, com vencimento em 90 dias, sendo a taxa efetiva de 1,8% a.m.`,
   resposta:MF_res(MF_T`\( D_r \approx \RS 768,50 \)`,
     MF_T`Prazo em meses: \( n = \frac{90}{30} = 3 \).<br>
      Valor atual:
      $$ V_p = \frac{N}{1 + in} = \frac{15.000}{1 + 0,018 \cdot 3} = \frac{15.000}{1,054} \approx 14.231,50 $$
      Desconto:
      $$ D_r = N - V_p \approx 15.000 - 14.231,50 = 768,50 $$`)},
]},

/* ======================= JUROS COMPOSTOS ======================= */
{materia:"Juros Compostos", subtopico:"Montante, valor presente, taxa e prazo", secId:"juros_compostos", exercicios:[
  {id:"JC-001", numero:20, ref:"Aula 5 · Ex. 5.1.1", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Um investidor aplicou R$ 35.000,00 durante 10 meses, à taxa de 4,5% ao mês, sob juros compostos. Determine o montante final.`,
   resposta:MF_res(MF_T`\( M \approx \RS 54.353,93 \)`,
     MF_T`Dados: \( C = 35.000 \), \( i = 0,045 \) a.m., \( n = 10 \) meses.
      $$ M = C(1 + i)^n = 35.000 \cdot (1,045)^{10} \approx 54.353,93 $$`)},

  {id:"JC-002", numero:21, ref:"Aula 5 · Ex. 5.1.2", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Quanto deve ser aplicado hoje para produzir R$ 180.000,00 daqui a 3 anos, à taxa de 1,8% ao mês, no regime composto?`,
   resposta:MF_res(MF_T`\( V_p \approx \RS 94.700,55 \)`,
     MF_T`A taxa é mensal: \( n = 3 \cdot 12 = 36 \) meses.<br>
      De \( M = V_p(1 + i)^n \), isolando \( V_p \):
      $$ V_p = \frac{M}{(1 + i)^n} = \frac{180.000}{(1,018)^{36}} \approx 94.700,55 $$`)},

  {id:"JC-003", numero:22, ref:"Aula 5 · Ex. 5.1.3", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Uma aplicação de R$ 45.000,00 resultou no montante de R$ 63.818,17 após 9 meses. Determine a taxa mensal de rentabilidade composta.`,
   resposta:MF_res(MF_T`\( i \approx 3,9583\% \) a.m.`,
     MF_T`$$ 63.818,17 = 45.000(1 + i)^9 \implies (1 + i)^9 = \frac{63.818,17}{45.000} $$
      Para tirar o expoente 9, elevamos os dois lados a \( \frac{1}{9} \):
      $$ i = \left(\frac{63.818,17}{45.000}\right)^{1/9} - 1 \approx 0,039583 $$`)},

  {id:"JC-004", numero:23, ref:"Aula 5 · Ex. 5.1.4", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Determine o prazo para que R$ 80.000,00, a 4% a.m., produzam R$ 126.598,83 sob capitalização composta.`,
   resposta:MF_res(MF_T`\( n \approx 11,70 \) meses (12 meses completos para atingir ou superar o alvo)`,
     MF_T`$$ 126.598,83 = 80.000 \cdot (1,04)^n \implies (1,04)^n = \frac{126.598,83}{80.000} $$
      A incógnita está no expoente, então aplicamos \( \ln \) dos dois lados (o expoente desce multiplicando):
      $$ n \ln(1,04) = \ln\left(\frac{126.598,83}{80.000}\right) $$
      $$ n = \frac{\ln(126.598,83/80.000)}{\ln(1,04)} \approx 11,7029 $$`)},
]},

{materia:"Juros Compostos", subtopico:"Períodos fracionários", secId:"juros_compostos", exercicios:[
  {id:"JC-005", numero:24, ref:"Aula 5 · Ex. 5.3.1", origem:"Slides", dificuldade:"Médio", relevancia:"Média",
   enunciado:MF_T`Um investidor aplicou R$ 15.000,00 à taxa de 24% ao ano, durante 2 anos e 8 meses. Determine o montante pelas convenções exponencial e linear.`,
   resposta:MF_res(MF_T`\( M_{exp} \approx \RS 26.620,47 \) &nbsp;e&nbsp; \( M_{lin} = \RS 26.754,24 \)`,
     MF_T`Prazo em anos: \( 2 + \frac{8}{12} = 2 + \frac{2}{3} = \frac{8}{3} \). São 2 períodos inteiros e uma fração de \( \frac{2}{3} \).<br><br>
      <b>Exponencial</b> (juros compostos no prazo todo):
      $$ M_{exp} = 15.000 \cdot (1,24)^{8/3} \approx 26.620,47 $$
      <b>Linear</b> (compostos nos 2 anos inteiros, simples na fração):
      $$ M_{lin} = 15.000 \cdot (1,24)^2 \left(1 + 0,24 \cdot \frac{2}{3}\right) = 26.754,24 $$
      Na fração de período, a convenção linear sempre rende mais: \( M_{exp} < M_{lin} \).`)},
]},

{materia:"Juros Compostos", subtopico:"Taxas variáveis, acumulada e média", secId:"juros_compostos", exercicios:[
  {id:"JC-006", numero:29, ref:"Aula 5 · Ex. 5.5.1", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Um investidor aplicou R$ 20.000,00 durante 12 meses: 1,2% a.m. nos primeiros 5 meses; 0,9% a.m. nos 4 seguintes; e 1,5% a.m. nos últimos 3 meses. Determine o montante final.`,
   resposta:MF_res(MF_T`\( M \approx \RS 23.008,87 \)`,
     MF_T`Cada etapa multiplica o capital pelo seu próprio fator:
      $$ M = 20.000 \cdot (1,012)^5 \cdot (1,009)^4 \cdot (1,015)^3 $$
      $$ M \approx 20.000 \cdot 1,061457 \cdot 1,036489 \cdot 1,045678 \approx 23.008,87 $$
      Na calculadora, guarde os fatores sem arredondar no meio do caminho.`)},

  {id:"JC-007", numero:30, ref:"Aula 5 · Ex. 5.5.3", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Em quatro meses, um fundo apresentou rentabilidades sucessivas de 1,6%, 1,8%, 1,5% e 2,0%. Determine:`,
   itens:[
     {id:"A", enunciado:MF_T`a) A taxa acumulada.`,
      resposta:MF_res(MF_T`\( i_{ac} \approx 7,08\% \)`,
        MF_T`Multiplicamos os fatores (não se somam as taxas):
         $$ F = 1,016 \cdot 1,018 \cdot 1,015 \cdot 1,020 \approx 1,070798 $$
         $$ i_{ac} = F - 1 \approx 0,070798 $$`)},
     {id:"B", enunciado:MF_T`b) A taxa média mensal equivalente.`,
      resposta:MF_res(MF_T`\( i_{med} \approx 1,72\% \) a.m.`,
        MF_T`É a taxa constante que, em 4 meses, daria o mesmo fator \( F \approx 1,070798 \):
         $$ (1 + i_{med})^4 = F \implies i_{med} = F^{1/4} - 1 \approx 0,017248 $$`)}
   ]},
]},

/* ======================= TAXAS EQUIVALENTES ======================= */
{materia:"Taxas Equivalentes", subtopico:"Taxas efetivas equivalentes", secId:"taxas_equivalentes", exercicios:[
  {id:"TE-001", numero:25, ref:"Aula 5 · Ex. 5.4.3", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Determine a taxa anual efetiva equivalente a 2% ao mês, no regime composto.`,
   resposta:MF_res(MF_T`\( i_a \approx 26,82\% \) a.a.`,
     MF_T`Um ano tem 12 meses, e os fatores precisam coincidir:
      $$ 1 + i_a = (1 + 0,02)^{12} $$
      $$ i_a = (1,02)^{12} - 1 \approx 0,268242 $$
      Repare que a taxa proporcional seria 24%: em juros compostos, proporcional não é equivalente.`)},

  {id:"TE-002", numero:26, ref:"Aula 5 · Ex. 5.4.4", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Determine a taxa trimestral efetiva equivalente a uma taxa efetiva de 18% ao ano.`,
   resposta:MF_res(MF_T`\( i_t \approx 4,22\% \) ao trimestre`,
     MF_T`Um ano tem 4 trimestres:
      $$ (1 + i_t)^4 = 1,18 $$
      $$ i_t = (1,18)^{1/4} - 1 \approx 0,042247 $$
      É diferente da conversão proporcional, \( \frac{18\%}{4} = 4,5\% \).`)},
]},

{materia:"Taxas Equivalentes", subtopico:"Taxa nominal e taxa efetiva", secId:"taxas_equivalentes", exercicios:[
  {id:"TE-003", numero:27, ref:"Aula 5 · Ex. 5.4.5", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Calcule a taxa efetiva quadrimestral correspondente à taxa nominal de 60% ao ano, com capitalização mensal.`,
   resposta:MF_res(MF_T`\( i_q \approx 21,55\% \) ao quadrimestre`,
     MF_T`<b>1) Nominal → efetiva mensal.</b> A taxa nominal se divide pelo número de capitalizações:
      $$ i_m = \frac{0,60}{12} = 0,05 \text{ ao mês} $$
      <b>2) Mensal → quadrimestral</b> (4 meses), por equivalência:
      $$ 1 + i_q = (1,05)^4 \implies i_q = (1,05)^4 - 1 \approx 0,215506 $$`)},

  {id:"TE-004", numero:28, ref:"Aula 5 · Ex. 5.4.6", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Um investidor aplicou R$ 15.000,00 em CDB por 30 dias, à taxa nominal de 21% a.a., capitalizada mensalmente. Considere IR de 20% dos juros. Determine o montante bruto, o líquido e a taxa líquida.`,
   resposta:MF_res(MF_T`\( M = \RS 15.262,50 \); &nbsp; \( M_\ell = \RS 15.210,00 \); &nbsp; \( i_\ell = 1,40\% \) no mês`,
     MF_T`<b>1) Taxa efetiva do mês:</b> \( i_m = \frac{0,21}{12} = 0,0175 \), com \( n = 1 \) mês.<br><br>
      <b>2) Montante bruto:</b>
      $$ M = 15.000 \cdot 1,0175 = 15.262,50 $$
      <b>3) Imposto</b> (só sobre os juros):
      $$ J = 15.262,50 - 15.000 = 262,50 $$
      $$ IR = 0,20 \cdot 262,50 = 52,50 $$
      <b>4) Montante líquido e taxa líquida:</b>
      $$ M_\ell = 15.262,50 - 52,50 = 15.210 $$
      $$ i_\ell = \frac{M_\ell - C}{C} = \frac{210}{15.000} = 0,014 $$`)},
]},

/* ======================= INFLAÇÃO ======================= */
{materia:"Inflação", subtopico:"Taxa aparente e taxa real", secId:"inflacao", exercicios:[
  {id:"INF-001", numero:31, ref:"Aula 6 · Ex. 6.0.4", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Um capital de R$ 10.000,00 foi aplicado durante um período à taxa aparente de 12%. A inflação acumulada no mesmo período foi de 5%. Calcule o montante, o valor necessário para acompanhar a inflação e a taxa real da aplicação.`,
   resposta:MF_res(MF_T`\( M_1 = \RS 11.200,00 \); &nbsp; \( M_2 = \RS 10.500,00 \); &nbsp; \( i_r \approx 6,67\% \) no período`,
     MF_T`Notação: \( i \) = taxa aparente, \( j \) = inflação, \( i_r \) = taxa real.<br><br>
      <b>1) Montante da aplicação:</b>
      $$ M_1 = C(1 + i) = 10.000 \cdot 1,12 = 11.200 $$
      <b>2) Valor que só acompanha a inflação:</b>
      $$ M_2 = C(1 + j) = 10.000 \cdot 1,05 = 10.500 $$
      <b>3) Taxa real:</b>
      $$ i_r = \frac{1 + i}{1 + j} - 1 = \frac{1,12}{1,05} - 1 \approx 0,0667 $$
      Como \( M_1 > M_2 \), houve ganho real de poder de compra.`)},

  {id:"INF-002", numero:32, ref:"Aula 6 · Ex. 6.0.5", origem:"Slides", dificuldade:"Fácil", relevancia:"Alta",
   enunciado:MF_T`Um capital foi aplicado, por um ano, à taxa de juros de 18% a.a. No mesmo período, a inflação foi de 7%. Qual foi a taxa real de juros da aplicação?`,
   resposta:MF_res(MF_T`\( i_r \approx 10,28\% \) a.a.`,
     MF_T`Com \( i = 0,18 \) e \( j = 0,07 \):
      $$ i_r = \frac{1 + i}{1 + j} - 1 = \frac{1,18}{1,07} - 1 \approx 0,1028 $$
      Subtrair direto daria 11%, que é só uma aproximação.`)},

  {id:"INF-003", numero:34, ref:"Aula 6 · Exercício para discussão", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Um capital de R$ 20.000,00 rende 8% em um ano, enquanto a inflação no mesmo ano é 12%.`,
   itens:[
     {id:"A", enunciado:MF_T`a) Determine a taxa real e interprete o resultado.`,
      resposta:MF_res(MF_T`\( i_r \approx -3,57\% \): perda real de poder de compra`,
        MF_T`$$ i_r = \frac{1 + i}{1 + j} - 1 = \frac{1,08}{1,12} - 1 \approx -0,0357 $$
         A taxa real é negativa porque a inflação superou o rendimento.`)},
     {id:"B", enunciado:MF_T`b) O valor nominal aumenta?`,
      resposta:MF_res(MF_T`Sim: vai de \( \RS 20.000,00 \) para \( \RS 21.600,00 \)`,
        MF_T`$$ M_1 = 20.000 \cdot 1,08 = 21.600 $$`)},
     {id:"C", enunciado:MF_T`c) O poder de compra aumenta ou diminui?`,
      resposta:MF_res(MF_T`Diminui`,
        MF_T`Para manter o poder de compra, seria preciso ter
         $$ M_2 = 20.000 \cdot 1,12 = 22.400 $$
         A aplicação só chegou a 21.600. Como \( M_1 < M_2 \), compra-se menos do que antes.`)},
     {id:"D", enunciado:MF_T`d) Por que subtrair diretamente \( 8\% - 12\% \) não fornece a taxa real exata?`,
      resposta:MF_res(MF_T`Porque as taxas se combinam multiplicando fatores, não somando`,
        MF_EXTRA + MF_T`A relação exata é
         $$ 1 + i = (1 + i_r)(1 + j) \implies i = i_r + j + i_r \, j $$
         Fazer \( i_r = i - j \) ignora o termo \( i_r \, j \). Outra forma de ver:
         $$ i_r = \frac{i - j}{1 + j} = \frac{-0,04}{1,12} \approx -3,57\% $$
         A subtração dá \( -4\% \) porque esquece de dividir por \( 1 + j \).`)}
   ]},
]},

{materia:"Inflação", subtopico:"Correção monetária com juros reais", secId:"inflacao", exercicios:[
  {id:"INF-004", numero:33, ref:"Aula 6 · Ex. 6.0.6", origem:"Slides", dificuldade:"Médio", relevancia:"Alta",
   enunciado:MF_T`Um capital de R$ 4.000,00 foi aplicado na poupança, com taxa real de 0,6% a.m. A correção monetária é de 0,8% nos primeiros 30 dias e de 0,5% nos 30 dias seguintes. Determine:`,
   itens:[
     {id:"A", enunciado:MF_T`a) O montante após 30 dias.`,
      resposta:MF_res(MF_T`\( M_{30} \approx \RS 4.056,19 \)`,
        MF_T`Em cada mês, multiplicamos o fator real \( (1 + r) \) pelo fator de correção \( (1 + j) \):
         $$ M_{30} = 4.000 \cdot 1,006 \cdot 1,008 \approx 4.056,19 $$`)},
     {id:"B", enunciado:MF_T`b) O montante após 60 dias.`,
      resposta:MF_res(MF_T`\( M_{60} \approx \RS 4.100,93 \)`,
        MF_T`No segundo mês a correção é de 0,5%, aplicada sobre \( M_{30} \):
         $$ M_{60} = M_{30} \cdot 1,006 \cdot 1,005 $$
         $$ M_{60} = 4.000 \cdot (1,006)^2 \cdot 1,008 \cdot 1,005 \approx 4.100,93 $$`)},
     {id:"C", enunciado:MF_T`c) A taxa efetiva aparente acumulada nos 60 dias.`,
      resposta:MF_res(MF_T`\( i_{60} \approx 2,52\% \)`,
        MF_T`$$ i_{60} = \frac{M_{60}}{C} - 1 = \frac{4.100,93}{4.000} - 1 \approx 0,0252 $$`)}
   ]},
]}
  ]
};
