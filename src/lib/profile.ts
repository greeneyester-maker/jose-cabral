// Conteúdo do perfil. Módulo browser-safe: nenhuma consulta a banco ou credencial.
// Mídia servida localmente de public/media (nenhuma dependência de CDN externo).

const media = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const glossary = {
  BI: "Business Intelligence: organização e análise de dados para apoiar decisões de negócio.",
  KPI: "Key Performance Indicator: indicador-chave usado para acompanhar um objetivo do negócio.",
  B2B: "Business-to-business: vendas de uma empresa para outra empresa.",
  SQL: "Linguagem usada para consultar, cruzar e organizar informações em bancos de dados.",
  SKU: "Código que identifica cada produto ou variação, como modelo, tamanho ou cor.",
  OTIF: "On-Time In-Full: entrega dentro do prazo combinado e com todos os itens e quantidades solicitados.",
  SLA: "Service Level Agreement: compromisso de prazo e nível de atendimento acordado.",
  ROI: "Retorno sobre o investimento: compara o resultado obtido com o valor investido. Em trade, considera ações nos canais de venda.",
  CAC: "Custo de aquisição de clientes: quanto se investe, em média, para conquistar um novo cliente.",
  LTV: "Lifetime Value: valor estimado da relação com um cliente durante todo o período em que ele compra da empresa.",
  ROAS: "Retorno da receita atribuída à publicidade sobre o gasto em mídia. Não representa lucro.",
  LATAM: "América Latina: região atendida por equipes e operações comerciais de diferentes países.",
  "M&A": "Mergers and Acquisitions: fusões e aquisições de empresas ou marcas.",
  "Sales Cockpit": "Painel centralizado que reúne informações de vendas para apoiar o acompanhamento e as decisões dos representantes.",
  "SAP S/4HANA": "Sistema de gestão empresarial que integra processos e informações de diferentes áreas do negócio.",
  "Modelagem Dimensional": "Organização de dados por medidas e perspectivas, como vendas por produto, cliente e período, para facilitar análises.",
  "Sell-In": "Vendas da indústria ou distribuidor para revendedores e canais de varejo.",
  "Sell-Out": "Vendas dos canais de varejo ao consumidor final.",
  "Trade Marketing": "Ações de marketing nos canais de venda para melhorar a presença e a comercialização dos produtos.",
  Pricing: "Gestão e análise de preços, descontos e rentabilidade.",
  "SAP CRM": "Sistema usado para organizar informações de clientes e processos de relacionamento comercial.",
  "Master Data": "Cadastros essenciais compartilhados pela empresa, como clientes e produtos, mantidos consistentes e confiáveis.",
  TI: "Tecnologia da Informação: área responsável por sistemas, infraestrutura e soluções tecnológicas da empresa.",
  "Cultura de dados": "Hábito de usar informações confiáveis nas decisões. Evangelizar dados significa incentivar esse hábito, traduzindo conceitos e aproximando pessoas dos indicadores.",
  "Data Analytics": "Análise de dados: investigação de padrões e relações para entender problemas, avaliar hipóteses e apoiar decisões. Pode usar estatística e simulações, sem garantir previsões.",
  "Market Share": "Participação de mercado: fatia das vendas de um mercado que pertence à empresa ou marca.",
  "Go-To-Market (GTM)": "Estratégia de atuação no mercado: como produtos, canais, preços e equipes se combinam para alcançar os clientes.",
  // Varredura de 16/12/2026: termos que aparecem no site e mereciam explicação.
  Access: "Banco de dados de mesa da Microsoft, usado em bases locais e planilhas.",
  Atribuição: "Regra que define a qual ação de marketing se credita uma conversão ou venda.",
  Azure: "Plataforma de nuvem da Microsoft, usada para hospedar dados e serviços.",
  "Big Data": "Tratamento de volumes, variedades e velocidades de dados acima do habitual de uma planilha.",
  BU: "Business Unit: unidade de negócio, divisão da empresa com operação e resultados próprios.",
  Churn: "Perda de clientes: contas que deixam de comprar em um período.",
  Claude: "Assistente de IA da Anthropic, usado em pesquisa, síntese e redação.",
  ChatGPT: "Assistente de IA da OpenAI, usado em pesquisa, síntese e redação.",
  CSV: "Arquivo de texto com valores separados por vírgula ou ponto e vírgula, formato de troca de dados.",
  DAX: "Linguagem de fórmulas do Power BI usada para calcular medidas e indicadores.",
  DRP: "Distribution Requirements Planning: planejamento das necessidades de distribuição e reposição.",
  "Elasticidade de preço": "Quanto o volume vendido reage a uma mudança de preço.",
  ERP: "Enterprise Resource Planning: sistema que integra processos da empresa, como vendas, estoque e finanças.",
  Excel: "Planilha eletrônica da Microsoft, base de grande parte da análise de negócio.",
  FVA: "Forecast Value Added: ganho de precisão que cada etapa agrega à previsão.",
  "Agentes de IA": "Programas de inteligência artificial que não apenas respondem, mas planejam passos, usam ferramentas conectadas e agem com autonomia delimitada e supervisão humana.",
  "Fill Rate": "Percentual de pedidos atendidos na quantidade completa solicitada (foco em volume; diferente do OTIF, que combina prazo e quantidade completa).",
  Gemini: "Assistente de IA do Google, usado em pesquisa, síntese e redação.",
  "Google Sheets": "Planilha eletrônica do Google, colaborativa e na nuvem.",
  Hadoop: "Tecnologia para processar grandes volumes de dados em clusters de máquinas.",
  IBP: "Integrated Business Planning: planejamento integrado que conecta demanda, suprimentos, finanças e estratégia.",
  M: "Linguagem de consulta do Power Query, usada na preparação e transformação dos dados.",
  Manus: "Assistente de IA usado para executar tarefas de pesquisa e produção de conteúdo.",
  "Market Basket Analysis": "Análise de produtos comprados juntos, para orientar combos e ofertas.",
  Mix: "Composição da variedade de produtos vendidos em um período.",
  "Modelo estrela": "Estrutura de dados com uma tabela de fatos cercada de dimensões, padrão em painéis de BI.",
  NotebookLM: "Assistente de IA do Google voltado a resumir e organizar materiais de estudo.",
  OpenCode: "Ambiente de desenvolvimento com agentes de IA, usado para construir os painéis de demonstração.",
  PDCAL: "Ciclo de gestão Planejar-Fazer-Checar-Agir-Aprender, usado para acompanhar melhorias.",
  "Ponte de receita": "Decomposição que mostra quanto cada efeito (volume, mix, preço) explica a variação da receita.",
  Positivação: "Cliente que fez ao menos uma compra no período; a cobertura mede o percentual da carteira positivo.",
  "Power BI": "Ferramenta de visualização e análise de dados da Microsoft.",
  "Power Pivot": "Modelo de dados dentro do Excel, com tabelas relacionadas e medidas.",
  "Power Query": "Ferramenta de conexão e transformação de dados, dentro do Excel e do Power BI.",
  Python: "Linguagem de programação usada em análise de dados e automação.",
  R: "Linguagem estatística usada em análise de dados.",
  "S&OP": "Sales and Operations Planning: processo que alinha demanda, suprimentos e finanças.",
  "Sell-Through": "Percentual do volume recebido pelo canal que foi vendido no período.",
  Snowflake: "Plataforma de dados em nuvem que centraliza bases para análise.",
  Sortimento: "Variedade de produtos oferecida em um canal ou categoria.",
  Storytelling: "Narrativa que organiza os números em uma história compreensível para decidir.",
  "Supply Chain": "Cadeia de suprimentos: etapas que levam o produto do fornecedor ao cliente.",
  "Ticket médio": "Receita média por pedido.",
  "Trade-off": "Escolha entre ganhos e perdas entre alternativas.",
  WMAPE: "Weighted Mean Absolute Percentage Error: erro percentual médio ponderado de uma previsão.",
  "Consenso de demanda": "Número único de previsão acordado entre as áreas.",
  Scorecard: "Conjunto de indicadores acompanhados em um painel de gestão.",
};

