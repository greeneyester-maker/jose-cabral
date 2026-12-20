import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/lib/use-page-meta";

export default function NotFound() {
  usePageMeta(
    "Página não encontrada — José Cabral",
    "O endereço acessado não existe ou foi movido. Volte ao perfil ou ao portfólio analítico de José Cabral.",
    "/404",
  );
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="page-width max-w-md text-center">
        <p className="eyebrow text-primary">Erro 404</p>
        <h1 className="mt-4 text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          O endereço acessado não existe ou foi movido. Você pode voltar ao início ou ao portfólio analítico.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild><Link to="/">Voltar ao perfil</Link></Button>
          <Button asChild variant="outline"><Link to="/analises">Ver cases de análise</Link></Button>
        </div>
      </div>
    </main>
  );
}
