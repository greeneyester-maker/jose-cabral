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