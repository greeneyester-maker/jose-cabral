import { MemoryRouter } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "@/App";
import { executiveCases } from "@/lib/executive-analysis";
import { profileBooks } from "@/lib/profile";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe("App routing", () => {
  it("renders the profile home page at /", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { level: 1, name: /José Cabral/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver cases de análise/ })).toHaveAttribute("href", "/analises");
  });

  it("renders the executive cases page at /analises with all five cases", () => {
    renderAt("/analises");
    expect(screen.getByRole("heading", { level: 1, name: /Cases de inteligência comercial/ })).toBeInTheDocument();
    for (const example of executiveCases) {
      expect(screen.getByRole("tab", { name: new RegExp(example.name) })).toBeInTheDocument();
    }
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