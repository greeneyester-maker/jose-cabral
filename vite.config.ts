import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Publicado como GitHub Pages do projeto: https://greeneyester-maker.github.io/jose-cabral/
export default defineConfig({
  base: "/jose-cabral/",
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
});