type CareerRole = { title: string; period?: string; description: string };
type CareerMilestone = { company: string; period: string; kind: "education" | "corporate"; roles: CareerRole[]; badges: string[] };

export const careerTimeline: CareerMilestone[] = [
  {
    company: "Especialização internacional em Portugal", period: "jun 2026 — em andamento", kind: "education",
    roles: [{ title: "Marketing Digital e E-commerce", description: "Master D · Coimbra, Portugal." }],
    badges: ["Marketing Digital", "E-commerce"],
  },
  {
    company: "Stanley Black & Decker, Inc.", period: "2017 — 2025", kind: "corporate",
    roles: [
      { title: "Coordenador de BI, Analytics e Data Delivery", period: "2023 — 2025", description: "Liderança técnica de análise e entrega de dados, conectando áreas de negócio a equipes globais nos EUA, Índia e América Latina. Condução dos requisitos de relatórios para o SAP S/4HANA e desenvolvimento do Sales Cockpit para mais de 400 representantes. Apoio a apresentações para a presidência — visão do negócio (Business Overview), visão de clientes (Customer Overview) e estratégias de Go-To-Market (GTM) — e desenvolvimento de planos e projeções de longo prazo."},
      { title: "Coordenador de BI / Inteligência de Mercado", period: "2020 — 2023", description: "Dimensionamento de participação de mercado (market share) com bases de importação, análise de concorrência e gestão do ciclo de vida de mais de 4.000 SKUs — lançamentos, itens em descontinuação e substituição de produtos antigos pelos novos. Parceria (business partner) com os gerentes de produto em análises de portfólio e margens, com planejamento comercial por categoria e indicadores executivos (KPIs)."},
      { title: "Analista de BI Sênior / Pleno", period: "2017 — 2020", description: "Implementação inaugural do Power BI corporativo e estruturação analítica durante as fusões e aquisições (M&A) das marcas IRWIN e Lenox."},
    ],
    badges: ["SAP S/4HANA", "Power BI", "Snowflake", "SQL", "Modelagem Dimensional"],
  },
  {
    company: "Newell Brands", period: "2012 — 2017", kind: "corporate",
    roles: [{ title: "Analista de BI LATAM e Marketing de Canal", description: "Relatórios executivos regionais para a América Latina, auditoria das vendas ao consumidor final (sell-out), análise de preços e alocação analítica de verbas de Trade Marketing."}],
    badges: ["BI Regional LATAM", "Sell-Out", "Trade Marketing", "Pricing"],
  },
  {
    company: "Kimberly-Clark", period: "2006 — 2012", kind: "corporate",
    roles: [{ title: "Assistente de Operações de Vendas (Sênior / Júnior) — B2B", description: "Análises de vendas aos revendedores (sell-in) e ao consumidor final (sell-out), com governança de cadastros de clientes e regras no SAP CRM."}],
    badges: ["SAP CRM", "Master Data", "Operações Comerciais"],
  },
  {
    company: "Bristol-Myers Squibb", period: "2005 — 2006", kind: "corporate",
    roles: [{ title: "Assistente / Estagiário de Operações", description: "Suporte analítico comercial e rotinas de acompanhamento de vendas." }],
    badges: ["Operações Comerciais", "Análise de Dados"],
  },
];

