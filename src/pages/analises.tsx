import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, LayoutDashboard, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/lib/use-page-meta";

const GH_PAGES = "https://greeneyester-maker.github.io";
const caseUrls = {
  nutriGlobal: `${GH_PAGES}/nutri-global-brasil/`,
  petroVia: `${GH_PAGES}/petro-via-brasil/`,
  voltMotors: `${GH_PAGES}/volt-motors-brasil/`,
};

const title = "Cases Executivos de Dados & KPIs — José Cabral";
const description = "Cases de inteligência de negócios: painéis interativos de S&OP/IBP, vendas, demanda e execução operacional — arquitetura analítica em ação, em ambiente de demonstração com dados fictícios.";

export default function Analyses() {
  usePageMeta(title, description, "/analises");
  return <main>
    <header className="site-header"><div className="page-width h-16 flex items-center justify-between gap-3"><Link to="/" className="text-lg font-semibold">José Cabral<span className="text-primary">.</span></Link><Button variant="ghost" size="sm" asChild><Link to="/"><ArrowLeft />Voltar ao perfil</Link></Button></div></header>
    <section className="page-width pt-12 md:pt-20 pb-16 md:pb-24">
      <p className="eyebrow text-primary">Portfólio analítico · José Cabral</p>
      <h1 className="section-title mt-5 max-w-3xl">Cases de inteligência de negócios.<br /><span className="text-muted-foreground">Além do indicador.</span></h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Explore painéis interativos desenhados para responder perguntas reais de negócio — de planejamento integrado (S&OP/IBP) a diagnósticos de vendas, demanda e execução operacional.</p>
      <div className="mt-7 border-l-2 border-primary pl-4 max-w-3xl"><p className="text-xs font-semibold text-primary">Ambiente de demonstração</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Os cenários utilizam dados fictícios para ilustrar minha arquitetura analítica e visual na prática. Os painéis de Nutri Global Brasil, Volt Motors Brasil e Petro Via Brasil foram construídos com auxílio de IA (OpenCode), com dados hipotéticos — não são dados de antigos empregadores nem resultados realizados, e não expõem informações confidenciais.</p></div>

      <section className="mt-10" aria-labelledby="cases-list-title">
        <h2 id="cases-list-title" className="sr-only">Painéis interativos</h2>
        <div className="mt-7 space-y-5">
          {/* Case 1 — Nutri Global Brasil */}
          <a
            href={caseUrls.nutriGlobal}
            target="_blank" rel="noopener noreferrer"
            className="case-card group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex flex-wrap items-start gap-4 sm:gap-5">
              <span className="case-icon-tile" aria-hidden="true"><LayoutDashboard className="size-6" strokeWidth={1.5} /></span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="case-badge case-badge-live">No ar</span>
                  <span className="case-badge">S&OP · Supply Chain</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold leading-tight">Torre de Controle DSP — Nutri Global Brasil</h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  Painel executivo de S&OP: evolução da demanda (faturado vs.
                  estatístico vs. consensuado), matriz de exceção por bias e cobertura, radar de exceções
                  prioritárias, Pareto de clientes e leitura de produtos — dados hipotéticos.
                </p>
                <div className="case-meta">
                  <span className="case-tag">Demanda · Estoque · WMAPE · FVA · DRP · OTIF</span>
                  <span className="case-tag">6 telas · export CSV + Power BI (M/DAX)</span>
                  <span className="case-cta sm:ml-auto">Abrir o painel <ExternalLink className="size-4" aria-hidden="true" /></span>
                </div>
              </div>
            </div>
          </a>
          {/* Case 2 — Volt Motors Brasil */}
          <a
            href={caseUrls.voltMotors}
            target="_blank" rel="noopener noreferrer"
            className="case-card group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex flex-wrap items-start gap-4 sm:gap-5">
              <span className="case-icon-tile" aria-hidden="true"><LayoutDashboard className="size-6" strokeWidth={1.5} /></span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="case-badge case-badge-live">No ar</span>
                  <span className="case-badge">Executivo · Vendas & Produção</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold leading-tight">Dashboard Executivo — Volt Motors Brasil</h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  Painel de gestão com KPIs de vendas, produção, logística e market share. Modelo em estrela,
                  ponte de receita, cenários de trade-off e simulações de decisão — dados hipotéticos.
                </p>
                <div className="case-meta">
                  <span className="case-tag">Market share · Ponte de receita · Cenários</span>
                  <span className="case-tag">KPIs consolidados · modelo estrela</span>
                  <span className="case-cta sm:ml-auto">Abrir o painel <ExternalLink className="size-4" aria-hidden="true" /></span>
                </div>
              </div>
            </div>
          </a>
          {/* Case 3 — Petro Via Brasil */}
          <a
            href={caseUrls.petroVia}
            target="_blank" rel="noopener noreferrer"
            className="case-card group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex flex-wrap items-start gap-4 sm:gap-5">
              <span className="case-icon-tile" aria-hidden="true"><LayoutDashboard className="size-6" strokeWidth={1.5} /></span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="case-badge case-badge-live">No ar</span>
                  <span className="case-badge">IBP · Planejamento Integrado</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold leading-tight">Torre de Controle IBP — Petro Via Brasil</h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  Seis telas executivas: decisões do ciclo, consenso de demanda, trade-off de capacidade,
                  torre de exceções, scorecard PDCAL e storytelling.
                </p>
                <div className="case-meta">
                  <span className="case-tag">Ciclo · Consenso · PDCAL · Glossário</span>
                  <span className="case-tag">Base atualizável via Excel/CSV</span>
                  <span className="case-cta sm:ml-auto">Abrir o painel <ExternalLink className="size-4" aria-hidden="true" /></span>
                </div>
              </div>
            </div>
          </a>
        </div>
      </section>
    </section>
    <footer className="border-t border-border"><div className="page-width py-7 flex flex-wrap justify-between gap-4 text-xs text-muted-foreground"><span>José Cabral · Inteligência Comercial & BI</span><Button variant="link" size="sm" className="p-0 h-auto" asChild><Link to="/">Conhecer minha trajetória <ArrowLeft /></Link></Button></div></footer>
  </main>;
}