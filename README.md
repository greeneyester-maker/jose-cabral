# José Cabral — site de perfil profissional

Site pessoal de **José Cabral** (inteligência comercial e BI): perfil executivo, trajetória,
áreas de atuação, KPIs, contato, livros e um portfólio analítico com **três painéis executivos
completos** (S&OP/IBP, vendas e supply chain), publicados em repositórios separados no GitHub Pages.

Publicado em **GitHub Pages**: https://greeneyester-maker.github.io/jose-cabral/

Os painéis de cases (links na página `/analises`):

| Painel | Repositório | Site publicado |
|---|---|---|
| Torre de Controle DSP — Nutri Global Brasil | `greeneyester-maker/nutri-global-brasil` | https://greeneyester-maker.github.io/nutri-global-brasil/ |
| Painel Executivo — Volt Motors Brasil | `greeneyester-maker/volt-motors-brasil` | https://greeneyester-maker.github.io/volt-motors-brasil/ |
| Torre de Controle IBP — Petro Via Brasil | `greeneyester-maker/petro-via-brasil` | https://greeneyester-maker.github.io/petro-via-brasil/ |

Todos com **dados fictícios**, construídos com auxílio de AI (Open Code) — sem informações de
antigos empregadores e sem expor dados confidenciais.

## Stack

- **Vite 8** + **React 19** + **TypeScript** — SPA estática, sem servidor.
- **React Router 7** — rotas `/` (perfil), `/analises` (cases) e `/livros` (livros).
- **Tailwind CSS 4** — tokens de cor e estilos em `src/styles.css`.
- **Radix UI** — controles acessíveis (tabs, slider, popover).
- **Vitest** + **Testing Library** — testes de regras, cálculos e renderização.
- **sql.js** e **@microsoft/powerquery-parser** — validação automatizada do SQL e do M dos cases
  demonstrativos (mantidos no código em `src/lib/executive-analysis.ts` e `exemplos/`).

Sem dependência de plataforma externa: nada de Lovable, Supabase, SSR, nitro ou CDN de mídia.
Foto, áudio e capas são servidos de `public/media/`.

## Requisitos

- Node.js 22 ou superior (recomendado LTS).

## Comandos

```bash
npm install         # instala dependências
npm run dev         # servidor de desenvolvimento
npm test            # suíte de testes (regras, cálculos, auditoria SQL/M, renderização)
npm run lint        # análise estática
npm run build       # typecheck + build de produção + 404.html
npm run preview     # pré-visualiza o build localmente
npm run format      # formata com Prettier (opcional)
```

## Skins dos painéis de cases (public/casos/)

Os painéis em `public/casos/` são as **fontes** publicadas nos repos separados. Duas skins
idempotentes (rodar duas vezes não altera nada):

```bash
node scripts/aplicar-apple-skin.mjs    # pele Apple (hex literais; trava anti var(--apple-*))
node scripts/aplicar-tabler-skin.mjs   # layout limpo estilo Tabler (accent esmeralda do site)

# skin Tabler em arquivo fora de public/casos (ex.: repo de referência):
node scripts/aplicar-tabler-skin.mjs --file "<caminho>/index.html" --skin petro-via-brasil
```

A skin Tabler é 100% CSS (injeta `<style id="tabler-skin">` antes de `</head>`) — nenhum HTML ou
JavaScript dos painéis é alterado, e a suíte `src/test/paineis-skin.test.ts` trava a regressão.

Para publicar alterações num painel: clonar o repo do painel, copiar o `index.html`, commit, push
(o workflow Static HTML do repo publica sozinho).

## Estrutura

```text
index.html                  # documento base, meta tags PT-BR, OG, fonte, favicon
src/
  main.tsx                  # entrada do SPA (BrowserRouter com basename do base do Vite)
  App.tsx                   # rotas: / (perfil), /analises (cases), /livros (livros)
  pages/home.tsx            # página de perfil
  pages/analises.tsx        # página dos cases (3 cards + link para /livros implícito no perfil)
  pages/livros.tsx          # página dos 3 livros
  pages/not-found.tsx       # 404 em português
  lib/profile.ts            # conteúdo do perfil (glossário, trajetória, cases, KPIs, contato, livros)
  lib/executive-analysis.ts # dados, métricas e cenários dos 5 cases demonstrativos (legado dos cases detalhados)
  lib/power-query-examples.ts # snippets M demonstrativos
  lib/use-page-meta.ts      # título/descrição por rota
  components/               # componentes de conteúdo e controles UI
  test/                     # testes (regras, cálculos, auditoria SQL/M, renderização)
public/
  media/                    # foto, áudio e capas dos livros
  casos/                    # fontes dos 3 painéis publicados (nutri-global-brasil, volt-motors-brasil, ipiranga-torre)
exemplos/                   # CSV + SQL + M de cada case demonstrativo (espelhados pelo teste de sincronia)
scripts/
  preparar-paginas.mjs      # 404.html + analises/index.html para deep links no Pages
  aplicar-apple-skin.mjs    # pele Apple nos painéis (idempotente)
  aplicar-tabler-skin.mjs   # skin Tabler nos painéis (idempotente; aceita --file/--skin)
  otimizar-imagens.mjs      # otimização de imagens
.github/workflows/deploy.yml # build + deploy no GitHub Pages
SESSAO-2026-12-14.md        # registro da sessão de trabalho (backup do que foi feito)
```

## Publicar no GitHub Pages

O site é publicado como página de projeto no repositório **`greeneyester-maker/jose-cabral`**:
https://greeneyester-maker.github.io/jose-cabral/

1. O workflow `.github/workflows/deploy.yml` instala, testa, compila e publica `dist/` a cada
   push na branch `main`.
2. Requisito no repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**
   (não "Deploy from a branch" — esse modo serviria a raiz do repositório, não o build).

O `base` é `/jose-cabral/` (página de projeto) — define todos os caminhos de assets e do router.
Para publicar em `https://<usuário>.github.io/` (página de usuário, URL raiz), o repositório
precisaria se chamar `greeneyester-maker` e o `base` voltaria a ser `"/"`.

## Cases demonstrativos e auditoria

Os cinco cases executivos (saúde comercial, pricing, serviço, trade e aquisição digital) foram
**removidos da navegação** da `/analises` a pedido do autor (detalhes em `roadmap.md`), mas seus
dados, SQL e M permanecem no código (`src/lib/executive-analysis.ts`, `src/lib/power-query-examples.ts`,
`exemplos/`) cobertos pela suíte de testes.

A suíte (`npm test`) valida automaticamente:

- as contas TypeScript contra as linhas-fonte;
- o **SQL de cada case executado no sql.js sobre os próprios CSVs**, comparado às medidas;
- a **sintaxe dos 5 snippets M** com o parser do Power Query;
- a **sincronia** entre `exemplos/` (CSV/SQL/M) e o código;
- a **trava de regressão das skins** dos painéis (`paineis-skin.test.ts`).

Relatório completo da auditoria dos cases: [`AUDITORIA-CASES.md`](./AUDITORIA-CASES.md).

## Documentação

- `DOCUMENTACAO.md` — arquitetura, conteúdo, cases, publicação e manutenção.
- `roadmap.md` — histórico de atualizações.
- `SESSAO-2026-12-14.md` — registro da última sessão de trabalho (o que foi feito e como repetir).
- `LEIA-ME-PRIMEIRO.md` — visão rápida do kit.
- `REVISAO-SITE-E-ANALISES.md` — revisão de recrutabilidade e coerência com os livros.