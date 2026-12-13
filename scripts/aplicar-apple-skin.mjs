// Aplica o skin Apple (skill apple-dashboard) nos painéis de cases em public/casos/.
// - Ipiranga (torre e guia): usa variáveis CSS → bloco <style> de override no fim do <head>.
// - Nestlé/Valenza: usa hex/Tailwind arbitrário → substituição de cores + skin compartilhado.
//
// REGRA DE OURO: só valores literais. NUNCA usar var(--apple-*) nas substituições —
// os painéis geram SVG e JSON (tema Power BI) por interpolação de string, e atributos
// SVG (fill/stroke) não aceitam var(): o gráfico quebraria e o JSON baixável sairia
// corrompido. Cores literais valem em CSS, classe Tailwind, atributo SVG e JSON.
//
// Idempotente: rodar duas vezes não altera nada (guarda por marcador).
// Uso: node scripts/aplicar-apple-skin.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const casosDir = resolve(root, "public/casos");

const SKIN_LINK = '<link rel="stylesheet" href="../apple-skin.css" />';
const MARCADOR = "Skin Apple (gerado por scripts/aplicar-apple-skin.mjs)";

// Paleta Apple (valores literais — válidos em qualquer contexto).
const EMERALD = "#0f766e"; // acento
const EMERALD_DEEP = "#115e59"; // acento forte (navy → esmeralda escura)
const EMERALD_SOFT = "#e7f4f1"; // tinta clara
const AMBER = "#b45309"; // destaque
const APPLE_CANVAS = "#f5f5f7";
const APPLE_HAIRLINE = "#d8d8dc";
const APPLE_TEXT = "#1c1c1e";
const APPLE_TEXT_SOFT = "#6e6e73";
const APPLE_GRAY = "#8e8e93";

