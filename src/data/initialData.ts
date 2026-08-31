import { AccountProfile, Subject, Topic, Question, Flashcard, StudySession, Simulado } from '../types';

export const INITIAL_ACCOUNTS: AccountProfile[] = [
  {
    id: 'acc-conta1',
    name: 'Conta 1: Auditor SEFAZ-SP',
    shortCode: 'C1',
    avatarColor: 'bg-emerald-600',
    targetExam: 'SEFAZ-SP - Auditor Fiscal de Rendas (AFR)',
    targetBanca: 'Vunesp',
    examDate: '2026-11-22',
    weeklyHoursGoal: 30,
    totalHoursGoal: 650,
    completedHours: 342,
    totalQuestionsSolved: 1240,
    totalCorrectQuestions: 968, // 78% accuracy
    isPrimary: true
  },
  {
    id: 'acc-conta2',
    name: 'Conta 2: Auditor Receita Federal',
    shortCode: 'C2',
    avatarColor: 'bg-amber-600',
    targetExam: 'Receita Federal do Brasil - Auditor Fiscal (AFRFB)',
    targetBanca: 'FGV',
    examDate: '2027-03-15',
    weeklyHoursGoal: 35,
    totalHoursGoal: 800,
    completedHours: 215,
    totalQuestionsSolved: 850,
    totalCorrectQuestions: 620, // 72.9% accuracy
    isPrimary: false
  },
  {
    id: 'acc-conta3',
    name: 'Conta 3: Fiscal de Tributos ISS-Rio',
    shortCode: 'C3',
    avatarColor: 'bg-blue-600',
    targetExam: 'ISS Rio de Janeiro - Fiscal de Rendas Municipal',
    targetBanca: 'FGV',
    examDate: '2026-12-10',
    weeklyHoursGoal: 25,
    totalHoursGoal: 500,
    completedHours: 110,
    totalQuestionsSolved: 420,
    totalCorrectQuestions: 315, // 75% accuracy
    isPrimary: false
  }
];

export const INITIAL_SUBJECTS: Subject[] = [
  {
    id: 'subj-contabilidade',
    name: 'Contabilidade Geral e Avançada',
    code: 'CONT',
    category: 'Fiscal',
    weight: 2.5,
    color: '#059669', // emerald
    description: 'Balanço Patrimonial, DRE, Lançamentos, CPCs (00, 01, 03, 16, 27, 47) e Consolidação.',
    iconName: 'Calculator'
  },
  {
    id: 'subj-tributario',
    name: 'Direito Tributário',
    code: 'DTRIB',
    category: 'Jurídica',
    weight: 2.5,
    color: '#d97706', // amber
    description: 'Sistema Tributário Nacional, CTN, Espécies Tributárias, Imunidades e Isenções.',
    iconName: 'Scale'
  },
  {
    id: 'subj-leg-estadual',
    name: 'Legislação Tributária Estadual',
    code: 'LTE',
    category: 'Fiscal',
    weight: 3.0,
    color: '#2563eb', // blue
    description: 'ICMS (Lei Kandir LC 87/96), IPVA, ITCMD e Regulamentos Estaduais.',
    iconName: 'FileText'
  },
  {
    id: 'subj-auditoria',
    name: 'Auditoria Fiscal e Contábil',
    code: 'AUD',
    category: 'Fiscal',
    weight: 2.0,
    color: '#7c3aed', // violet
    description: 'Planejamento de Auditoria, Testes de Observância e Substantivos, Amostragem e Relatórios.',
    iconName: 'Search'
  },
  {
    id: 'subj-constitucional',
    name: 'Direito Constitucional',
    code: 'DCONST',
    category: 'Jurídica',
    weight: 1.5,
    color: '#0284c7', // sky
    description: 'Direitos e Garantias Fundamentais, Organização do Estado, Orçamento e Finanças.',
    iconName: 'Shield'
  },
  {
    id: 'subj-administrativo',
    name: 'Direito Administrativo',
    code: 'DADM',
    category: 'Jurídica',
    weight: 1.5,
    color: '#e11d48', // rose
    description: 'Atos Administrativos, Licitações (Lei 14.133/21), Contratos e Improbidade.',
    iconName: 'Building'
  },
  {
    id: 'subj-ti-dados',
    name: 'Tecnologia da Informação & Banco de Dados',
    code: 'TI',
    category: 'Tecnologia',
    weight: 2.0,
    color: '#0891b2', // cyan
    description: 'Modelagem Relacional, Linguagem SQL, Python para Análise de Dados, BI e SPED Fiscal.',
    iconName: 'Database'
  },
  {
    id: 'subj-portugues',
    name: 'Língua Portuguesa',
    code: 'PORT',
    category: 'Geral',
    weight: 1.5,
    color: '#65a30d', // lime
    description: 'Interpretação de Texto, Sintaxe de Regência e Crase, Coesão e Estilo FGV/Cebraspe.',
    iconName: 'BookOpen'
  },
  {
    id: 'subj-exatas',
    name: 'Raciocínio Lógico & Estatística',
    code: 'EXATAS',
    category: 'Exatas',
    weight: 1.5,
    color: '#9333ea', // purple
    description: 'Lógica Proposicional, Probabilidade, Distribuições e Testes de Hipóteses.',
    iconName: 'Brain'
  }
];

