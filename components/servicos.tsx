import {
  Browsers,
  MagnifyingGlass,
  Check,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

type Service = {
  icon: Icon;
  kicker: string;
  title: string;
  desc: string;
  points: string[];
};

const SERVICES: Service[] = [
  {
    icon: Browsers,
    kicker: "Criação de sites",
    title: "Um site que trabalha por você",
    desc: "Não é só ficar bonito. É carregar rápido, funcionar no celular e levar o visitante até o botão de contato sem enrolação.",
    points: [
      "Design feito sob medida pra sua área",
      "Texto que transforma visita em mensagem",
      "Otimizado pra aparecer nas buscas",
      "Você mexe e atualiza sem depender de ninguém",
    ],
  },
  {
    icon: MagnifyingGlass,
    kicker: "Gestão de Google Ads",
    title: "Anúncios que trazem cliente, não só clique",
    desc: "Coloco seu nome na frente de quem já está procurando o seu serviço hoje. E fico de olho toda semana pra cada real investido voltar.",
    points: [
      "Campanhas focadas em quem quer comprar",
      "Ajuste e otimização contínuos",
      "Relatório claro, sem jargão técnico",
      "Você fala direto comigo, não com um robô",
    ],
  },
];

export function Servicos() {
  return (
    <section id="servicos" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Duas frentes que, juntas, fazem o telefone tocar"
          intro="Site bom sem anúncio fica escondido. Anúncio bom sem site é dinheiro jogado fora. Por isso a nog cuida das duas pontas."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.title}
              delay={i * 0.1}
              className={i === 0 ? "lg:col-span-7" : "lg:col-span-5"}
              as="article"
            >
              <div className="flex h-full flex-col rounded-2xl border border-line bg-bg-elevated p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <service.icon size={24} weight="duotone" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-text-faint">
                    {service.kicker}
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-semibold tracking-tight text-text sm:text-[1.7rem]">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-[48ch] text-text-muted">
                  {service.desc}
                </p>

                <ul className="mt-8 grid gap-3 border-t border-line pt-7">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <Check size={13} weight="bold" />
                      </span>
                      <span className="text-text">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
