// GitHub Pages: prepara o dist para as rotas do SPA.
// 1. Copia index.html para 404.html — caminhos desconhecidos caem no SPA.
// 2. Copia index.html para <rota>/index.html — acesso direto a /analises
//    resolve como arquivo real (o Pages redireiona /analises -> /analises/),
//    sem depender do fallback de 404.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const index = resolve(dist, "index.html");
const routes = ["analises", "livros"];

copyFileSync(index, resolve(dist, "404.html"));
for (const route of routes) {
  const target = resolve(dist, route, "index.html");
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(index, target);
}
console.log(`dist preparado: 404.html + ${routes.map(r => `${r}/index.html`).join(" + ")}`);