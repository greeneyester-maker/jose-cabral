import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, LayoutDashboard, BookOpenCheck, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnalysisPortfolio } from "@/components/analysis-portfolio";
import { usePageMeta } from "@/lib/use-page-meta";

const GH_PAGES = "https://greeneyester-maker.github.io";
const caseUrls = {
  nestle: `${GH_PAGES}/nutri-global-brasil/`,
  ipiranga: `${GH_PAGES}/petro-via-brasil/`,
  ipirangaGuia: `${GH_PAGES}/petro-via-brasil/#guia`,
  byd: `${GH_PAGES}/volt-motors-brasil/`,
};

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
      <div className="mt-7 border-l-2 border-primary pl-4 max-w-3xl"><p className="text-xs font-semibold text-primary">Demonstrações com dados simulados</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Os números, produtos e cenários são fictícios. Os painéis de Petro Via Brasil, Nestlé e BYD foram construídos para processos seletivos dessas empresas, com dados hipotéticos — não são dados de antigos empregadores nem resultados realizados. Os exemplos demonstram métodos ligados à minha experiência, sem expor informações confidenciais.</p></div>

      <section className="mt-12">
        <p className="eyebrow text-primary">Case completo · painel executivo</p>
        <h2 className="mt-5 text-2xl md:text-3xl font-semibold leading-tight max-w-3xl">
          Além dos indicadores: uma torre de controle inteira, pronta para rodar.
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Case demonstrativo construído para processo seletivo — dados sintéticos, sem nenhuma informação
          confidencial. O painel cobre o ciclo completo de planejamento integrado: síntese executiva,
          mercado e demanda, restrições de supply, execução diária e governança.
        </p>
        <div className="mt-7 grid md:grid-cols-2 gap-5">
          {/* Case 1 — Torre de Controle DSP (Nestlé) */}
          <a
            href={caseUrls.nestle}
            target="_blank" rel="noopener noreferrer"
            className="widget group block transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:col-span-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Painel executivo · case para processo seletivo</p>
                <h3 className="mt-2 text-xl font-semibold leading-tight">Torre de Controle DSP — Nestlé Brasil</h3>
              </div>
              <LayoutDashboard className="size-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted-foreground">
              Case completo de S&OP para uma grande indústria de alimentos: evolução da demanda
              (faturado vs. estatístico vs. consensuado), matriz de exceção por bias e cobertura,
              radar de exceções prioritárias, Pareto de clientes e leitura de produtos — com dados
              hipotéticos.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Abrir o painel <ExternalLink className="size-4" aria-hidden="true" />
              </p>
            </div>
          </a>
          {/* Case 2 — Torre de Controle IBP (Petro Via Brasil) */}
          <a
            href={caseUrls.ipiranga}
            target="_blank" rel="noopener noreferrer"
            className="widget group block transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Painel interativo</p>
                <h3 className="mt-2 text-xl font-semibold leading-tight">Torre de Controle IBP</h3>
              </div>
              <LayoutDashboard className="size-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Seis telas executivas: decisões do ciclo, consenso de demanda, trade-off de capacidade,
              torre de exceções, scorecard PDCAL e storytelling.
            </p>
            <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              Abrir o painel <ExternalLink className="size-4" aria-hidden="true" />
            </p>
          </a>
          {/* Case 3 — Guia de Leitura Petro Via Brasil (integrado ao painel) */}
          <a
            href={caseUrls.ipirangaGuia}
            target="_blank" rel="noopener noreferrer"
            className="widget group block transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Guia de leitura</p>
                <h3 className="mt-2 text-xl font-semibold leading-tight">Como conduzir a leitura</h3>
              </div>
              <BookOpenCheck className="size-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              O painel explicado em menos de cinco minutos: o que cada indicador significa, como funcionam
              os alertas de governança e um checklist para comitê.
            </p>
            <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              Abrir o guia <ExternalLink className="size-4" aria-hidden="true" />
            </p>
          </a>
          {/* Case 4 — Dashboard Executivo (BYD) */}
          <a
            href={caseUrls.byd}
            target="_blank" rel="noopener noreferrer"
            className="widget group block transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:col-span-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Dashboard executivo · case para processo seletivo</p>
                <h3 className="mt-2 text-xl font-semibold leading-tight">Dashboard Executivo — BYD</h3>
              </div>
              <LayoutDashboard className="size-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted-foreground">
              Painel de gestão com KPIs de vendas, produção, logística e market share. Modelo em estrela,
              ponte de receita, cenários de trade-off e simulações de decisão — com dados hipotéticos.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Abrir o painel <ExternalLink className="size-4" aria-hidden="true" />
              </p>
            </div>
          </a>
        </div>
      </section>
      <AnalysisPortfolio />
    </section>
    <footer className="border-t border-border"><div className="page-width py-7 flex flex-wrap justify-between gap-4 text-xs text-muted-foreground"><span>José Cabral · Inteligência Comercial & BI</span><Button variant="link" size="sm" className="p-0 h-auto" asChild><Link to="/">Conhecer minha trajetória <ArrowLeft /></Link></Button></div></footer>
  </main>;
}