export const impact = [
  { value: "10+", label: "anos dedicados a BI e Analytics", detail: "Atuação em BI desde a Newell Brands, com base anterior em operações comerciais." },
  { value: "50h", label: "semanais poupadas", detail: "Cerca de 85% de ganho de eficiência no tempo analítico." },
  { value: "1.500+", label: "clientes recuperados por ano", detail: "Acompanhamento preventivo no pós-venda." },
  { value: "R$ 1 bi+", label: "em escala de operação", detail: "5 marcas globais, 4.000+ produtos e 20.000 clientes." },
];

export const contact = {
  email: "jose.a.cabral@hotmail.com",
  linkedin: "https://www.linkedin.com/in/jos%C3%A9-cabral-81721a8a",
};

export const profilePhoto = {
  url: media("media/jose-cabral-640.webp"),
  alt: "Retrato de José Cabral",
};

export const profileAudio = {
  url: media("media/perfil-jose-cabral.m4a"),
  title: "Meu perfil em áudio",
  source: "Gerado com IA · Google NotebookLM",
};

export type ProfileBook = { title: string; url: string; description: string; cover: string; cta: string };

export const profileBooks: ProfileBook[] = [
  {
    title: "Desvendando o Mundo da Análise de Dados",
    url: "https://greeneyester-maker.github.io/desvendando-analise-de-dados/#/",
    description: "Uma leitura que traduz a complexidade da análise de dados em inteligência prática de negócio para tomadores de decisão.",
    cover: media("media/livro-01.jpg"),
    cta: "Ler o livro",
  },
  {
    title: "A Revolução dos Dados na Era da IA",
    url: "https://greeneyester-maker.github.io/revolucao-dos-dados/#/",
    description: "O que a máquina absorve, o que sobra para você e como se tornar o profissional que ninguém substitui. A análise de dados não acaba quando a máquina analisa: ela muda de dono.",
    cover: media("media/livro-02.jpg"),
    cta: "Ler o livro",
  },
  {
    title: "O Mundo Real das Análises de Dados",
    url: "https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/#/",
    description: "O choque de realidade de quem entra na profissão: o mapa real do trabalho em dados, do fundamento técnico ao significado de cada número no negócio.",
    cover: media("media/livro-03.jpg"),
    cta: "Ler o livro",
  },
  {
    title: "Desvendando os Agentes de IA",
    url: "https://greeneyester-maker.github.io/desvendando-agentes-de-ia/",
    description: "Como a IA deixou de esperar comandos e passou a agir por iniciativa própria. Da corrida dos grandes laboratórios ao teste real com falhas e riscos, um guia prático para separar promessa de retorno com dados, limites e supervisão humana.",
    cover: media("media/livro-04.jpg"),
    cta: "Ler o livro",
  },
];

