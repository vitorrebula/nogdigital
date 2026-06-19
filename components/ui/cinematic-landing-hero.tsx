// components/ui/cinematic-landing-hero.tsx
"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WhatsappLogo, Star, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";
import { WhatsappButton } from "@/components/ui/whatsapp-button";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const INJECTED_STYLES = `
  .gsap-reveal { visibility: hidden; }

  /* Environment Overlays */
  .film-grain {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 50; opacity: 0.05; mix-blend-mode: overlay;
      background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }

  .bg-grid-theme {
      background-size: 60px 60px;
      background-image:
          linear-gradient(to right, color-mix(in srgb, var(--text) 5%, transparent) 1px, transparent 1px),
          linear-gradient(to bottom, color-mix(in srgb, var(--text) 5%, transparent) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  /* -------------------------------------------------------------------
     PHYSICAL SKEUOMORPHIC MATERIALS (Restored 3D Depth)
  ---------------------------------------------------------------------- */

  /* OUTSIDE THE CARD: Theme-aware text (Shadow in Light Mode, Glow in Dark Mode) */
  .text-3d-matte {
      color: var(--text);
      text-shadow:
          0 10px 30px color-mix(in srgb, var(--text) 20%, transparent),
          0 2px 4px color-mix(in srgb, var(--text) 10%, transparent);
  }

  /* Gradiente termina em 80% (não em transparente) pra o texto ficar 100% legível. */
  .text-silver-matte {
      background: linear-gradient(180deg, var(--text) 0%, color-mix(in srgb, var(--text) 80%, transparent) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0); /* Hardware acceleration to prevent WebKit clipping bug */
      filter:
          drop-shadow(0px 10px 20px color-mix(in srgb, var(--text) 15%, transparent))
          drop-shadow(0px 2px 4px color-mix(in srgb, var(--text) 10%, transparent));
  }

  /* INSIDE THE CARD: Hardcoded Silver/White for the dark background, deep rich shadows */
  .text-card-silver-matte {
      background: linear-gradient(180deg, #FFFFFF 0%, #C7C9CF 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter:
          drop-shadow(0px 12px 24px rgba(0,0,0,0.8))
          drop-shadow(0px 4px 8px rgba(0,0,0,0.6));
  }

  /* Deep Physical Card with Dynamic Mouse Lighting */
  .premium-depth-card {
      background: linear-gradient(145deg, #162C6D 0%, #0A101D 100%);
      box-shadow:
          0 40px 100px -20px rgba(0, 0, 0, 0.9),
          0 20px 40px -20px rgba(0, 0, 0, 0.8),
          inset 0 1px 2px rgba(255, 255, 255, 0.2),
          inset 0 -2px 4px rgba(0, 0, 0, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.04);
      position: relative;
  }

  .card-sheen {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 50;
      background: radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06) 0%, transparent 40%);
      mix-blend-mode: screen; transition: opacity 0.3s ease;
  }

  /* Realistic MacBook Mockup Hardware */
  .macbook-lid {
      background: linear-gradient(180deg, #4a4d52 0%, #26282c 100%);
      box-shadow:
          inset 0 0 0 2px #5a5d63,
          0 40px 80px -15px rgba(0,0,0,0.9),
          0 15px 25px -5px rgba(0,0,0,0.7);
      transform-style: preserve-3d;
  }

  .macbook-base {
      background: linear-gradient(180deg, #d4d8dd 0%, #a6acb4 55%, #7f858d 100%);
      box-shadow:
          0 25px 45px -12px rgba(0,0,0,0.7),
          inset 0 1px 1px rgba(255,255,255,0.6),
          inset 0 -2px 3px rgba(0,0,0,0.3);
  }

  .screen-glare {
      background: linear-gradient(110deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 45%);
  }

  /* Fundo escuro quase sólido: lê bem tanto sobre o card azul quanto sobre a
     tela branca do Google (antes era translúcido e sumia sobre o branco). */
  .floating-ui-badge {
      background: linear-gradient(135deg, rgba(30, 41, 74, 0.96) 0%, rgba(11, 16, 28, 0.96) 100%);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      box-shadow:
          0 0 0 1px rgba(255, 255, 255, 0.12),
          0 25px 50px -12px rgba(0, 0, 0, 0.85),
          inset 0 1px 1px rgba(255,255,255,0.18),
          inset 0 -1px 1px rgba(0,0,0,0.5);
  }
`;

