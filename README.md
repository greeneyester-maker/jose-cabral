# José Cabral — site de perfil profissional

Site pessoal de **José Cabral** (inteligência comercial e BI): perfil executivo, trajetória,
áreas de atuação, KPIs, contato e um portfólio analítico com cinco cases executivos
demonstrativos (dados simulados, SQL/M auditáveis).

Publicado em **GitHub Pages**: https://greeneyester-maker.github.io/jose-cabral/

## Stack

- **Vite 8** + **React 19** + **TypeScript** — SPA estática, sem servidor.
- **React Router 7** — rotas `/` (perfil) e `/analises` (cases).
- **Tailwind CSS 4** — tokens de cor e estilos em `src/styles.css`.
- **Radix UI** — controles acessíveis (tabs, slider, popover).
- **Vitest** + **Testing Library** — testes de regras, cálculos e renderização.
- **sql.js** e **@microsoft/powerquery-parser** — validação automatizada do SQL e do M dos cases.

Sem dependência de plataforma externa: nada de Lovable, Supabase, SSR, nitro ou CDN de mídia.
Foto e áudio são servidos de `public/media/`.

## Requisitos

- Node.js 22 ou superior (recomendado LTS).

## Comandos

```bash
npm install         # instala dependências
npm run dev         # servidor de desenvolvimento
npm test            # suíte de testes (inclui auditoria SQL/M dos cases)
npm run lint        # análise estática
npm run build       # typecheck + build de produção + 404.html
npm run preview     # pré-visualiza o build localmente
npm run format      # formata com Prettier (opcional)
```

## Estrutura

```text
index.html                  # documento base, meta tags PT-BR, OG, fonte, favicon
src/
  main.tsx                  # entrada do SPA (BrowserRouter com basename do base do Vite)
  App.tsx                   # rotas: / (perfil), /analises (cases), /livros (livros)
  pages/home.tsx            # página de perfil (ex-rota "/")
  pages/analises.tsx        # página dos cases (ex-rota "/analises")
  pages/not-found.tsx       # 404 em português
  lib/profile.ts            # conteúdo do perfil (glossário, trajetória, cases, KPIs, contato)
  lib/executive-analysis.ts # dados, métricas e cenários dos 5 cases
  lib/power-query-examples.ts # snippets M demonstrativos
  lib/use-page-meta.ts      # título/descrição por rota
  components/               # componentes de conteúdo e controles UI usados
  test/                     # testes (regras, cálculos, auditoria SQL/M, renderização)
public/                     # favicon, robots.txt, sitemap.xml, media/
exemplos/                   # CSV + SQL + M de cada case (espelhados pelo teste de sincronia)
scripts/preparar-paginas.mjs # 404.html + analises/index.html para deep links no Pages
scripts/aplicar-apple-skin.mjs # pele Apple nos painéis de public/casos/ (idempotente)
.github/workflows/deploy.yml # build + deploy no GitHub Pages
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

## Casos e auditoria

Os cinco cases de `/analises` são **demonstrações sintéticas**: números fictícios, ligados a
métodos reais de trabalho. Cada case traz métricas, achados, evidências, cenário interativo,
fórmulas, bases CSV, consulta SQL e código M.

A suíte (`npm test`) valida automaticamente:

- as contas TypeScript contra as linhas-fonte;
- o **SQL de cada case executado no sql.js sobre os próprios CSVs**, comparado às medidas;
- a **sintaxe dos 5 snippets M** com o parser do Power Query;
- a **sincronia** entre `exemplos/` (CSV/SQL/M) e o código.

Relatório completo da auditoria: [`AUDITORIA-CASES.md`](./AUDITORIA-CASES.md).

## Documentação

- `DOCUMENTACAO.md` — arquitetura, conteúdo, cases, publicação e manutenção.
- `roadmap.md` — histórico de atualizações.
- `LEIA-ME-PRIMEIRO.md` — visão rápida do kit.