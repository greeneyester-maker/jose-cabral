// GitHub Pages serve 404.html para qualquer caminho desconhecido.
// Copiar o index.html para 404.html permite que deep links (/analises)
// caiam no SPA e o roteador resolva a página correta no cliente.
import { copyFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
copyFileSync(resolve(root, "dist/index.html"), resolve(root, "dist/404.html"));
console.log("404.html gerado (deep links do GitHub Pages).");