export const INITIAL_TOPICS: Topic[] = [
  // Contabilidade
  { id: 'top-c1', subjectId: 'subj-contabilidade', name: 'CPC 00 - Estrutura Conceitual para Relatório Financeiro', completed: true, reviewStatus: 'mastered', questionsAttempted: 45, questionsCorrect: 41 },
  { id: 'top-c2', subjectId: 'subj-contabilidade', name: 'Lançamentos Contábeis e Fatos Administrativos', completed: true, reviewStatus: 'rev_30d', questionsAttempted: 60, questionsCorrect: 52 },
  { id: 'top-c3', subjectId: 'subj-contabilidade', name: 'Demonstração do Resultado do Exercício (DRE) e DFC', completed: true, reviewStatus: 'rev_7d', questionsAttempted: 80, questionsCorrect: 64 },
  { id: 'top-c4', subjectId: 'subj-contabilidade', name: 'CPC 01 - Redução ao Valor Recuperável de Ativos (Impairment)', completed: false, reviewStatus: 'rev_24h', questionsAttempted: 30, questionsCorrect: 20 },
  { id: 'top-c5', subjectId: 'subj-contabilidade', name: 'Método de Equivalência Patrimonial (MEP) e Ágio', completed: false, reviewStatus: 'none', questionsAttempted: 25, questionsCorrect: 15 },

  // Direito Tributario
  { id: 'top-t1', subjectId: 'subj-tributario', name: 'Conceito de Tributo e Espécies (Impostos, Taxas, Contribuições)', completed: true, reviewStatus: 'mastered', questionsAttempted: 90, questionsCorrect: 82 },
  { id: 'top-t2', subjectId: 'subj-tributario', name: 'Limitações ao Poder de Tributar (Princípios e Imunidades)', completed: true, reviewStatus: 'rev_30d', questionsAttempted: 110, questionsCorrect: 95 },
  { id: 'top-t3', subjectId: 'subj-tributario', name: 'Obrigação Tributária Principal e Acessória', completed: true, reviewStatus: 'rev_7d', questionsAttempted: 70, questionsCorrect: 58 },
  { id: 'top-t4', subjectId: 'subj-tributario', name: 'Lançamento Tributário e Modalidades (Direto, Misto, Homologação)', completed: true, reviewStatus: 'rev_24h', questionsAttempted: 85, questionsCorrect: 70 },
  { id: 'top-t5', subjectId: 'subj-tributario', name: 'Suspensão, Extinção e Exclusão do Crédito Tributário', completed: false, reviewStatus: 'rev_7d', questionsAttempted: 95, questionsCorrect: 68 },

  // Legislação Estadual
  { id: 'top-l1', subjectId: 'subj-leg-estadual', name: 'ICMS - Fato Gerador e Não Incidência (LC 87/1996 - Lei Kandir)', completed: true, reviewStatus: 'rev_7d', questionsAttempted: 120, questionsCorrect: 98 },
  { id: 'top-l2', subjectId: 'subj-leg-estadual', name: 'Substituição Tributária do ICMS (Operações Antecipadas)', completed: false, reviewStatus: 'rev_24h', questionsAttempted: 75, questionsCorrect: 48 },
  { id: 'top-l3', subjectId: 'subj-leg-estadual', name: 'Princípio da Não-Cumulatividade e Créditos do ICMS', completed: true, reviewStatus: 'rev_30d', questionsAttempted: 90, questionsCorrect: 76 },
  { id: 'top-l4', subjectId: 'subj-leg-estadual', name: 'IPVA e ITCMD - Fato Gerador, Alíquotas e Isenções', completed: true, reviewStatus: 'mastered', questionsAttempted: 50, questionsCorrect: 46 },

  // Auditoria
  { id: 'top-a1', subjectId: 'subj-auditoria', name: 'Auditoria Externa x Interna e Código de Ética do Auditor', completed: true, reviewStatus: 'mastered', questionsAttempted: 40, questionsCorrect: 37 },
  { id: 'top-a2', subjectId: 'subj-auditoria', name: 'Procedimentos e Testes de Auditoria (Inspeção, Reperfazimento)', completed: true, reviewStatus: 'rev_7d', questionsAttempted: 65, questionsCorrect: 54 },
  { id: 'top-a3', subjectId: 'subj-auditoria', name: 'Amostragem em Auditoria (Amostragem Estatística e Não Estatística)', completed: false, reviewStatus: 'rev_24h', questionsAttempted: 55, questionsCorrect: 38 }
];

