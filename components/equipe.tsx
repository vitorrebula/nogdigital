"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Play, UserFocus, HandHeart, ChatsCircle, Handshake } from "@phosphor-icons/react";
import { WhatsappButton } from "@/components/ui/whatsapp-button";
import { Reveal } from "@/components/ui/reveal";
import { FOUNDER } from "@/lib/site";

const TRUST = [
  { icon: ChatsCircle, text: "Você fala direto comigo, do começo ao fim" },
  { icon: HandHeart, text: "Cada projeto é feito à mão, sem terceirizar" },
  { icon: Handshake, text: "Sem contrato amarrado: fico porque entrego" },
];

export function Equipe() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <section id="equipe" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* media: foto (poster) + video */}
        <Reveal className="lg:col-span-6" as="div">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-bg-elevated">
            {playing ? (
              <video
                className="size-full object-cover"
                src={FOUNDER.video}
                poster={FOUNDER.videoPoster}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <>
                {!imgError ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={FOUNDER.photo}
                    alt={`${FOUNDER.name}, fundador da nog digital`}
                    onError={() => setImgError(true)}
                    className="size-full object-cover"
                  />
                ) : (
                  // estado vazio cuidado: enquanto a foto real nao chega
                  <div className="flex size-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_30%,rgba(59,110,246,0.18),transparent_60%)] text-text-faint">
                    <UserFocus size={48} weight="thin" />
                    <span className="font-mono text-xs uppercase tracking-widest">
                      foto e vídeo em breve
                    </span>
                  </div>
                )}

                {/* botao de play (abre o video) */}
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Assistir ao vídeo de apresentação"
                  className="group absolute inset-0 flex items-center justify-center"
                >
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
                  <motion.span
                    whileHover={reduce ? undefined : { scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative flex size-16 items-center justify-center rounded-full bg-accent text-on-accent shadow-[0_10px_30px_-8px_rgba(59,110,246,0.6)]"
                  >
                    <Play size={26} weight="fill" className="ml-0.5" />
                  </motion.span>
                  <span className="absolute bottom-5 left-5 right-5 text-left text-sm font-medium text-text">
                    Um oi rápido de quem vai cuidar do seu projeto
                  </span>
                </button>
              </>
            )}
          </div>
        </Reveal>

        {/* texto: nome, cargo, historia, prova de confianca */}
        <div className="lg:col-span-6">
          <SectionLabel />
          <Reveal>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
              {FOUNDER.name}
            </h2>
            <p className="mt-2 text-accent">{FOUNDER.role}</p>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-text-muted">
              {FOUNDER.bio}
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-4 border-t border-line pt-8">
            {TRUST.map((item, i) => (
              <Reveal key={item.text} delay={i * 0.08} as="li">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <item.icon size={18} weight="duotone" />
                  </span>
                  <span className="text-text">{item.text}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="mt-9">
            <WhatsappButton label="Falar com o fundador" size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel() {
  return (
    <Reveal>
      <span className="font-mono text-xs uppercase tracking-widest text-text-faint">
        Quem vai cuidar de você
      </span>
    </Reveal>
  );
}
