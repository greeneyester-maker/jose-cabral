import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// Superfície de widget: raio generoso, hairline e sombra difusa em camadas.
function Widget({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("widget", className)}
      {...props}
    >
      {children}
    </div>
  );
}

// Cabeçalho do widget: título + ação opcional à direita.
function WidgetHeader({
  title,
  eyebrow,
  action,
  className,
}: {
  title: ReactNode;
  eyebrow?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-start justify-between gap-3", className)}>
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{eyebrow}</p>
        )}
        <h3 className={cn("text-[15px] font-semibold text-foreground", eyebrow && "mt-1")}>{title}</h3>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

// Nota de rodapé do widget: fonte, definição ou ressalva.
function WidgetNote({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("widget-note", className)}>{children}</p>;
}

// Barra de ferramentas do dashboard: filtros e contexto acima da grade de KPIs.
function DashboardToolbar({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn("dashboard-toolbar", className)}
    >
      {children}
    </div>
  );
}

export { Widget, WidgetHeader, WidgetNote, DashboardToolbar };