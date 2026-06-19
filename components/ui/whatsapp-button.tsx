"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { WhatsappLogo } from "@phosphor-icons/react";
import { SITE } from "@/lib/site";

/*
  CTA unico do site (WhatsApp). Hover magnetico via useMotionValue
  (nunca useState, para nao quebrar performance no mobile).
  Respeita prefers-reduced-motion.
*/

type Props = {
  label?: string;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
  className?: string;
};

export function WhatsappButton({
  label = "Falar no WhatsApp",
  variant = "primary",
  size = "md",
  className = "",
}: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 15 });
  const sy = useSpring(y, { stiffness: 150, damping: 15 });

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.25);
    y.set(relY * 0.35);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const sizes =
    size === "lg"
      ? "px-7 py-4 text-base"
      : "px-5 py-3 text-sm";

  const variants =
    variant === "primary"
      ? "bg-accent text-on-accent hover:bg-accent-hover shadow-[0_10px_30px_-12px_rgba(59,110,246,0.55)]"
      : "bg-white/[0.04] text-text border border-line-strong hover:bg-white/[0.07]";

  return (
    <motion.a
      ref={ref}
      href={SITE.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors duration-300 ${sizes} ${variants} ${className}`}
    >
      <WhatsappLogo
        weight="fill"
        className="size-[1.15em] transition-transform duration-300 group-hover:scale-110"
        aria-hidden
      />
      {label}
    </motion.a>
  );
}
