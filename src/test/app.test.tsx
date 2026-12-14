import { MemoryRouter } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "@/App";
import { profileBooks } from "@/lib/profile";
import { SITE_URL } from "@/lib/use-page-meta";

// O /analises publica só os 3 painéis reais; o portfólio de casos aprofundados saiu da página.
const PANELS = [
  { title: "Torre de Controle DSP — Nutri Global Brasil", href: "https://greeneyester-maker.github.io/nutri-global-brasil/" },
  { title: "Dashboard Executivo — Volt Motors Brasil", href: "https://greeneyester-maker.github.io/volt-motors-brasil/" },
  { title: "Torre de Controle IBP", href: "https://greeneyester-maker.github.io/petro-via-brasil/" },
];

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe("App routing", () => {
  it("updates the canonical link per route", () => {
    for (const [path, canonical] of [
      ["/", `${SITE_URL}/`],
      ["/analises", `${SITE_URL}/analises`],
      ["/livros", `${SITE_URL}/livros`],
    ] as const) {
      renderAt(path);
      const link = document.querySelector('link[rel="canonical"]');
      expect(link?.getAttribute("href")).toBe(canonical);
    }
  });

  it("renders the profile home page at /", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { level: 1, name: /José Cabral/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver cases de análise/ })).toHaveAttribute("href", "/analises");
  });

  it("renders the executive cases page at /analises with the three real panels", () => {
    renderAt("/analises");
    expect(screen.getByRole("heading", { level: 1, name: /Cases de inteligência de negócios/ })).toBeInTheDocument();
    // Um único bloco: a página não repete o conteúdo inteiro.
    expect(screen.getAllByRole("heading", { level: 1, name: /Cases de inteligência de negócios/ })).toHaveLength(1);
    // Cada painel é um link externo com o destino correto.
    for (const panel of PANELS) {
      const link = screen.getByRole("link", { name: new RegExp(panel.title) });
      expect(link).toHaveAttribute("href", panel.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
    }
    // Nenhum card placeholder além dos três painéis reais.
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(PANELS.length);
    expect(screen.queryByText(/Inteligência Comercial Integrada/)).not.toBeInTheDocument();
  });

  it("renders the livros page at /livros with a CTA per book", () => {
    renderAt("/livros");
    expect(screen.getByRole("heading", { level: 1, name: /Meus livros/ })).toBeInTheDocument();
    for (const book of profileBooks) {
      expect(screen.getByRole("heading", { level: 2, name: book.title })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: `${book.cta}: ${book.title}` })).toHaveAttribute("href", book.url);
      expect(screen.getByAltText(`Capa do livro ${book.title}`)).toBeInTheDocument();
    }
  });

  it("renders the not found page for unknown routes", () => {
    renderAt("/rota-inexistente");
    expect(screen.getByRole("heading", { level: 1, name: "404" })).toBeInTheDocument();
  });
});