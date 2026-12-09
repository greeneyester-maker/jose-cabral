import { MemoryRouter } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "@/App";
import { executiveCases } from "@/lib/executive-analysis";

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

  it("renders the not found page for unknown routes", () => {
    renderAt("/rota-inexistente");
    expect(screen.getByRole("heading", { level: 1, name: "404" })).toBeInTheDocument();
  });
});