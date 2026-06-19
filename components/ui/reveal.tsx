"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

/*
  Wrapper de entrada no scroll. Anima so transform/opacity.
  IMPORTANTE: o `initial` e CONSTANTE entre servidor e cliente (evita
  mismatch de hidratacao). O prefers-reduced-motion apenas zera a duracao,
  fazendo o conteudo aparecer instantaneamente (sem movimento).
*/

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
};

export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag =
    as === "section"
      ? motion.section
      : as === "li"
        ? motion.li
        : as === "article"
          ? motion.article
          : motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={
        reduce ? { duration: 0 } : { duration: 0.6, delay, ease: EASE }
      }
    >
      {children}
    </MotionTag>
  );
}

/* Container + itens para waterfall de listas/grids (staggerChildren). */
const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={itemVariants}
      transition={reduce ? { duration: 0 } : { duration: 0.55, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
