import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Trava de regressão da skin Apple nos painéis de public/casos/.
// Contexto: a primeira aplicação usou var(--apple-*) nas substituições e quebrou os
// painéis — atributos SVG (fill/stroke) não aceitam var() e o JSON do tema Power BI
// saía corrompido para download. A pele deve entrar só com valores literais.
const PAINEIS = ["ipiranga-torre", "ipiranga-guia", "nestle-brasil", "valenza-alimentos"];
const PAINEIS_COM_TEMA = ["nestle-brasil", "valenza-alimentos"];
const MARCADOR = /Skin Apple \(gerado por scripts\/aplicar-apple-skin\.mjs\)/g;

const raizCasos = resolve(import.meta.dirname, "../../public/casos");

function lerPainel(painel: string): string {
  return readFileSync(resolve(raizCasos, painel, "index.html"), "utf8");
}

describe("painéis de cases — skin Apple", () => {
  it("não usa var(--apple-*) em lugar nenhum (quebraria SVG e o JSON do tema Power BI)", () => {
    for (const painel of PAINEIS) {
      expect(lerPainel(painel), painel).not.toMatch(/var\(--apple-/);
    }
  });

  it("não usa var() em atributos SVG nem em cores de gráfico geradas no JS", () => {
    for (const painel of PAINEIS) {
      const html = lerPainel(painel);
      expect(html, `${painel}: atributo fill`).not.toMatch(/fill="var\(/);
      expect(html, `${painel}: atributo stroke`).not.toMatch(/stroke="var\(/);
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

  it("carrega o skin compartilhado uma única vez por painel", () => {
    for (const painel of PAINEIS) {
      const html = lerPainel(painel);
      const links = html.match(/href="\.\.\/apple-skin\.css"/g) ?? [];
      expect(links.length, painel).toBe(1);
    }
  });

  it("tem o bloco de override de tokens no máximo uma vez por painel Ipiranga", () => {
    for (const painel of ["ipiranga-torre", "ipiranga-guia"]) {
      const marcadores = lerPainel(painel).match(MARCADOR) ?? [];
      expect(marcadores.length, painel).toBe(1);
    }
    for (const painel of PAINEIS_COM_TEMA) {
      const marcadores = lerPainel(painel).match(MARCADOR) ?? [];
      expect(marcadores.length, `${painel}: sem bloco <style> injetado`).toBe(0);
    }
  });
});