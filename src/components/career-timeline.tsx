import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TermLabel, TermsInText } from "@/components/term-label";
import { careerTimeline, glossary } from "@/lib/profile";

function isGlossaryTerm(term: string): term is keyof typeof glossary {
  return Object.prototype.hasOwnProperty.call(glossary, term);
}

export function CareerTimeline() {
  return (
    <section id="trajetoria" className="bg-muted section-space" aria-labelledby="trajectory-title">
      <div className="page-width">
        <p className="eyebrow text-primary">02 / Trajetória Corporativa</p>
        <h2 id="trajectory-title" className="section-title mt-5">Trajetória Corporativa</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Das operações de vendas à liderança em inteligência comercial, com atuação regional e conexão com equipes globais.</p>
        <ol className="relative mt-12 space-y-7 before:absolute before:bottom-10 before:left-5 before:top-5 before:w-px before:bg-border">
          {careerTimeline.map((milestone, index) => {
            const Icon = milestone.kind === "education" ? GraduationCap : BriefcaseBusiness;
            return (
              <li key={milestone.company} className="relative pl-14 md:pl-20">
                <span aria-hidden="true" className={`absolute left-0 top-6 flex size-10 items-center justify-center rounded-full border ${index === 0 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-primary"}`}><Icon className="size-4" strokeWidth={1.5} /></span>
                <article className="rounded-lg border border-border bg-card p-5 md:p-8">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
                    <h3 className="min-w-0 text-xl md:text-2xl font-semibold leading-snug">{milestone.company}</h3>
                    <p className="shrink-0 text-sm font-medium text-primary">{milestone.period}</p>
                  </div>
                  <div className="mt-6 space-y-6">
                    {milestone.roles.map(role => <div key={role.title} className={milestone.roles.length > 1 ? "border-l border-border pl-4 md:pl-5" : ""}>
                      {role.period && <p className="mb-2 text-xs font-medium text-primary">{role.period}</p>}
                      <h4 className="text-base font-semibold leading-relaxed"><TermsInText text={role.title} terms={role.terms} /></h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground"><TermsInText text={role.description} terms={role.terms} /></p>
                    </div>)}
                  </div>
                  <ul aria-label="Tecnologias e áreas de atuação" className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-5">
                    {milestone.badges.map(badge => <li key={badge} className="inline-flex max-w-full items-center"><Badge variant="outline" className="bg-muted font-medium leading-relaxed">{isGlossaryTerm(badge) ? <TermLabel term={badge} /> : badge}</Badge></li>)}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}