export const analyticalPositioning = {
  bridge: "Durante boa parte da minha trajetória, fui a ponte entre TI e negócio: traduzi necessidades comerciais em requisitos de informação e ajudei a disseminar a cultura de dados. Não se tratava apenas de entregar relatórios, mas de aproximar as pessoas dos números e das decisões que eles apoiam.",
  commercial: "Depois, passei a trabalhar com análises dentro da área comercial da Stanley Black & Decker. Essa vivência conectou a construção da informação ao uso diário: planejamento de vendas, gestão de categorias, acompanhamento de clientes e rentabilidade.",
};

export const disciplines: Array<{
  id: string; label: string; title: string; question: string; definition: string;
  delivery: string; example: string; experience: string; terms: Array<keyof typeof glossary>;
}> = [
  {
    id: "bi", label: "BI", title: "Business Intelligence", question: "Como acompanhar o negócio com números confiáveis?",
    definition: "Organiza e disponibiliza informações consistentes para acompanhar o desempenho. Define indicadores, estrutura bases e apresenta uma visão compartilhada do negócio — vai além de desenhar painéis.",
    delivery: "Bases organizadas, indicadores padronizados e painéis de acompanhamento.",
    example: "Reunir as vendas de diferentes marcas e regiões em um painel em que todas as equipes usam a mesma definição de receita e meta.",
    experience: "Implementação inaugural do Power BI na Stanley Black & Decker e conexão de requisitos de negócio com equipes globais de dados.",
    terms: ["BI", "Modelagem Dimensional"],
  },
  {
    id: "analytics", label: "Data Analytics", title: "Data Analytics · Análise de dados", question: "O que explica o resultado e quais hipóteses vale investigar?",
    definition: "Investiga dados para identificar padrões, testar hipóteses e avaliar cenários. Pode explicar o passado, estimar tendências ou comparar decisões, sempre considerando as limitações da análise.",
    delivery: "Diagnósticos, análises de comportamento, projeções e cenários de decisão.",
    example: "Investigar se a queda de recompra está associada a atrasos de entrega, problemas de atendimento ou mudanças no perfil dos clientes. Associação não prova causa.",
    experience: "Cruzamento de faturamento e atendimento no diagnóstico de clientes em risco, além de modelos de previsão de vendas para Brasil e América Latina.",
    terms: ["Data Analytics", "SQL"],
  },
  {
    id: "commercial", label: "Inteligência Comercial", title: "Inteligência Comercial", question: "Onde crescer e como preservar a rentabilidade?",
    definition: "Aplica informações de mercado, clientes, canais e produtos às decisões comerciais. Ajuda a escolher prioridades de portfólio, preços e investimentos, equilibrando crescimento e retorno.",
    delivery: "Prioridades por categoria e canal, análises de preços e recomendações comerciais.",
    example: "Comparar receita, margem e presença de categorias para decidir onde ampliar o sortimento e onde revisar descontos.",
    experience: "Planejamento por categoria na Stanley Black & Decker; análise de preços e alocação de verbas de Trade Marketing na Newell Brands.",
    terms: ["Pricing", "Trade Marketing", "ROI"],
  },
  {
    id: "sales", label: "Inteligência de Vendas", title: "Inteligência de Vendas", question: "Como melhorar a execução de vendas e a saúde da carteira?",
    definition: "Concentra a análise no desempenho da força de vendas, dos pedidos e dos clientes. Identifica desvios de meta e oportunidades de cobertura, recompra e atendimento. Apoia as operações de vendas, mas não se confunde com toda a gestão operacional.",
    delivery: "Acompanhamento de metas, prioridades de carteira e alertas de execução.",
    example: "Identificar representantes com baixa cobertura da carteira e clientes que deixaram de comprar, para orientar ações específicas de recuperação.",
    experience: "Sales Cockpit para mais de 400 representantes na Stanley Black & Decker e acompanhamento preventivo de clientes pelo pós-venda.",
    terms: ["Sales Cockpit", "Sell-In", "Sell-Out", "OTIF"],
  },
];

