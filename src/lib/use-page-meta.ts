import { useEffect } from "react";

// URL base do site publicado — espelha o <link rel="canonical"> do index.html.
export const SITE_URL = "https://greeneyester-maker.github.io/jose-cabral";

// Atualiza título, meta descrição, OG e canonical por rota (SPA servida estaticamente).
export function usePageMeta(title: string, description: string, canonicalPath = "/") {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${SITE_URL}${canonicalPath}`);
  }, [title, description, canonicalPath]);
}