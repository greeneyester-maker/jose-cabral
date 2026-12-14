# Documentação completa — Site de José Cabral

**Perfil executivo, portfólio analítico e kit de código-fonte**
**Versão documental:** dezembro de 2026.
**Idioma principal:** português do Brasil.
**Site publicado:** https://greeneyester-maker.github.io/jose-cabral/

> Este documento descreve o código atual. O projeto é uma **SPA estática** gerada com Vite e
> publicada no GitHub Pages. Não há servidor, banco de dados, SSR nem vínculo com plataforma
> de desenvolvimento (o vínculo anterior com o Lovable foi removido por completo).

## Sumário

1. Objetivo e posicionamento
2. Páginas, conteúdo e navegação
3. Arquitetura
4. Tecnologias e dependências
5. Casos, fórmulas e auditoria
6. SQL, linguagem M e CSV
7. Instalação e execução
8. Publicação no GitHub Pages
9. Atualização de conteúdo
10. Testes
11. Design e acessibilidade
12. Segurança
13. Problemas frequentes
14. Inventário de arquivos

## 1. Objetivo e posicionamento

Site pessoal de **José Cabral**, destinado a recrutadores e lideranças interessados em Business
Intelligence, Analytics, Inteligência Comercial e Operações de Vendas. Apresenta experiência,
realizações informadas, trajetória, ferramentas, formação, livro, áudio e contatos.

O posicionamento é de **mais de 10 anos em BI e Analytics**, iniciados na Newell Brands. Os
períodos anteriores integram a trajetória corporativa em operações comerciais; não devem ser
descritos como 19 anos de experiência em BI.

Os resultados profissionais da página inicial são informações do perfil. Os três painéis
linkados em `/analises` são **demonstrações sintéticas** construídas com auxílio de AI (Open Code),
não são dados confidenciais nem resultados realizados em antigos empregadores. Os cinco cases
detalhados que já existiram na página foram removidos da navegação a pedido do autor — seu código,
dados, SQL e M permanecem no repositório, cobertos por testes (ver seção 5).

## 2. Páginas, conteúdo e navegação

### 2.1 Página principal `/`

Arquivo: `src/pages/home.tsx` (conteúdo em `src/lib/profile.ts`).

| Área | Identificador | Conteúdo |
| --- | --- | --- |
| Início | `#inicio` | Nome, posicionamento, imagem conceitual, botões de perfil, cases e livro; áudio com controles nativos |
| Impacto em números | Sem âncora própria | Tempo em BI, economia de horas, recuperação de clientes e escala de operação |
| Perfil executivo | `#perfil` | Apresentação, fotografia e contexto profissional |
| Trajetória corporativa | `#trajetoria` | Portugal, Stanley Black & Decker, Newell Brands, Kimberly-Clark e Bristol-Myers Squibb |
| Áreas de atuação | `#atuacao` | Abas de BI, Data Analytics, Inteligência Comercial e Inteligência de Vendas |
| Resultados na prática | `#resultados` | Três relatos profissionais com situação, objetivo, ações e resultado |
| Ferramentas e métodos | `#expertise` | Integração, visualização, automação e IA aplicada |
| Indicadores de desempenho | `#kpis` | Cinco grupos de indicadores explicados |
| Formação e conhecimento | `#formacao` | Cursos, treinamentos e livro disponível para leitura |
| Entre em contato | `#contato` | E-mail e LinkedIn |

O cabeçalho possui navegação horizontal em telas a partir do breakpoint `xl` e menu recolhível
nas menores. As abas **Análises** e **Livros** (rotas internas) também estão nos dois menus.

A formação e parte da biografia permanecem com textos diretamente em `home.tsx`; não é correto
afirmar que todo o conteúdo do site está integralmente separado do JSX.

### 2.2 Página de análises `/analises`

Arquivo: `src/pages/analises.tsx`.

Apresenta **três cards full-width, empilhados, mobile-first** — cada um linka para um painel
executivo completo publicado em repositório próprio (abrem em nova aba):

