import type { ReactNode } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { glossary } from "@/lib/profile";

export type Term = keyof typeof glossary;

/**
 * Palavra (ou expressão) que carrega uma label: fica destacada no texto e abre a
 * explicação do glossário ao clique. Substitui o antigo ícone de informação (i).
 * `children` permite destacar apenas a palavra dentro de um trecho maior.
 */
export function TermLabel({ term, children }: { term: Term; children?: ReactNode }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button type="button" className="term-label" title={`O que significa ${term}?`}>
          {children ?? term}
        </button>
      </PopoverTrigger>
      <PopoverContent className="max-w-[calc(100vw-40px)] text-sm leading-relaxed">
        <p className="font-semibold">{term}</p>
        <p className="mt-2 text-muted-foreground">{glossary[term]}</p>
      </PopoverContent>
    </Popover>
  );
}

/** Todo termo do glossário, na ordem em que foi declarado. */
function bordaAlfa(caractere: string | undefined) {
  return caractere !== undefined && caractere !== "" && /[\p{L}\p{N}]/u.test(caractere);
}

/**
 * Acha as ocorrências dos termos dentro de um texto, respeitando fronteira de
 * palavra (para "ROI" não casar dentro de "depoimento") e aceitando plural
 * colado ("SKUs", "KPIs"). A comparação ignora maiúsculas e minúsculas.
 */
function ocorrencias(texto: string, termos: Term[]) {
  const achados: Array<{ start: number; end: number; term: Term }> = [];
  const alvo = texto.toLowerCase();
  for (const term of termos) {
    const busca = term.toLowerCase();
    let de = 0;
    while (de <= alvo.length - busca.length) {
      const i = alvo.indexOf(busca, de);
      if (i < 0) break;
      const fim = i + busca.length;
      let fimReal = fim;
      const depois = texto.slice(fim, fim + 1);
      if ((depois === "s" || depois === "S") && !busca.endsWith("s")) fimReal = fim + 1;
      const antes = i > 0 ? texto[i - 1] : "";
      const seguinte = fimReal < texto.length ? texto[fimReal] : "";
      if (!bordaAlfa(antes) && !bordaAlfa(seguinte)) {
        const sobrepoe = achados.some(a => i < a.end && fimReal > a.start);
        if (!sobrepoe) achados.push({ start: i, end: fimReal, term });
      }
      de = fim;
    }
  }
  return achados.sort((a, b) => a.start - b.start);
}

/**
 * Realça dentro de um texto todos os termos do glossário (ou só os informados em
 * `terms`). O texto original é preservado — apenas o trecho vira o destaque.
 */
export function TermsInText({ text, terms }: { text: string; terms?: Term[] | undefined }) {
  const lista = terms ?? (Object.keys(glossary) as Term[]);
  const achados = ocorrencias(text, lista);
  if (!achados.length) return <>{text}</>;
  const partes: ReactNode[] = [];
  let cursor = 0;
  achados.forEach((achado, indice) => {
    if (achado.start > cursor) partes.push(text.slice(cursor, achado.start));
    partes.push(
      <TermLabel key={`${indice}-${achado.start}`} term={achado.term}>
        {text.slice(achado.start, achado.end)}
      </TermLabel>,
    );
    cursor = achado.end;
  });
  if (cursor < text.length) partes.push(text.slice(cursor));
  return <>{partes}</>;
}