export const cases = [
  {
    title: "Automação de relatórios comerciais", category: "Dados unificados e menos trabalho manual", metric: "50 horas", metricLabel: "semanais devolvidas à análise",
    context: "Stanley Black & Decker · DeWalt, Stanley, Irwin, Black+Decker e Lenox",
    situation: "Uma operação com faturamento superior a R$ 1 bilhão, mais de 4.000 SKUs e 20.000 clientes dependia de relatórios manuais e fragmentados em Excel e Access.",
    task: "Reunir as bases em uma fonte única e confiável, liberando os analistas do trabalho manual.",
    actions: ["Desenvolvimento direto em SQL, Snowflake, Power Query e Power BI para centralizar cálculos e indicadores.", "Trabalho conjunto com a engenharia de dados na migração para SAP S/4HANA.", "Relatórios atualizados a cada hora e painéis de desempenho construídos com os gestores."],
    result: "Economia de 50 horas de trabalho operacional por semana, com ganho de eficiência de cerca de 85% no tempo analítico. A equipe passou a dedicar mais tempo à análise de rentabilidade.",
  },
  {
    title: "Previsão de vendas para Brasil e América Latina", category: "Previsão de vendas e planejamento", metric: "Brasil + América Latina", metricLabel: "visão analítica para a expansão",
    context: "Planejamento comercial · Brasil e América Latina",
    situation: "A expansão das marcas em um mercado competitivo exigia visibilidade de longo prazo para orientar investimentos e alocação comercial.",
    task: "Construir modelos estatísticos para prever as vendas no médio prazo.",
    actions: ["Cruzamento do histórico de vendas aos revendedores com as vendas ao consumidor final.", "Análise da elasticidade de preço e dos indicadores logísticos.", "Integração de dados locais e em nuvem para produzir projeções detalhadas."],
    result: "Modelos analíticos que serviram como base confiável para o planejamento estratégico, o posicionamento de sortimento e o dimensionamento da força de vendas.",
  },
  {
    title: "Recuperação de clientes pelo pós-venda", category: "Retenção e análise de compras", metric: "1.500+", metricLabel: "clientes recuperados anualmente",
    context: "Vendas entre empresas · aproximadamente 5.000 novos clientes por ano",
    situation: "Clientes recém-conquistados interrompiam as recompras. O diagnóstico revelou gargalos de atendimento e atritos no pós-venda, e não um problema central de produto.",
    task: "Prever o risco de inatividade, interromper a evasão e recuperar as contas afetadas pela experiência de atendimento.",
    actions: ["Cruzamento, em SQL e Power BI, de faturamento, chamados e interações de atendimento para isolar os clientes em risco.", "Proposta de um protocolo de pós-venda ativo com tratamento especializado para contas com sinais de fricção.", "Análise de produtos comprados juntos para mapear a primeira compra e a recompra, orientando ofertas complementares."],
    result: "Recuperação de mais de 1.500 clientes por ano com acompanhamento preventivo e atendimento direcionado, ampliando o valor da relação com o cliente sem elevar o custo de aquisição.",
  },
];