| Card | Painel publicado | URL |
|---|---|---|
| Torre de Controle DSP — **Nutri Global Brasil** | `nutri-global-brasil` | https://greeneyester-maker.github.io/nutri-global-brasil/ |
| Dashboard Executivo — **Volt Motors Brasil** | `volt-motors-brasil` | https://greeneyester-maker.github.io/volt-motors-brasil/ |
| Torre de Controle IBP — **Petro Via Brasil** | `petro-via-brasil` | https://greeneyester-maker.github.io/petro-via-brasil/ |

Os cards seguem o estilo dashboard limpo (classe `.case-card` em `src/styles.css`): icon tile,
badges ("No ar" + domínio), meta row com tags dos indicadores e CTA "Abrir o painel".

**Um aviso "Ambiente de demonstração"** explica que os cenários usam dados fictícios, que os
painéis foram construídos com auxílio de AI (Open Code) e que nada expõe informações
confidenciais. **Nenhuma menção a processos seletivos** em lugar nenhum do site.

**Legado dos cases detalhados:** os cinco cases executivos (Comercial, Pricing, Serviço, Trade e
cesta, Aquisição digital) foram removidos da navegação a pedido do autor. O componente
`src/components/analysis-portfolio.tsx`, os dados em `src/lib/executive-analysis.ts`, os snippets
M em `src/lib/power-query-examples.ts` e os arquivos em `exemplos/` permanecem no repositório,
cobertos por testes (`dashboard.test.tsx`, `executive-analysis.test.ts`, `formula-audit.test.ts`).
Para reativá-los na página, basta reimportar `<AnalysisPortfolio />` em `analises.tsx`.

**Shell dos dashboards (estilo Apple, usado pelos cases legados e pelo perfil):** as peças
reutilizáveis ficam em `src/components/dashboard/` — `segmented.tsx` (controle de abas que
preserva `role="tab"` e a navegação por teclado, compondo os primitivos Radix),
`widget-card.tsx` (superfície `Widget`, `DashboardToolbar`), `kpi-card.tsx`
(`KpiCard`/`KpiDelta`/`KpiGrid`, com números `tabular-nums` e variação indicada por seta e sinal,
nunca só por cor) e `filter-bar.tsx` (chips com `aria-pressed` e ação de restaurar). Os
utilitários visuais `.widget` e `.dashboard-toolbar` estão em `src/styles.css`.

### 2.3 Página de livros `/livros`

Arquivo: `src/pages/livros.tsx`. Apresenta os **três livros** de `profileBooks`, cada um com
**capa**, título, descrição, selo "Leitura digital" e um **CTA próprio** ("Ler o livro", com nome
acessível `Ler o livro: <título>`) que abre o livro em nova guia. É o destino do botão
**"Ler meus livros"** do topo e da aba **Livros** do cabeçalho.

### 2.4 Destinos externos e mídia

- **Livro 01 —** *Desvendando o Mundo da Análise de Dados:* https://greeneyester-maker.github.io/desvendando-analise-de-dados/#/
- **Livro 02 —** *A Revolução dos Dados na Era da IA:* https://greeneyester-maker.github.io/revolucao-dos-dados/#/
- **Livro 03 —** *O Mundo Real das Análises de Dados:* https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/
- **Painel Nutri Global Brasil:** https://greeneyester-maker.github.io/nutri-global-brasil/
- **Painel Volt Motors Brasil:** https://greeneyester-maker.github.io/volt-motors-brasil/
- **Painel Petro Via Brasil:** https://greeneyester-maker.github.io/petro-via-brasil/
- **E-mail:** jose.a.cabral@hotmail.com
- **LinkedIn:** https://www.linkedin.com/in/jos%C3%A9-cabral-81721a8a
- **Áudio:** `public/media/perfil-jose-cabral.m4a` (arquivo local, reprodução nativa).
- **Fotografia:** `public/media/jose-cabral-640.webp` (arquivo local).
- **Imagem "Autor e 3 livros":** `public/media/livros-autor.jpg` — é a única imagem da seção
  Perfil (o retrato sozinho foi removido a pedido do autor).

Livros, painéis e LinkedIn abrem em nova guia com `target="_blank"` e `rel="noopener noreferrer"`.
E-mail utiliza `mailto:`. Nenhuma mídia depende de CDN externo: os caminhos usam
`import.meta.env.BASE_URL`, que acompanha o `base` do Vite. Os três livros estão em `profileBooks`
(`src/lib/profile.ts`) e aparecem no botão do cabeçalho, nos botões do topo e na seção de
formação.

