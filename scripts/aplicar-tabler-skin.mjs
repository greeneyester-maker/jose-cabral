// Aplica a skin Tabler (layout limpo de dashboard) nos painéis de cases em public/casos/.
// Abordagem 100% CSS: injeta um <style> antes de </head> e sobrescreve tokens/utilitários.
// Nenhuma marcação ou JavaScript é alterado — o risco de quebra funcional é zero.
// Idempotente: rodar duas vezes não altera nada (guarda por marcador).
// Uso: node scripts/aplicar-tabler-skin.mjs [painel ...]
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const casosDir = resolve(root, "public/casos");
const MARCADOR = "Skin Tabler (gerado por scripts/aplicar-tabler-skin.mjs)";

// ── Tokens Tabler (valores literais; accent esmeralda do site) ─────────────────
const ACCENT = "#0f766e";
const ACCENT_DEEP = "#115e59";
const ACCENT_SOFT = "#e7f4f1";
const HAIRLINE = "#e2e8f0";
const CANVAS = "#f8fafc";
const INK = "#0f172a";
const MUTED = "#64748b";

// Overrides comuns (densidade, raios pequenos, sombras quase planas, hairlines).
const BASE = `
 /* ${MARCADOR} — layout limpo estilo Tabler; cores semânticas preservadas. */
 :root {
   --tabler-accent: ${ACCENT};
   --tabler-accent-deep: ${ACCENT_DEEP};
   --tabler-accent-soft: ${ACCENT_SOFT};
   --tabler-hairline: ${HAIRLINE};
   --tabler-canvas: ${CANVAS};
   --tabler-ink: ${INK};
   --tabler-muted: ${MUTED};
 }
 /* Tipografia: Manrope (mesma do site) + densidade de dashboard */
 body, .font-sans { font-family: "Manrope", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important; }
 body { font-size: 13px; }
 /* Raios curtos (Tabler) */
 .rounded-xl { border-radius: 8px !important; }
 .rounded-2xl { border-radius: 10px !important; }
 .rounded-lg { border-radius: 6px !important; }
 .rounded-md { border-radius: 5px !important; }
 /* Sombras quase planas: hairline carrega a separação */
 .shadow-2xs, .shadow-xs, .shadow-sm, .shadow { box-shadow: 0 1px 2px rgba(15, 23, 42, .04) !important; }
 .shadow-md, .shadow-lg, .shadow-2xl { box-shadow: 0 4px 14px -4px rgba(15, 23, 42, .10) !important; }
 /* Barras de acento mais finas */
 .border-l-4 { border-left-width: 3px !important; }
 /* Tabelas compactas estilo Tabler: header micro, rows hairline, hover sutil */
 table th { font-size: 10px; font-weight: 700; letter-spacing: .06em; padding-block: 8px !important; }
 table td { padding-block: 8px !important; }
 table tbody tr:hover td { background: ${CANVAS} !important; }
 .divide-slate-100 > * + * { border-color: #f1f5f9 !important; }
 .border-slate-200 { border-color: ${HAIRLINE} !important; }
 /* Foco com o accent */
 :focus-visible { outline-color: ${ACCENT} !important; }
`;

// Card base do painel Nutri (light theme).
const NUTRI = BASE + `
 /* Card Tabler: superfície branca, hairline, flat */
 .swiss-card { background: #ffffff; border: 1px solid ${HAIRLINE}; border-radius: 8px; box-shadow: none; }
 /* Abas underline (Tabler): ativa em esmeralda com borda inferior */
 .tab-btn { font-size: 11.5px; font-weight: 600; letter-spacing: .01em; color: ${MUTED}; padding: 10px 14px; border: none; border-bottom: 2px solid transparent; background: transparent; white-space: nowrap; cursor: pointer; transition: color .15s ease, border-color .15s ease; }
 .tab-btn:hover { color: ${INK}; }
 .tab-btn.active { color: ${ACCENT}; border-bottom-color: ${ACCENT}; }
 /* Info-botão discreto (Tabler) */
 .info-btn { color: ${MUTED}; }
 .info-btn:hover { color: ${ACCENT}; }
`;