export const INITIAL_QUESTIONS: Question[] = [
  {
    id: 'q-101',
    code: 'FISCAL-FGV-2024-001',
    subjectId: 'subj-tributario',
    subjectName: 'Direito Tributário',
    topicName: 'Suspensão, Extinção e Exclusão do Crédito Tributário',
    banca: 'FGV',
    cargo: 'Auditor Fiscal de Tributos Estaduais - SEFAZ-MG',
    ano: 2024,
    difficulty: 'Difícil',
    statement: 'A empresa Alvorada Matérias Práticas Ltda. teve contra si lavrado Auto de Infração exigindo crédito tributário decorrente de não recolhimento de imposto estadual. Insatisfeita, protocolou impugnação administrativa tempestiva. Durante o trâmite do processo administrativo fiscal, o Estado ajuizou ação de execução fiscal para cobrança do mesmo crédito. Com base no Código Tributário Nacional (CTN), assinale a afirmativa correta:',
    options: [
      'A impugnação administrativa suspende a exigibilidade do crédito tributário (Art. 151, III do CTN), o que impede o ajuizamento válido da execução fiscal.',
      'A impugnação administrativa interrompe a prescrição, mas não impede o ajuizamento da execução fiscal, cabendo ao contribuinte prestar garantia em juízo.',
      'O ajuizamento da execução fiscal extingue o processo administrativo por perda do objeto, prevalecendo a esfera judicial de forma inconteste.',
      'A impugnação administrativa constitui hipótese de exclusão do crédito tributário, impedindo a lavratura de nova certidão negativa.',
      'A suspensão do crédito tributário somente ocorre se a impugnação for acompanhada do depósito do montante integral em dinheiro.'
    ],
    correctAnswerIndex: 0,
    explanation: 'De acordo com o Art. 151, III do CTN, as reclamações e os recursos, nos termos das leis reguladoras do processo tributário administrativo, suspenderem a exigibilidade do crédito tributário. Enquanto a exigibilidade estiver suspensa, a Fazenda Pública não possui título executivo líquido e certo para ajuizar Ação de Execução Fiscal. O ajuizamento ostenta vício insanável de nulidade por ausência de exigibilidade.',
    legalBasis: 'Art. 151, inciso III, e Art. 174 do Código Tributário Nacional (Lei nº 5.172/1966); Súmula 436 do STJ.'
  },
  {
    id: 'q-102',
    code: 'FISCAL-FGV-2024-002',
    subjectId: 'subj-contabilidade',
    subjectName: 'Contabilidade Geral e Avançada',
    topicName: 'Demonstração do Resultado do Exercício (DRE) e DFC',
    banca: 'FGV',
    cargo: 'Auditor Fiscal da Receita Federal do Brasil',
    ano: 2024,
    difficulty: 'Muito Difícil',
    statement: 'Uma sociedade empresária apresentou as seguintes informações ao final do exercício financeiro:\n• Receita Bruta de Vendas: R$ 500.000\n• Impostos Incidentes sobre Vendas (ICMS/PIS/COFINS): R$ 100.000\n• Custo das Mercadorias Vendidas (CMV): R$ 180.000\n• Despesas com Pessoal e Administrativas: R$ 50.000\n• Ganho na Alienação de Imobilizado: R$ 20.000\n• Despesas Financeiras Líquidas: R$ 10.000\n• Alíquota do IRPJ/CSLL: 30%\n\nAssinale a alternativa que indica, respectivamente, o Lucro Bruto e o Lucro Operacional (Antes do Resultado Financeiro e Impostos):',
    options: [
      'R$ 220.000 e R$ 190.000',
      'R$ 400.000 e R$ 220.000',
      'R$ 220.000 e R$ 170.000',
      'R$ 320.000 e R$ 180.000',
      'R$ 220.000 e R$ 200.000'
    ],
    correctAnswerIndex: 0,
    explanation: 'Cálculo passo a passo da DRE:\n1. Receita Líquida = Receita Bruta (500.000) - Deduções/Impostos (100.000) = R$ 400.000\n2. Lucro Bruto = Receita Líquida (400.000) - CMV (180.000) = R$ 220.000\n3. Lucro Operacional (EBIT/EBITDA equivalente) = Lucro Bruto (220.000) - Despesas Adm (50.000) + Ganho Alienação Imobilizado (20.000) = R$ 190.000.',
    legalBasis: 'Lei nº 6.404/1976 (Lei das S.A.), Art. 187; CPC 00 (R2) / NBC TG Estrutura Conceitual.'
  },
  {
    id: 'q-103',
    code: 'FISCAL-VUNESP-2024-003',
    subjectId: 'subj-leg-estadual',
    subjectName: 'Legislação Tributária Estadual',
    topicName: 'ICMS - Fato Gerador e Não Incidência (LC 87/1996 - Lei Kandir)',
    banca: 'Vunesp',
    cargo: 'Auditor Fiscal de Rendas - SEFAZ-SP',
    ano: 2024,
    difficulty: 'Média',
    statement: 'Com base no texto constitucional e na Lei Complementar nº 87/1996 (Lei Kandir) com suas alterações posteriores, assinale a opção correta a respeito da incidência e imunidade do ICMS:',
    options: [
      'O ICMS não incide sobre operações que destinem mercadorias para o exterior, assegurada a manutenção e o aproveitamento do montante do imposto cobrado nas operações anteriores.',
      'O ICMS incide sobre a circulação física de bens entre estabelecimentos do mesmo titular localizados em municípios distintos do mesmo Estado.',
      'É devida a cobrança do ICMS sobre a prestação de serviços de comunicação prestados na modalidade de radiofusão sonora de recepção livre e gratuita.',
      'A transferência de propriedade de fundo de comércio em razão de reorganização societária (fusão/cisão) constitui fato gerador imperioso do imposto.',
      'O ICMS incide sobre o valor total cobrado do consumidor final em operações relativas a petróleo e seus derivados destinados a outra unidade da Federação.'
    ],
    correctAnswerIndex: 0,
    explanation: 'A Constituição Federal de 1988 (Art. 155, § 2º, X, "a") e a Lei Kandir (LC 87/96, Art. 3º, II) preveem a imunidade das exportações em relação ao ICMS, garantindo o direito do exportador de manter e aproveitar os créditos cobrados nas etapas anteriores (desoneração total do tributo na exportação para aumentar competitividade do produto brasileiro). Ademais, sobre transferência entre estabelecimentos do mesmo titular, a ADC 49 do STF vedou a cobrança do ICMS.',
    legalBasis: 'Art. 155, § 2º, X, "a" da CF/88; Art. 3º, II da LC 87/1996; Julgamento da ADC 49 pelo STF.'
  },
  {
    id: 'q-104',
    code: 'FISCAL-CEBRASPE-2024-004',
    subjectId: 'subj-auditoria',
    subjectName: 'Auditoria Fiscal e Contábil',
    topicName: 'Procedimentos e Testes de Auditoria (Inspeção, Reperfazimento)',
    banca: 'Cebraspe',
    cargo: 'Auditor de Controle Externo e Fiscalização',
    ano: 2024,
    difficulty: 'Média',
    statement: 'Acerca dos procedimentos de auditoria fiscal e normas da NBC TA 500 (Evidência de Auditoria), julgue a validade do item:\nEm uma fiscalização de ICMS, o auditor fiscal realizou a contagem física das mercadorias estocadas no depósito do contribuinte para confrontar com o Livro Registro de Inventário em meio digital. Este procedimento é classificado como "Confirmação Externa".',
    options: [
      'ERRADO. O procedimento executado pelo auditor fiscal caracteriza Inspeção Física dos Ativos, e não Confirmação Externa (Circularização).',
      'CERTO. A contagem física atesta a existência real do ativo perante terceiros, enquadrando-se como circularização direta.',
      'ERRADO. Trata-se do procedimento de Reexecução (Reperfazimento) de controles internos previstos no SPED.',
      'CERTO. O inventário físico do contribuinte convalida os registros da fiscalização contábil sob crivo do perito.'
    ],
    correctAnswerIndex: 0,
    explanation: 'ERRADO. Conforme a NBC TA 500, a "Inspeção" envolve o exame de registros ou documentos (internos ou externos) ou o exame físico de um ativo (como a contagem física de estoques). Já a "Confirmação Externa" (circularização) consiste na obtenção de uma resposta direta por escrito de um terceiro (como banco ou fornecedor) para o auditor.',
    legalBasis: 'NBC TA 500 - Evidência de Auditoria (CFC); Procedimentos de Fiscalização Tributária.'
  },
  {
    id: 'q-105',
    code: 'FISCAL-FCC-2024-005',
    subjectId: 'subj-ti-dados',
    subjectName: 'Tecnologia da Informação & Banco de Dados',
    topicName: 'Modelagem Relacional, Linguagem SQL, Python para Análise de Dados, BI e SPED Fiscal',
    banca: 'FCC',
    cargo: 'Auditor Fiscal de Tributos - SEFAZ-PE',
    ano: 2024,
    difficulty: 'Difícil',
    statement: 'Um Auditor Fiscal precisa consultar o banco de dados do SPED Fiscal para identificar contribuintes que emitiram Notas Fiscais Eletrônicas (NFe) com valor total superior a R$ 100.000 no último mês, exibindo a razão social do emitente e a soma total das vendas. Assinale o comando SQL correto com cláusula de agregação:',
    options: [
      'SELECT e.razao_social, SUM(n.valor_total) FROM emitentes e JOIN nfes n ON e.id = n.emitente_id WHERE n.data_emissao >= \'2024-08-01\' GROUP BY e.razao_social HAVING SUM(n.valor_total) > 100000;',
      'SELECT e.razao_social, SUM(n.valor_total) FROM emitentes e JOIN nfes n ON e.id = n.emitente_id WHERE SUM(n.valor_total) > 100000 GROUP BY e.razao_social;',
      'SELECT e.razao_social, COUNT(n.valor_total) FROM emitentes e WHERE n.valor_total > 100000 GROUP BY e.razao_social;',
      'SELECT e.razao_social, n.valor_total FROM emitentes e INNER JOIN nfes n ON e.id = n.emitente_id HAVING n.valor_total > 100000;'
    ],
    correctAnswerIndex: 0,
    explanation: 'A cláusula WHERE filtra registros antes da agregação (n.data_emissao >= \'2024-08-01\'). A cláusula GROUP BY agrupa por e.razao_social. E a cláusula HAVING é estritamente necessária para filtrar o resultado de funções agregadas (SUM(n.valor_total) > 100000). Não se pode utilizar HAVING em colunas não agregadas sem GROUP BY ou usar WHERE em somatórios agregados.',
    legalBasis: 'Padrão ANSI SQL:1999; Mineração de Dados em Auditoria Fiscal Digital.'
  }
];