### 2.5 Rotas diretas e página 404

O build materializa as rotas do SPA em arquivos reais (`scripts/preparar-paginas.mjs`):

- `dist/analises/index.html` — o acesso direto a `/jose-cabral/analises` resolve como arquivo
  (o Pages redireiona para `/analises/`), e o SPA renderiza a página dos cases.
- `dist/livros/index.html` — mesmo mecanismo para `/jose-cabral/livros`.
- `dist/404.html` — cópia do `index.html` para caminhos desconhecidos.
- `src/pages/not-found.tsx`, em português, ligada às duas rotas principais.

Sem esses arquivos, o GitHub Pages devolveria 404 vazio nos acessos diretos — o site só
funcionaria entrando pela home.

## 3. Arquitetura

```text
index.html                  # documento base (meta, OG, fonte, favicon, #root)
src/main.tsx                # entrada: BrowserRouter com basename do base do Vite
src/App.tsx                 # rotas: /, /analises, /livros, * (404)
src/pages/home.tsx          # página de perfil
src/pages/analises.tsx      # página dos cases (3 cards + links dos painéis)
src/pages/livros.tsx        # página dos 3 livros
src/lib/profile.ts          # conteúdo do perfil (browser-safe, sem banco nem credenciais)
src/lib/executive-analysis.ts # dados, métricas e cenários dos cinco cases (legado, coberto por testes)
src/lib/power-query-examples.ts # snippets M demonstrativos
src/components/             # componentes de conteúdo + controles UI utilizados
    charts/                 # kit de gráficos SVG dos cases legados (barras, ponte, tooltip, tabela)
public/
    media/                  # foto, áudio e capas dos livros
    casos/                  # fontes dos 3 painéis publicados:
                            #   nutri-global-brasil/, volt-motors-brasil/, ipiranga-torre/ (Petro Via)
                            #   + apple-skin.css compartilhado
exemplos/                   # CSV + SQL + M de cada case demonstrativo
scripts/
    preparar-paginas.mjs    # 404.html + analises/index.html + livros/index.html no build
    aplicar-apple-skin.mjs  # pele Apple nos painéis (idempotente)
    aplicar-tabler-skin.mjs # skin Tabler nos painéis (idempotente; aceita --file/--skin)
    otimizar-imagens.mjs    # otimização de public/media/
.github/workflows/deploy.yml # build + deploy no GitHub Pages
SESSAO-2026-12-14.md        # registro da sessão de trabalho
```

- **Roteamento:** React Router 7 (`BrowserRouter`), com `basename` derivado de `import.meta.env.BASE_URL`.
- **Metadados por rota:** hook `usePageMeta` atualiza título, description e OG no cliente.
- **Conteúdo:** módulos browser-safe; as páginas não buscam dados em banco ou API.
- **Cálculos:** definidos em TypeScript, derivados dos dados sintéticos exportáveis.
- **Interações:** estado React local para menu, relatos expandidos e parâmetros dos cenários.
- **CSV:** produzido no navegador com `Blob`, URL temporária e revogação posterior.
- **Sem servidor:** não há SSR, middleware, server functions, Supabase ou nitro.

## 4. Tecnologias e dependências

| Tecnologia | Versão | Papel |
| --- | --- | --- |
| React / React DOM | ^19.2.0 | Interface |
| Vite | ^8.1.5 | Desenvolvimento e compilação |
| React Router | ^7.1.0 | Rotas do SPA |
| Tailwind CSS | ^4.2.1 | Estilos e tokens (`@tailwindcss/vite`) |
| TypeScript | ^5.8.3 | Tipagem estrita |
| Radix UI (tabs, slider, popover, slot) | — | Controles acessíveis |
| Lucide React | ^0.575.0 | Ícones |
| class-variance-authority / clsx / tailwind-merge | — | Variantes e composição de classes |
| tw-animate-css | ^1.3.4 | Animações utilitárias dos popovers |
| Vitest + Testing Library | — | Testes |
| sql.js | ^1.15.2 | Execução do SQL dos cases nos testes |
| @microsoft/powerquery-parser | ^5.0.0 | Validação de sintaxe M nos testes |

