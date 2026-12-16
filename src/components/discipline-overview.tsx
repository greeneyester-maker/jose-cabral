import { ArrowRight, ChartNoAxesCombined, Database, Search, Target } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TermLabel, TermsInText } from "@/components/term-label";
import { analyticalPositioning, disciplines } from "@/lib/profile";

const icons = [Database, Search, ChartNoAxesCombined, Target];

export function DisciplineOverview() {
  return <section id="atuacao" className="bg-muted section-space">
    <div className="page-width">
      <p className="eyebrow text-primary">Minha atuação / Quatro perspectivas complementares</p>
      <h2 className="section-title mt-5 max-w-3xl">Entre a tecnologia<br /><span className="text-muted-foreground">e a decisão comercial.</span></h2>
      <div className="mt-8 grid md:grid-cols-2 gap-6 md:gap-12 text-[15px] leading-relaxed text-muted-foreground">
        <p><TermsInText text={analyticalPositioning.bridge} terms={["TI", "Cultura de dados"]} /></p>
        <p>{analyticalPositioning.commercial}</p>
      </div>
      <div className="mt-12 border-t border-border pt-8">
        <h3 className="text-2xl font-semibold">Áreas diferentes. Uma visão conectada.</h3>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">BI e Data Analytics são capacidades que podem atender várias áreas da empresa. Inteligência Comercial e Inteligência de Vendas aplicam essas capacidades a decisões específicas do negócio. Os limites se sobrepõem e variam entre empresas.</p>
        <Tabs defaultValue="bi" className="mt-7">
          <TabsList aria-label="Áreas de atuação" className="grid h-auto w-full grid-cols-2 lg:grid-cols-4 gap-1 bg-background p-1">
            {disciplines.map(item => <TabsTrigger key={item.id} value={item.id} className="min-h-12 whitespace-normal px-2 text-xs sm:text-sm data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none">{item.label}</TabsTrigger>)}
          </TabsList>
          {disciplines.map((item, i) => {
            const Icon = icons[i] ?? Database;
            return <TabsContent key={item.id} value={item.id} className="mt-8">
              <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-16">
                <div><Icon className="size-7 text-primary" strokeWidth={1.5} /><h4 className="mt-5 text-2xl font-semibold">{item.title}</h4><p className="mt-4 text-lg font-medium leading-relaxed">{item.question}</p><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.definition}</p><div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">{item.terms.map(term => <span key={term} className="inline-flex items-center text-xs text-muted-foreground"><TermLabel term={term} /></span>)}</div></div>
                <dl className="space-y-6"><div><dt className="eyebrow text-primary">Entrega típica</dt><dd className="mt-2 text-sm leading-relaxed">{item.delivery}</dd></div><div><dt className="eyebrow text-primary">Exemplo prático · ilustrativo</dt><dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.example}</dd></div><div className="border-l-2 border-primary pl-4"><dt className="eyebrow text-primary">Na minha trajetória</dt><dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.experience}</dd></div></dl>
              </div>
            </TabsContent>;
          })}
        </Tabs>
      </div>
      <div className="mt-10 border-t border-border pt-6 flex flex-wrap items-center gap-3 text-sm font-medium"><span>Informação confiável</span><ArrowRight className="size-4 text-primary" /><span>Investigação</span><ArrowRight className="size-4 text-primary" /><span>Decisão comercial</span><ArrowRight className="size-4 text-primary" /><span>Execução acompanhada</span><ArrowRight className="size-4 text-primary" /></div>
    </div>
  </section>;
}