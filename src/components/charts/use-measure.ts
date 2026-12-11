import { useEffect, useRef, useState } from "react";

// Largura real do container. Mantém o SVG em escala 1:1, para que o texto
// dos rótulos não encolha com o viewBox (problema clássico de gráfico "miúdo").
export function useMeasuredWidth<T extends HTMLElement>(fallback: number) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(fallback);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(entries => {
      const next = entries[0]?.contentRect.width ?? 0;
      if (next > 0) setWidth(next);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, Math.max(width, 240)] as const;
}