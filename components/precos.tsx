import {
  Browsers,
  Layout,
  Storefront,
  MagnifyingGlass,
  Check,
  Star,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { WhatsappButton } from "@/components/ui/whatsapp-button";

/*
  Preços. Valores reais passados pelo cliente. Dois grupos: criação de
  sites (preço a partir de + manutenção) e gestão de tráfego (mensal, com
  verba de anúncios + gestão já inclusas em todos os pacotes).
*/

type Plan = {
  icon: Icon;
  name: string;
  desc: string;
  prefix?: string; // ex.: "A partir de"
  price: string; // ex.: "1.200"
  suffix?: string; // ex.: "/mês"
  note?: string; // linha secundária (manutenção etc.)
  featured?: boolean; // destaque "mais escolhido"
};

const SITES: Plan[] = [
  {
    icon: Layout,
    name: "Landing page",
    desc: "Uma página única e enxuta, focada em transformar visita em contato. Ideal pra um serviço ou campanha.",
    prefix: "A partir de",
    price: "1.200",
    note: "+ R$ 50/mês de manutenção",
  },
  {
    icon: Browsers,
    name: "Site institucional",
    desc: "Várias páginas pra apresentar seu negócio por completo — sobre, serviços, contato e o que mais precisar.",
    prefix: "A partir de",
    price: "1.500",
    note: "+ R$ 50/mês de manutenção",
  },
  {
    icon: Storefront,
    name: "E-commerce ou sistema de gestão",
    desc: "Loja online ou sistema sob medida pra vender e gerenciar o seu negócio do jeito que ele funciona.",
    prefix: "A partir de",
    price: "3.500",
  },
];

const TRAFEGO: Plan[] = [
  {
    icon: MagnifyingGlass,
    name: "Inicial",
    desc: "Pra começar a aparecer no Google com previsibilidade e medir o retorno desde o primeiro mês.",
    prefix: "A partir de",
    price: "1.500",
    suffix: "/mês",
  },
  {
    icon: MagnifyingGlass,
    name: "Intermediário",
    desc: "Mais alcance e otimização contínua pra escalar os resultados conforme a procura cresce.",
    prefix: "A partir de",
    price: "2.500",
    suffix: "/mês",
    featured: true,
  },
  {
    icon: MagnifyingGlass,
    name: "Avançado / Pro",
    desc: "Operação completa pra quem quer volume e disputa palavras-chave concorridas com folga.",
    prefix: "A partir de",
    price: "4.000",
    suffix: "/mês",
  },
];

export function Precos() {
  return (
    <section
      id="precos"
      className="border-t border-line bg-bg-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Preços claros, sem letra miúda"
          intro="Você sabe quanto vai investir antes de começar. E, no site, só paga depois de ver o protótipo de pé."
        />

        {/* grupo 1: criação de sites */}
        <PlanGroup
          label="Criação de sites"
          plans={SITES}
          footnote="Manutenção mantém seu site no ar, atualizado e seguro. O e-commerce/sistema é orçado conforme o projeto."
        />

        {/* grupo 2: gestão de tráfego */}
        <PlanGroup
          label="Gestão de tráfego"
          plans={TRAFEGO}
          footnote="Todos os pacotes já incluem a verba de anúncios e a gestão — valor único, sem cobrança separada."
          className="mt-16"
        />

        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <WhatsappButton label="Montar meu orçamento" size="lg" />
          <p className="text-sm text-text-faint">
            Cada negócio é um caso. Me conta o seu e eu te passo o valor exato.
          </p>
        </div>
      </div>
    </section>
  );
}

function PlanGroup({
  label,
  plans,
  footnote,
  className = "",
}: {
  label: string;
  plans: Plan[];
  footnote: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-text-faint">
        <span className="h-px w-8 bg-line-strong" />
        {label}
      </h3>

      <RevealGroup className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <RevealItem key={plan.name}>
            <article
              className={`relative flex h-full flex-col rounded-2xl border p-7 transition-colors ${
                plan.featured
                  ? "border-accent/40 bg-accent-soft shadow-[0_20px_50px_-30px_rgba(59,110,246,0.7)]"
                  : "border-line bg-bg-elevated hover:border-line-strong"
              }`}
            >
              {plan.featured && (
                <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-on-accent">
                  <Star size={11} weight="fill" />
                  Mais escolhido
                </span>
              )}
              <div
                className={`flex size-12 items-center justify-center rounded-xl ${
                  plan.featured
                    ? "bg-accent/20 text-accent"
                    : "bg-accent-soft text-accent"
                }`}
              >
                <plan.icon size={24} weight="duotone" />
              </div>

              <h4 className="mt-6 text-lg font-medium tracking-tight text-text">
                {plan.name}
              </h4>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                {plan.desc}
              </p>

              <div className="mt-6 border-t border-line pt-5">
                {plan.prefix && (
                  <span className="text-xs text-text-faint">{plan.prefix}</span>
                )}
                <p className="flex items-baseline gap-1">
                  <span className="text-sm font-medium text-text-muted">R$</span>
                  <span className="text-3xl font-semibold tracking-tight text-text">
                    {plan.price}
                  </span>
                  {plan.suffix && (
                    <span className="text-sm text-text-muted">
                      {plan.suffix}
                    </span>
                  )}
                </p>
                {plan.note && (
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-text-muted">
                    <Check size={14} weight="bold" className="text-accent" />
                    {plan.note}
                  </p>
                )}
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>

      <p className="mt-5 text-sm text-text-faint">{footnote}</p>
    </div>
  );
}
