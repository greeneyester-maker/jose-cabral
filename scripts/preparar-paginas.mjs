// GitHub Pages: prepara o dist para as rotas do SPA.
// 1. Copia index.html para 404.html — caminhos desconhecidos caem no SPA.
// 2. Copia index.html para <rota>/index.html — acesso direto a /analises
//    resolve como arquivo real (o Pages redireiona /analises -> /analises/),
//    sem depender do fallback de 404.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const index = resolve(dist, "index.html");
const siteUrl = "https://greeneyester-maker.github.io/jose-cabral";
const routes = ["analises", "livros", "glossario"];

copyFileSync(index, resolve(dist, "404.html"));
{
  // A página 404 não deve ser indexada pelos buscadores.
  const notFound = resolve(dist, "404.html");
  const html = readFileSync(notFound, "utf8").replace(
    "<head>",
    '<head>\n    <meta name="robots" content="noindex" />',
  );
  writeFileSync(notFound, html);
}
for (const route of routes) {
  const target = resolve(dist, route, "index.html");
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(index, target);
  // Cada rota ganha seu próprio canonical já no HTML estático (antes do JS rodar).
  const html = readFileSync(target, "utf8").replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${siteUrl}/${route}" />`,
  );
  writeFileSync(target, html);
}
console.log(`dist preparado: 404.html + ${routes.map(r => `${r}/index.html`).join(" + ")} (canonical por rota)`);