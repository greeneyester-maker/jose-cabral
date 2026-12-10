import { useState, type ReactNode } from "react";
import { Table2, ChartNoAxesCombined } from "lucide-react";
import { Button } from "@/components/ui/button";

export type ChartLegend = { label: string; color: string };
export type ChartTable = { caption: string; head: string[]; body: (string | number)[][] };

// Moldura comum: título, legenda, descrição acessível e alternância gráfico ↔ tabela.
export function ChartFrame({
  title,
  legend = [],
  description,
  table,
  children,
}: {
  title: string;
  legend?: ChartLegend[];
  description: string;
  table: ChartTable;
  children: ReactNode;
}) {
  const [view, setView] = useState<"chart" | "table">("chart");
  return (
    <figure className="min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <figcaption className="font-semibold text-lg">{title}</figcaption>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs text-muted-foreground"
          onClick={() => setView(v => (v === "chart" ? "table" : "chart"))}
        >
          {view === "chart" ? <><Table2 className="size-3.5" />Ver como tabela</> : <><ChartNoAxesCombined className="size-3.5" />Ver como gráfico</>}
        </Button>
      </div>
      {legend.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
          {legend.map(item => (
            <span key={item.label} className="flex items-center gap-2">
              <i className="size-2 rounded-full" style={{ background: item.color }} />
              {item.label}
            </span>
          ))}
        </div>
      )}
      {view === "chart" ? (
        <div className="relative mt-5">
          <div className="sr-only">{description}</div>
          {children}
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto border border-border rounded">
          <table className="w-full text-xs text-left">
            <caption className="sr-only">{table.caption}</caption>
            <thead className="bg-muted">
              <tr>{table.head.map(cell => <th key={cell} className="p-3 font-medium" scope="col">{cell}</th>)}</tr>
            </thead>
            <tbody>
              {table.body.map((row, index) => (
                <tr key={index} className="border-t border-border">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="p-3 whitespace-nowrap tabular-nums">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </figure>
  );
}