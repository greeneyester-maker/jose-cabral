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

const PAINEIS = {
  "nutri-global-brasil": NUTRI,
  // "volt-motors-brasil": ... (tema escuro, depois)
  // "petro-via-brasil": ... (depois)
};

const args = process.argv.slice(2);
const alvos = args.length > 0 ? args : Object.keys(PAINEIS);

for (const painel of alvos) {
  const css = PAINEIS[painel];
  if (!css) {
    console.error(`${painel}: sem skin definida neste script (use: ${Object.keys(PAINEIS).join(", ")})`);
    process.exitCode = 1;
    continue;
  }
  const caminho = resolve(casosDir, painel, "index.html");
  let html = readFileSync(caminho, "utf8");
  if (html.includes(MARCADOR)) {
    console.log(`${painel}: skin Tabler já aplicada (sem alterações)`);
    continue;
  }
  html = html.replace("</head>", `  <style id="tabler-skin">${css}</style>\n</head>`);
  writeFileSync(caminho, html);
  console.log(`${painel}: skin Tabler aplicada (${Math.round(html.length / 1024)} KB)`);
}