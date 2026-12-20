import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, ChartNoAxesCombined, Database, Layers3, Sparkles, Plus, Minus, Menu, X, Mail, Linkedin, Headphones, BookOpen, Copy, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-jose-livros.jpeg";
import heroMobile from "@/assets/hero-mobile.jpg";
import { cases, contact, impact, kpiGroups, services, technologies, profileAudio } from "@/lib/profile";
import { CareerTimeline } from "@/components/career-timeline";
import { DisciplineOverview } from "@/components/discipline-overview";
import { usePageMeta } from "@/lib/use-page-meta";

const TITLE = "José Cabral — Inteligência Comercial & BI";
const DESC = "Conheça José Cabral: mais de 10 anos em BI e Analytics, conectando TI e negócio à inteligência comercial. Trajetória, cases, livros, serviços e contato.";

const navigation = [["Perfil", "perfil"], ["Trajetória", "trajetoria"], ["Atuação", "atuacao"], ["Resultados", "resultados"], ["Ferramentas", "expertise"], ["Indicadores", "kpis"], ["Serviços", "servicos"], ["Formação", "formacao"], ["Contato", "contato"]];
const icons = [Database, ChartNoAxesCombined, Layers3, Sparkles];

export default function Home() {
  usePageMeta(TITLE, DESC);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openCases, setOpenCases] = useState<number[]>([0]);
  function toggleCase(index: number) {
    setOpenCases(current => current.includes(index) ? current.filter(item => item !== index) : [...current, index]);
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  }
  return (
    <main>
      <header className="site-header">
        <div className="page-width flex h-16 items-center justify-between gap-4">
          <Link to="/" className="font-semibold text-lg" aria-label="José Cabral, início">José Cabral<span className="text-primary">.</span></Link>
          <nav aria-label="Navegação principal" className="hidden xl:flex items-center">
            {navigation.map(([label, id]) => <Button key={id} variant="ghost" size="sm" className="px-2" asChild><a href={`#${id}`}>{label}</a></Button>)}
            <Button variant="ghost" size="sm" className="px-2" asChild><Link to="/analises">Análises</Link></Button>
            <Button variant="ghost" size="sm" className="px-2" asChild><Link to="/livros">Livros</Link></Button>
            <Button variant="ghost" size="sm" className="px-2" asChild><Link to="/glossario">Glossário</Link></Button>
          </nav>
          <Button className="xl:hidden" variant="ghost" size="icon" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
        </div>
        {menuOpen && <nav aria-label="Navegação móvel" className="border-t border-border bg-background px-6 py-3 flex flex-col xl:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto">{navigation.map(([label, id]) => <Button key={id} variant="ghost" className="justify-start" asChild><a href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a></Button>)}<Button variant="ghost" className="justify-start" asChild><Link to="/analises" onClick={() => setMenuOpen(false)}>Análises</Link></Button><Button variant="ghost" className="justify-start" asChild><Link to="/livros" onClick={() => setMenuOpen(false)}>Livros</Link></Button><Button variant="ghost" className="justify-start" asChild><Link to="/glossario" onClick={() => setMenuOpen(false)}>Glossário</Link></Button></nav>}
      </header>

      <section id="inicio" className="hero relative overflow-hidden">
        <img src={heroImage} width={1344} height={756} alt="José Cabral sentado à mesa com seus livros à direita" className="hero-image" />
        <div className="hero-shade" />
        <div className="page-width relative z-10 hero-content">
          <p className="eyebrow text-primary">Inteligência comercial. Dados & IA aplicada.</p>
          <h1 className="mt-6 text-[48px] sm:text-[64px] lg:text-[76px] font-semibold leading-[1.06]">José Cabral<span className="text-primary">.</span></h1>
          <p className="mt-6 max-w-[440px] text-xl sm:text-2xl leading-snug text-muted-foreground">Profundidade nos dados.<br />Clareza para decidir.</p>
          <p className="mt-5 max-w-[400px] text-sm leading-relaxed text-muted-foreground">Coordenador de Inteligência Comercial<br />Análise de dados (BI) · Operações de Vendas</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="h-11"><a href="#perfil">Conheça meu perfil <ArrowDown /></a></Button>
            <Button asChild variant="link" className="px-0"><Link to="/analises">Ver cases de análise <ArrowUpRight /></Link></Button>
            <Button asChild variant="outline" className="h-11"><Link to="/livros"><BookOpen />Ler meus livros</Link></Button>
          </div>
          <div className="mt-7 max-w-[440px] border-t border-border pt-5">
            <div className="flex items-center gap-3"><Headphones className="size-5 shrink-0 text-primary" aria-hidden="true" /><p className="text-sm font-semibold">{profileAudio.title}</p></div>
            <p className="mt-2 text-xs text-muted-foreground">{profileAudio.source}</p>
            <audio className="mt-4 block w-full" controls preload="none" src={profileAudio.url} aria-label="Ouvir meu perfil em áudio">
              Seu navegador não suporta reprodução de áudio. <a href={profileAudio.url}>Abrir áudio do perfil</a>
            </audio>
          </div>
        </div>
        <div className="hero-caption">DADOS → INTELIGÊNCIA → DECISÃO</div>
      </section>

      <section className="bg-background border-b border-border" aria-label="Impacto em números">
        <div className="page-width grid grid-cols-2 lg:grid-cols-4 py-9 md:py-12 gap-y-8">
          {impact.map(s => <div key={s.value} className="stat-item"><p className="text-3xl md:text-[40px] font-semibold leading-tight">{s.value}</p><p className="mt-2 text-sm font-medium">{s.label}</p><p className="mt-2 max-w-[220px] text-xs leading-relaxed text-muted-foreground">{s.detail}</p></div>)}
        </div>
      </section>

      <section id="perfil" className="page-width section-space">
        <p className="eyebrow text-muted-foreground">01 / Perfil profissional</p>
        <h2 className="section-title mt-5 max-w-3xl">Dados e coordenação.<br /><span className="text-muted-foreground">A serviço do negócio.</span></h2>
        <div className="mt-10 grid md:grid-cols-[1.15fr_1fr] gap-8 md:gap-20">
          <p className="text-xl md:text-2xl leading-relaxed">Organizo dados, conduzo análises hands-on e apoio a diretoria em decisões sobre vendas, clientes e rentabilidade.</p>
          <div className="space-y-6 text-muted-foreground leading-relaxed text-[15px]">
            {/* Foto vertical só no mobile — no desktop ela já aparece no Hero (sem repetir). */}
            <img src={heroMobile} alt="José Cabral com seus livros" className="lg:hidden w-full rounded-2xl object-cover" loading="lazy" />
            {/* Bloco editorial: a história */}
            <div>
              <h3 className="text-base font-semibold text-foreground">Por que este site — e por que quatro livros.</h3>
              <p className="mt-4">Ao longo de mais de 10 anos trabalhando com análise de negócios em grandes operações comerciais e áreas de inteligência em multinacionais como Kimberly-Clark, Newell Brands e Stanley Black & Decker, aprendi que um currículo de duas páginas nunca consegue mostrar como um profissional realmente pensa, resolve problemas e toma decisões sob pressão.</p>
              <p className="mt-4">Decidi criar este portfólio e escrever meus quatro livros — <span className="font-medium text-foreground">Desvendando o Mundo da Análise de Dados</span>, <span className="font-medium text-foreground">A Revolução dos Dados na Era da IA</span>, <span className="font-medium text-foreground">O Mundo Real das Análises de Dados</span> e <span className="font-medium text-foreground">Desvendando os Agentes de IA</span> — por dois motivos muito claros: registrar de forma estruturada as fases, os desafios e as decisões difíceis que vivi nos bastidores corporativos, e demonstrar na prática como conecto dados, negócio e Inteligência Artificial.</p>
              <p className="mt-4">Mais do que listar ferramentas ou cargos, este espaço reúne a minha forma de trabalhar: entrar na raiz do dado, entender onde a operação trava e transformar complexidade em clareza para decidir.</p>
            </div>
          </div>
        </div>
      </section>

      <CareerTimeline />
      <DisciplineOverview />

      <section id="resultados" className="bg-ink text-ink-foreground section-space">
        <div className="page-width"><p className="eyebrow text-ink-muted">03 / Resultados na prática</p><h2 className="section-title mt-5">Experiência que se mede<br /><span className="text-ink-muted">em resultados.</span></h2><p className="mt-5 text-ink-muted max-w-xl leading-relaxed">Três projetos mostram como essa atuação se traduz em ganhos operacionais, planejamento e recuperação de clientes.</p>
          <div className="mt-12">{cases.map((c, i) => { const isOpen = openCases.includes(i); return <article key={c.title} className="case-item border-t border-ink-border py-8 md:py-10">
            <div className="grid md:grid-cols-[1fr_250px] gap-6"><div><p className="text-xs text-ink-muted">0{i + 1} / {c.category}</p><h3 className="mt-3 text-2xl md:text-3xl font-semibold leading-tight">{c.title}</h3><p className="mt-3 text-xs leading-relaxed text-ink-muted">{c.context}</p></div><div className="md:text-right"><p className="text-3xl font-semibold text-ink-accent">{c.metric}</p><p className="mt-2 text-xs text-ink-muted">{c.metricLabel}</p></div></div>
            <Button variant="ghost" className="mt-6 px-0 hover:bg-transparent hover:text-ink-accent text-ink-accent" onClick={() => toggleCase(i)} aria-expanded={isOpen} aria-controls={`case-${i}`}>{isOpen ? "Ocultar detalhes" : "Ver detalhes"} {isOpen ? <Minus /> : <Plus />}</Button>
            {isOpen && <div id={`case-${i}`} className="mt-6 grid md:grid-cols-2 gap-8 animate-reveal"><div className="space-y-6"><div><h4 className="case-label">Situação</h4><p className="case-text">{c.situation}</p></div><div><h4 className="case-label">Objetivo</h4><p className="case-text">{c.task}</p></div></div><div><h4 className="case-label">O que fiz</h4><ol className="mt-3 space-y-3">{c.actions.map((action, n) => <li key={action} className="text-sm leading-relaxed text-ink-muted flex gap-3"><span className="text-ink-accent">{n + 1}.</span><span>{action}</span></li>)}</ol></div><div className="md:col-span-2 border-l-2 border-ink-accent pl-5"><h4 className="case-label">Resultado</h4><p className="mt-3 text-base leading-relaxed max-w-3xl">{c.result}</p></div></div>}
          </article>; })}</div>
          <div className="mt-7 border-t border-ink-border pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"><p className="text-sm text-ink-muted">Do histórico profissional ao raciocínio analítico.</p><Button asChild variant="outline" className="bg-transparent border-ink-border text-ink-foreground hover:bg-ink-border hover:text-ink-foreground"><Link to="/analises">Explorar análises e insights <ArrowUpRight /></Link></Button></div>
        </div>
      </section>

      <section id="expertise" className="bg-muted section-space">
        <div className="page-width"><p className="eyebrow text-muted-foreground">04 / Ferramentas e métodos</p><h2 className="section-title mt-5">Como transformo dados<br /><span className="text-muted-foreground">em informação útil.</span></h2>
          <div className="mt-12 grid md:grid-cols-2 gap-5">{technologies.map((tech, i) => { const Icon = icons[i] ?? Database; return <article key={tech.title} className="bg-card rounded-lg p-7 md:p-9"><Icon className="size-7 text-primary" strokeWidth={1.5} /><h3 className="mt-8 text-2xl font-semibold leading-tight">{tech.title}</h3><p className="mt-4 text-xs font-medium text-primary leading-relaxed">{tech.tools}</p><p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{tech.text}</p></article>; })}</div>
          <p className="mt-7 text-sm text-muted-foreground">Experiência complementar: estruturação de bases para análise · Python · SAP S/4HANA (sistema de gestão empresarial)</p>
        </div>
      </section>

      <section id="kpis" className="bg-muted section-space">
        <div className="page-width">
          <p className="eyebrow text-primary">05 / Indicadores de desempenho</p>
          <h2 className="section-title mt-5">O que acompanho.<br /><span className="text-muted-foreground">Da venda à rentabilidade.</span></h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">Indicadores-chave (KPIs) mostram se uma operação está alcançando seus objetivos. Estes são os indicadores que integram minha atuação comercial e meus estudos em marketing digital.</p>
            <p className="mt-4 text-sm text-muted-foreground">O significado de cada termo está no <Button variant="link" className="h-auto p-0 align-baseline" asChild><Link to="/glossario">glossário</Link></Button>.</p>
          <div className="mt-12">
            {kpiGroups.map((group, i) => <article key={group.title} className="border-t border-border py-9 grid lg:grid-cols-[1fr_1.7fr] gap-7 lg:gap-14">
              <div><span className="text-xs text-primary">0{i + 1}</span><h3 className="mt-3 text-2xl font-semibold leading-tight">{group.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{group.context}</p></div>
              <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-7">{group.items.map(([name, description]) => <div key={name} className="min-w-0"><dt className="text-base font-semibold leading-snug">{name}</dt><dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</dd></div>)}</dl>
            </article>)}
          </div>
        </div>
      </section>

      <section id="servicos" className="border-t border-border section-space">
        <div className="page-width">
          <p className="eyebrow text-primary">06 / Como posso ajudar sua empresa</p>
          <h2 className="section-title mt-5 max-w-3xl">Projetos, consultoria<br /><span className="text-muted-foreground">e atuação dedicada.</span></h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Além de atuar em posições de coordenação e liderança técnica em BI e Inteligência Comercial, apoio empresas e times em projetos sob medida.</p>
          <div className="mt-12 grid md:grid-cols-2 gap-5">
            {services.map((service, i) => (
              <article key={service.title} className="rounded-lg border border-border bg-card p-7 md:p-8">
                <p className="text-xs font-medium text-primary">0{i + 1} · {service.audience}</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="formacao" className="bg-muted section-space"><div className="page-width"><p className="eyebrow text-muted-foreground">07 / Formação & conhecimento</p><h2 className="section-title mt-5">Aprender continuamente.<br /><span className="text-muted-foreground">Compartilhar com clareza.</span></h2><div className="mt-12 grid md:grid-cols-2 gap-12 md:gap-20"><div className="space-y-7">{[["Stanley Black & Decker", "Treinamentos corporativos em dados", "Python · Power BI · Big Data", "Promovi aulas de Python e Power BI para as equipes e trouxe um professor da FIA para um curso de gestão da informação na era do Big Data."], ["Em andamento", "Marketing Digital e E-commerce", "Pós-graduação · Master D · Coimbra, Portugal", "Estudos em aquisição de clientes, retorno de mídia e conversão em vendas."], ["2019 · 80 horas", "Big Data & Information Technology", "Extensão executiva · Fundação Instituto de Administração (FIA)", "Análise de grandes volumes de dados com Hadoop, Python, R, Power BI e aprendizado de máquina."], ["2010", "Gestão de Marketing", "Graduação · Universidade Paulista (UNIP)", ""]].map(([year, title, school, detail]) => <article key={title} className="border-t border-border pt-6"><p className="text-xs text-primary font-medium">{year}</p><h3 className="mt-2 text-xl font-semibold">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{school}</p>{detail && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>}</article>)}</div><div className="md:border-l md:border-border md:pl-12"><Sparkles className="text-primary size-8" strokeWidth={1.5} /><p className="eyebrow text-primary mt-6">Autor & educador</p><h3 className="text-2xl md:text-3xl leading-tight font-semibold mt-5">Quatro livros para decidir melhor com dados e IA</h3><p className="mt-5 leading-relaxed text-muted-foreground">Dos fundamentos da análise de dados ao avanço dos agentes de IA autônomos — leitura prática para quem usa números e tecnologia para decidir.</p><Button asChild variant="outline" size="lg" className="mt-7"><Link to="/livros"><BookOpen />Conhecer os 4 livros <ArrowUpRight /></Link></Button></div></div></div></section>
      <section id="contato" className="border-t border-border section-space">
        <div className="page-width"><p className="eyebrow text-primary">Contato / Vamos conversar</p><h2 className="section-title mt-5">Entre em contato.</h2><p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Para conversar sobre oportunidades em BI, Analytics e Inteligência Comercial, ou sobre projetos de consultoria, estruturação de dados, treinamentos e Agentes de IA para a sua empresa.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal py-3"><a href={`mailto:${contact.email}`}><Mail className="shrink-0" /><span className="break-all">{contact.email}</span></a></Button>
            <Button type="button" variant="outline" size="lg" className="min-h-12" onClick={copyEmail}>{copiedEmail ? <Check /> : <Copy />}{copiedEmail ? "E-mail copiado" : "Copiar e-mail"}</Button>
            <Button asChild variant="outline" size="lg" className="min-h-12"><a href={contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin />Perfil no LinkedIn<ArrowUpRight /></a></Button>
          </div>
        </div>
      </section>
      <footer className="border-t border-border"><div className="page-width py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"><div><p className="font-semibold">José Cabral<span className="text-primary">.</span></p><p className="mt-1 text-xs text-muted-foreground">Inteligência Comercial · BI · Operações de Vendas</p></div><Button asChild variant="link" className="px-0"><a href="#inicio">Voltar ao início <ArrowUpRight /></a></Button></div></footer>
    </main>
  );
}