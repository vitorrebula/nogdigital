"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ChatCircleDots,
  Layout,
  PaintBrushBroad,
  RocketLaunch,
  type Icon,
} from "@phosphor-icons/react";
import { SectionHeading } from "@/components/ui/section-heading";

type Phase = {
  icon: Icon;
  name: string;
  desc: string;
};

const PHASES: Phase[] = [
  {
    icon: ChatCircleDots,
    name: "A conversa",
    desc: "A gente conversa pra eu entender seu trabalho, seus clientes e o que você precisa. Sem compromisso e sem custo.",
  },
  {
    icon: Layout,
    name: "O protótipo",
    desc: "Monto uma primeira versão do site, com a estrutura pronta pra você validar e ajustar os textos. Você vê e aprova ainda sem pagar nada.",
  },
  {
    icon: PaintBrushBroad,
    name: "As adaptações",
    desc: "Com o protótipo aprovado e os primeiros 50%, faço todos os ajustes finos até o site ficar com a sua cara.",
  },
  {
    icon: RocketLaunch,
    name: "Entrega e anúncios",
    desc: "Nos reunimos pra entregar o site no ar e, se fizer sentido, planejar os anúncios no Google pra trazer cliente.",
  },
];

export function Processo() {
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="processo"
      className="border-t border-line bg-bg-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Do oi ao site no ar, sem você se perder no caminho"
          intro="Cada projeto segue um caminho simples e transparente. E o melhor: você só investe depois de ver seu site tomando forma."
        />

        <div className="relative mt-16">
          {/* conector horizontal (desktop), preenche no scroll = progressao */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-line md:block"
          >
            <motion.div
              className="h-px origin-left bg-accent/60"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={reduce ? { duration: 0 } : { duration: 1.1, ease }}
            />
          </div>

          <ol className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
            {PHASES.map((phase, i) => (
              <motion.li
                key={phase.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={
                  reduce ? { duration: 0 } : { duration: 0.55, delay: i * 0.12, ease }
                }
                className="relative flex flex-col gap-4"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl border border-line bg-bg-elevated text-accent">
                  <phase.icon size={26} weight="duotone" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-text">
                  {phase.name}
                </h3>
                <p className="text-text-muted">{phase.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