Dependências e componentes **removidos** na recriação (não utilizados): TanStack Start/Router/Query,
nitro, `@lovable.dev/vite-tanstack-config`, `@supabase/supabase-js`, recharts, react-hook-form,
react-resizable-panels, sonner, vaul, cmdk, date-fns, embla-carousel, input-otp,
react-day-picker, zod e os mais de 40 componentes `ui/` sem uso. O módulo legado
`analysis-examples.ts` (quatro demonstrações antigas) e os assets sem uso também foram removidos.

### Configurações principais

- `vite.config.ts`: `base: "/jose-cabral/"` (página de projeto), plugins React + Tailwind, `resolve.tsconfigPaths`.
- `tsconfig.json`: modo estrito (inclui `noUncheckedIndexedAccess` e `exactOptionalPropertyTypes`), alias `@/*`.
- `src/styles.css`: Tailwind v4, fontes semânticas, cores, temas e estilos responsivos.
- `eslint.config.js`: análise estática sem plugin de formatação (Prettier fica em script separado).
- `scripts/otimizar-imagens.mjs`: redimensiona `public/media/` para 2x o tamanho real de exibição,
  preservando a qualidade (gera `jose-cabral-640.webp`, `livro-01-600.jpg`, `livro-02-600.jpg`).
  Rode antes de publicar ao trocar imagens.
- `scripts/preparar-paginas.mjs`: materializa `404.html` (com `noindex`), `analises/index.html` e
  `livros/index.html` com o canonical de cada rota.
- `scripts/aplicar-apple-skin.mjs`: aplica a pele Apple (skill apple-dashboard) nos painéis de
  `public/casos/` (`ipiranga-torre`, `ipiranga-guia`, `nutri-global-brasil`), via
  `public/casos/apple-skin.css`. Idempotente: rodar de novo não altera nada. Cores de status
  (sucesso/atenção/erro) são preservadas; só a pele de marca troca. **Regra de ouro:** só valores
  literais — `var(--apple-*)` quebraria atributos SVG e o JSON do tema Power Bi (travado por
  `src/test/paineis-skin.test.ts`).
- `scripts/aplicar-tabler-skin.mjs`: aplica a **skin Tabler** (layout limpo de dashboard) nos
  painéis publicados. 100% CSS — injeta `<style id="tabler-skin">` antes de `</head>` e nenhum
  HTML/JS é alterado (risco funcional zero). Acento esmeralda do site, raios 8px (cards) / 6px
  (controles), tabelas compactas, hairlines. Aceita `--file <caminho.html> --skin <nome>` para
  skinar arquivos fora de `public/casos/` (ex.: repo de referência do Petro Via). Idempotente por
  marcador.

## 5. Casos, fórmulas e auditoria

Tipo `ExecutiveCase`: identificação, domínio, pergunta, conexão com o perfil, KPIs, veredito,
métricas, gráfico, achados, evidências, ações, fontes, método, fórmulas, qualidade, limitações,
SQL e cenário. Tipo `SourceTable`: `name`, `columns`, `rows`, `grain`. Cada fonte descreve a
unidade de observação e é exportada com os mesmos numeradores e denominadores usados nos cálculos.

Formatadores: `brl` em reais, `number` em pt-BR, `percentage` transforma frações em porcentagens.
O helper `ratio` retorna zero quando seu denominador é zero; esse comportamento não é idêntico
aos exemplos SQL/M, que podem retornar `NULL`/`null`.

**Todos os números exibidos são derivados das linhas-fonte.** A auditoria (relatório completo em
`AUDITORIA-CASES.md`) eliminou valores "cravados" em textos: os achados, vereditos e cenários
calculam a partir das mesmas linhas exportadas nos CSVs, então texto e dado não divergem.

Resumo das fórmulas por case (detalhes em `exemplos/<id>/LEIA-ME.md`):

- **Comercial:** estoque final = abertura + sell-in − sell-out; dias de estoque = final ÷ sell-out × 30;
  positivação = ativos ÷ carteira; sell-through = sell-out ÷ (abertura + entradas); atingimento = receita ÷ meta.
- **Pricing:** ponte aditiva volume → mix → preço, com resíduo de conciliação zero;
  cenário com elasticidade assumida de −1,5.
- **Serviço:** taxas por estrato, pesos por ciclo iguais nos dois grupos (padronização);
  OTIF, SLA e lead time; cenário de recuperação com custo de protocolo.
