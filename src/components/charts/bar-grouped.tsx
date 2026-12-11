import { useState } from "react";
import { ChartFrame, type ChartLegend } from "./chart-frame";
import { compactValue, describeSeries, formatValue, niceTicks, textWidth, type ChartUnit, type TooltipState } from "./chart-utils";
import { useMeasuredWidth } from "./use-measure";

export type BarSeries = { key: string; label: string; color: string };
export type BarRow = { label: string; values: Record<string, number> };

// Barras horizontais agrupadas: cada categoria ocupa a sua faixa, cada série a
// sua barra dentro da faixa. Gridlines verticais, valor em cada barra, tooltip
// e tabela alternativa. O SVG usa a largura real do container (escala 1:1).
export function BarGrouped({
  title,
  unit,
  series,
  rows,
  height = 240,
  rowLabelWidth = 56,
}: {
  title: string;
  unit: ChartUnit;
  series: BarSeries[];
  rows: BarRow[];
  height?: number;
  rowLabelWidth?: number;
}) {
  const [wrapRef, width] = useMeasuredWidth<HTMLDivElement>(600);
  const [tip, setTip] = useState<TooltipState>(null);
  const legend: ChartLegend[] = series.map(s => ({ label: s.label, color: s.color }));
  const description = describeSeries(rows, series, unit);

  const hasData = rows.length > 0 && rows.some(row => series.some(s => (row.values[s.key] ?? 0) !== 0));
  const valueTexts = rows.map(row => series.map(s => compactValue(row.values[s.key] ?? 0, unit)));
  // Colunas reservadas: categorias à esquerda, valores à direita.
  const labelCol = Math.min(150, Math.max(rowLabelWidth, ...rows.map(row => textWidth(row.label, 7.4))));
  const valueCol = Math.min(120, Math.max(34, ...valueTexts.flat().map(text => textWidth(text, 6.9))));
  const PAD = {
    top: 8,
    right: Math.round(valueCol) + 12,
    bottom: 26,
    left: Math.round(labelCol) + 12,
  };

  const max = Math.max(1, ...rows.flatMap(row => series.map(s => row.values[s.key] ?? 0)));
  const ticks = niceTicks(max);
  const axisMax = ticks[ticks.length - 1] ?? max;
  const plotW = Math.max(40, width - PAD.left - PAD.right);
  const plotH = height - PAD.top - PAD.bottom;
  const band = plotH / Math.max(1, rows.length);
  const gap = 4;
  const barThickness = Math.max(6, Math.min(26, (band * 0.82 - gap * (series.length - 1)) / Math.max(1, series.length)));
  const groupH = barThickness * series.length + gap * (series.length - 1);
  const scale = (value: number) => (value / axisMax) * plotW;
  const axisLabel = (value: number) => compactValue(value, unit);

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
      {...(!hasData && { note: "Sem dados para exibir no recorte selecionado." })}
      table={{
        caption: `Dados de ${title}`,
        head: ["", ...series.map(s => s.label)],
        body: rows.map(row => [row.label, ...series.map(s => formatValue(row.values[s.key] ?? 0, unit))]),
      }}
    >
      <div ref={wrapRef} className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full executive-chart" role="presentation">
          {ticks.map(tick => {
            const x = PAD.left + scale(tick);
            return (
              <g key={tick}>
                <line x1={x} x2={x} y1={PAD.top} y2={PAD.top + plotH} className="chart-grid" />
                {tick > 0 && (
                  <text x={x} y={height - 8} textAnchor="middle" className="chart-value">{axisLabel(tick)}</text>
                )}
              </g>
            );
          })}
          {rows.map((row, rowIndex) => {
            const groupY = PAD.top + rowIndex * band;
            const barsY = groupY + (band - groupH) / 2;
            return (
              <g key={row.label}>
                <text x={PAD.left - 12} y={groupY + band / 2 + 4} textAnchor="end" className="chart-label">{row.label}</text>
                {series.map((serie, serieIndex) => {
                  const value = row.values[serie.key] ?? 0;
                  const barW = Math.max(2, scale(value));
                  const barY = barsY + serieIndex * (barThickness + gap);
                  const label = valueTexts[rowIndex]?.[serieIndex] ?? "";
                  const inside = barW > textWidth(label, 6.9) + 16;
                  return (
                    <g key={serie.key}>
                      <rect
                        x={PAD.left}
                        y={barY}
                        width={barW}
                        height={barThickness}
                        rx="3"
                        fill={serie.color}
                        className="chart-bar"
                        onMouseEnter={event => show(event, row.label, [{ label: serie.label, value: formatValue(value, unit) }])}
                        onMouseLeave={() => setTip(null)}
                      />
                      <text
                        x={inside ? PAD.left + barW - 8 : PAD.left + barW + 6}
                        y={barY + barThickness / 2 + 4}
                        textAnchor={inside ? "end" : "start"}
                        className={inside ? "chart-bar-value chart-bar-value-inverse" : "chart-bar-value"}
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
          <line x1={PAD.left} x2={PAD.left} y1={PAD.top} y2={PAD.top + plotH} className="chart-axis" />
          <line x1={PAD.left} x2={width - PAD.right} y1={PAD.top + plotH} y2={PAD.top + plotH} className="chart-axis" />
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