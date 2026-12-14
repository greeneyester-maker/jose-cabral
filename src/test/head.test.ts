// @vitest-environment node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const indexHtml = readFileSync(resolve(import.meta.dirname, "../../index.html"), "utf8");
const siteUrl = "https://greeneyester-maker.github.io/jose-cabral";

describe("Cabeçalho estático (index.html)", () => {
  it("declara o canonical da home", () => {
    expect(indexHtml).toContain(`<link rel="canonical" href="${siteUrl}/" />`);
  });

  it("carrega o beacon do Cloudflare Web Analytics", () => {
    expect(indexHtml).toContain("static.cloudflareinsights.com/beacon.min.js");
    expect(indexHtml).toContain("6b42c5830af048f5bac7d25602e6d179");
  });

  it("usa as imagens otimizadas no og:image", () => {
    expect(indexHtml).toContain(`${siteUrl}/media/jose-cabral-640.webp`);
  });

  it("traz dados estruturados com Person, ProfilePage e os três livros", () => {
    const match = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(indexHtml);
    expect(match).toBeTruthy();
    const data = JSON.parse(match?.[1] ?? "{}");
    const graph = data["@graph"] ?? [];
    const types = graph.map((node: { "@type": string }) => node["@type"]);
    expect(types).toContain("Person");
    expect(types).toContain("ProfilePage");
    const books = graph.filter((node: { "@type": string }) => node["@type"] === "Book");
    expect(books).toHaveLength(3);
    expect(books.map((book: { name: string }) => book.name)).toEqual([
      "Desvendando o Mundo da Análise de Dados",
      "A Revolução dos Dados na Era da IA",
      "O Mundo Real das Análises de Dados",
    ]);
    const person = graph.find((node: { "@type": string }) => node["@type"] === "Person");
    expect(person.name).toBe("José Cabral");
    expect(person.sameAs).toContain("https://www.linkedin.com/in/jos%C3%A9-cabral-81721a8a");
    expect(person.sameAs).toContain("https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/#/");
  });
});