- **Trade e cesta:** diferença das diferenças em unidades e margem; ROI incremental após verba
  deduzida uma única vez; suporte, confiança e lift da cesta (base independente).
- **Digital:** ROAS, CAC completo, resultado após aquisição, LTV hipotético (2,5 pedidos por cliente)
  e conversões do funil pelo denominador da etapa anterior.

## 6. SQL, linguagem M e CSV

### CSV

Os downloads são UTF-8 com BOM, delimitados por **ponto e vírgula**, linhas CRLF, campos entre
aspas e aspas internas escapadas. Os arquivos em `exemplos/<id>/` são **idênticos** aos CSVs
gerados no site (verificado por teste automatizado). O formato visual pt-BR da tabela não deve
ser confundido com o valor bruto exportado.

### SQL

Cada `exemplos/<id>/consulta.sql` é idêntico ao SQL exibido no case e é **executado automaticamente**
nos testes: o arquivo CSV do próprio case é carregado no sql.js e os resultados comparados com as
medidas TypeScript (tolerância de 6 casas decimais). Convenções mantidas: `WITH` como etapas
temporárias, `1.0 *` e `30.0 *` contra divisão inteira, `NULLIF` contra divisão por zero, taxas
em frações (0,45 = 45%).

### M / Power Query

Cada `exemplos/<id>/power-query.m` é idêntico ao snippet exibido e é **validado pelo parser
oficial** (`@microsoft/powerquery-parser`) nos testes. Os snippets embutem as linhas via `#table`,
derivadas das mesmas fontes do case, e não exigem consulta externa renomeada. M prepara dados na
atualização; DAX calcula medidas no contexto do relatório — os snippets M não são executados pelo
site.

**Estado de validação:** SQL executado e conferido contra os CSVs; M validado por parser;
sincronia código ↔ arquivos garantida por teste. A execução completa dentro do Power BI Desktop
continua sendo procedimento externo opcional.

## 7. Instalação e execução

Requisitos: Node.js 22+ (recomendado LTS) e npm.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # suíte completa (inclui auditoria SQL/M)
npm run lint
npm run build      # typecheck + build + 404.html → dist/
npm run preview
```

Não é necessário nenhum script de preparação de mídia: foto e áudio já são arquivos locais em
`public/media/`.

## 8. Publicação no GitHub Pages

1. O repositório é `greeneyester-maker/jose-cabral` (página de projeto;
   `https://greeneyester-maker.github.io/jose-cabral/`).
2. `git remote set-url origin https://github.com/greeneyester-maker/jose-cabral.git` e
   `git push -u origin main`.
3. **Settings → Pages → Build and deployment → Source: GitHub Actions** (obrigatório: o modo
   "Deploy from a branch" serviria a raiz do repositório, não o build do Vite).
4. O workflow `.github/workflows/deploy.yml` executa `npm ci`, `npm test`, `npm run build` e
   publica `dist/` a cada push na `main`. O build inclui `preparar-paginas.mjs`, que materializa
   `404.html` e `analises/index.html` para os acessos diretos.

O `base` `/jose-cabral/` está em `vite.config.ts` e casa com o nome do repositório. Se o repo
for renomeado (ou virar a página de usuário `greeneyester-maker`), o `base` deve ser ajustado no
mesmo commit do push — sem isso os assets passam a apontar para o caminho errado.

Checklist após publicar: abrir `/` e `/analises/` (inclusive por acesso direto), testar menus,
abas, glossário e sliders, confirmar downloads CSV, áudio, fotografia, livro, LinkedIn e e-mail,
inspecionar computador e celular sem cortes, conferir títulos e descrições.

## 9. Atualização de conteúdo

