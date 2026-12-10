import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnalysisPortfolio } from "@/components/analysis-portfolio";
import { usePageMeta } from "@/lib/use-page-meta";

const title = "Cases Executivos de Dados & KPIs — José Cabral";
const description = "Cinco cases aprofundados de inteligência comercial, pricing, serviço, trade e aquisição digital, com diagnósticos executivos, simulações e fontes auditáveis de José Cabral.";

export default function Analyses() {
  usePageMeta(title, description, "/analises");
  return <main>
    <header className="site-header"><div className="page-width h-16 flex items-center justify-between gap-3"><Link to="/" className="text-lg font-semibold">José Cabral<span className="text-primary">.</span></Link><Button variant="ghost" size="sm" asChild><Link to="/"><ArrowLeft />Voltar ao perfil</Link></Button></div></header>
    <section className="page-width pt-12 md:pt-20 pb-16 md:pb-24">
      <p className="eyebrow text-primary">Portfólio analítico · José Cabral</p>
      <h1 className="section-title mt-5 max-w-3xl">Cases de inteligência comercial.<br /><span className="text-muted-foreground">Além do indicador.</span></h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Metas batidas com demanda em queda. Crescimento que destrói margem. Receita de mídia sem retorno econômico. Cinco decisões em que o número isolado não conta toda a história.</p>
      <div className="mt-7 border-l-2 border-primary pl-4 max-w-3xl"><p className="text-xs font-semibold text-primary">Demonstrações com dados simulados</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Os números, produtos e cenários são fictícios. Não são dados de antigos empregadores nem resultados realizados. Os exemplos demonstram métodos ligados à minha experiência, sem expor informações confidenciais.</p></div>
      <AnalysisPortfolio />
    </section>
    <footer className="border-t border-border"><div className="page-width py-7 flex flex-wrap justify-between gap-4 text-xs text-muted-foreground"><span>José Cabral · Inteligência Comercial & BI</span><Button variant="link" size="sm" className="p-0 h-auto" asChild><Link to="/">Conhecer minha trajetória <ArrowLeft /></Link></Button></div></footer>
  </main>;
}