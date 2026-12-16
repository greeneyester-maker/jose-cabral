import { MemoryRouter } from "react-router-dom";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "@/App";
import { CareerTimeline } from "@/components/career-timeline";
import { DisciplineOverview } from "@/components/discipline-overview";

function renderAt(path: string, element: React.ReactNode) {
  return renderToStaticMarkup(<MemoryRouter initialEntries={[path]}>{element}</MemoryRouter>);
}

describe("labels de termos", () => {
  it("home nao usa mais icone de informacao e destaca os termos", () => {
    const html = renderAt("/", <AppRoutes />);
    expect(html).not.toContain("lucide-info");
    expect(html).not.toContain("aria-label=\"O que significa");
    const destaques = html.match(/class="term-label"/g) ?? [];
    // BI, KPI, SQL e os nomes de indicadores com termo do glossario
    expect(destaques.length).toBeGreaterThan(5);
    expect(html).toContain(">Sell-In<");
    expect(html).toContain(">SLA<");
    expect(html).toContain(">OTIF<");
    expect(html).toContain(">ROI<");
  });

  it("trajetoria e atuacao destacam os termos sem icone", () => {
    const trajetoria = renderAt("/", <CareerTimeline />);
    expect(trajetoria).not.toContain("lucide-info");
    expect((trajetoria.match(/class="term-label"/g) ?? []).length).toBeGreaterThan(5);
    expect(trajetoria).toContain(">Sales Cockpit<");

    const atuacao = renderAt("/", <DisciplineOverview />);
    expect(atuacao).not.toContain("lucide-info");
    expect(atuacao).toContain(">TI<");
    // o texto original fica em minusculas: "cultura de dados"
    expect(atuacao).toContain(">cultura de dados<");
  });
});