| Alteração desejada | Onde atualizar |
| --- | --- |
| E-mail e LinkedIn | `contact` em `src/lib/profile.ts` |
| Endereço, título e descrição do livro | `profileBooks` em `src/lib/profile.ts` |
| Destino, título e origem do áudio | `profileAudio` em `src/lib/profile.ts` |
| Caminhos de mídia | `profilePhoto`/`profileAudio` e `public/media/` |
| Imagem "Autor e 3 livros" da home | `public/media/livros-autor.jpg` + import em `src/pages/home.tsx` |
| Números de impacto | `impact` em `src/lib/profile.ts` |
| Empresas, cargos, períodos e badges | `careerTimeline` em `src/lib/profile.ts` |
| Definições de siglas | `glossary` em `src/lib/profile.ts` |
| Explicação das disciplinas | `disciplines` e `analyticalPositioning` |
| Relatos profissionais | `cases` em `src/lib/profile.ts` |
| Ferramentas e KPIs | `technologies` e `kpiGroups` |
| Formação, frases iniciais e parte da biografia | `src/pages/home.tsx` |
| Livros (títulos, links, capas, CTAs) | `profileBooks` em `src/lib/profile.ts` |
| Capas dos livros | `public/media/livro-01.jpg`, `livro-02.jpg`, `livro-03.jpg` |
| Cards e aviso da `/analises` | `src/pages/analises.tsx` |
| Cinco cases legados (dados) | `src/lib/executive-analysis.ts` |
| Exemplos em M | `src/lib/power-query-examples.ts` |
| Cores, estilos, espaçamentos e temas | `src/styles.css` |
| Título e descrição das páginas | `usePageMeta` em cada página |
| Conteúdo/estilo dos painéis publicados | HTML do painel no repo dele (fonte em `public/casos/` ou no repo de referência `ipiranga-torre-controle-sop`) + `scripts/aplicar-tabler-skin.mjs` |

Ao atualizar um valor ou regra, atualize também seu teste. **Textos devem usar valores derivados
das linhas-fonte**, nunca números literais: os testes de auditoria comparam SQL, M e CSV com o
código, e qualquer valor "cravado" pode divergir silenciosamente dos dados.

Os arquivos em `exemplos/` só precisam de edição manual se você mudar o SQL/M **fora** do código;
o teste de sincronia falha se código e arquivos divergirem.

## 10. Testes

| Arquivo | Cobertura |
| --- | --- |
| `src/test/executive-analysis.test.ts` | Estoque, custos de cenários, ponte preço/mix/volume, padronização de serviço, ROI/cesta, CAC/ROAS e CSVs |
| `src/test/formula-audit.test.ts` | Sincronia `exemplos/` ↔ código; SQL de cada case executado no sql.js contra os CSVs; M validado pelo parser do Power Query |
| `src/test/career.test.ts` | Períodos e fatos selecionados da trajetória |
| `src/test/profile-contact.test.ts` | Destinos oficiais de contato, livros e mídia local |
| `src/test/app.test.tsx` | Renderização das rotas `/`, `/analises`, `/livros` e 404 |
| `src/test/dashboard.test.tsx` | Shell dos dashboards: abas com `role="tab"`, KPIs com sinal explícito, estado vazio sem NaN, gráficos |
| `src/test/head.test.ts` | Metadados do documento base |
| `src/test/paineis-skin.test.ts` | Trava de regressão das skins: sem `var(--apple-*)`, skin carregada uma vez por painel, tema Power BI intacto |

Total: **8 arquivos, 81 testes** — todos verdes (dezembro/2026).

## 11. Design e acessibilidade

- Direção visual limpa, inspirada na Apple, com Manrope, espaço em branco e acento esmeralda.
- **Painéis publicados**: skin Tabler (layout limpo de dashboard) — cards flat com hairline,
  raios 8px/6px, tabelas compactas, aplicada 100% via CSS (`scripts/aplicar-tabler-skin.mjs`),
  com o mesmo acento esmeralda para coesão com o site.
- Cores e papéis semânticos centralizados em `src/styles.css` (modo claro e escuro definidos;
  não há alternador de tema acionável).
- Controles usam os componentes compartilhados (`Button`, `Tabs`, `Slider`, `Popover`).
- Explicações de siglas com popovers acessíveis por clique e teclado.
- Tabs para disciplinas e cases; slider rotulado e anúncios de resultados por `aria-live`.
- Gráficos SVG com descrição acessível; tabelas com cabeçalhos e `caption`.
- Imagens com texto alternativo; áudio com controles nativos e `preload="none"`.
- Rolagem suave e animações reduzidas quando `prefers-reduced-motion` está ativo.
- Layout responsivo sem pressupor que o visitante use mouse.