export const technologies = [
  { title: "Integração e qualidade dos dados", tools: "SQL · Snowflake · Azure", text: "Cálculos robustos diretamente na fonte e integração centralizada em nuvem. Uma base corporativa consistente para que todas as áreas consumam os mesmos indicadores." },
  { title: "Visualização e análise de desempenho", tools: "Power BI · Indicadores estratégicos", text: "Painéis executivos com detalhamento por canal, região e produto. Análises discutidas com os gestores para orientar decisões comerciais." },
  { title: "Análises e automação de rotinas", tools: "Excel · Power Pivot · Power Query · Google Sheets · Access", text: "Tabelas dinâmicas, integração de planilhas e análises sob demanda. Continuidade da operação durante a transição de sistemas antigos." },
  { title: "Inteligência artificial aplicada", tools: "Agentes de IA · OpenCode · NotebookLM · Gemini · Claude · ChatGPT · Manus", text: "Pesquisa de mercado, síntese de relatórios, apresentações executivas, construção de painéis e automação de rotinas analíticas com agentes de IA sob supervisão e critério de negócio." },
];

export const services = [
  {
    title: "Diagnóstico de dados & KPIs",
    audience: "Para empresas com números espalhados em planilhas",
    text: "Mapeamento das fontes, definição de uma régua única de indicadores comerciais e desenho do plano prático para sair do retrabalho manual.",
  },
  {
    title: "Estruturação de BI & Power BI",
    audience: "Para times comerciais, financeiros e de vendas",
    text: "Modelagem dimensional, integração de bases (SQL, Power Query, Excel/ERP) e painéis claros focados em vendas, margem, carteira e pós-venda.",
  },
  {
    title: "Consultoria em Inteligência Comercial",
    audience: "Para diretores e donos de negócio",
    text: "Análises de portfólio, mix, precificação, cobertura de carteira, sell-in/sell-out e rituais de acompanhamento para apoiar decisões de crescimento.",
  },
  {
    title: "Agentes de IA com método & treinamento",
    audience: "Para equipes que querem aplicar IA sem cair no hype",
    text: "Seleção de casos de uso reais, desenho de permissões e supervisão humana, além de treinamentos práticos em Power BI, cultura de dados e IA aplicada.",
  },
];

