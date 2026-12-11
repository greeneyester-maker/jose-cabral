import { useState, type ReactNode } from "react";
import { ChartNoAxesCombined, Table2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export type ChartLegend = { label: string; color: string };
export type ChartTable = { caption: string; head: string[]; body: (string | number)[][] };

// Moldura comum: superfície de card, título, legenda, nota de fonte,
// descrição acessível e alternância gráfico ↔ tabela.
export function ChartFrame({
  title,
  legend = [],
  description,
  note,
  table,
  children,
}: {
  title: string;
  legend?: ChartLegend[];
  description: string;
  note?: string;
  table: ChartTable;
  children: ReactNode;
}) {
  const [view, setView] = useState<"chart" | "table">("chart");
  return (
    <figure className="widget min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <figcaption className="text-[15px] font-semibold text-foreground">{title}</figcaption>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 gap-1.5 px-2 text-xs text-muted-foreground"
          onClick={() => setView(v => (v === "chart" ? "table" : "chart"))}
        >
          {view === "chart"
            ? <><Table2 className="size-3.5" aria-hidden="true" />Ver como tabela</>
            : <><ChartNoAxesCombined className="size-3.5" aria-hidden="true" />Ver como gráfico</>}
        </Button>
      </div>
      {legend.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
          {legend.map(item => (
            <span key={item.label} className="flex items-center gap-1.5">
              <i className="size-2.5 rounded-full" style={{ background: item.color }} aria-hidden="true" />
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
        <div className="mt-5 overflow-x-auto rounded-lg border border-border">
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
      {note && <figcaption className="widget-note">{note}</figcaption>}
    </figure>
  );
}