export interface CinematicHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  brandName?: string;
  tagline1?: string;
  tagline2?: string;
  cardHeading?: string;
  cardDescription?: React.ReactNode;
  searchQuery?: string;
  ctaHeading?: string;
  ctaDescription?: string;
}

export function CinematicHero({
  brandName = "nog",
  tagline1 = "Seu trabalho é bom.",
  tagline2 = "A internet precisa saber.",
  cardHeading = "Visível pra quem já procura.",
  cardDescription = <>A <span className="text-white font-semibold">nog</span> coloca seu serviço na frente de quem está buscando — no site, na busca do Google e direto no seu WhatsApp.</>,
  searchQuery = "melhor profissional perto de mim",
  ctaHeading = "Apareça primeiro.",
  ctaDescription = "Você vê um protótipo do seu site antes de pagar nada. Se gostar, a gente coloca no ar.",
  className,
  ...props
}: CinematicHeroProps) {

  const containerRef = useRef<HTMLDivElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);

  // 1. High-Performance Mouse Interaction Logic (Using requestAnimationFrame)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight * 2) return;

      cancelAnimationFrame(requestRef.current);

      requestRef.current = requestAnimationFrame(() => {
        if (mainCardRef.current && mockupRef.current) {
          const rect = mainCardRef.current.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;
          const mouseY = e.clientY - rect.top;

          mainCardRef.current.style.setProperty("--mouse-x", `${mouseX}px`);
          mainCardRef.current.style.setProperty("--mouse-y", `${mouseY}px`);

          const xVal = (e.clientX / window.innerWidth - 0.5) * 2;
          const yVal = (e.clientY / window.innerHeight - 0.5) * 2;

          gsap.to(mockupRef.current, {
            rotationY: xVal * 10,
            rotationX: -yVal * 8,
            ease: "power3.out",
            duration: 1.2,
          });
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(requestRef.current);
    };
  },[]);

  // 2. Complex Cinematic Scroll Timeline
  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.set(".text-track", { autoAlpha: 0, y: 60, scale: 0.85, filter: "blur(20px)", rotationX: -20 });
      // Reveal por fade-up (sem clip-path) — o clip-path deixava esta linha
      // recortada/invisível quando a intro não completava em alguns browsers.
      gsap.set(".text-days", { autoAlpha: 0, y: 40, filter: "blur(12px)" });
      gsap.set(".main-card", { y: window.innerHeight + 200, autoAlpha: 1 });
      gsap.set([".card-left-text", ".card-right-text", ".mockup-scroll-wrapper", ".floating-badge", ".screen-widget"], { autoAlpha: 0 });
      gsap.set(".cta-wrapper", { autoAlpha: 0, scale: 0.8, filter: "blur(30px)" });

      const introTl = gsap.timeline({ delay: 0.3 });
      introTl
        .to(".text-track", { duration: 1.8, autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", rotationX: 0, ease: "expo.out" })
        .to(".text-days", { duration: 1.2, autoAlpha: 1, y: 0, filter: "blur(0px)", ease: "expo.out" }, "-=1.1");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=4500",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      scrollTl
        .to([".hero-text-wrapper", ".bg-grid-theme"], { scale: 1.15, filter: "blur(20px)", opacity: 0.2, ease: "power2.inOut", duration: 2 }, 0)
        .to(".main-card", { y: 0, ease: "power3.inOut", duration: 2 }, 0)
        .to(".main-card", { width: "100%", height: "100%", borderRadius: "0px", ease: "power3.inOut", duration: 1.5 })
        .fromTo(".mockup-scroll-wrapper",
          { y: 300, z: -500, rotationX: 50, rotationY: -30, autoAlpha: 0, scale: 0.6 },
          { y: 0, z: 0, rotationX: 0, rotationY: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 2.5 }, "-=0.8"
        )
        .fromTo(".screen-widget", { y: 40, autoAlpha: 0, scale: 0.95 }, { y: 0, autoAlpha: 1, scale: 1, stagger: 0.15, ease: "back.out(1.2)", duration: 1.5 }, "-=1.5")
        .fromTo(".floating-badge", { y: 100, autoAlpha: 0, scale: 0.7, rotationZ: -10 }, { y: 0, autoAlpha: 1, scale: 1, rotationZ: 0, ease: "back.out(1.5)", duration: 1.5, stagger: 0.2 }, "-=1.5")
        .fromTo(".card-left-text", { x: -50, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: "power4.out", duration: 1.5 }, "-=1.5")
        .fromTo(".card-right-text", { x: 50, autoAlpha: 0, scale: 0.8 }, { x: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 1.5 }, "<")
        .to({}, { duration: 1 })
        .set(".hero-text-wrapper", { autoAlpha: 0 })
        .set(".cta-wrapper", { autoAlpha: 1 })
        .to({}, { duration: 1.5 })
        .to([".mockup-scroll-wrapper", ".floating-badge", ".card-left-text", ".card-right-text"], {
          scale: 0.9, y: -40, z: -200, autoAlpha: 0, ease: "power3.in", duration: 1.2, stagger: 0.05,
        })
        // Responsive card pullback sizing
        .to(".main-card", {
          width: isMobile ? "92vw" : "85vw",
          height: isMobile ? "92vh" : "85vh",
          borderRadius: isMobile ? "32px" : "40px",
          ease: "expo.inOut",
          duration: 1.8
        }, "pullback")
        .to(".cta-wrapper", { scale: 1, filter: "blur(0px)", ease: "expo.inOut", duration: 1.8 }, "pullback")
        .to(".main-card", { y: -window.innerHeight - 300, ease: "power3.in", duration: 1.5 });

    }, containerRef);

    return () => ctx.revert();
  },[]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-screen h-screen overflow-hidden flex items-center justify-center bg-background text-foreground font-sans antialiased", className)}
      style={{ perspective: "1500px" }}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />
      <div className="film-grain" aria-hidden="true" />
      <div className="bg-grid-theme absolute inset-0 z-0 pointer-events-none opacity-50" aria-hidden="true" />

      {/* BACKGROUND LAYER: Hero Texts */}
      <div className="hero-text-wrapper absolute z-10 flex flex-col items-center justify-center text-center w-screen px-4 will-change-transform transform-style-3d">
        <h1 className="text-track gsap-reveal text-3d-matte text-5xl md:text-7xl lg:text-[6rem] font-bold tracking-tight leading-[1.1] pb-2 mb-1">
          {tagline1}
        </h1>
        <h1 className="text-days gsap-reveal text-silver-matte text-5xl md:text-7xl lg:text-[6rem] font-extrabold tracking-tighter leading-[1.1] pb-3">
          {tagline2}
        </h1>
      </div>

      {/* BACKGROUND LAYER 2: Google rating + WhatsApp CTA */}
      <div className="cta-wrapper absolute z-10 flex flex-col items-center justify-center text-center w-screen px-4 gsap-reveal pointer-events-auto will-change-transform">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight text-silver-matte leading-[1.1] pb-2">
          {ctaHeading}
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl mb-12 max-w-xl mx-auto font-light leading-relaxed">
          {ctaDescription}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          {/* Nota 5,0 no Google */}
          <div className="floating-ui-badge flex items-center gap-3 rounded-[1.25rem] px-6 py-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white shadow-inner">
              <GoogleG className="w-6 h-6" />
            </span>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold leading-none text-white">5,0</span>
                <span className="flex text-[#FBBC05]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={15} weight="fill" aria-hidden="true" />
                  ))}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-blue-200/60">
                Nota 5,0 no Google
              </p>
            </div>
          </div>

          {/* WhatsApp (componente de marca já existente) */}
          <WhatsappButton size="lg" />
        </div>
      </div>

      {/* FOREGROUND LAYER: The Physical Deep Blue Card */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none" style={{ perspective: "1500px" }}>
        <div
          ref={mainCardRef}
          className="main-card premium-depth-card relative overflow-hidden gsap-reveal flex items-center justify-center pointer-events-auto w-[92vw] md:w-[85vw] h-[92vh] md:h-[85vh] rounded-[32px] md:rounded-[40px]"
        >
          <div className="card-sheen" aria-hidden="true" />

          {/*
            GRID RESPONSIVO: coluna do meio mais larga (1.5fr) pra o notebook
            ter folga e NÃO encostar nos textos das laterais. No mobile vira
            flex-col empilhado (sem sobreposição horizontal).
          */}
          <div className="relative w-full h-full max-w-7xl mx-auto px-4 lg:px-10 flex flex-col justify-evenly lg:grid lg:grid-cols-[0.9fr_1.5fr_0.9fr] items-center lg:gap-6 z-10 py-6 lg:py-0">

            {/* 1. TOP (Mobile) / RIGHT (Desktop): BRAND NAME */}
            <div className="card-right-text gsap-reveal order-1 lg:order-3 flex justify-center lg:justify-end z-20 w-full">
              <h2 className="text-6xl md:text-[5.5rem] lg:text-[7rem] font-black uppercase tracking-tighter text-card-silver-matte leading-none pb-1">
                {brandName}
              </h2>
            </div>

            {/* 2. MIDDLE (Mobile) / CENTER (Desktop): MACBOOK MOCKUP */}
            <div className="mockup-scroll-wrapper order-2 lg:order-2 relative w-full h-[300px] lg:h-[500px] flex items-center justify-center z-10" style={{ perspective: "1200px" }}>

              {/* Wrapper de escala: ajusta o notebook pra caber na coluna em cada breakpoint */}
              <div className="relative flex items-center justify-center transform scale-[0.5] sm:scale-[0.62] md:scale-[0.72] lg:scale-90">

                {/* O MacBook (tampa + base inclinam juntos com o mouse) */}
                <div
                  ref={mockupRef}
                  className="relative flex flex-col items-center will-change-transform transform-style-3d"
                >
                  {/* Tampa / tela */}
                  <div className="macbook-lid relative w-[480px] h-[300px] rounded-[16px] p-[11px]">
                    {/* Webcam */}
                    <div className="absolute top-[5px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-[#0b0b0b] ring-1 ring-white/10 z-50" aria-hidden="true" />

                    {/* Tela mostrando a página de resultados do Google */}
                    <div className="relative h-full w-full overflow-hidden rounded-[7px] bg-white text-left">
                      <div className="absolute inset-0 screen-glare z-40 pointer-events-none" aria-hidden="true" />
                      <GoogleSerp query={searchQuery} />
                    </div>
                  </div>

                  {/* Base / deck */}
                  <div className="macbook-base relative h-[14px] w-[560px] rounded-b-[11px] rounded-t-[3px]">
                    <div className="absolute left-1/2 top-0 h-[6px] w-[110px] -translate-x-1/2 rounded-b-[8px] bg-black/25" aria-hidden="true" />
                  </div>
                </div>

                {/* Badges flutuantes — offsets pequenos pra ficarem sobre o notebook, sem invadir os textos laterais */}
                <div className="floating-badge absolute flex top-1 lg:top-4 left-[-6px] lg:left-[-22px] floating-ui-badge rounded-xl lg:rounded-2xl p-2.5 lg:p-3.5 items-center gap-2.5 lg:gap-3 z-30">
                  <div className="flex w-8 h-8 lg:w-10 lg:h-10 items-center justify-center rounded-full bg-gradient-to-b from-blue-500/20 to-blue-900/10 border border-blue-400/30 shadow-inner text-sm lg:text-base font-black text-blue-200">
                    1º
                  </div>
                  <div>
                    <p className="text-white text-xs lg:text-sm font-bold tracking-tight">Você no topo</p>
                    <p className="text-blue-200/50 text-[10px] lg:text-xs font-medium">1º na busca do Google</p>
                  </div>
                </div>

                <div className="floating-badge absolute flex bottom-3 lg:bottom-10 right-[-6px] lg:right-[-22px] floating-ui-badge rounded-xl lg:rounded-2xl p-2.5 lg:p-3.5 items-center gap-2.5 lg:gap-3 z-30">
                  <div className="flex w-8 h-8 lg:w-10 lg:h-10 items-center justify-center rounded-full bg-gradient-to-b from-emerald-500/20 to-emerald-900/10 border border-emerald-400/30 shadow-inner text-emerald-300">
                    <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-white text-xs lg:text-sm font-bold tracking-tight">Nova mensagem</p>
                    <p className="text-blue-200/50 text-[10px] lg:text-xs font-medium">Cliente no WhatsApp</p>
                  </div>
                </div>

              </div>
            </div>

            {/* 3. BOTTOM (Mobile) / LEFT (Desktop): VALUE TEXT */}
            <div className="card-left-text gsap-reveal order-3 lg:order-1 flex flex-col justify-center text-center lg:text-left z-20 w-full lg:max-w-none px-4 lg:px-0">
              <h3 className="text-white text-2xl md:text-3xl lg:text-[2rem] font-bold mb-0 lg:mb-5 tracking-tight leading-tight">
                {cardHeading}
              </h3>
              {/* HIDDEN ON MOBILE (added hidden md:block) */}
              <p className="hidden md:block text-blue-100/70 text-sm md:text-base lg:text-lg font-normal leading-relaxed mx-auto lg:mx-0 max-w-sm lg:max-w-none">
                {cardDescription}
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

/* Maquete de uma página de resultados do Google (tema claro, como o real).
   O primeiro resultado é o cliente — "Seu site em primeiro". Os de baixo são
   concorrentes apagados de propósito. */
function GoogleSerp({ query }: { query: string }) {
  return (
    <div className="flex h-full w-full flex-col bg-white text-[#202124]">
      {/* barra de busca */}
      <div className="screen-widget flex items-center gap-3 border-b border-gray-200 px-4 py-2.5">
        <GoogleWordmark />
        <div className="flex flex-1 items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 shadow-sm">
          <MagnifyingGlass size={13} weight="bold" className="text-[#9aa0a6]" aria-hidden="true" />
          <span className="truncate text-[11px] text-[#3c4043]">{query}</span>
        </div>
        <div className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1a73e8] text-[10px] font-bold text-white sm:flex">
          N
        </div>
      </div>

      {/* abas */}
      <div className="flex items-center gap-5 border-b border-gray-200 px-4 text-[10px] text-[#5f6368]">
        <span className="border-b-2 border-[#1a73e8] py-2 font-medium text-[#1a73e8]">Tudo</span>
        <span className="py-2">Maps</span>
        <span className="py-2">Imagens</span>
        <span className="py-2">Notícias</span>
      </div>

      {/* resultados */}
      <div className="flex-1 space-y-3 overflow-hidden px-4 py-3">
        <p className="text-[9px] text-[#70757a]">Cerca de 2.480.000 resultados (0,38 s)</p>

        {/* 1º resultado — o cliente (em destaque) */}
        <div className="screen-widget relative rounded-lg bg-[#1a73e8]/[0.06] p-3 ring-1 ring-[#1a73e8]/15">
          <span className="absolute -top-2 left-3 rounded-full bg-[#1a73e8] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white shadow">
            1º lugar
          </span>
          <div className="flex items-center gap-2">
            <span className="flex size-5 items-center justify-center rounded-full bg-[#1a73e8]/10 text-[9px] font-bold text-[#1a73e8]">
              S
            </span>
            <div className="leading-tight">
              <p className="text-[10px] font-medium text-[#202124]">Seu Negócio</p>
              <p className="text-[9px] text-[#5f6368]">https://www.seusite.com.br</p>
            </div>
          </div>
          <h3 className="mt-1.5 text-base font-medium text-[#1a0dab]">Seu site em primeiro</h3>
          <p className="mt-0.5 max-w-2xl text-[10px] leading-snug text-[#4d5156]">
            Atendimento rápido, orçamento na hora e avaliações 5 estrelas. O cliente
            acha você primeiro, antes de todo mundo — direto no WhatsApp.
          </p>
          <div className="mt-1 flex items-center gap-1 text-[9px] text-[#70757a]">
            <span className="tracking-tight text-[#fbbc05]">★★★★★</span>
            <span>5,0 · Avaliação no Google</span>
          </div>
        </div>

        {/* concorrentes apagados, embaixo */}
        <div className="space-y-3 opacity-40 blur-[0.4px]">
          {["Outro prestador da região", "Mais um concorrente sem site"].map((nome, i) => (
            <div key={nome}>
              <p className="text-[9px] text-[#5f6368]">https://www.{`exemplo${i + 2}`}.com.br</p>
              <h3 className="mt-0.5 text-xs text-[#1a0dab]">{nome}</h3>
              <div className="mt-1 h-1.5 w-3/4 rounded bg-gray-200" />
              <div className="mt-1 h-1.5 w-2/3 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Wordmark "Google" com as 4 cores oficiais (puro texto, sem asset). */
function GoogleWordmark() {
  return (
    <span className="select-none text-lg font-medium tracking-tight" aria-label="Google">
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </span>
  );
}

/* "G" oficial do Google (4 cores) em SVG. */
function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
