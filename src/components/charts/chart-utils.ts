import { brl, number, percentage } from "@/lib/executive-analysis";

export type ChartUnit = "money" | "percent" | "number";

export const formatValue = (value: number, unit: ChartUnit) =>
  unit === "money" ? brl(value) : `${number(value)}${unit === "percent" ? "%" : ""}`;

export const formatPercent = (value: number) => percentage(value);

// Ticks "bonitos" (1/2/5 × 10^n) cobrindo [0, max], para eixo e gridlines.
export function niceTicks(max: number, count = 4): number[] {
  if (max <= 0) return [0];
  const raw = max / count;
  const magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
  const normalized = raw / magnitude;
  const step = (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10) * magnitude;
  const ticks: number[] = [];
  for (let value = 0; value <= max + step * 0.001; value += step) ticks.push(Math.round(value * 1e6) / 1e6);
  if (ticks[ticks.length - 1] !== max && ticks[ticks.length - 1]! < max) ticks.push(max);
  return ticks;
}

// Escala cobrindo [-max, +max] para gráficos divergentes (ponte de efeitos).
export function divergingTicks(max: number, count = 4): number[] {
  const positive = niceTicks(max, count / 2);
  const negative = positive.filter(tick => tick > 0).map(tick => -tick);
  return [...negative.reverse(), ...positive];
}

export type TooltipState = { x: number; y: number; title: string; lines: { label: string; value: string }[] } | null;

// Descrição acessível do gráfico (lista os valores em texto).
export function describeSeries(rows: { label: string; values: Record<string, number> }[], series: { key: string; label: string }[], unit: ChartUnit) {
  return rows.map(row => `${row.label}: ${series.map(s => `${s.label} ${formatValue(row.values[s.key] ?? 0, unit)}`).join(", ")}`).join("; ");
}