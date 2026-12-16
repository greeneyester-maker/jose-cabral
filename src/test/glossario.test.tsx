import { MemoryRouter } from "react-router-dom";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "@/App";
import { CareerTimeline } from "@/components/career-timeline";
import { DisciplineOverview } from "@/components/discipline-overview";
import { glossary } from "@/lib/profile";
import { SITE_URL } from "@/lib/use-page-meta";

function renderAt(path: string, element: React.ReactNode) {
  return renderToStaticMarkup(<MemoryRouter initialEntries={[path]}>{element}</MemoryRouter>);
}

// O HTML estatico escapa &, < e > (M&A vira M&A).
function escapeHtml(texto: string) {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Os destaques inline sairam: com tantos termos, a explicacao vive na pagina de glossario.
describe("texto limpo", () => {
  it("nao destaca nem cria botoes de termo em nenhuma secao", () => {
    for (const elemento of [
      <AppRoutes key="home" />,
      <CareerTimeline key="trajetoria" />,
      <DisciplineOverview key="atuacao" />,
    ]) {
      const html = renderAt("/", elemento);
      expect(html).not.toContain("term-label");
      expect(html).not.toContain("lucide-info");
      expect(html).not.toContain("O que significa");
    }
  });

  it("o menu aponta para o glossario e 'Analises' nao traz mais seta", () => {
    const html = renderAt("/", <AppRoutes />);
    expect(html).toContain('href="/glossario"');
    expect(html).toContain(">Análises</a>");
    expect(html).not.toContain(">Análises de dados");
  });
});

describe("pagina de glossario", () => {
  it("lista todos os termos em ordem alfabetica", () => {
    const html = renderAt("/glossario", <AppRoutes />);
    const esperados = Object.entries(glossary).sort(([a], [b]) => a.localeCompare(b, "pt-BR"));
    expect(esperados.length).toBeGreaterThan(40);
    for (const [term, definition] of esperados) {
      expect(html).toContain(`>${escapeHtml(term)}</dt>`);
      expect(html).toContain(escapeHtml(definition));
    }
    // A ordem no HTML renderizado precisa ser a alfabetica.
    const posicoes = esperados.map(([term]) => html.indexOf(`>${escapeHtml(term)}</dt>`));
    const ordenadas = [...posicoes].sort((a, b) => a - b);
    expect(posicoes).toEqual(ordenadas);
  });

  it("atualiza o canonical da rota", () => {
    // render (jsdom) roda os efeitos, entao o canonical de fato muda.
    render(
      <MemoryRouter initialEntries={["/glossario"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    const link = document.querySelector('link[rel="canonical"]');
    expect(link?.getAttribute("href")).toBe(`${SITE_URL}/glossario`);
  });
});