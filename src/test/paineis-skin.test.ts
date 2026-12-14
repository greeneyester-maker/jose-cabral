import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Trava de regressão da skin Apple nos painéis de public/casos/.
// Contexto histórico: a primeira aplicação usou var(--apple-*) nos VALORES substituídos
// e quebrou os painéis — atributos SVG (fill/stroke) não aceitam var() e o JSON do tema
// Power BI saía corrompido para download. A pele deve entrar só com valores literais;
// var(--apple-*) é aceito apenas dentro de regras CSS do bloco <style> da skin.
//
// ATUALIZADO em 13/12/2026: os painéis Ipiranga foram aposentados (avisos de
// redirecionamento, sem painel antigo). Painéis ativos com skin: Nutri e Volt.
const PAINEIS = ["nutri-global-brasil", "volt-motors-brasil"];
const APOSENTADOS = ["ipiranga-torre", "ipiranga-guia"];
const PAINEIS_COM_TEMA = ["nutri-global-brasil"];
const MARCADOR = /Skin Apple \(gerado por scripts\/aplicar-apple-skin\.mjs\)/g;

const raizCasos = resolve(import.meta.dirname, "../../public/casos");

function lerPainel(painel: string): string {
  return readFileSync(resolve(raizCasos, painel, "index.html"), "utf8");
}

describe("painéis de cases — skin Apple", () => {
  it("não usa var(--apple-*) em atributos SVG nem no JSON do tema Power BI", () => {
    for (const painel of PAINEIS) {
      const html = lerPainel(painel);
      expect(html, `${painel}: atributo fill`).not.toMatch(/fill="var\(/);
      expect(html, `${painel}: atributo stroke`).not.toMatch(/stroke="var\(/);
      const tema = html.match(/dataColors:[\s\S]{0,600}/);
      if (tema) expect(tema[0], `${painel}: tema Power BI sem var()`).not.toMatch(/var\(/);
    }
  });

  it("não usa var() em cores de gráfico geradas no JS", () => {
    for (const painel of PAINEIS) {
      const html = lerPainel(painel);
      expect(html, `${painel}: cor em template de gráfico`).not.toMatch(/['"`]var\(--apple-/);
    }
  });

  it("mantém o tema Power BI dos painéis com cores hex literais", () => {
    for (const painel of PAINEIS_COM_TEMA) {
      const html = lerPainel(painel);
      const dataColors = html.match(/dataColors: \[[^\]]*\]/);
      expect(dataColors, `${painel}: tema Power BI presente`).not.toBeNull();
      expect(dataColors?.[0], painel).toMatch(/#[0-9a-fA-F]{6}/);
      for (const campo of ["background", "foreground", "tableAccent"]) {
        const valor = html.match(new RegExp(`${campo}: "([^"]*)"`));
        expect(valor?.[1], `${painel}: ${campo}`).toMatch(/^#[0-9a-fA-F]{6}$/);
      }
    }
  });

  it("carrega a skin Apple no padrão do site (link ou inline) e usa Manrope", () => {
    for (const painel of PAINEIS) {
      const html = lerPainel(painel);
      const links = html.match(/href="\.\.\/apple-skin\.css"/g) ?? [];
      const inline = /(--apple-accent:|#0f766e)/.test(html) ? 1 : 0;
      expect(links.length + inline, `${painel}: skin carregada`).toBe(1);
      expect(html, `${painel}: tipografia do site`).toMatch(/Manrope/);
    }
  });

  it("painéis aposentados são aviso + redirecionamento, sem painel antigo", () => {
    for (const painel of APOSENTADOS) {
      const html = lerPainel(painel);
      expect(html, `${painel}: noindex`).toMatch(/name="robots" content="noindex"/);
      expect(html, `${painel}: redirecionamento`).toMatch(/http-equiv="refresh"/);
      expect(html, `${painel}: sem bloco de skin injetado`).not.toMatch(MARCADOR);
      expect(html, `${painel}: sem link de skin`).not.toMatch(/href="\.\.\/apple-skin\.css"/);
    }
  });

  it("não deixa bloco de override de tokens injetado nos painéis com tema", () => {
    for (const painel of PAINEIS_COM_TEMA) {
      const marcadores = lerPainel(painel).match(MARCADOR) ?? [];
      expect(marcadores.length, `${painel}: sem bloco <style> injetado`).toBe(0);
    }
  });
});