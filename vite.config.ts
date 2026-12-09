import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Publicado como página de usuário do GitHub Pages: https://greeneyester-maker.github.io/
// Para publicar como página de projeto (ex.: /jose-cabral/), altere o base para "/jose-cabral/".
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
});