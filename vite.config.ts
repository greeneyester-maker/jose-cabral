import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Publicado como página de projeto do GitHub Pages: https://greeneyester-maker.github.io/jose-cabral/
export default defineConfig({
  base: "/jose-cabral/",
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
});