Não declarar certificação WCAG: não foi realizada auditoria formal de acessibilidade.

### Metadados

`index.html` define idioma pt-BR, autor, viewport, fonte, favicon, OG, Twitter card, **link
canonical**, **dados estruturados (JSON-LD: Person, ProfilePage e os dois livros)** e o beacon do
Cloudflare Web Analytics. `usePageMeta` atualiza título, descrição, OG e **canonical** por rota no
cliente; o build ainda grava o canonical correto no HTML estático de cada rota
(`scripts/preparar-paginas.mjs`), e a página 404 sai com `noindex`. A `og:image` usa a fotografia
otimizada; as capas dos livros podem substituí-la em `/livros` quando o compartilhamento social for
prioridade.

## 12. Segurança

- Não há backend, banco, chaves ou variáveis de ambiente: nada de credencial a proteger.
- Nenhuma dependência de telemetria ou CDN de plataforma.
- O contato apenas abre aplicativos/destinos; não há armazenamento de mensagens.
- Todo arquivo em `public/` é público por natureza (mídia incluída).
- `npm audit` pode ser executado a qualquer momento; o build é reproduzível pelo `package-lock.json`.

## 13. Problemas frequentes

| Sintoma | Conferência recomendada |
| --- | --- |
| Página em branco no GitHub Pages | Conferir `base` em `vite.config.ts` (deve ser `/jose-cabral/`) |
| `/analises` direto dá 404 | Esperado: o `404.html` carrega o SPA e a página correta é exibida |
| Áudio ou foto não carregam | Confirmar arquivos em `public/media/` e o `base` do build |
| Teste de sincronia falha | `exemplos/` divergiu do código: regere os arquivos ou ajuste o código |
| Teste de SQL/M falha | Fórmula alterada sem atualizar dados, SQL, M ou textos |
| Links do menu não rolarem | Âncoras `#id` existem em `home.tsx`; `scroll-padding-top` em `styles.css` |

## 14. Inventário de arquivos

```text
jose-cabral/
  .github/workflows/deploy.yml
  .gitignore, .prettierignore, .prettierrc, eslint.config.js
  index.html, package.json, package-lock.json
  README.md, LEIA-ME-PRIMEIRO.md, DOCUMENTACAO.md, roadmap.md, AUDITORIA-CASES.md
  SESSAO-2026-12-14.md        # registro da sessão de trabalho
  REVISAO-SITE-E-ANALISES.md  # revisão de recrutabilidade e coerência com os livros
  tsconfig.json, vite.config.ts, vitest.config.ts
  scripts/preparar-paginas.mjs, aplicar-apple-skin.mjs, aplicar-tabler-skin.mjs, otimizar-imagens.mjs
  exemplos/{comercial,pricing,servico,categoria,digital}/{consulta.sql,power-query.m,LEIA-ME.md,*.csv}
  public/
    favicon.ico, robots.txt, sitemap.xml
    media/{jose-cabral-640.webp,perfil-jose-cabral.m4a,livro-01.jpg,livro-02.jpg,livro-03.jpg,livros-autor.jpg}
    casos/apple-skin.css
    casos/nutri-global-brasil/{index.html,publicar-nutri-global-brasil.bat,...}
    casos/volt-motors-brasil/index.html
    casos/ipiranga-torre/index.html
  src/
    App.tsx, main.tsx, styles.css
    lib/{profile.ts,executive-analysis.ts,power-query-examples.ts,utils.ts,use-page-meta.ts}
    components/{term-note.tsx,career-timeline.tsx,discipline-overview.tsx,analysis-portfolio.tsx}
    components/charts/{index.ts,chart-utils.ts,chart-frame.tsx,bar-grouped.tsx,effect-bridge.tsx,use-measure.ts}
    components/dashboard/{kpi-card.tsx,segmented.tsx,filter-bar.tsx,widget-card.tsx}
    components/ui/{button.tsx,badge.tsx,tabs.tsx,slider.tsx,popover.tsx}
    pages/{home.tsx,analises.tsx,livros.tsx,not-found.tsx}
    test/{setup.ts,app.test.tsx,career.test.ts,executive-analysis.test.ts,formula-audit.test.ts,
         profile-contact.test.ts,dashboard.test.tsx,head.test.ts,paineis-skin.test.ts}
```