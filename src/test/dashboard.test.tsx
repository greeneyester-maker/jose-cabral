import { MemoryRouter } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "@/App";
import { BarGrouped } from "@/components/charts/bar-grouped";
import { EffectBridge } from "@/components/charts/effect-bridge";
import { KpiCard, KpiDelta } from "@/components/dashboard/kpi-card";
import { FilterChip } from "@/components/dashboard/filter-bar";
import { Widget } from "@/components/dashboard/widget-card";
import { commercialGrowth, commercialRows, percentage } from "@/lib/executive-analysis";

// O /analises publica só os 3 painéis reais: Torre de Controle DSP (Nutri Global),
// Dashboard Executivo (Volt Motors) e Torre de Controle IBP (Petro Via).
const PANELS = [
  { title: "Torre de Controle DSP — Nutri Global Brasil", href: "https://greeneyester-maker.github.io/nutri-global-brasil/" },
  { title: "Dashboard Executivo — Volt Motors Brasil", href: "https://greeneyester-maker.github.io/volt-motors-brasil/" },
  { title: "Torre de Controle IBP — Petro Via Brasil", href: "https://greeneyester-maker.github.io/petro-via-brasil/" },
];

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe("Dashboard — shell dos cases", () => {
  it("lista os três painéis reais do /analises", () => {
    renderAt("/analises");
    const cards = screen.getAllByRole("heading", { level: 3 });
    expect(cards).toHaveLength(PANELS.length);
    for (const panel of PANELS) {
      const link = screen.getByRole("link", { name: new RegExp(panel.title) });
      expect(link).toHaveAttribute("href", panel.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
    }
  });

  it("mostra uma única vez o bloco de cases e a página /analises sem repetição", () => {
    renderAt("/analises");
    expect(screen.getAllByRole("heading", { level: 1, name: /Cases de inteligência de negócios/ })).toHaveLength(1);
    expect(document.body.textContent).not.toContain("CASE 001");
    expect(document.body.textContent).not.toContain("Inteligência Comercial Integrada");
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
    // Os dados do case comercial seguem sendo a fonte: sell-in sobe, sell-out cai.
    const growth = commercialGrowth(commercialRows);
    expect(growth.sellInGrowth).toBeGreaterThan(0);
    expect(growth.sellOutGrowth).toBeLessThan(0);
    const sellIn = `+${percentage(growth.sellInGrowth)}`;
    const sellOut = `${growth.sellOutGrowth < 0 ? "-" : "+"}${percentage(Math.abs(growth.sellOutGrowth))}`;
    render(
      <KpiCard
        label="Venda ao canal"
        value={sellIn}
        delta={<KpiDelta direction="up" tone="positive" value={`${sellOut} vs. M1`} />}
      />,
    );
    expect(screen.getByText(sellIn)).toBeInTheDocument();
    // O sinal nunca aparece duplicado no valor renderizado.
    expect(screen.queryByText(/\+-/)).not.toBeInTheDocument();
    expect(screen.queryByText(/-\+/)).not.toBeInTheDocument();
  });

  it("explica a ausência de dados no gráfico em vez de deixá-lo vazio, sem NaN", () => {
    const series = [
      { key: "a", label: "M1", color: "var(--chart-2)" },
      { key: "b", label: "M2", color: "var(--primary)" },
    ];
    const { container } = render(
      <BarGrouped title="Venda ao canal" unit="percent" series={series} rows={[]} />,
    );
    // O gráfico avisa o leitor quando não há recorte selecionado.
    expect(screen.getByText(/Sem dados para exibir no recorte selecionado/)).toBeInTheDocument();
    expect(document.body.textContent).not.toContain("NaN");
    expect(container.querySelectorAll("rect.chart-bar")).toHaveLength(0);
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