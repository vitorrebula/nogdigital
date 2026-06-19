import { Reveal } from "@/components/ui/reveal";
import type { ReactNode } from "react";

/*
  Cabecalho de secao. Eyebrow e OPCIONAL e racionado
  (max ~1 a cada 3 secoes, regra da skill). Use sem eyebrow por padrao.
*/
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <Reveal
      className={`flex max-w-2xl flex-col gap-4 ${alignment} ${className}`}
    >
      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="text-pretty text-3xl font-semibold leading-[1.08] tracking-tight text-text sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {intro && (
        <p className="max-w-[60ch] text-lg leading-relaxed text-text-muted">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
