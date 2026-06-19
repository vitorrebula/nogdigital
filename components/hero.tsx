import Link from "next/link";
import { Star, ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { WhatsappButton } from "@/components/ui/whatsapp-button";
import { HeroQuickStart } from "@/components/hero-quick-start";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* campo de gradiente azul ambiente (marca), sutil, sem neon */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/3 right-[-10%] -z-10 h-[80vh] w-[80vh] rounded-full opacity-50 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(59,110,246,0.35), rgba(59,110,246,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.4]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, #000 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, #000 30%, transparent 75%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* conteudo (assimetrico, alinhado a esquerda) */}
        <div className="lg:col-span-6">
          <p
            className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-text-faint"
            style={{ animationDelay: "0ms" }}
          >
            <span className="size-1.5 rounded-full bg-accent" />
            Estúdio digital familiar
          </p>

          <h1
            className="rise text-balance text-4xl font-semibold leading-[1.02] tracking-tight text-text sm:text-5xl lg:text-[3.75rem]"
            style={{ animationDelay: "60ms" }}
          >
            Seu trabalho é bom.
            <br />
            <span className="text-accent">A internet precisa saber disso.</span>
          </h1>

          <p
            className="rise mt-6 max-w-[50ch] text-lg leading-relaxed text-text-muted"
            style={{ animationDelay: "150ms" }}
          >
            Criamos seu site e cuidamos dos seus anúncios no Google. Você atende
            os clientes, a gente cuida de fazer eles chegarem.
          </p>

          {/* prova social + ação secundária */}
          <div
            className="rise mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7"
            style={{ animationDelay: "240ms" }}
          >
            <div className="flex items-center gap-3">
              <span className="flex text-accent">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={16} weight="fill" aria-hidden />
                ))}
              </span>
              <span className="text-sm text-text-muted">
                <span className="font-semibold text-text">Nota 5,0</span> no Google
              </span>
            </div>

            <Link
              href="#servicos"
              className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text"
            >
              Ver como funciona
              <ArrowDown size={16} />
            </Link>
          </div>

          <div
            className="rise mt-7 hidden sm:block"
            style={{ animationDelay: "300ms" }}
          >
            <WhatsappButton label="Prefiro falar direto no WhatsApp" variant="ghost" />
          </div>
        </div>

        {/* passo 1 do funil: mini-formulário */}
        <div className="rise lg:col-span-6" style={{ animationDelay: "200ms" }}>
          <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
            <HeroQuickStart />
          </div>
        </div>
      </div>
    </section>
  );
}
