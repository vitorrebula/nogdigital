"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { WhatsappLogo, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";

/*
  Seção "VISÍVEL" — parallax de profundidade com fundo tech animado.

  Em vez de foto/GIF de fundo (pesado, trava o scroll, fura o "site rápido"
  que a nog vende), o fundo é animado em CSS: grid azul em fluxo + glows à
  deriva + feixe de scan. Zero asset de rede, não quebra, combina com a marca.

  Camadas empilhadas se movem em velocidades MUITO diferentes conforme a
  seção cruza a viewport (intensidade alta = profundidade óbvia):
    1. fundo tech animado (lento, escala)
    2. scrim + glow azul (legibilidade)
    3. frase gigante (forte, ao contrário)
    4. dois fragmentos de UI na frente (os mais soltos)

  Técnica: useScroll + useTransform do `motion`. Movimento por transform
  (GPU). prefers-reduced-motion zera tudo (parallax e animações de fundo).
*/

export function Visivel() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Amplitudes (px) — intensidade média (sutil, mas ainda visível).
  // Com reduce, range vira [0,0].
  const yBg = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-90, 90]);
  const bgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.04, 1.16]);
  const yScrim = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40]);
  const yWord = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [140, -140]);
  const yIntro = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [65, -65]);
  const yChip = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [230, -140]);
  const ySearch = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-100, 175]);

  return (
    <section
      ref={ref}
      aria-labelledby="visivel-title"
      className="relative isolate flex min-h-[100vh] items-center overflow-hidden py-32"
    >
      {/* 1. fundo tech animado (camada mais ao fundo) */}
      <motion.div
        aria-hidden
        style={{ y: yBg, scale: bgScale }}
        className="absolute inset-x-0 -top-[20%] -z-30 h-[140%] bg-bg"
      >
        <div className="tech-grid absolute inset-0" />
        <div
          className="tech-glow absolute left-[10%] top-[10%] h-[55vh] w-[55vh] opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(59,110,246,0.45), transparent 70%)",
            animation: "glow-drift-a 14s ease-in-out infinite",
          }}
        />
        <div
          className="tech-glow absolute bottom-[6%] right-[8%] h-[50vh] w-[50vh] opacity-50"
          style={{
            background:
              "radial-gradient(circle, rgba(80,130,255,0.35), transparent 70%)",
            animation: "glow-drift-b 18s ease-in-out infinite",
          }}
        />
        <div className="tech-scan absolute inset-x-0 top-0 h-[40%]" />
      </motion.div>

      {/* 2. scrim (legibilidade) */}
      <motion.div
        aria-hidden
        style={{ y: yScrim }}
        className="absolute inset-x-0 -top-[20%] -z-20 h-[140%] bg-[#0a0b0f]/55"
      />

      {/* costura com as seções vizinhas (topo e base viram off-black) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, var(--bg) 0%, transparent 24%, transparent 68%, var(--bg) 100%)",
        }}
      />

      {/* conteúdo */}
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.p
          style={{ y: yIntro }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-text-faint backdrop-blur-sm"
        >
          <span className="size-1.5 rounded-full bg-accent" />
          De invisível a procurado
        </motion.p>

        {/* 3. frase gigante (camada do meio, movimento forte) */}
        <motion.h2
          id="visivel-title"
          style={{ y: yWord }}
          className="max-w-[14ch] text-balance text-5xl font-semibold leading-[0.95] tracking-tight text-text drop-shadow-[0_2px_40px_rgba(0,0,0,0.7)] sm:text-7xl lg:text-8xl"
        >
          Seu trabalho é bom.{" "}
          <span className="text-accent">A internet precisa saber.</span>
        </motion.h2>

        <motion.p
          style={{ y: yIntro }}
          className="mt-8 max-w-[46ch] text-lg leading-relaxed text-text-muted"
        >
          A nog coloca seu serviço na frente de quem já está procurando — no
          site, na busca do Google e direto no seu WhatsApp.
        </motion.p>
      </div>

      {/* 4. fragmentos de UI na frente (camadas mais soltas) */}
      <motion.div
        aria-hidden
        style={{ y: ySearch }}
        className="pointer-events-none absolute left-5 top-[16%] z-10 hidden sm:left-[8%] sm:block"
      >
        <div className="flex items-center gap-3 rounded-full border border-line bg-bg-elevated/90 px-4 py-3 shadow-2xl backdrop-blur-md">
          <MagnifyingGlass size={18} className="text-text-faint" />
          <span className="text-sm text-text">marceneiro perto de mim</span>
          <span className="ml-1 h-4 w-px animate-pulse bg-accent" />
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        style={{ y: yChip }}
        className="pointer-events-none absolute bottom-[14%] right-5 z-10 sm:right-[10%] lg:right-[14%]"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-accent/30 bg-accent-soft px-4 py-3 shadow-2xl backdrop-blur-md">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent">
            <WhatsappLogo size={20} weight="fill" />
          </span>
          <div>
            <p className="text-sm font-medium text-text">Novo cliente</p>
            <p className="text-xs text-text-muted">
              &ldquo;Oi, vi seu site e quero um orçamento&rdquo;
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