// Painel Petro Via (tema claro, tokens CSS): hairline nos cards, raios 8/10px,
// tabelas compactas, nav ativo esmeralda.
const PETRO = `
 /* ${MARCADOR} — layout limpo estilo Tabler; cores semânticas preservadas. */
 /* Raios Tabler propagam pelos tokens do painel */
 :root { --radius-md: 8px; --radius-lg: 10px; }
 /* Cards: hairline + flat (Tabler carrega a separação na borda) */
 .card, .kpi-card {
   border: 1px solid ${HAIRLINE};
   border-radius: 10px !important;
   box-shadow: 0 1px 2px rgba(15, 23, 42, .04) !important;
 }
 /* Controles com raio curto */
 .nav-btn { border-radius: 6px !important; }
 .btn-export, .btn-secondary, .btn-data-menu, .btn-reset, select, .import-sheet-btn { border-radius: 6px !important; }
 /* Tabelas compactas */
 td { padding: 10px 12px !important; }
 tbody tr:hover td { background: ${CANVAS} !important; }
 /* Foco com o accent */
 :focus-visible { outline-color: ${ACCENT} !important; }
`;
const VOLT = `
 /* ${MARCADOR} — layout limpo estilo Tabler; cores semânticas preservadas. */
 /* Superfícies flat: hairline carrega a separção */
 .kpi-card, .panel, .scen-card, .stats-strip {
   border-radius: 8px !important;
   box-shadow: 0 1px 2px rgba(15, 23, 42, .04) !important;
 }
 .kpi-card::before { width: 3px !important; }
 .kpi-val { font-weight: 700 !important; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
 /* Controles com raio curto (Tabler) */
 .nav-btn, .btn-export, .btn-reset, .toggle-btn, select, .brand-badge, .scen-card { border-radius: 6px !important; }
 .brand-badge { border-radius: 8px !important; }
 select { border-radius: 6px !important; }
 /* Tabelas compactas: header micro, rows hairline, hover sutil */
 th { font-size: 9.5px !important; letter-spacing: .07em !important; padding: 7px 10px !important; }
 td { padding: 7px 10px !important; }
 tbody tr:hover td { background: ${CANVAS} !important; }
 /* Densidade entre blocos */
 .tab-pane { gap: 16px !important; }
 /* Nav item ativo: esmeralda (já suave) — reforça o peso da borda */
 .nav-btn.active { border-color: ${ACCENT} !important; }
`;

const PAINEIS = {
  "nutri-global-brasil": NUTRI,
  "volt-motors-brasil": VOLT,
  "petro-via-brasil": PETRO,
};

// Uso:
//   node scripts/aplicar-tabler-skin.mjs [painel...]                    → resolve sob public/casos/
//   node scripts/aplicar-tabler-skin.mjs --file <caminho.html> [--skin nome] → arquivo absoluto
const args = process.argv.slice(2);
const fileFlag = args.indexOf("--file");
const alvos = [];
if (fileFlag >= 0) {
  const caminho = args[fileFlag + 1];
  if (!caminho) { console.error("--file precisa de um caminho"); process.exit(1); }
  const skinFlag = args.indexOf("--skin");
  const nome = skinFlag >= 0 ? args[skinFlag + 1] : caminho.replace(/[\\/]index\.html$/, "").split(/[\\/]/).pop();
  const css = PAINEIS[nome];
  if (!css) { console.error(`${nome}: sem skin definida neste script (use: ${Object.keys(PAINEIS).join(", ")})`); process.exit(1); }
  alvos.push({ painel: nome, caminho, css });
} else {
  for (const painel of args.length > 0 ? args : Object.keys(PAINEIS)) {
    const css = PAINEIS[painel];
    if (!css) { console.error(`${painel}: sem skin definida neste script (use: ${Object.keys(PAINEIS).join(", ")})`); process.exitCode = 1; continue; }
    alvos.push({ painel, caminho: resolve(casosDir, painel, "index.html"), css });
  }
}

for (const { painel, caminho, css } of alvos) {
  let html = readFileSync(caminho, "utf8");
  if (html.includes(MARCADOR)) {
    console.log(`${painel}: skin Tabler já aplicada (sem alterações)`);
    continue;
  }
  html = html.replace("</head>", `  <style id="tabler-skin">${css}</style>\n</head>`);
  writeFileSync(caminho, html);
  console.log(`${painel}: skin Tabler aplicada (${Math.round(html.length / 1024)} KB)`);
}