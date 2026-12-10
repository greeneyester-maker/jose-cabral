import { useRef, useState } from "react";
import { ChartFrame, type ChartLegend } from "./chart-frame";
import { describeSeries, formatValue, niceTicks, type ChartUnit, type TooltipState } from "./chart-utils";
import { number } from "@/lib/executive-analysis";

export type BarSeries = { key: string; label: string; color: string };
export type BarRow = { label: string; values: Record<string, number> };

const VIEW_W = 600;
const PAD = { top: 10, right: 10, bottom: 30, left: 58 };
// Rótulos do eixo em número puro (o símbolo da moeda vive no tooltip e na tabela).
const axisLabel = (value: number, unit: ChartUnit) => unit === "money" ? number(value) : formatValue(value, unit);

// Barras agrupadas com eixo, gridlines, tooltip e tabela alternativa.
export function BarGrouped({
  title,
  unit,
  series,
  rows,
  height = 240,
  rowLabelWidth = 90,
}: {
  title: string;
  unit: ChartUnit;
  series: BarSeries[];
  rows: BarRow[];
  height?: number;
  rowLabelWidth?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<TooltipState>(null);
  const legend: ChartLegend[] = series.map(s => ({ label: s.label, color: s.color }));
  const description = describeSeries(rows, series, unit);

  const max = Math.max(1, ...rows.flatMap(row => series.map(s => row.values[s.key] ?? 0)));
  const ticks = niceTicks(max);
  const axisMax = ticks[ticks.length - 1] ?? max;
  const plotW = VIEW_W - PAD.left - PAD.right;
  const plotH = height - PAD.top - PAD.bottom;
  const band = plotH / rows.length;
  const groupPad = band * 0.22;
  const barWidth = Math.min(26, (band - groupPad) / series.length);

  const show = (event: React.MouseEvent, title: string, lines: { label: string; value: string }[]) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTip({ x: event.clientX - rect.left, y: event.clientY - rect.top, title, lines });
  };

  return (
    <ChartFrame
      title={title}
      legend={legend}
      description={description}
      table={{
        caption: `Dados de ${title}`,
        head: ["", ...series.map(s => s.label)],
        body: rows.map(row => [row.label, ...series.map(s => formatValue(row.values[s.key] ?? 0, unit))]),
      }}
    >
      <div ref={wrapRef} className="relative">
        <svg viewBox={`0 0 ${VIEW_W} ${height}`} className="w-full executive-chart" role="presentation">
          {ticks.map(tick => {
            const y = PAD.top + plotH - (tick / axisMax) * plotH;
            return (
              <g key={tick}>
                <line x1={PAD.left} x2={VIEW_W - PAD.right} y1={y} y2={y} className="chart-grid" />
                <text x={PAD.left - 8} y={y + 4} textAnchor="end" className="chart-value">{axisLabel(tick, unit)}</text>
              </g>
            );
          })}
          {rows.map((row, rowIndex) => {
            const groupY = PAD.top + rowIndex * band;
            return (
              <g key={row.label}>
                <text x={0} y={groupY + band / 2 + 4} className="chart-label" style={{ fontSize: 13 }}>{row.label}</text>
                {series.map((serie, serieIndex) => {
                  const value = row.values[serie.key] ?? 0;
                  const barH = Math.max(1, (value / axisMax) * plotH);
                  const x = PAD.left + serieIndex * (barWidth + 3) + (band - (barWidth + 3) * series.length + 3) / 2 - 1;
                  const y = PAD.top + plotH - barH;
                  return (
                    <rect
                      key={serie.key}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barH}
                      rx="2"
                      fill={serie.color}
                      className="chart-bar"
                      onMouseEnter={event => show(event, row.label, [{ label: serie.label, value: formatValue(value, unit) }])}
                      onMouseLeave={() => setTip(null)}
                    />
                  );
                })}
              </g>
            );
          })}
          <line x1={PAD.left} x2={VIEW_W - PAD.right} y1={PAD.top + plotH} y2={PAD.top + plotH} className="chart-axis" />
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