export const INITIAL_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    accountId: 'acc-conta1',
    subjectId: 'subj-tributario',
    subjectName: 'Direito Tributário',
    topicName: 'Suspensão da Exigibilidade do Crédito',
    front: 'Quais são as 6 hipóteses de SUSPENSÃO da exigibilidade do crédito tributário segundo o Art. 151 do CTN? (Mnemônico MODECOPA)',
    back: '1. Moratória\n2. Depósito do montante integral em dinheiro\n3. Reclamações e recursos administrativos (PAF)\n4. Concessão de medida liminar em mandado de segurança\n5. Concessão de medida liminar/tutela em outras ações judiciais\n6. Parcelamento',
    legalReference: 'Art. 151 do CTN',
    difficulty: 'Fácil',
    nextReviewDate: '2026-09-02',
    intervalDays: 4,
    repetitions: 3
  },
  {
    id: 'fc-2',
    accountId: 'acc-conta1',
    subjectId: 'subj-leg-estadual',
    subjectName: 'Legislação Tributária Estadual',
    topicName: 'ICMS - ADC 49 STF',
    front: 'O mero deslocamento de mercadorias entre estabelecimentos do mesmo titular (filial/matriz) gera incidência de ICMS?',
    back: 'NÃO. O STF pacificou na ADC 49 que a mera transferência física de mercadoria entre filiais do mesmo titular não configura fato gerador do ICMS por ausência de circulação jurídica (não há transferência de propriedade). O direito aos créditos das operações anteriores permanece mantido.',
    legalReference: 'Súmula 166 do STJ e Julgamento da ADC 49 pelo STF',
    difficulty: 'Médio',
    nextReviewDate: '2026-09-01',
    intervalDays: 2,
    repetitions: 2
  },
  {
    id: 'fc-3',
    accountId: 'acc-conta2',
    subjectId: 'subj-contabilidade',
    subjectName: 'Contabilidade Geral',
    topicName: 'Equação Fundamental do Patrimônio',
    front: 'Em qual situação ocorre o estado patrimonial de Passivo a Descoberto?',
    back: 'Ocorre quando o Passivo Exigível (Dívidas com terceiros) é MAIOR do que o Ativo Total. Nesses casos, o Patrimônio Líquido é NEGATIVO (PL < 0).\nFórmula: Ativo + Patrimônio Líquido (negativo) = Passivo Exigível.',
    legalReference: 'CPC 00 / NBC TG Estrutura Conceitual',
    difficulty: 'Fácil',
    nextReviewDate: '2026-09-05',
    intervalDays: 7,
    repetitions: 4
  },
  {
    id: 'fc-4',
    accountId: 'acc-conta2',
    subjectId: 'subj-tributario',
    subjectName: 'Direito Tributário',
    topicName: 'Decadência Tributária - Art. 150 §4º x Art. 173 I do CTN',
    front: 'Quando se aplica a regra da decadência do Art. 150 §4º (5 anos do fato gerador) versus o Art. 173, I (5 anos do primeiro dia do exercício seguinte)?',
    back: '• Art. 150, §4º: Aplica-se EXCLUSIVAMENTE aos tributos sujeitos a lançamento por homologação nos quais HOUVE pagamento parcial/antecipado efetuado pelo contribuinte sem dolo/fraude/simulação.\n• Art. 173, I: Aplica-se quando NÃO HOUVE qualquer pagamento antecipado, ou quando houver comprovado dolo, fraude ou simulação do sujeito passivo.',
    legalReference: 'Súmulas 555 e 436 do STJ; CTN Arts. 150 §4º e 173, I',
    difficulty: 'Difícil',
    nextReviewDate: '2026-08-31',
    intervalDays: 1,
    repetitions: 1
  }
];

