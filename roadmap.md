# Atualização do site

## Histórico (kit original Lovable)

- [x] Detalhar o perfil com base no dossiê enviado.
- [x] Aplicar apresentação inspirada na Apple.
- [x] Verificar leitura, navegação e visual em telas grandes e pequenas.
- [x] Trocar o nome para José Cabral e remover menções à Vivara, deixando o dossiê aberto a outras empresas.
- [x] Simplificar a narrativa e eliminar seções redundantes.
- [x] Explicar termos técnicos e preservar todos os indicadores informados.
- [x] Conferir a leitura e as explicações no computador e no celular.
- [x] Restaurar a imagem anterior ao gráfico de crescimento.
- [x] Criar Trajetória Corporativa após o perfil com os marcos informados.
- [x] Verificar linha do tempo em telas grandes e pequenas e nos modos claro e escuro.
- [x] Criar uma guia de análises demonstrativas com dados simulados, métodos e insights ligados ao CV.
- [x] Conferir cálculos, navegação e exemplos no computador e no celular.
- [x] Aprofundar os cases com análises executivas, múltiplos KPIs e cenários auditáveis.
- [x] Validar cálculos, simulações e leitura dos novos cases.
- [x] Explicar as quatro disciplinas na página inicial e contextualizar a ponte entre TI e negócio.
- [x] Incluir Entre em contato com LinkedIn e e-mail oficiais e alinhar o destaque a mais de 10 anos em BI.
- [x] Verificar abas, explicações e contatos no computador e celular.
- [x] Incluir inteligência de mercado, apresentações à presidência e treinamentos na trajetória e formação.
- [x] Adicionar acesso ao livro no início e atualizar sua disponibilidade na formação.
- [x] Substituir NotebookLM pelo áudio enviado e verificar reprodução no computador e celular.

## Recriação para GitHub Pages (dezembro de 2026)

- [x] Recriar o projeto como SPA estática (Vite + React 19 + React Router), sem SSR/nitro/TanStack.
- [x] Desvincular do Lovable: config de build, telemetria, ponteiros de mídia do CDN, Supabase, AGENTS/README.
- [x] Migrar mídia para `public/media/` (foto e áudio locais, sem `asset.json`).
- [x] Limpeza agressiva: componentes UI e dependências não usados, módulo legado, assets sem uso.
- [x] Workflow de deploy no GitHub Pages e `404.html` para deep links.
- [x] Auditar as fórmulas dos 5 cases: contas, SQL, M, CSVs e textos.
- [x] Corrigir SQL e M dos cinco cases e conferir os resultados contra os CSVs disponíveis
      (validação automatizada: SQL executado no sql.js e M validado pelo parser — ver AUDITORIA-CASES.md).
- [x] Substituir números cravados nos textos dos cases por cálculo derivado das linhas-fonte.
- [x] Publicar em `greeneyester-maker/jose-cabral` (página de projeto) com Pages via GitHub Actions e `base` `/jose-cabral/`.
- [x] Incluir os dois livros: página `/livros` com capas e CTA por livro; hero com "Ler meus livros" e aba Livros no cabeçalho.
- [x] Polir os cases: kit de gráficos SVG próprio (barras com eixo/gridlines/tooltip, ponte de efeitos, toggle tabela) e filtros de região/mês no Case 01.
- [x] Aplicar a pele Apple (skill apple-dashboard) nos 4 painéis de cases via `scripts/aplicar-apple-skin.mjs` (idempotente); links dos painéis abrem em nova aba.
- [ ] Cases novos: diagnóstico de queda de vendas e market share/distribuição.
- [ ] Seção "Como eu encaro um teste prático" (5 passos) na página de análises.
- [ ] Verificar o site publicado: `/`, `/analises/`, áudio, foto, livro, LinkedIn,CSV e links.

## Sessões de 12–14/12/2026 (painéis renomeados, casos simplificados, skin Tabler)

- [x] Remover o card "Guia de leitura" da `/analises`.
- [x] Renomear painel Nestlé → **Nutri Global Brasil** (pasta, testes, script e painel publicado).
- [x] Renomear painel BYD → **Volt Motors Brasil**; publicar o painel no repo `volt-motors-brasil`
      (GitHub Pages + workflow Static HTML) e trazer a fonte para `public/casos/`.
- [x] Renomear painel Ipiranga → **Petro Via Brasil** (card e painel publicado).
- [x] Aposentar os painéis Ipiranga de `public/casos/` (cópias locais viram aviso+redirecionamento);
      fonte de verdade do Petro Via passa a ser o repo de referência `ipiranga-torre-controle-sop`.
- [x] Corrigir encoding UTF-16→UTF-8 do painel Nutri (restaurado do git) e o mojibake do Petro Via.
- [x] Remover da `/analises` os 5 cases detalhados (`AnalysisPortfolio`), o card placeholder e a
      seção "Inteligência Comercial Integrada"; página fica com 3 cards full-width, mobile-first.
- [x] Aviso "Ambiente de demonstração" reescrito: painéis "construídos utilizando AI - Open Code".
- [x] Remover toda menção a "processo seletivo" do site.
- [x] **Skin Tabler nos 3 painéis publicados** (Nutri, Volt, Petro Via): cards flat com hairline,
      raios 8px/6px, tabelas compactas, abas/limpas, acento esmeralda do site — via
      `scripts/aplicar-tabler-skin.mjs` (100% CSS, idempotente, zero quebra funcional verificada).
- [x] Cards da `/analises` redesenhados em estilo dashboard limpo (icon tile, badges, meta row).
- [x] Capa do Livro 1 trocada pela capa oficial limpa (a publicada era a foto do autor — erro de
      sessão anterior); home/Perfil passa a exibir apenas a imagem "Autor e 3 livros".
- [x] Livro 3 ("O Mundo Real das Análises de Dados") incluído no `/livros` com capa em alta.
- [x] Sessão registrada em `SESSAO-2026-12-14.md`.
- [x] Revisão de recrutabilidade/coerência com os livros em `REVISAO-SITE-E-ANALISES.md`.
- [x] **Topo do painel Nutri Global no padrão Volt** (sidebar com as 6 abas + topo compacto) —
      cirurgia estrutural, JS intacto, publicado e verificado no ar.
- [x] Quick wins SEO: JSON-LD com os 3 livros + `sameAs` do L3; sitemap com `<lastmod>`.
- [x] **Nutri: "Baixar Dados" na sidebar** antes do tópico 1; toggle dos filtros removido
      (JS com guardas); filtros sempre visíveis; label "Filtros". Publicado e verificado.
- [x] Reorganização de pastas registrada: workspace movido para `Documents/Meus Projetos/`
      (site em `site-jose-cabral`; `jose-cabral-projetos-referencia` protegido no `.gitignore`).
- [ ] **Novo painel unificado** (Saúde Comercial + Pricing + Serviço + Trade em uma visão só) —
      pendente de decisão de escopo com o autor.
- [ ] Casos novos: diagnóstico de queda de vendas e market share/distribuição.
- [ ] Seção "Como eu encaro um teste prático" (5 passos) na página de análises.
- [ ] Verificar o site publicado: `/`, `/analises/`, áudio, foto, livro, LinkedIn, CSV e links.
- [ ] Commit pendente no repo do livro 3: `publicar-l3.bat` modificado.