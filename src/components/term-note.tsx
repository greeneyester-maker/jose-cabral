import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { glossary } from "@/lib/profile";

export function TermNote({ term }: { term: keyof typeof glossary }) {
  return <Popover>
    <PopoverTrigger asChild>
      <Button variant="ghost" size="icon" className="inline-flex size-8 align-middle text-primary shrink-0" aria-label={`O que significa ${term}?`} title={`O que significa ${term}?`}><Info className="size-4" /></Button>
    </PopoverTrigger>
    <PopoverContent className="max-w-[calc(100vw-40px)] text-sm leading-relaxed">
      <p className="font-semibold">{term}</p><p className="mt-2 text-muted-foreground">{glossary[term]}</p>
    </PopoverContent>
  </Popover>;
}