export const INITIAL_SESSIONS: StudySession[] = [
  {
    id: 'sess-1',
    accountId: 'acc-conta1',
    subjectId: 'subj-leg-estadual',
    subjectName: 'Legislação Tributária Estadual',
    topicName: 'ICMS - Fato Gerador e Não Incidência',
    durationMinutes: 120,
    questionsCount: 35,
    correctCount: 29,
    notes: 'Revisão focada em jurisprudência do STF sobre desoneração das exportações e créditos.',
    sessionType: 'questoes',
    timestamp: '2026-08-30T14:30:00.000Z'
  },
  {
    id: 'sess-2',
    accountId: 'acc-conta1',
    subjectId: 'subj-contabilidade',
    subjectName: 'Contabilidade Geral e Avançada',
    topicName: 'Demonstração do Resultado do Exercício (DRE)',
    durationMinutes: 180,
    questionsCount: 20,
    correctCount: 17,
    notes: 'Estudo do CPC 00 focado nas alterações recentes e elaboração de DFC pelo método indireto.',
    sessionType: 'teoria',
    timestamp: '2026-08-29T09:00:00.000Z'
  },
  {
    id: 'sess-3',
    accountId: 'acc-conta2',
    subjectId: 'subj-tributario',
    subjectName: 'Direito Tributário',
    topicName: 'Suspensão, Extinção e Exclusão do Crédito Tributário',
    durationMinutes: 150,
    questionsCount: 40,
    correctCount: 31,
    notes: 'Bateria de questões estilo FGV. Dificuldade alta em divergências entre decadência e prescrição intercorrente.',
    sessionType: 'questoes',
    timestamp: '2026-08-30T18:15:00.000Z'
  }
];

export const INITIAL_SIMULADOS: Simulado[] = [
  {
    id: 'sim-001',
    accountId: 'acc-conta1',
    title: 'Simulado Especial SEFAZ-SP - Bloco Tributário & Contábil (60Q)',
    banca: 'Vunesp',
    totalQuestions: 60,
    timeLimitMinutes: 240, // 4 horas
    completedAt: '2026-08-25T17:00:00.000Z',
    scorePercent: 81.6,
    timeSpentMinutes: 215,
    questions: INITIAL_QUESTIONS,
    userAnswers: {
      'q-101': 0,
      'q-102': 0,
      'q-103': 0,
      'q-104': 0,
      'q-105': 0
    }
  },
  {
    id: 'sim-002',
    accountId: 'acc-conta2',
    title: 'Simulado Diagnóstico Receita Federal - Prova Objetiva FGV',
    banca: 'FGV',
    totalQuestions: 70,
    timeLimitMinutes: 270,
    questions: INITIAL_QUESTIONS
  }
];
