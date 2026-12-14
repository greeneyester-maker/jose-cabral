import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, LayoutDashboard, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/lib/use-page-meta";

const GH_PAGES = "https://greeneyester-maker.github.io";
const caseUrls = {
  nestle: `${GH_PAGES}/nutri-global-brasil/`,
  ipiranga: `${GH_PAGES}/petro-via-brasil/`,
  byd: `${GH_PAGES}/volt-motors-brasil/`,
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
      <div className="mt-7 border-l-2 border-primary pl-4 max-w-3xl"><p className="text-xs font-semibold text-primary">Ambiente de demonstração</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Os cenários utilizam dados fictícios para ilustrar minha arquitetura analítica e visual na prática. Os painéis de Nutri Global Brasil, Volt Motors Brasil e Petro Via Brasil foram construídos para processos seletivos dessas empresas, com dados hipotéticos — não são dados de antigos empregadores nem resultados realizados, e não expõem informações confidenciais.</p></div>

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
        <div className="mt-7 space-y-5">
          {/* Case 1 — Nutri Global Brasil (ex-Nestlé) */}
          <a
            href={caseUrls.nestle}
            target="_blank" rel="noopener noreferrer"
            className="widget group block transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Painel executivo · case para processo seletivo</p>
                <h3 className="mt-2 text-xl font-semibold leading-tight">Torre de Controle DSP — Nutri Global Brasil</h3>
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
          {/* Case 2 — Volt Motors Brasil */}
          <a
            href={caseUrls.byd}
            target="_blank" rel="noopener noreferrer"
            className="widget group block transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Dashboard executivo · case para processo seletivo</p>
                <h3 className="mt-2 text-xl font-semibold leading-tight">Dashboard Executivo — Volt Motors Brasil</h3>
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
          {/* Case 3 — Petro Via Brasil */}
          <a
            href={caseUrls.ipiranga}
            target="_blank" rel="noopener noreferrer"
            className="widget group block transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Painel interativo</p>
                <h3 className="mt-2 text-xl font-semibold leading-tight">Torre de Controle IBP — Petro Via Brasil</h3>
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
        </div>
      </section>
    </section>
    <footer className="border-t border-border"><div className="page-width py-7 flex flex-wrap justify-between gap-4 text-xs text-muted-foreground"><span>José Cabral · Inteligência Comercial & BI</span><Button variant="link" size="sm" className="p-0 h-auto" asChild><Link to="/">Conhecer minha trajetória <ArrowLeft /></Link></Button></div></footer>
  </main>;
}