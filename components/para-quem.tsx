import {
  Tooth,
  Scales,
  Compass,
  Stethoscope,
  Brain,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

type Segment = {
  icon: Icon;
  area: string;
  line: string;
  featured?: boolean;
};

const SEGMENTS: Segment[] = [
  {
    icon: Tooth,
    area: "Dentistas e clínicas",
    line: "Apareça quando alguém perto de você procura por um sorriso novo.",
    featured: true,
  },
  {
    icon: Scales,
    area: "Advogados",
    line: "Um site que passa autoridade antes mesmo da primeira reunião.",
  },
  {
    icon: Compass,
    area: "Arquitetos e designers",
    line: "Seu portfólio merece uma vitrine à altura do seu trabalho.",
  },
  {
    icon: Stethoscope,
    area: "Médicos e terapeutas",
    line: "Agenda cheia com pacientes que chegam já confiando em você.",
  },
  {
    icon: Brain,
    area: "Psicólogos",
    line: "Seja encontrado por quem está pronto pra dar o primeiro passo.",
  },
  {
    icon: Sparkle,
    area: "Estética e beleza",
    line: "Transforme buscas no Google em horários marcados.",
  },
];

export function ParaQuem() {
  return (
    <section id="para-quem" className="border-t border-line bg-bg-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title={
            <>
              Pensado pra quem vive de{" "}
              <span className="text-accent">reputação</span>.
            </>
          }
          intro="Profissionais liberais não vendem produto de prateleira. Vendem confiança. A nog foi feita pra colocar essa confiança na frente de quem está procurando você agora."
        />

        <RevealGroup className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SEGMENTS.map((seg) => (
            <RevealItem key={seg.area}>
              <article
                className={`group flex h-full flex-col gap-4 rounded-2xl border p-6 transition-colors ${
                  seg.featured
                    ? "border-accent/25 bg-accent-soft"
                    : "border-line bg-bg-elevated hover:border-line-strong"
                }`}
              >
                <div
                  className={`flex size-12 items-center justify-center rounded-xl ${
                    seg.featured
                      ? "bg-accent/20 text-accent"
                      : "bg-white/[0.04] text-text"
                  }`}
                >
                  <seg.icon size={24} weight="duotone" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-text">
                  {seg.area}
                </h3>
                <p className="text-text-muted">{seg.line}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-8 text-sm text-text-faint">
          Não está nessa lista? Se você atende pessoas e depende de ser
          encontrado, a gente conversa do mesmo jeito.
        </p>
      </div>
    </section>
  );
}
