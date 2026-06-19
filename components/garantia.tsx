import {
  Gauge,
  Eye,
  ShieldCheck,
  MagnifyingGlass,
  SealCheck,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

/*
  Prova de qualidade: todo site da nog entrega 90+ em TODAS as categorias
  avaliadas pela própria Google (Lighthouse) e 100% de SEO. Os números
  refletem a promessa real do negócio — nada inventado além disso.
*/

type Metric = {
  icon: Icon;
  label: string;
  value: string;
  fill: number; // % de preenchimento do anel
  note: string;
  featured?: boolean;
};

const METRICS: Metric[] = [
  {
    icon: Gauge,
    label: "Performance",
    value: "90+",
    fill: 92,
    note: "Carrega rápido, até no 4G.",
  },
  {
    icon: Eye,
    label: "Acessibilidade",
    value: "90+",
    fill: 92,
    note: "Usável por todo mundo.",
  },
  {
    icon: ShieldCheck,
    label: "Boas práticas",
    value: "90+",
    fill: 92,
    note: "Seguro e bem construído.",
  },
  {
    icon: MagnifyingGlass,
    label: "SEO",
    value: "100",
    fill: 100,
    note: "Pronto pra ser achado.",
    featured: true,
  },
];

export function Garantia() {
  return (
    <section id="garantia" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Avaliado pela própria Google"
          title={
            <>
              Todo site nosso nasce com nota{" "}
              <span className="text-accent">de primeira linha</span>.
            </>
          }
          intro="A Google mede cada site em performance, acessibilidade, boas práticas e SEO. Os nossos entregam 90+ em todos os aspectos — e 100% de SEO, garantido."
        />

        <RevealGroup className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <RevealItem key={m.label}>
              <article
                className={`flex h-full flex-col items-center gap-5 rounded-2xl border p-7 text-center ${
                  m.featured
                    ? "border-accent/30 bg-accent-soft"
                    : "border-line bg-bg-elevated"
                }`}
              >
                {/* anel de nota (conic-gradient, sem JS) */}
                <div
                  className="relative flex size-28 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(var(--accent) ${m.fill}%, var(--line) 0)`,
                  }}
                >
                  <div className="absolute inset-[7px] flex flex-col items-center justify-center rounded-full bg-bg-elevated">
                    <span className="text-2xl font-semibold tracking-tight text-text">
                      {m.value}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                      / 100
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="flex items-center gap-2">
                    <m.icon
                      size={18}
                      weight="duotone"
                      className="text-accent"
                    />
                    <h3 className="font-medium tracking-tight text-text">
                      {m.label}
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted">{m.note}</p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* faixa de garantia do SEO */}
        <div className="mt-5 flex flex-col items-start gap-4 rounded-2xl border border-accent/25 bg-accent-soft p-6 sm:flex-row sm:items-center sm:gap-5 sm:p-7">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent">
            <SealCheck size={26} weight="duotone" />
          </span>
          <div>
            <p className="text-lg font-medium text-text">
              100% de SEO, garantido.
            </p>
            <p className="mt-1 max-w-[60ch] text-text-muted">
              Seu site sai pronto pra aparecer nas buscas — nota máxima de SEO
              na avaliação da Google, em todo projeto que entregamos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
