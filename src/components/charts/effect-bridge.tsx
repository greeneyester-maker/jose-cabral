import { useRef, useState } from "react";
import { ChartFrame, type ChartLegend } from "./chart-frame";
import { divergingTicks, formatValue, type ChartUnit, type TooltipState } from "./chart-utils";
import { number } from "@/lib/executive-analysis";

export type BridgeItem = { label: string; value: number; kind?: "effect" | "anchor" };

const VIEW_W = 600;
const HEIGHT = 240;
const PAD = { top: 16, right: 16, bottom: 30, left: 62 };
// Rótulos do eixo em número puro (o símbolo da moeda vive no tooltip e na tabela).
const axisLabel = (value: number, unit: ChartUnit) => unit === "money" ? number(value) : formatValue(value, unit);

// Ponte de efeitos (waterfall): âncoras (início/fim) em cinza e efeitos em verde/vermelho.
export function EffectBridge({
  title,
  unit,
  items,
}: {
  title: string;
  unit: ChartUnit;
  items: BridgeItem[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<TooltipState>(null);
  const maxAbs = Math.max(1, ...items.map(item => Math.abs(item.value)));
  const ticks = divergingTicks(maxAbs);
  const axisMax = ticks[ticks.length - 1] ?? maxAbs;
  const plotW = VIEW_W - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const zeroY = PAD.top + plotH / 2;
  const band = plotW / items.length;
  const barWidth = Math.min(56, band * 0.5);
  const legend: ChartLegend[] = [
    { label: "Âncora (receita)", color: "var(--chart-2)" },
    { label: "Efeito positivo", color: "var(--primary)" },
    { label: "Efeito negativo", color: "oklch(.577 .245 27)" },
  ];

  const show = (event: React.MouseEvent, title: string, lines: { label: string; value: string }[]) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTip({ x: event.clientX - rect.left, y: event.clientY - rect.top, title, lines });
  };

  // Cume acumulado: cada efeito sai do topo do anterior (waterfall).
  let cumulative = 0;
  const bars = items.map(item => {
    const from = cumulative;
    const to = item.kind === "anchor" ? item.value : cumulative + item.value;
    cumulative = item.kind === "anchor" ? item.value : to;
    return { ...item, from, to };
  });

  const description = items.map(item => `${item.label}: ${formatValue(item.value, unit)}`).join("; ");

  return (
    <ChartFrame
      title={title}
      legend={legend}
      description={description}
      table={{
        caption: `Dados de ${title}`,
        head: ["Etapa", "Valor"],
        body: items.map(item => [item.label, formatValue(item.value, unit)]),
      }}
    >
      <div ref={wrapRef} className="relative">
        <svg viewBox={`0 0 ${VIEW_W} ${HEIGHT}`} className="w-full executive-chart" role="presentation">
          {ticks.map(tick => {
            const y = zeroY - (tick / axisMax) * (plotH / 2);
            return (
              <g key={tick}>
                <line x1={PAD.left} x2={VIEW_W - PAD.right} y1={y} y2={y} className="chart-grid" />
                <text x={PAD.left - 8} y={y + 4} textAnchor="end" className="chart-value">{axisLabel(tick, unit)}</text>
              </g>
            );
          })}
          {bars.map((bar, index) => {
            const x = PAD.left + index * band + (band - barWidth) / 2;
            const topValue = Math.max(bar.from, bar.to);
            const bottomValue = Math.min(bar.from, bar.to);
            const y = zeroY - (topValue / axisMax) * (plotH / 2);
            const height = Math.max(2, ((topValue - bottomValue) / axisMax) * (plotH / 2));
            const fill = bar.kind === "anchor"
              ? "var(--chart-2)"
              : bar.value >= 0
                ? "var(--primary)"
                : "oklch(.577 .245 27)";
            const connectorX = index === 0 ? null : PAD.left + (index - 0.5) * band;
            const connectorY = zeroY - (bar.from / axisMax) * (plotH / 2);
            return (
              <g key={bar.label}>
                {connectorX !== null && (
                  <line x1={connectorX} x2={x} y1={connectorY} y2={connectorY} className="chart-connector" />
                )}
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={height}
                  rx="2"
                  fill={fill}
                  className="chart-bar"
                  onMouseEnter={event => show(event, bar.label, [{ label: bar.kind === "anchor" ? "Receita" : "Efeito", value: formatValue(bar.value, unit) }])}
                  onMouseLeave={() => setTip(null)}
                />
                <text x={x + barWidth / 2} y={HEIGHT - 10} textAnchor="middle" className="chart-label" style={{ fontSize: 12 }}>{bar.label}</text>
              </g>
            );
          })}
          <line x1={PAD.left} x2={VIEW_W - PAD.right} y1={zeroY} y2={zeroY} className="chart-axis" />
        </svg>
        {tip && (
          <div
            className="pointer-events-none absolute z-10 min-w-32 -translate-x-1/2 -translate-y-[130%] rounded-md border border-border bg-popover px-3 py-2 text-xs shadow-md"
            style={{ left: tip.x, top: tip.y }}
          >
            <p className="font-semibold">{tip.title}</p>
            {tip.lines.map(line => (
              <p key={line.label} className="text-muted-foreground">{line.label}: <strong className="text-foreground">{line.value}</strong></p>
            ))}
          </div>
        )}
      </div>
    </ChartFrame>
  );
}