import type { ReactNode } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

import { cn } from "@/lib/utils";

// Delta do KPI: seta + sinal + texto. Nunca só cor.
function KpiDelta({
  value,
  direction,
  tone = "neutral",
  className,
}: {
  value: ReactNode;
  /** Direção da variação: positiva, negativa ou neutra. */
  direction?: "up" | "down" | "flat";
  /** Tom apenas reforça a cor; a informação nunca depende só dela. */
  tone?: "positive" | "negative" | "neutral";
  className?: string;
}) {
  const Icon = direction === "down" ? ArrowDown : ArrowUp;
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs font-medium", className)}>
      {direction && direction !== "flat" && (
        <Icon
          className={cn(
            "size-3.5 shrink-0",
            tone === "negative" ? "text-destructive" : tone === "positive" ? "text-primary" : "text-muted-foreground",
          )}
          aria-hidden="true"
        />
      )}
      <span className={tone === "negative" ? "text-destructive" : tone === "positive" ? "text-primary" : "text-foreground"}>
        {value}
      </span>
    </span>
  );
}

// Cartão de KPI: rótulo, valor em destaque, delta e contexto.
// Renderiza <dt>/<dd> para poder viver dentro de um <dl>.
function KpiCard({
  label,
  value,
  hint,
  delta,
  context,
  definition,
  className,
  actions,
}: {
  label: ReactNode;
  value: ReactNode;
  hint?: ReactNode;
  delta?: ReactNode;
  context?: ReactNode;
  definition?: ReactNode;
  className?: string;
  actions?: ReactNode;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase leading-relaxed tracking-wide text-muted-foreground">
        <span className="min-w-0">{label}</span>
        {definition}
      </dt>
      <dd className="mt-2.5 text-2xl font-semibold tabular-nums leading-none text-foreground break-words sm:text-3xl">
        {value}
      </dd>
      {(delta || hint) && (
        <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-relaxed text-muted-foreground">
          {delta}
          {hint}
        </p>
      )}
      {context && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{context}</p>}
      {actions && <div className="mt-3">{actions}</div>}
    </div>
  );
}

// Grade de KPIs: 2 colunas no mobile, 4 no desktop.
function KpiGrid({ className, children }: { className?: string; children: ReactNode }) {
  return <dl className={cn("grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4", className)}>{children}</dl>;
}

export { KpiCard, KpiDelta, KpiGrid };