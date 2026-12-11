window.COURSES_DATA = window.COURSES_DATA || {};

/* ======================= SVGs & DIAGRAMAS ======================= */
const SVG_EST_BOX_001 = `<svg viewBox="0 0 500 160" width="480" height="150" xmlns="http://www.w3.org/2000/svg">
  <line x1="40" y1="120" x2="460" y2="120" stroke="#334155" stroke-width="2" />
  <line x1="80" y1="115" x2="80" y2="125" stroke="#334155" stroke-width="1.5" />
  <text x="80" y="142" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#475569">10 (Min)</text>
  <line x1="160" y1="115" x2="160" y2="125" stroke="#334155" stroke-width="1.5" />
  <text x="160" y="142" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#475569">18 (Q1)</text>
  <line x1="260" y1="115" x2="260" y2="125" stroke="#334155" stroke-width="1.5" />
  <text x="260" y="142" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#2563eb" font-weight="bold">25 (Mediana)</text>
  <line x1="360" y1="115" x2="360" y2="125" stroke="#334155" stroke-width="1.5" />
  <text x="360" y="142" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#475569">34 (Q3)</text>
  <line x1="430" y1="115" x2="430" y2="125" stroke="#334155" stroke-width="1.5" />
  <text x="430" y="142" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#475569">45 (Max)</text>
  <line x1="80" y1="60" x2="160" y2="60" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,4" />
  <line x1="80" y1="40" x2="80" y2="80" stroke="#2563eb" stroke-width="2" />
  <line x1="360" y1="60" x2="430" y2="60" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,4" />
  <line x1="430" y1="40" x2="430" y2="80" stroke="#2563eb" stroke-width="2" />
  <rect x="160" y="30" width="200" height="60" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2.5" rx="3" />
  <line x1="260" y1="30" x2="260" y2="90" stroke="#dc2626" stroke-width="3" />
</svg>`;

const SVG_EST_ASSIM_001 = `<svg viewBox="0 0 500 200" width="480" height="190" xmlns="http://www.w3.org/2000/svg">
  <path d="M 40,170 C 80,170 110,20 160,20 C 220,20 280,120 460,170" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="3" />
  <line x1="30" y1="170" x2="470" y2="170" stroke="#334155" stroke-width="2" />
  <line x1="160" y1="20" x2="160" y2="170" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3" />
  <text x="160" y="190" font-family="sans-serif" font-size="12" text-anchor="middle" font-weight="bold" fill="#16a34a">Moda</text>
  <line x1="205" y1="48" x2="205" y2="170" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,3" />
  <text x="205" y="190" font-family="sans-serif" font-size="12" text-anchor="middle" font-weight="bold" fill="#d97706">Mediana</text>
  <line x1="255" y1="88" x2="255" y2="170" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3" />
  <text x="255" y="190" font-family="sans-serif" font-size="12" text-anchor="middle" font-weight="bold" fill="#dc2626">Média</text>
  <text x="350" y="45" font-family="sans-serif" font-size="13" fill="#334155" font-weight="600">Assimetria Positiva (à Direita):</text>
  <text x="350" y="65" font-family="sans-serif" font-size="13" fill="#2563eb">Moda &lt; Mediana &lt; Média</text>
</svg>`;

