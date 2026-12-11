// Aplica o skin Apple (skill apple-dashboard) nos painéis de cases em public/casos/.
// - Ipiranga (torre e guia): usa variáveis CSS → bloco <style> de override no fim do <head>.
// - Nestlé/Valenza: usa hex/Tailwind arbitrário → substituição de cores + skin compartilhado.
// Idempotente: rodar duas vezes não altera nada (guarda por marcador).
// Uso: node scripts/aplicar-apple-skin.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const casosDir = resolve(root, "public/casos");

const SKIN_LINK = '<link rel="stylesheet" href="../apple-skin.css" />';
const MARCADOR = "Skin Apple (gerado por scripts/aplicar-apple-skin.mjs)";

// Substituições de cor (marca → pele Apple; status preservado).
const CORES = [
  ["#003366", "var(--apple-accent-deep)"],  // navy → esmeralda escura
  ["#1B365D", "var(--apple-accent-deep)"],  // navy profundo
  ["#0072CE", "var(--apple-accent)"],       // azul da marca → esmeralda
  ["#63513D", "#8e8e93"],                    // marrom (3ª série) → cinza Apple
  ["#EBF5FF", "var(--apple-accent-soft)"],  // tinta azulada → tinta esmeralda
  ["#64748B", "var(--apple-text-secondary)"],
  ["#475569", "var(--apple-text-secondary)"],
  ["#334155", "var(--apple-text-primary)"],
  ["#E2E8F0", "var(--apple-hairline)"],
  ["#F8F9FA", "var(--apple-canvas)"],
  ["#F8FAFC", "var(--apple-canvas)"],
];

// Override de variáveis para painéis baseados em tokens CSS (Ipiranga).
const TOKENS_IPIRANGA = `
/* Skin Apple (gerado por scripts/aplicar-apple-skin.mjs) */
:root {
  --bg-canvas: #f5f5f7;
  --bg-subtle: #f0f0f2;
  --bg-surface: #ffffff;
  --border-hairline: #d8d8dc;
  --border-strong: #c7c7cc;
  --text-primary: #1c1c1e;
  --text-secondary: #6e6e73;
  --text-muted: #8e8e93;
  --brand-blue: #0f766e;
  --brand-blue-soft: #e7f4f1;
  --brand-yellow: #b45309;
  --brand-yellow-bright: #b45309;
  --brand-yellow-soft: #fdf3e7;
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Inter, sans-serif;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 18px;
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, .04), 0 8px 24px -12px rgba(0, 0, 0, .12);
}`;

// Substituições de hex solto no guia Ipiranga (fora dos tokens: caixas, hairlines, texto).
// Cores de status (success/warn/danger) ficam de propósito.
const CORES_GUIA = [
  ["#0F172A", "var(--apple-text-primary)"],
  ["#1E293B", "var(--apple-text-primary)"],
  ["#334155", "var(--apple-text-secondary)"],
  ["#475569", "var(--apple-text-secondary)"],
  ["#F1F5F9", "var(--apple-canvas)"],
  ["#F8FAFC", "var(--apple-canvas)"],
  ["#EFF6FF", "var(--apple-accent-soft)"],
  ["#DBEAFE", "var(--apple-accent-soft)"],
  ["#BFDBFE", "rgba(15, 118, 110, .25)"],
  ["#CBD5E1", "var(--apple-hairline)"],
  ["#E2E8F0", "var(--apple-hairline)"],
];

// Override de tokens do guia (mesma família Ipiranga, tokens com namespace próprio).
const TOKENS_IPIRANGA_GUIA = `
/* Skin Apple (gerado por scripts/aplicar-apple-skin.mjs) */
:root {
  --ipiranga-blue: var(--apple-accent-deep);
  --ipiranga-blue-dark: var(--apple-accent-deep);
  --ipiranga-blue-light: var(--apple-accent);
  --ipiranga-yellow: var(--apple-amber);
  --ipiranga-yellow-hover: var(--apple-amber);
  --bg-page: var(--apple-canvas);
  --bg-card: var(--apple-surface);
  --text-main: var(--apple-text-primary);
  --text-secondary: #6e6e73;
  --text-muted: #8e8e93;
  --border-light: var(--apple-hairline);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, .04), 0 8px 24px -12px rgba(0, 0, 0, .12);
  --shadow-md: 0 1px 2px rgba(0, 0, 0, .04), 0 8px 24px -12px rgba(0, 0, 0, .12);
}`;

const FONT_ANTIGO = /'Nestl. Text'|'Plus Jakarta Sans'|'Inter'|'JetBrains Mono'|"Inter"|Inter,/g;

for (const painel of ["ipiranga-torre", "ipiranga-guia", "nestle-brasil", "valenza-alimentos"]) {
  const caminho = resolve(casosDir, painel, "index.html");
  let html = readFileSync(caminho, "utf8");
  const antes = html;

  // Link do skin compartilhado (uma vez só).
  if (!html.includes("apple-skin.css")) {
    html = html.replace("</head>", `  ${SKIN_LINK}\n</head>`);
  }

  if (painel === "valenza-alimentos" || painel === "nestle-brasil") {
    // Mesma família: substituição de hex por variáveis do skin.
    for (const [de, para] of CORES) {
      html = html.split(de).join(para);
    }
    // Fonte do sistema (config inline do Tailwind e font-family).
    html = html.replace(
      /sans: \["[^"]*"\s*,\s*"[^"]*"\s*,\s*"[^"]*"\s*,\s*"system-ui"\s*,\s*"sans-serif"\]/,
      'sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Text", "Segoe UI", "sans-serif"]',
    );
    html = html.replace(FONT_ANTIGO, "-apple-system");
    // Raios mais generosos (cartões Apple).
    html = html.replace(/border-radius:\s*12px/g, "border-radius: 18px");
    // Sombras difusas em camadas.
    html = html.replace(
      /box-shadow:\s*0 1px 3px rgba\(15, 23, 42, 0\.04\), 0 1px 2px rgba\(15, 23, 42, 0\.02\)/g,
      "box-shadow: var(--apple-shadow)",
    );
    html = html.replace(
      /box-shadow:\s*0 4px 12px rgba\(0, 51, 102, 0\.06\)/g,
      "box-shadow: var(--apple-shadow)",
    );
  } else {
    // Ipiranga (torre e guia): override de tokens — bloco novo no fim do head ganha do original.
    if (painel === "ipiranga-guia") {
      for (const [de, para] of CORES_GUIA) {
        html = html.split(de).join(para);
      }
    }
    // Guarda por marcador para o script ser idempotente (não duplicar bloco).
    if (!html.includes(MARCADOR)) {
      const bloco = painel === "ipiranga-guia" ? TOKENS_IPIRANGA_GUIA : TOKENS_IPIRANGA;
      html = html.replace("</head>", `  <style>${bloco}</style>\n</head>`);
    }
  }

  const mudou = html !== antes;
  writeFileSync(caminho, html);
  console.log(`${painel}: ${mudou ? "skin Apple aplicado" : "sem alterações"} (${Math.round(html.length / 1024)} KB)`);
}