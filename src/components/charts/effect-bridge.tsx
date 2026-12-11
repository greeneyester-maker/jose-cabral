import { useState } from "react";
import { ChartFrame, type ChartLegend } from "./chart-frame";
import { compactValue, divergingTicks, formatValue, niceTicks, textWidth, type ChartUnit, type TooltipState } from "./chart-utils";
import { useMeasuredWidth } from "./use-measure";

export type BridgeItem = { label: string; value: number; kind?: "effect" | "anchor" };

const HEIGHT = 260;

// Ponte de efeitos (waterfall): âncoras (início/fim) em cinza e efeitos em verde/vermelho.
// Escala 1:1 e valor de cada etapa impresso acima/abaixo da barra.
export function EffectBridge({
  title,
  unit,
  items,
}: {
  title: string;
  unit: ChartUnit;
  items: BridgeItem[];
}) {
  const [wrapRef, width] = useMeasuredWidth<HTMLDivElement>(600);
  const [tip, setTip] = useState<TooltipState>(null);

  // Cume acumulado: cada efeito sai do topo do anterior (waterfall).
  // Âncoras sempre partem do zero — o valor acumulado só define o próximo efeito.
  let cumulative = 0;
  const bars = items.map(item => {
    const from = item.kind === "anchor" ? 0 : cumulative;
    const to = item.kind === "anchor" ? item.value : cumulative + item.value;
    cumulative = to;
    return { ...item, from, to };
  });

  // A escala cobre o maior valor E o maior cume alcançado, para nada estourar o topo.
  const peak = Math.max(1, ...bars.map(bar => Math.max(Math.abs(bar.from), Math.abs(bar.to))));

  // Coluna reservada para os rótulos de valor do eixo, à esquerda.
  const valueCol = Math.min(120, Math.max(34, ...items.map(item => textWidth(compactValue(item.value, unit), 6.9))));
  const PAD = {
    top: 26,
    right: 14,
    bottom: width < 460 ? 46 : 28,
    left: Math.round(valueCol) + 12,
  };

  const plotW = Math.max(60, width - PAD.left - PAD.right);
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  // Sem valores negativos, o zero fica na base — o waterfall aproveita a altura toda.
  const hasNegative = bars.some(bar => Math.min(bar.from, bar.to) < 0);
  const ticks = hasNegative ? divergingTicks(peak) : niceTicks(peak);
  const axisMax = ticks[ticks.length - 1] ?? peak;
  const half = hasNegative ? plotH / 2 : plotH;
  const zeroY = hasNegative ? PAD.top + half : PAD.top + plotH;
  const scaleY = (value: number) => zeroY - (value / axisMax) * half;
  const band = plotW / Math.max(1, items.length);
  const barWidth = Math.min(64, band * 0.56);

  // Em telas estreitas os rótulos quebram em duas linhas e encolhem um pouco.
  const stacked = width < 460;
  const labelLines = (text: string) => {
    if (!stacked) return [text];
    const words = text.split(" ");
    if (words.length < 2) return [text];
    const half = Math.ceil(words.length / 2);
    return [words.slice(0, half).join(" "), words.slice(half).join(" ")];
  };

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
        <svg viewBox={`0 0 ${width} ${HEIGHT}`} className="w-full executive-chart" role="presentation">
          {ticks.map(tick => {
            const y = scaleY(tick);
            return (
              <g key={tick}>
                <line x1={PAD.left} x2={width - PAD.right} y1={y} y2={y} className="chart-grid" />
                {tick !== 0 && (
                  <text x={PAD.left - 8} y={y + 4} textAnchor="end" className="chart-value">{compactValue(tick, unit)}</text>
                )}
              </g>
            );
          })}
          {bars.map((bar, index) => {
            const x = PAD.left + index * band + (band - barWidth) / 2;
            const topValue = Math.max(bar.from, bar.to);
            const bottomValue = Math.min(bar.from, bar.to);
            const y = scaleY(topValue);
            const barHeight = Math.max(2, Math.abs(scaleY(bottomValue) - scaleY(topValue)));
            const fill = bar.kind === "anchor"
              ? "var(--chart-2)"
              : bar.value >= 0
                ? "var(--primary)"
                : "oklch(.577 .245 27)";
            const connectorX = index === 0 ? null : PAD.left + (index - 0.5) * band;
            const connectorY = scaleY(bar.from);
            const valueLabel = compactValue(bar.value, unit);
            // Valor acima da barra quando sobe, abaixo quando desce.
            const valueY = topValue >= 0 ? y - 6 : y + barHeight + 14;
            return (
              <g key={bar.label}>
                {connectorX !== null && (
                  <line x1={connectorX} x2={x} y1={connectorY} y2={connectorY} className="chart-connector" />
                )}
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx="3"
                  fill={fill}
                  className="chart-bar"
                  onMouseEnter={event => show(event, bar.label, [{ label: bar.kind === "anchor" ? "Receita" : "Efeito", value: formatValue(bar.value, unit) }])}
                  onMouseLeave={() => setTip(null)}
                />
                <text x={x + barWidth / 2} y={valueY} textAnchor="middle" className="chart-bar-value">{valueLabel}</text>
                {labelLines(bar.label).map((line, lineIndex, all) => (
                  <text
                    key={line}
                    x={x + barWidth / 2}
                    y={HEIGHT - 12 - (all.length - 1 - lineIndex) * 14}
                    textAnchor="middle"
                    className="chart-label"
                    style={stacked ? { fontSize: 11 } : undefined}
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
          <line x1={PAD.left} x2={width - PAD.right} y1={zeroY} y2={zeroY} className="chart-axis" />
        </svg>
        {tip && (
          <div
            className="pointer-events-none absolute z-10 min-w-32 -translate-x-1/2 -translate-y-[130%] rounded-lg border border-border bg-popover px-3 py-2 text-xs tabular-nums shadow-md"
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