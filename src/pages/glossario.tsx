import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { glossary } from "@/lib/profile";
import { usePageMeta } from "@/lib/use-page-meta";

const title = "Glossário — José Cabral";
const description = "Glossário em ordem alfabética dos termos de dados, BI, inteligência comercial e marketing digital usados no site e nos painéis de José Cabral.";

// Ordem alfabética com as regras do português (M&A, S&OP e SIGLAS sem acento junto das palavras).
const termos = Object.entries(glossary).sort(([a], [b]) => a.localeCompare(b, "pt-BR"));

export default function Glossario() {
  usePageMeta(title, description, "/glossario");
  return (
    <main>
      <header className="site-header">
        <div className="page-width h-16 flex items-center justify-between gap-3">
          <Link to="/" className="text-lg font-semibold">José Cabral<span className="text-primary">.</span></Link>
          <Button variant="ghost" size="sm" asChild><Link to="/"><ArrowLeft />Voltar ao perfil</Link></Button>
        </div>
      </header>

      <section className="page-width pt-12 md:pt-20 pb-16 md:pb-24">
        <p className="eyebrow text-primary">Glossário · José Cabral</p>
        <h1 className="section-title mt-5 max-w-3xl">Os termos que uso.<br /><span className="text-muted-foreground">Em ordem alfabética.</span></h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {termos.length} termos de dados, BI, inteligência comercial e marketing digital — as siglas, ferramentas
          e indicadores que aparecem no site e nos painéis de demonstração, explicados em português claro.
        </p>

        <dl className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-8">
          {termos.map(([term, definition]) => (
            <div key={term} className="border-t border-border pt-5">
              <dt className="text-base font-semibold leading-snug">{term}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{definition}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="border-t border-border">
        <div className="page-width py-7 flex flex-wrap justify-between gap-4 text-xs text-muted-foreground">
          <span>José Cabral · Inteligência Comercial & BI</span>
          <Button variant="link" size="sm" className="p-0 h-auto" asChild><Link to="/">Conhecer minha trajetória <ArrowLeft /></Link></Button>
        </div>
      </footer>
    </main>
  );
}