export const kpiGroups = [
  {
    title: "Comercial e vendas entre empresas (B2B)",
    context: "Volume, execução comercial e saúde da carteira",
    items: [
      ["Sell-In & Sell-Out", "Volume e receita para revendedores e canais, conectados à velocidade de venda ao consumidor final."],
      ["Sell-Through", "Percentual do volume recebido pelo canal que foi vendido no período, com uma base de comparação consistente."],
      ["Atingimento de cota / meta", "Realizado versus orçado por território, vendedor e canal para orientar a execução comercial."],
      ["Positivação / cobertura de carteira", "Percentual de clientes da carteira que fizeram ao menos um pedido no mês ou trimestre."],
      ["Ticket médio por ordem", "Receita por pedido para acompanhar o valor das transações por cliente e canal."],
      ["Churn comercial & reativação", "Inatividade de compra e recuperação de contas, considerando o ciclo de recompra de cada categoria."],
    ],
  },
  {
    title: "Ações nos canais de venda e gestão de categoria",
    context: "Portfólio, comportamento de compra e eficiência das ações",
    items: [
      ["Variedade de produtos (mix e sortimento)", "Presença e adequação da variedade de produtos nos diferentes perfis de clientes."],
      ["Produtos comprados juntos (Market Basket Analysis)", "Suporte mede a frequência da combinação; confiança, a chance de comprar B ao comprar A; lift, a força da associação além do acaso. Orienta combos e ofertas complementares."],
      ["Presença e participação por categoria / BU", "Presença da categoria na carteira e participação de cada linha ou unidade de negócio (BU) no faturamento."],
      ["Elasticidade de preço & descontos", "Resposta do volume de vendas a mudanças de preço, promoções e descontos concedidos."],
      ["ROI de campanhas de trade", "Retorno incremental frente às verbas cooperadas, bonificações e incentivos de canal."],
    ],
  },
  {
    title: "Logística & nível de serviço",
    context: "Da entrada do pedido à experiência de pós-venda",
    items: [
      ["Acompanhamento e prazo do pedido", "Tempo entre a entrada no sistema de gestão (ERP), a aprovação de crédito, o faturamento e a entrega."],
      ["OTIF · On-Time In-Full", "Percentual de entregas no prazo acordado e com a quantidade completa solicitada."],
      ["Problemas no pós-venda e prazo de atendimento (SLA)", "Volume, motivos e prazo de atendimento dos chamados cruzados com faturamento para antecipar riscos de inatividade."],
    ],
  },
  {
    title: "Finanças, preços e rentabilidade",
    context: "Da receita à margem, com rastreabilidade de preço",
    items: [
      ["Margem bruta", "Receita líquida de vendas menos o custo dos produtos vendidos, por produto, canal e região — em valor e percentual. Não é lucro líquido."],
      ["Variação e composição do preço", "Diferença entre preço de referência e praticado (price variance). Decomposição de descontos, impostos, frete e comissões (waterfall) para entender a receita e a contribuição."],
    ],
  },
  {
    title: "Marketing digital & atribuição",
    context: "Especialização em andamento · Master D · Coimbra, Portugal",
    items: [
      ["CAC · Custo de aquisição", "Custos de aquisição em mídia, marketing e vendas divididos pelas novas contas conquistadas no período."],
      ["LTV · Valor do cliente ao longo do tempo", "Valor projetado da relação com o cliente ao longo do ciclo de vida, distinguindo receita de contribuição para avaliar rentabilidade."],
      ["ROAS · Retorno da receita sobre mídia", "Receita atribuída às campanhas dividida pelo investimento em mídia, considerando a janela e o modelo de atribuição."],
      ["Conversão do funil", "Percentual de pessoas que avançam entre etapas, como visita, carrinho e compra, para identificar onde as vendas se perdem."],
    ],
  },
];