// Substituições de cor (marca → pele Apple; status preservado).
const CORES = [
  ["#003366", EMERALD_DEEP], // navy → esmeralda escura
  ["#1B365D", EMERALD_DEEP], // navy profundo
  ["#0072CE", EMERALD], // azul da marca → esmeralda
  ["#63513D", APPLE_GRAY], // marrom (3ª série) → cinza Apple
  ["#EBF5FF", EMERALD_SOFT], // tinta azulada → tinta esmeralda
  ["#64748B", APPLE_TEXT_SOFT],
  ["#475569", APPLE_TEXT_SOFT],
  ["#334155", APPLE_TEXT],
  ["#E2E8F0", APPLE_HAIRLINE],
  ["#F8F9FA", APPLE_CANVAS],
  ["#F8FAFC", APPLE_CANVAS],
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
  --brand-blue: ${EMERALD};
  --brand-blue-soft: ${EMERALD_SOFT};
  --brand-yellow: ${AMBER};
  --brand-yellow-bright: ${AMBER};
  --brand-yellow-soft: #fdf3e7;
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Inter, sans-serif;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 18px;
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, .04), 0 8px 24px -12px rgba(0, 0, 0, .12);
}`;

// Utilities de tinta azulada do Tailwind → classe arbitrária com hex literal.
// (bg-[#e7f4f1] vale em qualquer contexto, inclusive nas strings de classe montadas no JS.)
const TINTAS_TAILWIND = [
  ["from-blue-50", "from-[#e7f4f1]"],
  ["bg-blue-50", "bg-[#e7f4f1]"],
  ["bg-blue-100", "bg-[#ddf0eb]"],
  ["border-blue-200", "border-[#bfe0da]"],
  ["border-blue-100", "border-[#bfe0da]"],
  ["text-blue-200", "text-[#a7d3cc]"], // texto claro sobre o fundo escuro do modal
];

// Substituições de hex solto no guia Ipiranga (fora dos tokens: caixas, hairlines, texto).
// Cores de status (success/warn/danger) ficam de propósito.
const CORES_GUIA = [
  ["#0F172A", APPLE_TEXT],
  ["#1E293B", APPLE_TEXT],
  ["#334155", APPLE_TEXT_SOFT],
  ["#475569", APPLE_TEXT_SOFT],
  ["#F1F5F9", APPLE_CANVAS],
  ["#F8FAFC", APPLE_CANVAS],
  ["#EFF6FF", EMERALD_SOFT],
  ["#DBEAFE", EMERALD_SOFT],
  ["#BFDBFE", "#bfe0da"], // borda de destaque azul → borda esmeralda clara
  ["#CBD5E1", APPLE_HAIRLINE],
  ["#E2E8F0", APPLE_HAIRLINE],
];

// Override de tokens do guia (mesma família Ipiranga, tokens com namespace próprio).
const TOKENS_IPIRANGA_GUIA = `
/* Skin Apple (gerado por scripts/aplicar-apple-skin.mjs) */
:root {
  --ipiranga-blue: ${EMERALD_DEEP};
  --ipiranga-blue-dark: ${EMERALD_DEEP};
  --ipiranga-blue-light: ${EMERALD};
  --ipiranga-yellow: ${AMBER};
  --ipiranga-yellow-hover: ${AMBER};
  --bg-page: ${APPLE_CANVAS};
  --bg-card: #ffffff;
  --text-main: ${APPLE_TEXT};
  --text-secondary: ${APPLE_TEXT_SOFT};
  --text-muted: #8e8e93;
  --border-light: ${APPLE_HAIRLINE};
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, .04), 0 8px 24px -12px rgba(0, 0, 0, .12);
  --shadow-md: 0 1px 2px rgba(0, 0, 0, .04), 0 8px 24px -12px rgba(0, 0, 0, .12);
}`;

const FONT_ANTIGO = /'Nestl. Text'|'Plus Jakarta Sans'|'Inter'|'JetBrains Mono'|"Inter"|Inter,/g;
// Array de fontes do Tailwind (4 ou 5 itens) → fonte do sistema.
const FONT_ARRAY = /sans: \[[^\]]*(?:Inter|Jakarta|Nestl|JetBrains)[^\]]*\]/;
const FONT_SISTEMA = 'sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Text", "Segoe UI", "sans-serif"]';
const SHADOW_APPLE = "0 1px 2px rgba(0, 0, 0, .04), 0 8px 24px -12px rgba(0, 0, 0, .12)";

function trocarTudo(html, pares) {
  for (const [de, para] of pares) {
    html = html.split(de).join(para);
  }
  return html;
}

for (const painel of ["ipiranga-torre", "ipiranga-guia", "nutri-global-brasil", "volt-motors-brasil"]) {
  const caminho = resolve(casosDir, painel, "index.html");
  let html = readFileSync(caminho, "utf8");
  const antes = html;

  // Link do skin compartilhado (uma vez só).
  if (!html.includes("apple-skin.css")) {
    html = html.replace("</head>", `  ${SKIN_LINK}\n</head>`);
  }

  if (painel === "valenza-alimentos" || painel === "nestle-brasil" || painel === "nutri-global-brasil" || painel === "volt-motors-brasil") {
    // Mesma família: substituição de hex por cores literais da pele Apple.
    html = trocarTudo(html, CORES);
    html = trocarTudo(html, TINTAS_TAILWIND);
    // Fonte do sistema (array do Tailwind e font-family).
    html = html.replace(FONT_ARRAY, FONT_SISTEMA);
    html = html.replace(FONT_ANTIGO, "-apple-system");
    // Raios mais generosos (cartões Apple).
    html = html.replace(/border-radius:\s*12px/g, "border-radius: 18px");
    // Sombras difusas em camadas (valor literal, não var()).
    html = html.replace(
      /box-shadow:\s*0 1px 3px rgba\(15, 23, 42, 0\.04\), 0 1px 2px rgba\(15, 23, 42, 0\.02\)/g,
      `box-shadow: ${SHADOW_APPLE}`,
    );
    html = html.replace(
      /box-shadow:\s*0 4px 12px rgba\(0, 51, 102, 0\.06\)/g,
      `box-shadow: ${SHADOW_APPLE}`,
    );
  } else {
    // Ipiranga (torre e guia): override de tokens — bloco novo no fim do head ganha do original.
    if (painel === "ipiranga-guia") {
      html = trocarTudo(html, CORES_GUIA);
    }
    // Guarda por marcador para o script ser idempotente (não duplicar bloco).
    if (!html.includes(MARCADOR)) {
      const bloco = painel === "ipiranga-guia" ? TOKENS_IPIRANGA_GUIA : TOKENS_IPIRANGA;
      html = html.replace("</head>", `  <style>${bloco}</style>\n</head>`);
    }
  }

  // Trava de segurança: nenhum var(--apple-*) pode sobreviver nos painéis
  // (quebraria atributos SVG e o JSON do tema Power BI).
  const vazou = (html.match(/var\(--apple-/g) || []).length;
  if (vazou > 0) {
    throw new Error(`${painel}: ${vazou} ocorrência(s) de var(--apple-*) — proibido (quebra SVG/JSON)`);
  }

  const mudou = html !== antes;
  writeFileSync(caminho, html);
  console.log(`${painel}: ${mudou ? "skin Apple aplicado" : "sem alterações"} (${Math.round(html.length / 1024)} KB)`);
}