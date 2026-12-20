import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profileBooks } from "@/lib/profile";
import { usePageMeta } from "@/lib/use-page-meta";

const title = "Livros — José Cabral";
const description = "Quatro livros de José Cabral sobre análise de dados, inteligência comercial e inteligência artificial: Desvendando o Mundo da Análise de Dados, A Revolução dos Dados na Era da IA, O Mundo Real das Análises de Dados e Desvendando os Agentes de IA.";

export default function Livros() {
  usePageMeta(title, description, "/livros");
  return (
    <main>
      <header className="site-header">
        <div className="page-width h-16 flex items-center justify-between gap-3">
          <Link to="/" className="text-lg font-semibold">José Cabral<span className="text-primary">.</span></Link>
          <Button variant="ghost" size="sm" asChild><Link to="/"><ArrowLeft />Voltar ao perfil</Link></Button>
        </div>
      </header>

      <section className="page-width pt-12 md:pt-20 pb-16 md:pb-24">
        <p className="eyebrow text-primary">Biblioteca · José Cabral</p>
        <h1 className="section-title mt-5 max-w-3xl">Meus livros.<br /><span className="text-muted-foreground">Leitura para quem decide.</span></h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Escrevi quatro livros para tornar a análise de dados e a inteligência artificial acessíveis
          a quem decide: dos fundamentos do BI ao avanço dos agentes autônomos no trabalho real. Os
          quatro estão disponíveis para leitura digital.
        </p>

        <div className="mt-12 space-y-14">
          {profileBooks.map((book, i) => (
            <article key={book.url} className="grid md:grid-cols-[minmax(0,300px)_1fr] gap-8 md:gap-14 items-start border-t border-border pt-10">
              <div className="relative">
                <img
                  src={book.cover}
                  alt={`Capa do livro ${book.title}`}
                  width={1000}
                  height={1500}
                  loading="lazy"
                  className="w-full rounded-lg border border-border shadow-sm"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-primary uppercase">Livro 0{i + 1} · Leitura digital</p>
                <h2 className="mt-3 text-2xl md:text-4xl font-semibold leading-tight max-w-2xl">{book.title}</h2>
                <p className="mt-5 text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl">{book.description}</p>
                <p className="mt-4 text-sm text-muted-foreground">Por José Cabral · disponível para leitura</p>
                <Button asChild size="lg" className="mt-7">
                  <a href={book.url} target="_blank" rel="noopener noreferrer" aria-label={`${book.cta}: ${book.title}`}>
                    <BookOpen />{book.cta}<ArrowUpRight />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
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