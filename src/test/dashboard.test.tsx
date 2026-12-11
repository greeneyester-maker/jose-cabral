import { MemoryRouter } from "react-router-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "@/App";
import { BarGrouped } from "@/components/charts/bar-grouped";
import { EffectBridge } from "@/components/charts/effect-bridge";
import { KpiCard, KpiDelta } from "@/components/dashboard/kpi-card";
import { FilterChip } from "@/components/dashboard/filter-bar";
import { Widget } from "@/components/dashboard/widget-card";
import { executiveCases } from "@/lib/executive-analysis";

describe("Dashboard — shell dos cases", () => {
  it("mantém as abas com role=tab e os nomes dos cases", () => {
    render(
      <MemoryRouter initialEntries={["/analises"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    for (const example of executiveCases) {
      expect(screen.getByRole("tab", { name: new RegExp(example.name) })).toBeInTheDocument();
    }
  });

  it("exibe o valor do KPI com números tabulares", () => {
    render(<KpiCard label="Atingimento em M2" value="104,3%" />);
    const value = screen.getByText("104,3%");
    expect(value).toHaveClass("tabular-nums");
  });

  it("descreve o delta por seta e sinal, não apenas por cor", () => {
    render(<KpiDelta direction="up" tone="positive" value="+4,2 p.p." />);
    const delta = screen.getByText("+4,2 p.p.");
    expect(delta).toBeInTheDocument();
    // A seta é decorativa: precisa estar escondida de leitores de tela.
    expect(delta.parentElement?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("expõe aria-pressed nos chips de filtro", () => {
    render(<FilterChip active onClick={() => {}}>Sudeste</FilterChip>);
    const chip = screen.getByRole("button", { name: "Sudeste" });
    expect(chip).toHaveAttribute("aria-pressed", "true");
  });

  it("renderiza a superfície do widget com a classe semântica", () => {
    render(<Widget>conteúdo</Widget>);
    expect(screen.getByText("conteúdo")).toHaveClass("widget");
  });
});

describe("Dashboard — KPIs do case comercial", () => {
  it("mostra as variações com sinal explícito (nunca duplicado)", () => {
    render(
      <MemoryRouter initialEntries={["/analises"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    // Case 01 é o padrão: crescimento de sell-in positivo e de sell-out negativo.
    expect(screen.getByText("+22,2%")).toBeInTheDocument();
    expect(screen.getByText("-4,8%")).toBeInTheDocument();
    expect(screen.queryByText("+-4,8%")).not.toBeInTheDocument();
    expect(screen.getByText(/p\.p\./)).toBeInTheDocument();
  });

  it("mostra estado vazio ao remover todas as regiões, sem NaN", () => {
    render(
      <MemoryRouter initialEntries={["/analises"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    for (const regiao of ["Sudeste", "Sul", "Nordeste", "Centro-Oeste"]) {
      fireEvent.click(screen.getByRole("button", { name: regiao }));
    }
    expect(document.body.textContent).toContain("Nenhuma região selecionada");
    expect(document.body.textContent).not.toContain("NaN");
    // Os gráficos explicam a ausência de dados.
    expect(screen.getAllByText(/Sem dados para exibir no recorte selecionado/)).toHaveLength(2);
  });
});

describe("Dashboard — gráficos", () => {
  const series = [
    { key: "a", label: "M1", color: "var(--chart-2)" },
    { key: "b", label: "M2", color: "var(--primary)" },
  ];
  const rows = [
    { label: "Sudeste", values: { a: 80, b: 76 } },
    { label: "Sul", values: { a: 60, b: 50 } },
  ];

  it("dá uma faixa própria a cada categoria (sem barras sobrepostas)", () => {
    const { container } = render(<BarGrouped title="Positivação" unit="percent" series={series} rows={rows} />);
    const bars = [...container.querySelectorAll("rect.chart-bar")];
    expect(bars).toHaveLength(4);
    const tops = bars.map(bar => Number(bar.getAttribute("y")));
    expect(new Set(tops).size).toBe(4);
  });

  it("mantém os rótulos de categoria à esquerda das barras", () => {
    const { container } = render(<BarGrouped title="Positivação" unit="percent" series={series} rows={rows} />);
    const firstBar = container.querySelector("rect.chart-bar");
    const label = container.querySelector("text.chart-label");
    expect(Number(label?.getAttribute("x"))).toBeLessThan(Number(firstBar?.getAttribute("x")));
    expect(label?.getAttribute("text-anchor")).toBe("end");
  });

  it("desenha a âncora final da ponte como barra inteira", () => {
    const { container } = render(
      <EffectBridge
        title="Ponte de receita"
        unit="money"
        items={[
          { label: "Receita M1", value: 780000, kind: "anchor" },
          { label: "Volume", value: 33000 },
          { label: "Mix", value: -88000 },
          { label: "Receita M2", value: 675000, kind: "anchor" },
        ]}
      />,
    );
    const bars = [...container.querySelectorAll("rect.chart-bar")];
    expect(bars).toHaveLength(4);
    // A última âncora precisa ter altura real (regressão: saía do cume acumulado).
    expect(Number(bars.at(-1)?.getAttribute("height"))).toBeGreaterThan(10);
  });
});