window.COURSES_DATA["estatistica"] = {
  name: "AED - Estatística",
  icon: "📊",
  periodo: 1,
  originConfig: {
    "Lista P1": { sequential: true },
    "Lista P2": { sequential: true },
    "PDF Matéria": { sequential: false },
    "Dado em aula": { sequential: false },
    "Provas": { sequential: true }
  },
  sections: [
    { id: "estatistica_descritiva_p1", title: "Estatística Descritiva", etapa: "P1" },
    { id: "analise_exploratoria_p1", title: "Análise Exploratória e Gráficos", etapa: "P1" },
    { id: "dispersao_forma_p2", title: "Dispersão, Forma e Separatrizes", etapa: "P2" },
    { id: "normal_correlacao_p2", title: "Distribuição Normal e Correlação", etapa: "P2" }
  ],
  topics: [
    // ==========================================
    // SEÇÃO 1: ESTATÍSTICA DESCRITIVA (P1)
    // ==========================================
    {
      materia: "Estatística Descritiva",
      subtopico: "Medidas a partir de Dados Brutos",
      secId: "estatistica_descritiva_p1",
      exercicios: [
        {
          id: "PDF-001",
          origem: "PDF Matéria",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Do conjunto de valores dados abaixo de uma população de seis elementos, calcule a média. $$ X = \\{3, 5, 8, 4, 8, 6\\} $$`,
          resposta: `$$ \\mu_{(X)} = \\frac{\\sum_{i=1}^6 X_i}{6} = \\frac{3 + 5 + 8 + 4 + 8 + 6}{6} = \\frac{34}{6} \\approx 5,67 $$`
        },
        {
          id: "PDF-003",
          origem: "PDF Matéria",
          dificuldade: "Médio",
          relevancia: "Alta",
          enunciado: `Do conjunto de valores observados abaixo, calcule a mediana e moda para cada grupo.`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) \\( X = \\{3, 5, 8, 4, 8, 6\\} \\)`, resposta: `Rol: 3, 4, 5, 6, 8, 8 (\\( n = 6 \\), par).<br>\\( Md = \\frac{5+6}{2} = 5,5 \\)<br>\\( Mo = 8 \\)` },
            { id: "B", enunciado: `b) \\( Y = \\{3, 6, 8, 8, 6, 6, 10, 20, 12\\} \\)`, resposta: `Rol: 3, 6, 6, 6, 8, 8, 10, 12, 20 (\\( n = 9 \\), ímpar).<br>\\( Md = 8 \\)<br>\\( Mo = 6 \\)` }
          ]
        },
        {
          id: "PDF-005",
          origem: "PDF Matéria",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Sabendo-se que o nível de colesterol (mg/100 ml) de um conjunto de sete pacientes clínicos foi de 10, 14, 13, 15, 16, 18 e 12, qual o colesterol médio desses pacientes?`,
          resposta: `$$ \\bar{X} = \\frac{10+14+13+15+16+18+12}{7} = \\frac{98}{7} = 14 \\text{ mg/100 ml} $$`
        },
        {
          id: "PDF-006",
          origem: "PDF Matéria",
          dificuldade: "Fácil",
          relevancia: "Alta",
          enunciado: `Sabendo-se que o nível de colesterol (mg/100 ml) de um conjunto de oito pacientes clínicos foi de 10, 10, 13, 15, 16, 16, 12 e 18, qual a mediana e a moda do colesterol desses pacientes?`,
          resposta: `Rol: \\( X = \\{10, 10, 12, 13, 15, 16, 16, 18\\} \\) \\( \\Rightarrow n=8 \\) (par).<br>\\( Md(X) = \\frac{13+15}{2} = 14 \\)<br>\\( Mo(X) = 10 \\) e \\( 16 \\) (Distribuição Bimodal).`
        },
        {
          id: "LISTA-Q06",
          numero: 6,
          origem: "Lista P1",
          dificuldade: "Médio",
          relevancia: "Alta",
          enunciado: `Cinco pessoas usaram dois instrumentos para indicar o nível de dor 12 horas após uma operação. A seguir estão os escores de dor de cada pessoa, em cada instrumento:<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Pessoa</th><th style='border:1px solid var(--border); padding:8px;'>A</th><th style='border:1px solid var(--border); padding:8px;'>B</th><th style='border:1px solid var(--border); padding:8px;'>C</th><th style='border:1px solid var(--border); padding:8px;'>D</th><th style='border:1px solid var(--border); padding:8px;'>E</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Dor (Inst. 1)</td><td style='border:1px solid var(--border); padding:8px;'>8</td><td style='border:1px solid var(--border); padding:8px;'>6</td><td style='border:1px solid var(--border); padding:8px;'>4</td><td style='border:1px solid var(--border); padding:8px;'>4</td><td style='border:1px solid var(--border); padding:8px;'>3</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Dor (Inst. 2)</td><td style='border:1px solid var(--border); padding:8px;'>9</td><td style='border:1px solid var(--border); padding:8px;'>7</td><td style='border:1px solid var(--border); padding:8px;'>4</td><td style='border:1px solid var(--border); padding:8px;'>4</td><td style='border:1px solid var(--border); padding:8px;'>6</td></tr></table>`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) Qual instrumento teve um escore, em média, de mais dor?`, resposta: `Inst 1: \\( \\bar{x}_1 = \\frac{25}{5} = 5 \\). Inst 2: \\( \\bar{x}_2 = \\frac{30}{5} = 6 \\) (Inst 2 teve média maior).` },
            { id: "B", enunciado: `b) Qual a mediana dos escores dos dois instrumentos?`, resposta: `Inst 1 rol: 3, 4, 4, 6, 8 \\( \\Rightarrow Md_1 = 4 \\). Inst 2 rol: 4, 4, 6, 7, 9 \\( \\Rightarrow Md_2 = 6 \\).` },
            { id: "C", enunciado: `c) Qual a moda dos escores dos dois instrumentos?`, resposta: `\\( Mo_1 = 4 \\), \\( Mo_2 = 4 \\).` }
          ]
        }
      ]
    },
    {
      materia: "Estatística Descritiva",
      subtopico: "Média Ponderada",
      secId: "estatistica_descritiva_p1",
      exercicios: [
        {
          id: "PDF-002",
          origem: "PDF Matéria",
          dificuldade: "Fácil",
          relevancia: "Alta",
          enunciado: `Um candidato obteve, nas diversas provas de um concurso, as seguintes notas com seus respectivos pesos descritos abaixo. Calcule a média das notas.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Matéria</th><th style='border:1px solid var(--border); padding:8px;'>Nota</th><th style='border:1px solid var(--border); padding:8px;'>Peso</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Português</td><td style='border:1px solid var(--border); padding:8px;'>66</td><td style='border:1px solid var(--border); padding:8px;'>3</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Contabilidade</td><td style='border:1px solid var(--border); padding:8px;'>63</td><td style='border:1px solid var(--border); padding:8px;'>3</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Estatística</td><td style='border:1px solid var(--border); padding:8px;'>74</td><td style='border:1px solid var(--border); padding:8px;'>2</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Direito</td><td style='border:1px solid var(--border); padding:8px;'>79</td><td style='border:1px solid var(--border); padding:8px;'>2</td></tr></table>`,
          resposta: `$$ \\bar{X} = \\frac{(66 \\times 3) + (63 \\times 3) + (74 \\times 2) + (79 \\times 2)}{3+3+2+2} = \\frac{693}{10} = 69,3 $$`
        },
        {
          id: "LISTA-Q07",
          numero: 7,
          origem: "Lista P1",
          dificuldade: "Médio",
          relevancia: "Média",
          enunciado: `Um candidato obteve, nas diversas provas de um concurso, as seguintes notas com seus respectivos pesos: Português: 66 (peso 3), Contabilidade: 63 (peso 3), Estatística: X (peso 2) e Direito: 79 (peso 2). A média aritmética ponderada, obtida pelo candidato foi de 69,3. Calcule a nota do candidato em Estatística.`,
          resposta: `$$ \\frac{(66 \\cdot 3) + (63 \\cdot 3) + (X \\cdot 2) + (79 \\cdot 2)}{3 + 3 + 2 + 2} = 69,3 \\Rightarrow \\frac{198 + 189 + 2X + 158}{10} = 69,3 \\Rightarrow 545 + 2X = 693 \\Rightarrow 2X = 148 \\Rightarrow X = 74 $$`
        },
        {
          id: "LISTA-Q08",
          numero: 8,
          origem: "Lista P1",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Uma empresa possui dois técnicos em informática recebendo salários de R$ 3.400,00 cada, quatro economistas recebendo R$ 4.500,00 cada, um diretor com salário de R$ 7.000,00 e três outros profissionais recebendo R$ 5.500,00 cada. Calcule a média mensal de salários.`,
          resposta: `$$ \\bar{X} = \\frac{(3.400 \\times 2) + (4.500 \\times 4) + (7.000 \\times 1) + (5.500 \\times 3)}{2 + 4 + 1 + 3} = \\frac{48.300}{10} = R\\$ 4.830,00 $$`
        },
        {
          id: "LISTA-Q12",
          numero: 12,
          origem: "Lista P1",
          dificuldade: "Médio",
          relevancia: "Alta",
          enunciado: `Um aluno fez três provas em determinada disciplina. A primeira prova tem peso 1, a segunda tem peso 2 e a terceira tem peso 3. O aluno obteve notas 3, 6 e 8 respectivamente. Calcule a média e a mediana do aluno.`,
          resposta: `<strong>Média Ponderada:</strong><br>$$ \\bar{x} = \\frac{(3 \\times 1) + (6 \\times 2) + (8 \\times 3)}{1 + 2 + 3} = \\frac{3 + 12 + 24}{6} = \\frac{39}{6} = 6,5 $$<br><strong>Mediana:</strong><br>É necessário repetir as notas de acordo com os seus respectivos pesos:<br>• Nota 3 (peso 1) → 3<br>• Nota 6 (peso 2) → 6, 6<br>• Nota 8 (peso 3) → 8, 8, 8<br><br>Ordenando o Rol: \\( 3, 6, 6, 8, 8, 8 \\) (\\( n = 6 \\), par).<br>Elementos centrais (3ª e 4ª posições): 6 e 8.<br>$$ Md = \\frac{6 + 8}{2} = 7 $$`
        }
      ]
    },
    {
      materia: "Estatística Descritiva",
      subtopico: "Medidas em Dados Agrupados (Classes)",
      secId: "estatistica_descritiva_p1",
      exercicios: [
        {
          id: "EST-P1-OFI-002",
          numero: 2,
          origem: "Provas",
          oficial: "⭐ P1 Oficial",
          dificuldade: "Médio",
          relevancia: "Muito Alta",
          enunciado: `A Vigilância Sanitária realizou um mutirão de fiscalização em diversos lotes de queijo artesanal. O relatório final informou que a média aritmética do número de autuações por lote inspecionado foi exatamente igual a 1,25. Com base nessas informações, determine o valor da constante \\( K \\), a mediana e a moda dessa distribuição de dados.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Nº de Autuações (\\( x_i \\))</th><th style='border:1px solid var(--border); padding:8px;'>Quantidade de Lotes (\\( f_i \\))</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>0</td><td style='border:1px solid var(--border); padding:8px;'>12</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>1</td><td style='border:1px solid var(--border); padding:8px;'>18</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>2</td><td style='border:1px solid var(--border); padding:8px;'>K</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>3</td><td style='border:1px solid var(--border); padding:8px;'>5</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>4</td><td style='border:1px solid var(--border); padding:8px;'>2</td></tr></table>`,
          resposta: `<strong>1. Valor de K:</strong><br>Total de lotes (\\( n \\)) = \\( 12 + 18 + K + 5 + 2 = 37 + K \\).<br>Somatório (\\( x_i \\cdot f_i \\)) = \\( (0 \\cdot 12) + (1 \\cdot 18) + (2 \\cdot K) + (3 \\cdot 5) + (4 \\cdot 2) = 41 + 2K \\).<br>Média = \\( \\frac{41 + 2K}{37 + K} = 1,25 \\) (ou \\( 5/4 \\)).<br>\\( 4(41 + 2K) = 5(37 + K) \\Rightarrow 164 + 8K = 185 + 5K \\Rightarrow 3K = 21 \\Rightarrow K = 7 \\).<br><br><strong>2. Mediana e Moda:</strong><br>O total de elementos é \\( n = 44 \\). Os termos centrais são o 22º e o 23º, ambos ocorrendo em \\( x = 1 \\). Logo, <strong>Mediana = 1</strong>.<br>A maior frequência é \\( f = 18 \\), que ocorre em \\( x = 1 \\). Logo, <strong>Moda = 1</strong>.`
        },
        {
          id: "EST-P1-OFI-003",
          numero: 3,
          origem: "Provas",
          oficial: "⭐ P1 Oficial",
          dificuldade: "Médio",
          relevancia: "Muito Alta",
          enunciado: `Uma clínica de saúde coletou os tempos de espera (em minutos) de 40 pacientes até serem chamados para a consulta. Os dados foram organizados na tabela de distribuição de frequências a seguir. Determine a média, a mediana e a moda bruta.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Tempo de espera (minutos)</th><th style='border:1px solid var(--border); padding:8px;'>Frequência (\\( f_i \\))</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>0 |- 2</td><td style='border:1px solid var(--border); padding:8px;'>8</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>2 |- 4</td><td style='border:1px solid var(--border); padding:8px;'>12</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>4 |- 6</td><td style='border:1px solid var(--border); padding:8px;'>15</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>6 |- 8</td><td style='border:1px solid var(--border); padding:8px;'>5</td></tr></table>`,
          resposta: `<strong>Média:</strong> Calculando pelos pontos médios (\\( x_i \\): 1, 3, 5, 7):<br>\\( \\bar{x} = \\frac{1(8) + 3(12) + 5(15) + 7(5)}{40} = \\frac{154}{40} = 3,85 \\text{ minutos} \\).<br><br><strong>Mediana:</strong> Posição \\( n/2 = 20 \\). A classe mediana é 2 |- 4 (frequência acumulada atinge 20 exatamente aqui).<br>\\( Md = 2 + \\left(\\frac{20 - 8}{12}\\right) \\cdot 2 = 2 + 2 = 4,00 \\text{ minutos} \\).<br><br><strong>Moda Bruta:</strong> A classe modal é 4 |- 6. O ponto médio é \\( Mo_{bruta} = \\frac{4+6}{2} = 5,00 \\text{ minutos} \\).`
        },
        {
          id: "AULA-001",
          origem: "Dado em aula",
          dificuldade: "Médio",
          relevancia: "Muito Alta",
          enunciado: `A partir da tabela de frequências de dados agrupados em classes abaixo, calcule a Média, a Mediana e a Moda Bruta.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Classes</th><th style='border:1px solid var(--border); padding:8px;'>Freq. (\\( f_i \\))</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>0 |- 10</td><td style='border:1px solid var(--border); padding:8px;'>4</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>10 |- 20</td><td style='border:1px solid var(--border); padding:8px;'>9</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>20 |- 30</td><td style='border:1px solid var(--border); padding:8px;'>15</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>30 |- 40</td><td style='border:1px solid var(--border); padding:8px;'>12</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>40 |- 50</td><td style='border:1px solid var(--border); padding:8px;'>6</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>50 |- 60</td><td style='border:1px solid var(--border); padding:8px;'>4</td></tr></table>`,
          resposta: `<strong>Média:</strong> $$ \\bar{x} = \\frac{\\sum f_i \\cdot x_i}{\\sum f_i} = \\frac{1440}{50} = 28,8 $$<br><strong>Mediana:</strong> Posição \\( n/2 = 25 \\). Frequências acumuladas: 4, 13, 28... A classe mediana é 20 |- 30. Utilizando a fórmula de interpolação linear: $$ \\frac{Md - 20}{30 - 20} = \\frac{25 - 13}{28 - 13} \\Rightarrow \\frac{Md - 20}{10} = \\frac{12}{15} \\Rightarrow Md = 28 $$<br><strong>Moda Bruta:</strong> Ponto médio da classe de maior frequência (20 |- 30). $$ Mo = \\frac{20 + 30}{2} = 25 $$`
        },
        {
          id: "AULA-002",
          origem: "Dado em aula",
          dificuldade: "Médio",
          relevancia: "Muito Alta",
          enunciado: `Uma fábrica registrou o salário mensal (em R$) de 80 funcionários, organizado na tabela abaixo. Determine a média, a mediana e a moda bruta dos salários.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Salário (R$)</th><th style='border:1px solid var(--border); padding:8px;'>Freq. (\\( f_i \\))</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>1000 |- 1500</td><td style='border:1px solid var(--border); padding:8px;'>8</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>1500 |- 2000</td><td style='border:1px solid var(--border); padding:8px;'>18</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>2000 |- 2500</td><td style='border:1px solid var(--border); padding:8px;'>24</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>2500 |- 3000</td><td style='border:1px solid var(--border); padding:8px;'>16</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>3000 |- 3500</td><td style='border:1px solid var(--border); padding:8px;'>10</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>3500 |- 4000</td><td style='border:1px solid var(--border); padding:8px;'>4</td></tr></table>`,
          resposta: `<strong>Média:</strong> Somatório de \\( x_i \\cdot f_i = 187000 \\). $$ \\bar{x} = \\frac{187000}{80} = 2337,50 $$<br><strong>Mediana:</strong> Posição \\( 80/2 = 40 \\). Freq. acumuladas: 8, 26, 50. Classe mediana = 2000 |- 2500. Aplicando a interpolação: $$ \\frac{Md - 2000}{2500 - 2000} = \\frac{40 - 26}{50 - 26} \\Rightarrow Md \\approx 2291,67 $$<br><strong>Moda Bruta:</strong> A classe modal é 2000 |- 2500. $$ Mo = \\frac{2000+2500}{2} = 2250,00 $$`
        },
        {
          id: "LISTA-Q05",
          numero: 5,
          origem: "Lista P1",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Seja a distribuição de frequências abaixo, resultado da observação de pesos em kg de um grupo de 50 pessoas adultas. Calcule a média do grupo.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Pesos (Kg)</th><th style='border:1px solid var(--border); padding:8px;'>\\( f_i \\)</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>46 |- 56</td><td style='border:1px solid var(--border); padding:8px;'>4</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>56 |- 66</td><td style='border:1px solid var(--border); padding:8px;'>10</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>66 |- 76</td><td style='border:1px solid var(--border); padding:8px;'>16</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>76 |- 86</td><td style='border:1px solid var(--border); padding:8px;'>12</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>86 |- 96</td><td style='border:1px solid var(--border); padding:8px;'>8</td></tr></table>`,
          resposta: `Pontos Médios (\\( x_i \\)): 51, 61, 71, 81, 91.<br> $$ \\bar{x} = \\frac{(51\\cdot 4) + (61\\cdot 10) + (71\\cdot 16) + (81\\cdot 12) + (91\\cdot 8)}{50} = \\frac{3650}{50} = 73 $$`
        }
      ]
    },
    {
      materia: "Estatística Descritiva",
      subtopico: "Tomada de Decisão (Média vs Mediana)",
      secId: "estatistica_descritiva_p1",
      exercicios: [
        {
          id: "EST-P1-OFI-001",
          numero: 1,
          origem: "Provas",
          oficial: "⭐ P1 Oficial",
          dificuldade: "Fácil",
          relevancia: "Muito Alta",
          enunciado: `Em uma pequena cidade do interior, o salário médio dos trabalhadores formais passou de R$ 2.800,00, em 2020, para R$ 4.200,00, em 2025. O prefeito da cidade, em seu discurso de campanha à reeleição, afirmou que 'o trabalhador médio da cidade está 50% mais rico', baseando-se unicamente nesse aumento da média aritmética. No entanto, um jornalista local descobriu que, nesse mesmo período, uma grande multinacional se instalou na cidade, trazendo 10 executivos com salários superiores a R$ 50.000,00, enquanto a grande maioria dos trabalhadores locais (mais de 95% da amostra) teve reajustes salariais anuais inferiores à inflação acumulada do período. Com base apenas na informação da média aritmética e nos conceitos de estatística descritiva, responda:`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) A afirmação do prefeito está correta? Explique sua resposta, criticando o uso isolado da média nesse contexto.`, resposta: `A afirmação está incorreta. A média aritmética é sensível a valores discrepantes (outliers). A contratação dos executivos gerou uma distorção positiva na média salarial. Essa elevação não representa a realidade, já que 95% da base teve reajustes abaixo da inflação.` },
            { id: "B", enunciado: `b) Cite uma medida de posição central que poderia ser usada em conjunto com os dados para oferecer uma análise mais fiel da realidade financeira da maioria dos trabalhadores. Justifique brevemente a sua escolha.`, resposta: `A <strong>Mediana</strong> (ou Moda). A mediana é uma medida de tendência central robusta e resistente à presença de valores atípicos. Ela representaria o salário do trabalhador típico da cidade.` }
          ]
        },
        {
          id: "PDF-004-B",
          origem: "PDF Matéria",
          dificuldade: "Fácil",
          relevancia: "Muito Alta",
          enunciado: `Do conjunto de valores observados abaixo por um médico em relação às idades de seus pacientes: $$ X = \\{3, 4, 5, 8, 100\\} $$. Qual a vantagem de utilizar a mediana ao invés da média neste caso?`,
          resposta: `A média (24) é fortemente puxada pelo valor extremo 100, não representando bem o conjunto. A mediana (5) expressa melhor o grupo pois não é influenciada por outliers.`
        },
        {
          id: "LISTA-Q11",
          numero: 11,
          origem: "Lista P1",
          dificuldade: "Fácil",
          relevancia: "Muito Alta",
          enunciado: `Para os escores 205, 6, 5, 5, 5, 2 e 1, calcule a moda, a mediana e a média. Qual medida de tendência central não deveria ser usada para descrever esse conjunto? Por quê?`,
          resposta: `\\( Mo = 5 \\), \\( Md = 5 \\), \\( \\bar{X} \\approx 32,7 \\)<br><strong>Justificativa:</strong> A média não é uma boa medida para este conjunto pois é influenciada pelo valor extremo (outlier) 205. A mediana é mais representativa.`
        },
        {
          id: "LISTA-Q09",
          numero: 9,
          origem: "Lista P1",
          dificuldade: "Difícil",
          relevancia: "Baixa",
          enunciado: `Suzana e Sandra jogam uma moeda cada uma. Se do lançamento resultar duas caras, Suzana paga a Sandra R$6,00. Dando qualquer outro resultado, Sandra paga a Suzana R$4,00. Qual o valor médio, em reais, dos ganhos de Sandra?`,
          resposta: `$$ \\bar{x} = \\frac{6 - 4 - 4 - 4}{4} = \\frac{-6}{4} = -1,50 $$`
        }
      ]
    },

    // ==========================================
    // SEÇÃO 2: ANÁLISE EXPLORATÓRIA E GRÁFICOS (P1)
    // ==========================================
    {
      materia: "Análise Exploratória e Gráficos",
      subtopico: "Tipos e Qualidade de Gráficos",
      secId: "analise_exploratoria_p1",
      exercicios: [
        {
          id: "LISTA-Q01",
          numero: 1,
          origem: "Lista P1",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Complete a tabela abaixo com os dados percentuais. Cite um tipo de gráfico adequado para visualização desta tabela.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Sexo</th><th style='border:1px solid var(--border); padding:8px;'>Base</th><th style='border:1px solid var(--border); padding:8px;'>%</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Masculino</td><td style='border:1px solid var(--border); padding:8px;'>402</td><td style='border:1px solid var(--border); padding:8px;'></td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Feminino</td><td style='border:1px solid var(--border); padding:8px;'>4.958</td><td style='border:1px solid var(--border); padding:8px;'></td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Não Informado</td><td style='border:1px solid var(--border); padding:8px;'>434</td><td style='border:1px solid var(--border); padding:8px;'></td></tr></table>`,
          resposta: `Masculino: 6,9%; Feminino: 85,6%; Não Informado: 7,5%. O gráfico mais apropriado seria o de pizza (ou colunas/barras). O gráfico de linhas não é adequado pois não é série temporal.`
        },
        {
          id: "LISTA-Q02",
          numero: 2,
          origem: "Lista P1",
          dificuldade: "Fácil",
          relevancia: "Baixa",
          enunciado: `Comente os gráficos abaixo que delineiam ocorrências reais e metas de roubos no RJ.<br><br><div style='text-align:center; overflow-x:auto;'><svg viewBox='0 0 650 250' style='width:100%; max-width:650px; height:auto; background:var(--bg); border:1px solid var(--border); font-family:sans-serif; margin:10px 0;'><text x='55' y='20' font-size='14' font-weight='bold' fill='currentColor'>Roubo de veículo</text><line x1='55' y1='30' x2='55' y2='200' stroke='currentColor' stroke-width='1'/><line x1='55' y1='200' x2='325' y2='200' stroke='currentColor' stroke-width='1'/><text x='50' y='40' text-anchor='end' font-size='10' fill='currentColor'>30.000</text><text x='50' y='95' text-anchor='end' font-size='10' fill='currentColor'>20.000</text><text x='50' y='150' text-anchor='end' font-size='10' fill='currentColor'>10.000</text><text x='50' y='200' text-anchor='end' font-size='10' fill='currentColor'>0</text><rect x='75' y='130' width='30' height='70' fill='#c8f7c5'/><text x='90' y='125' text-anchor='middle' font-size='9' fill='currentColor'>13.129</text><rect x='105' y='142' width='30' height='58' fill='#007a7a'/><text x='120' y='137' text-anchor='middle' font-size='9' fill='currentColor' paint-order='stroke' stroke='var(--bg)' stroke-width='2.5'>10.914</text><text x='105' y='215' text-anchor='middle' font-size='10' fill='currentColor'>2º Sem /09</text><rect x='155' y='72' width='30' height='128' fill='#c8f7c5'/><text x='170' y='67' text-anchor='middle' font-size='9' fill='currentColor'>23.942</text><rect x='185' y='93' width='30' height='107' fill='#007a7a'/><text x='200' y='88' text-anchor='middle' font-size='9' fill='currentColor' paint-order='stroke' stroke='var(--bg)' stroke-width='2.5'>20.052</text><text x='185' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Ano 2010</text><rect x='235' y='145' width='30' height='55' fill='#c8f7c5'/><text x='250' y='140' text-anchor='middle' font-size='9' fill='currentColor'>10.299</text><rect x='265' y='152' width='30' height='48' fill='#007a7a'/><text x='280' y='147' text-anchor='middle' font-size='9' fill='currentColor' paint-order='stroke' stroke='var(--bg)' stroke-width='2.5'>8.993</text><text x='265' y='215' text-anchor='middle' font-size='10' fill='currentColor'>1º Sem /11</text><text x='365' y='20' font-size='14' font-weight='bold' fill='currentColor'>Roubo de rua</text><line x1='365' y1='30' x2='365' y2='200' stroke='currentColor' stroke-width='1'/><line x1='365' y1='200' x2='635' y2='200' stroke='currentColor' stroke-width='1'/><text x='360' y='40' text-anchor='end' font-size='10' fill='currentColor'>90.000</text><text x='360' y='95' text-anchor='end' font-size='10' fill='currentColor'>60.000</text><text x='360' y='150' text-anchor='end' font-size='10' fill='currentColor'>30.000</text><text x='360' y='200' text-anchor='end' font-size='10' fill='currentColor'>0</text><rect x='385' y='116' width='30' height='84' fill='#c8f7c5'/><text x='400' y='111' text-anchor='middle' font-size='9' fill='currentColor'>47.180</text><rect x='415' y='127' width='30' height='73' fill='#007a7a'/><text x='430' y='122' text-anchor='middle' font-size='9' fill='currentColor' paint-order='stroke' stroke='var(--bg)' stroke-width='2.5'>40.904</text><text x='415' y='215' text-anchor='middle' font-size='10' fill='currentColor'>2º Sem /09</text><rect x='465' y='49' width='30' height='151' fill='#c8f7c5'/><text x='480' y='44' text-anchor='middle' font-size='9' fill='currentColor'>84.761</text><rect x='495' y='60' width='30' height='140' fill='#007a7a'/><text x='510' y='55' text-anchor='middle' font-size='9' fill='currentColor' paint-order='stroke' stroke='var(--bg)' stroke-width='3'>78.536</text><text x='495' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Ano 2010</text><rect x='545' y='131' width='30' height='69' fill='#c8f7c5'/><text x='560' y='126' text-anchor='middle' font-size='9' fill='currentColor'>38.926</text><rect x='575' y='138' width='30' height='62' fill='#007a7a'/><text x='590' y='133' text-anchor='middle' font-size='9' fill='currentColor' paint-order='stroke' stroke='var(--bg)' stroke-width='2.5'>34.944</text><text x='575' y='215' text-anchor='middle' font-size='10' fill='currentColor'>1º Sem /11</text><rect x='280' y='230' width='10' height='10' fill='#c8f7c5'/><text x='295' y='239' font-size='10' fill='currentColor'>Meta</text><rect x='330' y='230' width='10' height='10' fill='#007a7a'/><text x='345' y='239' font-size='10' fill='currentColor'>Real</text></svg></div>`,
          resposta: `Embora tenham sido alcançadas as metas em todos os períodos analisados, os números absolutos permanecem elevados.`
        },
        {
          id: "LISTA-Q04",
          numero: 4,
          origem: "Lista P1",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Encontre os problemas do gráfico abaixo e descreva o que poderiam acarretar.<br><br><div style='text-align:center; overflow-x:auto;'><svg viewBox='0 0 520 250' style='width:100%; max-width:520px; height:auto; background:var(--bg); border:1px solid var(--border); font-family:sans-serif; margin:10px 0;'><text x='260' y='20' text-anchor='middle' font-size='14' font-weight='bold' fill='currentColor'>Homicídio Doloso</text><line x1='50' y1='40' x2='50' y2='200' stroke='currentColor' stroke-width='1'/><line x1='50' y1='200' x2='490' y2='200' stroke='currentColor' stroke-width='1'/><text x='45' y='44' text-anchor='end' font-size='10' fill='currentColor'>700</text><text x='45' y='67' text-anchor='end' font-size='10' fill='currentColor'>600</text><text x='45' y='90' text-anchor='end' font-size='10' fill='currentColor'>500</text><text x='45' y='113' text-anchor='end' font-size='10' fill='currentColor'>400</text><text x='45' y='136' text-anchor='end' font-size='10' fill='currentColor'>300</text><text x='45' y='159' text-anchor='end' font-size='10' fill='currentColor'>200</text><text x='45' y='182' text-anchor='end' font-size='10' fill='currentColor'>100</text><text x='45' y='204' text-anchor='end' font-size='10' fill='currentColor'>0</text><line x1='50' y1='183' x2='490' y2='183' stroke='#ccc' stroke-width='0.5'/><line x1='50' y1='160' x2='490' y2='160' stroke='#ccc' stroke-width='0.5'/><line x1='50' y1='137' x2='490' y2='137' stroke='#ccc' stroke-width='0.5'/><line x1='50' y1='114' x2='490' y2='114' stroke='#ccc' stroke-width='0.5'/><line x1='50' y1='91' x2='490' y2='91' stroke='#ccc' stroke-width='0.5'/><line x1='50' y1='68' x2='490' y2='68' stroke='#ccc' stroke-width='0.5'/><line x1='50' y1='45' x2='490' y2='45' stroke='#ccc' stroke-width='0.5'/><text x='70' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Jan</text><text x='105' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Fev</text><text x='140' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Mar</text><text x='175' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Abr</text><text x='210' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Mai</text><text x='245' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Jun</text><text x='280' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Jul</text><text x='315' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Ago</text><text x='350' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Set</text><text x='385' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Out</text><text x='420' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Nov</text><text x='455' y='215' text-anchor='middle' font-size='10' fill='currentColor'>Dez</text><polyline points='70,79 105,78 140,71 175,81 210,86 245,105 280,115 315,106 350,106 385,108 420,105 455,95' fill='none' stroke='red' stroke-width='1.5'/><rect x='68' y='77' width='4' height='4' fill='red'/> <text x='70' y='73' text-anchor='middle' font-size='9' fill='currentColor'>551</text><rect x='103' y='76' width='4' height='4' fill='red'/> <text x='105' y='72' text-anchor='middle' font-size='9' fill='currentColor'>556</text><rect x='138' y='69' width='4' height='4' fill='red'/> <text x='140' y='65' text-anchor='middle' font-size='9' fill='currentColor'>588</text><rect x='173' y='79' width='4' height='4' fill='red'/> <text x='175' y='75' text-anchor='middle' font-size='9' fill='currentColor'>542</text><rect x='208' y='84' width='4' height='4' fill='red'/> <text x='210' y='80' text-anchor='middle' font-size='9' fill='currentColor'>522</text><rect x='243' y='103' width='4' height='4' fill='red'/> <text x='245' y='99' text-anchor='middle' font-size='9' fill='currentColor'>439</text><rect x='278' y='113' width='4' height='4' fill='red'/><rect x='313' y='104' width='4' height='4' fill='red'/> <text x='315' y='100' text-anchor='middle' font-size='9' fill='currentColor'>432</text><rect x='348' y='104' width='4' height='4' fill='red'/> <text x='350' y='100' text-anchor='middle' font-size='9' fill='currentColor'>433</text><rect x='383' y='106' width='4' height='4' fill='red'/> <rect x='418' y='103' width='4' height='4' fill='red'/> <text x='420' y='99' text-anchor='middle' font-size='9' fill='currentColor'>438</text><rect x='453' y='93' width='4' height='4' fill='red'/> <text x='455' y='89' text-anchor='middle' font-size='9' fill='currentColor'>476</text><polyline points='70,82 105,91 140,86 175,96 210,111 245,113 280,110 315,104 350,105 385,76 420,86 455,88' fill='none' stroke='navy' stroke-width='1.5' stroke-dasharray='3,3'/><circle cx='70' cy='82' r='2' fill='navy'/><circle cx='105' cy='91' r='2' fill='navy'/><circle cx='140' cy='86' r='2' fill='navy'/><circle cx='175' cy='96' r='2' fill='navy'/><circle cx='210' cy='111' r='2' fill='navy'/><circle cx='245' cy='113' r='2' fill='navy'/><circle cx='280' cy='110' r='2' fill='navy'/> <text x='280' y='104' text-anchor='middle' font-size='9' fill='currentColor'>397</text><circle cx='315' cy='104' r='2' fill='navy'/><circle cx='350' cy='105' r='2' fill='navy'/><circle cx='385' cy='76' r='2' fill='navy'/> <text x='385' y='90' text-anchor='middle' font-size='9' fill='currentColor'>420</text><circle cx='420' cy='86' r='2' fill='navy'/><circle cx='455' cy='88' r='2' fill='navy'/></svg></div>`,
          resposta: `Título inadequado, não há legenda discriminando as linhas, a fonte não é citada e os valores da linha pontilhada não estão completamente visíveis. Resulta em interpretação equivocada.`
        }
      ]
    },
    {
      materia: "Análise Exploratória e Gráficos",
      subtopico: "Cálculo e Interpretação de Taxas",
      secId: "analise_exploratoria_p1",
      exercicios: [
        {
          id: "LISTA-Q03",
          numero: 3,
          origem: "Lista P1",
          dificuldade: "Fácil",
          relevancia: "Alta",
          enunciado: `Calcule as taxas para as regiões abaixo e interprete a tabela de uma forma geral.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Região</th><th style='border:1px solid var(--border); padding:8px;'>Homicídio</th><th style='border:1px solid var(--border); padding:8px;'>População</th><th style='border:1px solid var(--border); padding:8px;'>Taxa (por 100k)</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>A</td><td style='border:1px solid var(--border); padding:8px;'>3.089</td><td style='border:1px solid var(--border); padding:8px;'>6.521.253</td><td style='border:1px solid var(--border); padding:8px;'></td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>B</td><td style='border:1px solid var(--border); padding:8px;'>1.472</td><td style='border:1px solid var(--border); padding:8px;'>2.156.904</td><td style='border:1px solid var(--border); padding:8px;'></td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>C</td><td style='border:1px solid var(--border); padding:8px;'>369</td><td style='border:1px solid var(--border); padding:8px;'>235.604</td><td style='border:1px solid var(--border); padding:8px;'></td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>D</td><td style='border:1px solid var(--border); padding:8px;'>2.561</td><td style='border:1px solid var(--border); padding:8px;'>4.562.358</td><td style='border:1px solid var(--border); padding:8px;'></td></tr></table>`,
          resposta: `Taxas: A: 47,4 | B: 68,2 | C: 156,6 | D: 56,1. <strong>Interpretação:</strong> A região C tem menor número absoluto, mas a maior taxa proporcional (mais violenta). A região A tem o maior absoluto, mas a menor taxa.`
        }
      ]
    },
    {
      materia: "Análise Exploratória e Gráficos",
      subtopico: "Medidas a partir de Gráficos",
      secId: "analise_exploratoria_p1",
      exercicios: [
        {
          id: "LISTA-Q10",
          numero: 10,
          origem: "Lista P1",
          dificuldade: "Difícil",
          relevancia: "Muito Alta",
          enunciado: `O faturamento bruto das 30 filiais de uma empresa gerou o histograma abaixo. Sabendo que as frequências correspondem às filiais e as classes ao faturamento, calcule o faturamento médio, mediano e a moda bruta.<br><br><div style='text-align:center; overflow-x:auto;'><svg viewBox='0 0 520 250' style='width:100%; max-width:520px; height:auto; background:var(--bg); border:1px solid var(--border); font-family:sans-serif; margin:10px 0;'><text x='15' y='20' font-size='12' fill='currentColor'>Frequências</text><line x1='50' y1='30' x2='50' y2='200' stroke='currentColor' stroke-width='1'/><line x1='50' y1='200' x2='490' y2='200' stroke='currentColor' stroke-width='1'/><text x='45' y='35' text-anchor='end' font-size='12' fill='currentColor'>10</text><text x='45' y='68' text-anchor='end' font-size='12' fill='currentColor'>8</text><text x='45' y='101' text-anchor='end' font-size='12' fill='currentColor'>6</text><text x='45' y='134' text-anchor='end' font-size='12' fill='currentColor'>4</text><text x='45' y='167' text-anchor='end' font-size='12' fill='currentColor'>2</text><text x='45' y='200' text-anchor='end' font-size='12' fill='currentColor'>0</text><rect x='51' y='150' width='70' height='50' fill='#9b8bf4' stroke='#000' stroke-width='1'/><rect x='121' y='84' width='70' height='116' fill='#a03c62' stroke='#000' stroke-width='1'/><rect x='191' y='84' width='70' height='116' fill='#fff9b0' stroke='#000' stroke-width='1'/><rect x='261' y='84' width='70' height='116' fill='#b5f0f8' stroke='#000' stroke-width='1'/><rect x='331' y='134' width='70' height='66' fill='#68186f' stroke='#000' stroke-width='1'/><rect x='401' y='167' width='70' height='33' fill='#fc8a8b' stroke='#000' stroke-width='1'/><text x='86' y='220' text-anchor='middle' font-size='12' fill='currentColor'>2 |- 5</text><text x='156' y='220' text-anchor='middle' font-size='12' fill='currentColor'>5 |- 8</text><text x='226' y='220' text-anchor='middle' font-size='12' fill='currentColor'>8 |- 11</text><text x='296' y='220' text-anchor='middle' font-size='12' fill='currentColor'>11 |- 14</text><text x='366' y='220' text-anchor='middle' font-size='12' fill='currentColor'>14 |- 17</text><text x='436' y='220' text-anchor='middle' font-size='12' fill='currentColor'>17 |- 20</text><text x='470' y='240' text-anchor='middle' font-size='12' fill='currentColor'>Classes</text></svg></div>`,
          resposta: `Frequências lidas no gráfico: 3, 7, 7, 7, 4, 2.<br><strong>Média:</strong> \\( \\bar{x} = 10,3 \\)<br><strong>Mediana:</strong> Posição \\( 30/2 = 15 \\). Atinge na classe 8|-11. Calculando pela interpolação: $$Md = 10,14$$<strong>Moda Bruta:</strong> (Multimodal). Classes 5|-8, 8|-11 e 11|-14 empatam com frequência máxima (7). Modas (pontos médios): \\( 6,5 \\); \\( 9,5 \\); e \\( 12,5 \\).`
        },
        {
          id: "LISTA-Q13",
          numero: 13,
          origem: "Lista P1",
          dificuldade: "Médio",
          relevancia: "Alta",
          enunciado: `Considere o gráfico de barras abaixo que apresenta a distribuição das estaturas (em centímetros) dos alunos em uma escola no ano letivo de 2015. Calcule os valores das medidas média, mediana, primeiro quartil, terceiro quartil, primeiro decil e oitavo decil referentes as estaturas dos alunos.<br><br><div style='text-align:center; overflow-x:auto;'><svg viewBox='0 0 520 250' style='width:100%; max-width:520px; height:auto; background:var(--bg); border:1px solid var(--border); font-family:sans-serif; margin:10px 0;'><text x='20' y='140' font-size='12' fill='currentColor' transform='rotate(-90 20,140)'>Frequência</text><line x1='50' y1='20' x2='50' y2='200' stroke='currentColor' stroke-width='1'/><line x1='50' y1='200' x2='490' y2='200' stroke='currentColor' stroke-width='1'/><rect x='70' y='140' width='40' height='60' fill='#7f7f7f'/><text x='90' y='130' text-anchor='middle' font-size='12' fill='currentColor'>4</text><text x='90' y='220' text-anchor='middle' font-size='12' fill='currentColor'>154</text><rect x='140' y='65' width='40' height='135' fill='#7f7f7f'/><text x='160' y='55' text-anchor='middle' font-size='12' fill='currentColor'>9</text><text x='160' y='220' text-anchor='middle' font-size='12' fill='currentColor'>158</text><rect x='210' y='35' width='40' height='165' fill='#7f7f7f'/><text x='230' y='25' text-anchor='middle' font-size='12' fill='currentColor'>11</text><text x='230' y='220' text-anchor='middle' font-size='12' fill='currentColor'>162</text><rect x='280' y='80' width='40' height='120' fill='#7f7f7f'/><text x='300' y='70' text-anchor='middle' font-size='12' fill='currentColor'>8</text><text x='300' y='220' text-anchor='middle' font-size='12' fill='currentColor'>166</text><rect x='350' y='125' width='40' height='75' fill='#7f7f7f'/><text x='370' y='115' text-anchor='middle' font-size='12' fill='currentColor'>5</text><text x='370' y='220' text-anchor='middle' font-size='12' fill='currentColor'>170</text><rect x='420' y='155' width='40' height='45' fill='#7f7f7f'/><text x='440' y='145' text-anchor='middle' font-size='12' fill='currentColor'>3</text><text x='440' y='220' text-anchor='middle' font-size='12' fill='currentColor'>174</text><text x='270' y='245' text-anchor='middle' font-size='12' fill='currentColor'>Estaturas (cm)</text></svg></div>`,
          resposta: `<strong>Média:</strong> \\( \\bar{x} = 163 \\)<br><strong>Mediana:</strong> \\( Md = 162 \\)<br><strong>Quartis:</strong> \\( Q_1 = 158 \\), \\( Q_3 = 166 \\)<br><strong>Decis:</strong> \\( D_1 = 156 \\), \\( D_8 = 168 \\)`
        }
      ]
    },
    {
      materia: "Análise Exploratória e Gráficos",
      subtopico: "Boxplots e Comportamento",
      secId: "analise_exploratoria_p1",
      exercicios: [
        {
          id: "EST-P1-OFI-004",
          numero: 4,
          origem: "Provas",
          oficial: "⭐ P1 Oficial",
          dificuldade: "Médio",
          relevancia: "Muito Alta",
          enunciado: `Considere os seguintes tempos (em minutos) que um grupo de estudantes levou para completar uma prova: 22, 24, 25, 27, 28, 29, 30, 31, 33, 35, 90.`,
          resposta: `O rol possui \\( n=11 \\) elementos.`,
          itens: [
            { id: "A", enunciado: `a) Identifique a mediana, os quartis, os limites inferior e superior e os possíveis outliers.`, resposta: `Mediana (\\( Q_2 \\)): 6º termo = 29.<br>Primeiro Quartil (\\( Q_1 \\)): Mediana da metade inferior {22, 24, 25, 27, 28} = 25.<br>Terceiro Quartil (\\( Q_3 \\)): Mediana da metade superior {30, 31, 33, 35, 90} = 33.<br>IQR = \\( 33 - 25 = 8 \\).<br>Limite Inferior = \\( Q_1 - 1,5 \\cdot IQR = 25 - 12 = 13 \\).<br>Limite Superior = \\( Q_3 + 1,5 \\cdot IQR = 33 + 12 = 45 \\).<br>Outliers: Como 90 > 45, o valor 90 é um outlier superior.` },
            { id: "B", enunciado: `b) Explique como o boxplot representa graficamente a presença de outliers nesse caso.`, resposta: `O valor 90 não é conectado à haste principal superior (que termina em 35, o maior valor não discrepante). Ele é plotado como um ponto isolado ou asterisco além da extremidade do bigode superior.` }
          ]
        },
        {
          id: "LISTA-Q14",
          numero: 14,
          origem: "Lista P1",
          dificuldade: "Médio",
          relevancia: "Baixa",
          enunciado: `Os desenhos esquemáticos a seguir mostram as distribuições das notas de três classes A, B e C. Analise-os e descreva o comportamento dessas três distribuições em relação à dispersão e assimetria.<br><br><div style='text-align:center; overflow-x:auto;'><svg viewBox='0 0 520 220' style='width:100%; max-width:520px; height:auto; background:var(--bg); border:1px solid var(--border); font-family:sans-serif; margin:10px 0;'><text x='20' y='35' font-size='14' fill='currentColor' font-weight='bold'>A</text><line x1='170' y1='30' x2='342' y2='30' stroke='currentColor' stroke-width='2'/><line x1='170' y1='25' x2='170' y2='35' stroke='currentColor' stroke-width='2'/><line x1='398' y1='30' x2='450' y2='30' stroke='currentColor' stroke-width='2'/><line x1='450' y1='25' x2='450' y2='35' stroke='currentColor' stroke-width='2'/><rect x='342' y='15' width='56' height='30' fill='none' stroke='currentColor' stroke-width='2'/><line x1='362' y1='15' x2='362' y2='45' stroke='currentColor' stroke-width='2'/><text x='20' y='85' font-size='14' fill='currentColor' font-weight='bold'>B *</text><line x1='90' y1='80' x2='158' y2='80' stroke='currentColor' stroke-width='2'/><line x1='90' y1='75' x2='90' y2='85' stroke='currentColor' stroke-width='2'/><line x1='286' y1='80' x2='434' y2='80' stroke='currentColor' stroke-width='2'/><line x1='434' y1='75' x2='434' y2='85' stroke='currentColor' stroke-width='2'/><rect x='158' y='65' width='128' height='30' fill='none' stroke='currentColor' stroke-width='2'/><line x1='214' y1='65' x2='214' y2='95' stroke='currentColor' stroke-width='2'/><text x='20' y='135' font-size='14' fill='currentColor' font-weight='bold'>C</text><line x1='98' y1='130' x2='154' y2='130' stroke='currentColor' stroke-width='2'/><line x1='98' y1='125' x2='98' y2='135' stroke='currentColor' stroke-width='2'/><line x1='230' y1='130' x2='282' y2='130' stroke='currentColor' stroke-width='2'/><line x1='282' y1='125' x2='282' y2='135' stroke='currentColor' stroke-width='2'/><rect x='154' y='115' width='76' height='30' fill='none' stroke='currentColor' stroke-width='2'/><line x1='190' y1='115' x2='190' y2='145' stroke='currentColor' stroke-width='2'/><line x1='50' y1='180' x2='450' y2='180' stroke='currentColor' stroke-width='1'/><text x='50' y='195' text-anchor='middle' font-size='10' fill='currentColor'>0</text><text x='90' y='195' text-anchor='middle' font-size='10' fill='currentColor'>1</text><text x='130' y='195' text-anchor='middle' font-size='10' fill='currentColor'>2</text><text x='170' y='195' text-anchor='middle' font-size='10' fill='currentColor'>3</text><text x='210' y='195' text-anchor='middle' font-size='10' fill='currentColor'>4</text><text x='250' y='195' text-anchor='middle' font-size='10' fill='currentColor'>5</text><text x='290' y='195' text-anchor='middle' font-size='10' fill='currentColor'>6</text><text x='330' y='195' text-anchor='middle' font-size='10' fill='currentColor'>7</text><text x='370' y='195' text-anchor='middle' font-size='10' fill='currentColor'>8</text><text x='410' y='195' text-anchor='middle' font-size='10' fill='currentColor'>9</text><text x='450' y='195' text-anchor='middle' font-size='10' fill='currentColor'>10</text></svg></div>`,
          resposta: `<strong>Classe A:</strong> Maior mediana (~7,8). Assimétrica à esquerda. Rendimento alto.<br><strong>Classe B:</strong> Mediana média-baixa (~4,1). Maior dispersão (IQR e amplitude). Assimétrica à direita. Possui outlier (*).<br><strong>Classe C:</strong> Menor mediana (~3,5). Mais simétrica e compacta. Rendimento baixo e uniforme.`
        },
        {
          id: "LISTA-Q15",
          numero: 15,
          origem: "Lista P1",
          dificuldade: "Difícil",
          relevancia: "Baixa",
          enunciado: `Duas turmas (A e B) realizaram uma prova (0 a 100).<br><strong>Turma A:</strong> 45, 48, 52, 55, 58, 60, 62, 65, 68, 70, 72, 75, 78, 80, 82, 85, 88, 90, 92, 95.<br><strong>Turma B:</strong> 30, 40, 55, 60, 62, 65, 68, 70, 71, 72, 73, 74, 75, 76, 78, 80, 82, 90, 95, 100.`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) Determine os 5 números-resumo de cada turma e o AIQ.`, resposta: `<strong>Turma A:</strong> Min=45; Q1=59; Med=71; Q3=83,5; Max=95. \\( AIQ = 24,5 \\).<br><strong>Turma B:</strong> Min=30; Q1=63,5; Med=72,5; Q3=79; Max=100. \\( AIQ = 15,5 \\).` },
            { id: "B", enunciado: `b) Verifique se existem valores atípicos (outliers) utilizando a regra do AIQ.`, resposta: `<strong>Turma A:</strong> Limites: [22,25 ; 120,25]. Não há outliers.<br><strong>Turma B:</strong> Limites: [40,25 ; 102,25]. Outliers: 30 e 40.` }
          ]
        }
      ]
    },

    // ==========================================
    // SEÇÃO 3: DISPERSÃO, FORMA E SEPARATRIZES (P2)
    // ==========================================
    {
      materia: "Dispersão, Forma e Separatrizes",
      subtopico: "Tipos de Amostragem",
      secId: "dispersao_forma_p2",
      exercicios: [
        {
          id: "PROVA-P2-Q01",
          numero: 1,
          origem: "Provas",
          dificuldade: "Fácil",
          relevancia: "Muito Alta",
          enunciado: `1. Indique quais tipos de amostragem foram elaboradas nos itens abaixo:`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) Um hospital quer um levantamento com os membros religiosos da cidade sobre o que eles esperam da capela do hospital, então escolheu aleatoriamente 5 encontros religiosos da cidade e fez a pesquisa com todos os participantes desses encontros.`, resposta: `Amostragem por Conglomerados. A população foi dividida em grupos (os encontros religiosos). O hospital sorteou alguns desses grupos na sua totalidade e inquiriu todos os elementos que pertenciam aos aglomerados selecionados.` },
            { id: "B", enunciado: `b) Trabalhadores da segurança de um aeroporto escolhem aleatoriamente uma das primeiras 50 pessoas para passar por uma verificação de segurança extra. Depois dessa pessoa, o procedimento é repetido a cada 50 pessoas.`, resposta: `Amostragem Sistemática. Foi estabelecido um ponto de partida aleatório e, a partir daí, os indivíduos foram selecionados mediante um intervalo fixo e regular (a cada 50 pessoas).` }
          ]
        }
      ]
    },
    {
      materia: "Dispersão, Forma e Separatrizes",
      subtopico: "Separatrizes e Posição",
      secId: "dispersao_forma_p2",
      exercicios: [
        {
          id: "LISTAP2-Q11",
          numero: 11,
          origem: "Lista P2",
          dificuldade: "Difícil",
          relevancia: "Alta",
          enunciado: `Para a distribuição de frequências abaixo, calcule as separatrizes solicitadas.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Classes</th><th style='border:1px solid var(--border); padding:8px;'>Frequências</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>2.000 |- 4.000</td><td style='border:1px solid var(--border); padding:8px;'>18</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>4.000 |- 6.000</td><td style='border:1px solid var(--border); padding:8px;'>45</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>6.000 |- 8.000</td><td style='border:1px solid var(--border); padding:8px;'>102</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>8.000 |- 10.000</td><td style='border:1px solid var(--border); padding:8px;'>143</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>10.000 |- 12.000</td><td style='border:1px solid var(--border); padding:8px;'>51</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>12.000 |- 14.000</td><td style='border:1px solid var(--border); padding:8px;'>41</td></tr></table>`,
          resposta: `Total de elementos \\( N = 400 \\).`,
          itens: [
            { id: "A", enunciado: `a) O décimo decil \\((D_{10}) \\).`, resposta: `Mesma posição que o \\(P_{10} \\) (posição 40). A classe contendo a posição 40 é 4.000 |- 6.000.<br>$$D_{10} = 4.000 + \\left(\\frac{40 - 18}{45}\\right) \\cdot 2.000 = 4.977,77$$` },
            { id: "B", enunciado: `b) O primeiro e o terceiro quartil \\((Q_1, Q_3) \\) e a Amplitude Interquartílica \\((AIQ) \\).`, resposta: `<strong>Primeiro Quartil (\\( Q_1 \\)):</strong> Posição 100 (classe 6.000 |- 8.000).<br>$$Q_1 = 6.000 + \\left(\\frac{100 - 63}{102}\\right) \\cdot 2.000 = 6.725,50$$<br><strong>Terceiro Quartil (\\( Q_3 \\)):</strong> Posição 300 (classe 8.000 |- 10.000).<br>$$Q_3 = 8.000 + \\left(\\frac{300 - 165}{143}\\right) \\cdot 2.000 = 9.888,11$$<br><strong>Amplitude Interquartílica (AIQ):</strong><br>$$AIQ = Q_3 - Q_1 = 9.888,11 - 6.725,50 = 3.162,61$$` },
            { id: "C", enunciado: `c) O nonagésimo quinto percentil \\((P_{95}) \\).`, resposta: `Posição 380 (classe 12.000 |- 14.000).<br>$$P_{95} = 12.000 + \\left(\\frac{380 - 359}{41}\\right) \\cdot 2.000 = 13.024,40$$` }
          ]
        },
        {
          id: "LISTAP2-Q12",
          numero: 12,
          origem: "Lista P2",
          dificuldade: "Médio",
          relevancia: "Média",
          enunciado: `A tabela abaixo representa os dados coletados sobre visitas diárias a um site de acordo com a faixa etária dos usuários. Calcule as separatrizes pedidas.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Idade</th><th style='border:1px solid var(--border); padding:8px;'>Usuários</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>15 |- 25</td><td style='border:1px solid var(--border); padding:8px;'>6</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>25 |- 35</td><td style='border:1px solid var(--border); padding:8px;'>7</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>35 |- 45</td><td style='border:1px solid var(--border); padding:8px;'>4</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>45 |- 55</td><td style='border:1px solid var(--border); padding:8px;'>3</td></tr></table>`,
          resposta: `Total de usuários \\( N = 20 \\).`,
          itens: [
            { id: "A", enunciado: `a) Primeiro quartil.`, resposta: `Posição \\( 20/4 = 5 \\) (Classe 15 |- 25).<br>$$Q_1 = 15 + \\left(\\frac{5 - 0}{6}\\right) \\cdot 10 = 23,33$$` },
            { id: "B", enunciado: `b) Terceiro decil.`, resposta: `Posição \\( (3 \\times 20)/10 = 6 \\) (Classe 15 |- 25).<br>$$D_3 = 15 + \\left(\\frac{6 - 0}{6}\\right) \\cdot 10 = 25,00$$` },
            { id: "C", enunciado: `c) Octogésimo percentil.`, resposta: `Posição \\( (80 \\times 20)/100 = 16 \\) (Classe 35 |- 45. Freq. acum. anterior = 13).<br>$$P_{80} = 35 + \\left(\\frac{16 - 13}{4}\\right) \\cdot 10 = 42,50$$` }
          ]
        }
      ]
    },
    {
      materia: "Dispersão, Forma e Separatrizes",
      subtopico: "Dispersão em Dados Agrupados",
      secId: "dispersao_forma_p2",
      exercicios: [
        {
          id: "LISTAP2-Q01",
          numero: 1,
          origem: "Lista P2",
          dificuldade: "Médio",
          relevancia: "Alta",
          enunciado: `Seja a distribuição de frequências abaixo resultado da observação de pesos, em kg, de um grupo de 50 pessoas adultas. Calcule suas medidas de dispersão.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Pesos (Kg)</th><th style='border:1px solid var(--border); padding:8px;'>Indivíduos</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>46 |- 56</td><td style='border:1px solid var(--border); padding:8px;'>4</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>56 |- 66</td><td style='border:1px solid var(--border); padding:8px;'>10</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>66 |- 76</td><td style='border:1px solid var(--border); padding:8px;'>16</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>76 |- 86</td><td style='border:1px solid var(--border); padding:8px;'>12</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>86 |- 96</td><td style='border:1px solid var(--border); padding:8px;'>8</td></tr></table>`,
          resposta: `A média calculada através dos pontos médios \\((x_i) \\) é \\( \\bar{x} = 73 \\).`,
          itens: [
            { id: "A", enunciado: `a) Desvio Médio.`, resposta: `$$dm(x) = 9,6$$` },
            { id: "B", enunciado: `b) Variância Amostral e Desvio Padrão.`, resposta: `Variância: $$v(x) = 138,78$$<br>Desvio Padrão: $$\\sigma_x = \\pm 11,78$$` },
            { id: "C", enunciado: `c) Coeficiente de Variação.`, resposta: `$$CV(x) = 16,14\\%$$` }
          ]
        },
        {
          id: "PROVA-P2-Q03",
          numero: 3,
          origem: "Provas",
          dificuldade: "Médio",
          relevancia: "Muito Alta",
          enunciado: `Uma turma de alfabetização contém 12 alunos. Sabe-se que a média é 19,5. Calcule a variância e o desvio padrão das idades.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Idades</th><th style='border:1px solid var(--border); padding:8px;'>Alunos (\\(f_i\\))</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>13 |- 16</td><td style='border:1px solid var(--border); padding:8px;'>2</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>16 |- 19</td><td style='border:1px solid var(--border); padding:8px;'>4</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>19 |- 22</td><td style='border:1px solid var(--border); padding:8px;'>3</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>22 |- 25</td><td style='border:1px solid var(--border); padding:8px;'>2</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>25 |- 28</td><td style='border:1px solid var(--border); padding:8px;'>1</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'><strong>Total</strong></td><td style='border:1px solid var(--border); padding:8px;'><strong>12</strong></td></tr></table>`,
          resposta: `Cálculo dos pontos médios \\((x_i)\\) para cada classe e dos desvios quadráticos ponderados \\((x_i - \\bar{x})^2 \\cdot f_i\\), sabendo que a Média \\((\\bar{x})\\) é 19,5:<br><br>• Classe 1 \\((13 \\vdash 16)\\): \\(x_1 = 14,5 \\Rightarrow (14,5 - 19,5)^2 \\cdot 2 = (-5)^2 \\cdot 2 = 25 \\cdot 2 = 50\\)<br>• Classe 2 \\((16 \\vdash 19)\\): \\(x_2 = 17,5 \\Rightarrow (17,5 - 19,5)^2 \\cdot 4 = (-2)^2 \\cdot 4 = 4 \\cdot 4 = 16\\)<br>• Classe 3 \\((19 \\vdash 22)\\): \\(x_3 = 20,5 \\Rightarrow (20,5 - 19,5)^2 \\cdot 3 = (1)^2 \\cdot 3 = 1 \\cdot 3 = 3\\)<br>• Classe 4 \\((22 \\vdash 25)\\): \\(x_4 = 23,5 \\Rightarrow (23,5 - 19,5)^2 \\cdot 2 = (4)^2 \\cdot 2 = 16 \\cdot 2 = 32\\)<br>• Classe 5 \\((25 \\vdash 28)\\): \\(x_5 = 26,5 \\Rightarrow (26,5 - 19,5)^2 \\cdot 1 = (7)^2 \\cdot 1 = 49 \\cdot 1 = 49\\)<br><br>A soma total dos desvios quadráticos é: \\(50 + 16 + 3 + 32 + 49 = 150\\).<br><br>Tratando-se de uma turma amostral de alunos, dividimos por \\(n-1\\):<br>\\(n = 12\\) alunos &rarr; Denominador \\(= 12 - 1 = 11\\).<br><br>• <strong>Variância (\\(S^2\\)):</strong> \\(150 \\div 11 \\approx 13,63\\)<br>• <strong>Desvio Padrão (S):</strong> \\(\\sqrt{13,63} \\approx 3,69\\)`
        }
      ]
    },
    {
      materia: "Dispersão, Forma e Separatrizes",
      subtopico: "Comparação e Dispersão Relativa",
      secId: "dispersao_forma_p2",
      exercicios: [
        {
          id: "LISTAP2-Q02",
          numero: 2,
          origem: "Lista P2",
          dificuldade: "Médio",
          relevancia: "Alta",
          enunciado: `Cinco pessoas, que se submeteram a uma mesma cirurgia no joelho, usaram dois instrumentos para indicar o nível de dor 12 horas após a operação. A seguir estão os escores de dor de cada pessoa, em cada instrumento. Com base nos dados, calcule para cada instrumento:<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Pessoa</th><th style='border:1px solid var(--border); padding:8px;'>A</th><th style='border:1px solid var(--border); padding:8px;'>B</th><th style='border:1px solid var(--border); padding:8px;'>C</th><th style='border:1px solid var(--border); padding:8px;'>D</th><th style='border:1px solid var(--border); padding:8px;'>E</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Dor (Inst. 1)</td><td style='border:1px solid var(--border); padding:8px;'>8</td><td style='border:1px solid var(--border); padding:8px;'>6</td><td style='border:1px solid var(--border); padding:8px;'>4</td><td style='border:1px solid var(--border); padding:8px;'>3</td><td style='border:1px solid var(--border); padding:8px;'>4</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Dor (Inst. 2)</td><td style='border:1px solid var(--border); padding:8px;'>9</td><td style='border:1px solid var(--border); padding:8px;'>7</td><td style='border:1px solid var(--border); padding:8px;'>4</td><td style='border:1px solid var(--border); padding:8px;'>4</td><td style='border:1px solid var(--border); padding:8px;'>6</td></tr></table>`,
          resposta: `Para o Inst. 1: Média = 5, Moda = 4.<br>Para o Inst. 2: Média = 6, Moda = 4.`,
          itens: [
            { id: "A", enunciado: `a) Desvio médio.`, resposta: `Inst. 1: \\( dm(1) = 1,6 \\)<br>Inst. 2: \\( dm(2) = 1,6 \\)` },
            { id: "B", enunciado: `b) Variância.`, resposta: `Inst. 1: \\( V(1) = 4 \\)<br>Inst. 2: \\( V(2) = 4,5 \\)` },
            { id: "C", enunciado: `c) Desvio padrão.`, resposta: `Inst. 1: \\( \\sigma(1) = 2 \\)<br>Inst. 2: \\( \\sigma(2) = 2,12 \\)` },
            { id: "D", enunciado: `d) Coeficiente de variação. Interprete.`, resposta: `Inst. 1: \\(CV(1) = 40\\% \\)<br>Inst. 2: \\(CV(2) = 35,36\\% \\)<br><strong>Interpretação:</strong> O Instrumento 1 apresenta maior variabilidade relativa do que o Instrumento 2.` },
            { id: "E", enunciado: `e) Coeficiente de Assimetria.`, resposta: `Inst. 1: \\( \\Delta S_1 = \\frac{5 - 4}{2} = 0,5 \\)<br>Inst. 2: \\( \\Delta S_2 = \\frac{6 - 4}{2,1} = 0,95 \\)` }
          ]
        },
        {
          id: "LISTAP2-Q07",
          numero: 7,
          origem: "Lista P2",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `O atributo X tem média amostral 20 e variância amostral 2,56. O atributo Y tem média amostral 45 e desvio padrão amostral 6,2.`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) Calcule o valor do coeficiente de variação para ambas as variáveis.`, resposta: `<strong>Variável X:</strong> \\( \\bar{x} = 20 \\), \\( \\sigma_x = \\sqrt{2,56} = 1,6 \\).<br>$$CV(X) = \\frac{1,6}{20} \\times 100 = 8,00\\%$$<br><strong>Variável Y:</strong> \\( \\bar{y} = 45 \\), \\( \\sigma_y = 6,2 \\).<br>$$CV(Y) = \\frac{6,2}{45} \\times 100 = 13,78\\%$$` },
            { id: "B", enunciado: `b) O que se pode interpretar a partir desses coeficientes?`, resposta: `Ambas as variáveis têm baixa dispersão (\\(< 30\\% \\)). No entanto, os dados da variável X são relativamente menos dispersos do que os da variável Y.` }
          ]
        },
        {
          id: "PDF-P2-001",
          origem: "PDF Matéria",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Em duas rodas de amigos, foi pesquisado as notas que tinham obtido em um trabalho do curso. Cada grupo tinha três pessoas e as notas estão descritas abaixo. Calcule o desvio médio.<br><br>Roda 1 = {3, 10, 8}<br>Roda 2 = {7, 6, 8}`,
          resposta: `Roda 1: DM = 2,67<br>Roda 2: DM = 0,67<br>(A Roda 2 afasta-se menos da média, sendo mais homogênea).`
        },
        {
          id: "PDF-P2-002",
          origem: "PDF Matéria",
          dificuldade: "Médio",
          relevancia: "Média",
          enunciado: `Voltando à situação das rodas entre amigos do exercício anterior, calcule a variância, o desvio padrão e o coeficiente de variação.`,
          resposta: `<strong>Roda 1:</strong> S² = 13 | S = 3,61 | CV = 51,57% (Alta dispersão).<br><strong>Roda 2:</strong> S² = 1 | S = 1 | CV = 14,29% (Baixa dispersão).`
        },
        {
          id: "PDF-P2-003",
          origem: "PDF Matéria",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Um professor de educação física registrou o tempo de corrida de três alunos na esteira: o primeiro correu 40 minutos, o segundo 45 e o terceiro 50. Calcule a variância e o desvio padrão do tempo.`,
          resposta: `Média = 45 min.<br>Variância (S²) = 25 min².<br>Desvio Padrão (S) = 5 min.`
        },
        {
          id: "PDF-P2-004",
          origem: "PDF Matéria",
          dificuldade: "Fácil",
          relevancia: "Alta",
          enunciado: `Um médico descreveu as medidas das estaturas e dos pesos de um mesmo grupo de indivíduos. Calcule o coeficiente de dispersão (variação) para a estatura e para o peso.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Medidas</th><th style='border:1px solid var(--border); padding:8px;'>Média (X)</th><th style='border:1px solid var(--border); padding:8px;'>Desvio Padrão (S)</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Estaturas</td><td style='border:1px solid var(--border); padding:8px;'>175 cm</td><td style='border:1px solid var(--border); padding:8px;'>5,0 cm</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Pesos</td><td style='border:1px solid var(--border); padding:8px;'>68 kg</td><td style='border:1px solid var(--border); padding:8px;'>2,0 kg</td></tr></table>`,
          resposta: `CV (Estaturas) = 2,85%<br>CV (Pesos) = 2,94%<br><br>(A variável peso apresenta maior grau de dispersão relativa do que a estatura).`
        },
        {
          id: "PROVA-P2-Q04",
          numero: 4,
          origem: "Provas",
          dificuldade: "Médio",
          relevancia: "Muito Alta",
          enunciado: `Um analista está comparando a variabilidade relativa dos salários em dois setores da economia (A e B). Os dados coletados apresentam as seguintes estatísticas descritivas:<br>• Setor A: Média salarial: R$ 5.200,00 | Desvio padrão: R$ 1.040,00<br>• Setor B: Média salarial: R$ 8.600,00 | Desvio padrão: R$ 1.290,00`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) Calcule o coeficiente de variação para cada setor. Compare a variabilidade relativa dos salários entre os dois setores. Qual setor apresenta maior dispersão relativa em relação à sua média?`, resposta: `O Coeficiente de Variação (CV) é dado por \\(CV = \\frac{\\sigma}{\\bar{x}}\\):<br>• Setor A: \\(CV_A = \\frac{1040}{5200} = 0,20\\) (ou 20%)<br>• Setor B: \\(CV_B = \\frac{1290}{8600} = 0,15\\) (ou 15%)<br><br>O Setor A apresenta a maior dispersão relativa (20%) em relação à sua média.` },
            { id: "B", enunciado: `b) Considerando que o Setor A representa o comércio varejista e o Setor B o setor financeiro, como você interpretaria esses resultados em termos de desigualdade salarial?`, resposta: `Em termos de desigualdade salarial, a discrepância proporcional entre ordenados é mais severa no comércio varejista (Setor A). Embora o setor financeiro (Setor B) tenha uma variação absoluta maior em reais (R$ 1.290), esse impacto é diluído pela média salarial elevada. No comércio varejista, a variabilidade afeta muito mais o poder de compra da categoria, evidenciando uma desigualdade estrutural maior.` }
          ]
        }
      ]
    },
    {
      materia: "Dispersão, Forma e Separatrizes",
      subtopico: "Média e Variância Ponderada",
      secId: "dispersao_forma_p2",
      exercicios: [
        {
          id: "LISTAP2-Q03",
          numero: 3,
          origem: "Lista P2",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Um candidato obteve, nas diversas provas de um concurso, as seguintes notas com seus respectivos pesos descritas abaixo.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Matéria</th><th style='border:1px solid var(--border); padding:8px;'>Nota</th><th style='border:1px solid var(--border); padding:8px;'>Peso</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Português</td><td style='border:1px solid var(--border); padding:8px;'>66</td><td style='border:1px solid var(--border); padding:8px;'>3</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Contabilidade</td><td style='border:1px solid var(--border); padding:8px;'>63</td><td style='border:1px solid var(--border); padding:8px;'>3</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Estatística</td><td style='border:1px solid var(--border); padding:8px;'>70</td><td style='border:1px solid var(--border); padding:8px;'>2</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Direito</td><td style='border:1px solid var(--border); padding:8px;'>79</td><td style='border:1px solid var(--border); padding:8px;'>2</td></tr></table>`,
          resposta: `Média Ponderada \\((\\bar{x}) \\): 68,5.<br>Variância Populacional \\((V(x)) \\): 33,45.`,
          itens: [
            { id: "A", enunciado: `a) Calcule o desvio padrão das notas deste candidato.`, resposta: `<strong>Desvio Padrão (\\( \\sigma_x \\)):</strong> \\( \\pm 5,78 \\).` },
            { id: "B", enunciado: `b) Calcule e interprete o coeficiente de variação.`, resposta: `<strong>Coeficiente de Variação (\\(CV(x) \\)):</strong> 8,44%.<br><strong>Interpretação:</strong> O valor do CV indica que a dispersão é baixa em torno da média das notas do candidato.` }
          ]
        }
      ]
    },
    {
      materia: "Dispersão, Forma e Separatrizes",
      subtopico: "Assimetria e Curtose",
      secId: "dispersao_forma_p2",
      exercicios: [
        {
          id: "LISTAP2-Q04",
          numero: 4,
          origem: "Lista P2",
          dificuldade: "Difícil",
          relevancia: "Alta",
          enunciado: `A tabela abaixo mostra as medidas calculadas das distribuições X, Y e Z. Dados os valores, calcule e interprete os coeficientes solicitados.<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Medidas</th><th style='border:1px solid var(--border); padding:8px;'>X</th><th style='border:1px solid var(--border); padding:8px;'>Y</th><th style='border:1px solid var(--border); padding:8px;'>Z</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Média</td><td style='border:1px solid var(--border); padding:8px;'>5</td><td style='border:1px solid var(--border); padding:8px;'>103,9</td><td style='border:1px solid var(--border); padding:8px;'>1.063,2</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Moda</td><td style='border:1px solid var(--border); padding:8px;'>3</td><td style='border:1px solid var(--border); padding:8px;'>125</td><td style='border:1px solid var(--border); padding:8px;'>253,6</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>Desvio Padrão</td><td style='border:1px solid var(--border); padding:8px;'>2</td><td style='border:1px solid var(--border); padding:8px;'>28,7</td><td style='border:1px solid var(--border); padding:8px;'>189,6</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>1º Quartil (\\( Q_1 \\))</td><td style='border:1px solid var(--border); padding:8px;'>2</td><td style='border:1px solid var(--border); padding:8px;'>16,3</td><td style='border:1px solid var(--border); padding:8px;'>321,5</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>3º Quartil (\\( Q_3 \\))</td><td style='border:1px solid var(--border); padding:8px;'>8</td><td style='border:1px solid var(--border); padding:8px;'>75,9</td><td style='border:1px solid var(--border); padding:8px;'>1.452,6</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>10º Percentil (\\(P_{10} \\))</td><td style='border:1px solid var(--border); padding:8px;'>3</td><td style='border:1px solid var(--border); padding:8px;'>22,1</td><td style='border:1px solid var(--border); padding:8px;'>254,8</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>90º Percentil (\\(P_{90} \\))</td><td style='border:1px solid var(--border); padding:8px;'>15</td><td style='border:1px solid var(--border); padding:8px;'>95,8</td><td style='border:1px solid var(--border); padding:8px;'>1.325,8</td></tr></table>`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) Coeficientes de assimetria (usando Média, Moda e Desvio Padrão) e interpretação.`, resposta: `<strong>Coeficiente de Assimetria (\\( \\Delta S \\)):</strong><br>\\( \\Delta S(X) = 1 \\)<br>\\( \\Delta S(Y) = -0,74 \\)<br>\\( \\Delta S(Z) = 4,27 \\)<br><strong>Interpretação:</strong> As distribuições X e Z são assimétricas positivas (à direita), e a distribuição Y é assimétrica negativa (à esquerda).` },
            { id: "B", enunciado: `b) Coeficientes de curtose e interpretação.`, resposta: `<strong>Coeficiente de Curtose (\\( K \\)):</strong><br>Utilizando a fórmula \\(K = \\frac{Q_3 - Q_1}{2(P_{90} - P_{10})} \\):<br>\\( K(X) = 0,25 \\)<br>\\( K(Y) = 0,40 \\)<br>\\( K(Z) = 0,53 \\)<br><strong>Interpretação:</strong> O padrão normal de curtose é 0,263. A distribuição X (\\( < 0,263 \\)) é <strong>Leptocúrtica</strong>. As distribuições Y e Z (\\( > 0,263 \\)) são <strong>Platicúrticas</strong>.` }
          ]
        },
        {
          id: "PROVA-P2-Q02",
          numero: 2,
          origem: "Provas",
          dificuldade: "Médio",
          relevancia: "Muito Alta",
          enunciado: `Um órgão de planejamento governamental está avaliando a distribuição da renda per capita entre os municípios de um determinado estado, com o objetivo de direcionar políticas públicas de combate à desigualdade. A equipe de análise produziu o seguinte resumo estatístico com base nos dados coletados:<br>• Média: R$ 850,00<br>• Mediana: R$ 700,00<br>• Moda: R$ 600,00<br>• Coeficiente de curtose: 0,213<br><br>Com base nessas informações, responda às perguntas abaixo:`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) Interprete a assimetria da distribuição da renda per capita. Que tipo de política pública pode ser sugerida com base nessa informação?`, resposta: `A distribuição é assimétrica à direita (ou positiva), uma vez que a Média (850) > Mediana (700) > Moda (600). Isto significa que a grande maioria dos municípios possui uma renda mais baixa, enquanto uma pequena quantidade de municípios com rendas extremamente elevadas puxa a média para cima. Sugere-se a aplicação de políticas redistributivas focadas na base, aumentando repasses para os municípios mais pobres.` },
            { id: "B", enunciado: `b) O valor do coeficiente de curtose indica uma distribuição mais ou menos concentrada em torno da média? O que isso pode representar em termos de variação de renda entre os municípios?`, resposta: `O coeficiente de curtose de 0,213 é inferior à referência de 0,263, classificando a distribuição como leptocúrtica. Isso indica uma distribuição mais concentrada em torno da média, mas com caudas mais pesadas. Representa que, embora exista um bloco de municípios com rendas semelhantes, existem extremos pronunciados (extrema riqueza ou extrema pobreza) ditando a desigualdade no estado.` }
          ]
        }
      ]
    },
    {
      materia: "Dispersão, Forma e Separatrizes",
      subtopico: "Remoção de Outliers (Regra dos 2 Desvios)",
      secId: "dispersao_forma_p2",
      exercicios: [
        {
          id: "LISTAP2-Q06",
          numero: 6,
          origem: "Lista P2",
          dificuldade: "Difícil",
          relevancia: "Alta",
          enunciado: `Um órgão do governo está interessado em determinar padrões sobre o investimento em educação, por habitante, realizado pelas prefeituras. De um levantamento de dez cidades, foram obtidos os valores: 20, 16, 14, 8, 19, 15, 14, 16, 19 e 18.<br><br>Será considerado como investimento básico a média final das observações calculada em três passos. Siga-os e determine o resultado final.`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `Passo 1. Obtém-se a média e o desvio padrão iniciais do conjunto.`, resposta: `\\( \\bar{x} = 15,9 \\)<br>Variância \\( v(x) = 12,32 \\) e Desvio Padrão \\( \\sigma_x = 3,51 \\).` },
            { id: "B", enunciado: `Passo 2. Eliminam-se do conjunto aquelas observações que forem superiores à média inicial mais duas vezes o desvio padrão, ou inferiores à média inicial menos duas vezes o desvio padrão.`, resposta: `Calculando o intervalo de aceitação \\([\\bar{x} - 2\\sigma_x ; \\bar{x} + 2\\sigma_x] \\):<br>\\([15,9 - 7,02 ; 15,9 + 7,02] = [8,88 ; 22,92] \\).<br>Deve-se excluir as cidades com investimentos fora desse intervalo. A única cidade que sai do estudo é a cidade com o valor 8.` },
            { id: "C", enunciado: `Passo 3. Calcula-se a média final (investimento básico) com o novo conjunto de observações.`, resposta: `Calculando a nova média sem o valor 8 (novo n = 9):<br>$$\\bar{x}_{final} = 16,8$$` }
          ]
        }
      ]
    },

    // ==========================================
    // SEÇÃO 4: DISTRIBUIÇÃO NORMAL E CORRELAÇÃO (P2)
    // ==========================================
    {
      materia: "Distribuição Normal e Correlação",
      subtopico: "Escala de Desvios (Z-Score)",
      secId: "normal_correlacao_p2",
      exercicios: [
        {
          id: "LISTAP2-Q05",
          numero: 5,
          origem: "Lista P2",
          dificuldade: "Fácil",
          relevancia: "Média",
          enunciado: `Suponha que as notas de um vestibular tenham distribuição normal com média 60 e desvio padrão de 15 pontos.`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) Se você prestou este vestibular e obteve nota igual a 40 pontos, qual a sua posição em termos de unidades de desvios padrão, com relação à média das notas?`, resposta: `$$Z = \\frac{40 - 60}{15} = -1,33 \\text{ desvios padrão}$$` },
            { id: "B", enunciado: `b) Se foram considerados aprovados os candidatos que obtiveram nota mínima correspondente a 1 desvio padrão acima da média, qual a nota mínima de aprovação na escala original?`, resposta: `$$60 + 1(15) = 75 \\text{ pontos}$$` },
            { id: "C", enunciado: `c) Se a nota mínima de aprovação foi de 2 desvios padrão acima da média, qual o valor na escala original?`, resposta: `$$60 + 2(15) = 90 \\text{ pontos}$$` },
            { id: "D", enunciado: `d) Se foi 2,5 desvios padrão acima da média, qual o valor?`, resposta: `$$60 + 2,5(15) = 97,5 \\text{ pontos}$$` },
            { id: "E", enunciado: `e) Se foram considerados reprovados os que obtiveram nota mínima correspondente a 0,5 desvios padrão abaixo da média, qual a nota de reprovação?`, resposta: `$$60 - 0,5(15) = 52,5 \\text{ pontos}$$` }
          ]
        }
      ]
    },
    {
      materia: "Distribuição Normal e Correlação",
      subtopico: "Coeficiente de Pearson e Interpretação",
      secId: "normal_correlacao_p2",
      exercicios: [
        {
          id: "LISTAP2-Q09",
          numero: 9,
          origem: "Lista P2",
          dificuldade: "Fácil",
          relevancia: "Alta",
          enunciado: `Um pesquisador coletou dados sobre o número de horas de estudo por semana (X) e as notas finais (Y, em escala de 0 a 10) de 4 alunos. Os pares ordenados (X, Y) são: Aluno 1 (2, 4); Aluno 2 (4, 6); Aluno 3 (6, 8); e Aluno 4 (8, 10).`,
          resposta: `Valores descritivos: \\( \\bar{x} = 5 \\), \\( \\bar{y} = 7 \\), \\( \\sum(x_i - \\bar{x})^2 = 20 \\), \\( \\sum(y_i - \\bar{y})^2 = 20 \\), \\( \\sum(x_i - \\bar{x})(y_i - \\bar{y}) = 20 \\).`,
          itens: [
            { id: "A", enunciado: `a) Calcule o coeficiente de correlação de Pearson entre as horas de estudo e as notas finais. Interprete o resultado.`, resposta: `$$r = 1$$
<br><strong>Interpretação:</strong> O coeficiente \\( r = 1 \\) indica uma correlação linear positiva perfeita entre as horas de estudo e as notas.` },
            { id: "B", enunciado: `b) Com base no coeficiente calculado, é possível afirmar que estudar mais horas causa um aumento na nota? Justifique sua resposta.`, resposta: `Não. Apenas com a correlação estatística não podemos afirmar causa e efeito direto. Correlação não implica causalidade. Existem outras variáveis não observadas (qualidade do estudo, conhecimento prévio, etc.) que influenciam a nota.` }
          ]
        },
        {
          id: "LISTAP2-Q10",
          numero: 10,
          origem: "Lista P2",
          dificuldade: "Médio",
          relevancia: "Muito Alta",
          enunciado: `Um pesquisador da área de saúde está estudando a relação entre horas de atividade física praticada por semana (X) e o nível de colesterol LDL (Y) em mg/dL. Os dados de cinco pacientes (X, Y) foram: (0, 160), (1, 145), (3, 120), (5, 110), (6, 100).<br><br>Resultados descritivos das somatórias: \\( \\bar{x} = 3 \\), \\( \\bar{y} = 127 \\).<br>\\( \\sum(x_i - \\bar{x})^2 = 26 \\) ; \\( \\sum(y_i - \\bar{y})^2 = 2.480 \\) ; \\( \\sum(x_i - \\bar{x})(y_i - \\bar{y}) = -250 \\).`,
          resposta: ``,
          itens: [
            { id: "A", enunciado: `a) Calcule o coeficiente de correlação linear de Pearson e interprete o valor obtido.`, resposta: `$$ r = \\frac{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum(x_i - \\bar{x})^2 \\cdot \\sum(y_i - \\bar{y})^2}} = \\frac{-250}{\\sqrt{26 \\times 2480}} \\approx -0,985 $$<br><strong>Interpretação:</strong> O coeficiente \\( r \\approx -0,985 \\) indica uma correlação linear negativa muito forte entre as horas de atividade física e o nível de colesterol LDL (quando um sobe, o outro desce).` },
            { id: "B", enunciado: `b) Com base nos resultados, que tipo de recomendação um profissional de saúde poderia oferecer em uma campanha de prevenção?`, resposta: `A análise fornece evidência quantitativa forte para apoiar que o exercício regular diminui o colesterol. O profissional pode incentivar a prática regular, mostrando que a *quantidade* de horas semanais está inversamente e fortemente associada à redução do LDL. No entanto, é prudente lembrar que do ponto de vista puramente estatístico, correlação não é sinônimo absoluto de causalidade.` }
          ]
        },
        {
          id: "PDF-P2-005",
          origem: "PDF Matéria",
          dificuldade: "Médio",
          relevancia: "Alta",
          enunciado: `Um educador deseja investigar se existe relação entre o tempo diário de leitura (em horas) e o desempenho em um teste de vocabulário (pontuação de 0 a 100). Os dados coletados de quatro estudantes são:<br><br><table style='width:100%; border-collapse:collapse; background-color:var(--bg); text-align:center;'><tr style='background-color:rgba(128,128,128,0.1);'><th style='border:1px solid var(--border); padding:8px;'>Estudante</th><th style='border:1px solid var(--border); padding:8px;'>Tempo de Leitura</th><th style='border:1px solid var(--border); padding:8px;'>Pontuação no Teste</th></tr><tr><td style='border:1px solid var(--border); padding:8px;'>A</td><td style='border:1px solid var(--border); padding:8px;'>0,5</td><td style='border:1px solid var(--border); padding:8px;'>55</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>B</td><td style='border:1px solid var(--border); padding:8px;'>1,0</td><td style='border:1px solid var(--border); padding:8px;'>60</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>C</td><td style='border:1px solid var(--border); padding:8px;'>1,5</td><td style='border:1px solid var(--border); padding:8px;'>55</td></tr><tr><td style='border:1px solid var(--border); padding:8px;'>D</td><td style='border:1px solid var(--border); padding:8px;'>2,0</td><td style='border:1px solid var(--border); padding:8px;'>70</td></tr></table>`,
          resposta: `r = 0,73.<br><br>(Indica uma forte correlação linear positiva entre o tempo de leitura e a pontuação no teste).`
        }
      ]
    }
  ]
};