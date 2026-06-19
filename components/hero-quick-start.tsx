"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Browsers,
  StackSimple,
  ShoppingCart,
  ChartLineUp,
  ArrowRight,
  type Icon,
} from "@phosphor-icons/react";
import { PROJECT_TYPES, type ProjectTypeValue } from "@/lib/site";

/*
  Mini-formulário do hero (passo 1 do funil). Coleta só nome + tipo de projeto
  e leva pro briefing completo (/briefing) com os dados na URL. É um Client
  Component isolado (interatividade) embutido no hero, que segue server.
*/

const TYPE_ICONS: Record<ProjectTypeValue, Icon> = {
  landing: Browsers,
  multipaginas: StackSimple,
  ecommerce: ShoppingCart,
  trafego: ChartLineUp,
};

export function HeroQuickStart() {
  const router = useRouter();
  const nameId = useId();
  const [name, setName] = useState("");
  const [type, setType] = useState<ProjectTypeValue | "">("");
  const [pages, setPages] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Como podemos te chamar?");
      return;
    }
    if (!type) {
      setError("Escolha o que você precisa.");
      return;
    }
    const params = new URLSearchParams({ nome: name.trim(), tipo: type });
    if (type === "multipaginas" && pages.trim()) params.set("paginas", pages.trim());
    router.push(`/briefing?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-[1.75rem] border border-line bg-bg-elevated/70 p-6 backdrop-blur-md sm:p-7"
    >
      <div
        aria-hidden
        className="absolute inset-0 rounded-[1.75rem]"
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)" }}
      />

      <div className="relative">
        <span className="font-mono text-xs uppercase tracking-widest text-text-faint">
          Comece agora
        </span>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-text">
          Receba um protótipo do seu site
        </h2>
        <p className="mt-1.5 text-sm text-text-muted">
          Leva 30 segundos. Sem compromisso, sem pagar nada agora.
        </p>

        {/* Nome */}
        <div className="mt-6 flex flex-col gap-2">
          <label htmlFor={nameId} className="text-sm font-medium text-text">
            Seu nome
          </label>
          <input
            id={nameId}
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Ex.: Marina Tavares"
            autoComplete="name"
            className="h-12 rounded-xl border border-line bg-bg/60 px-4 text-text placeholder:text-text-faint outline-none transition-colors focus:border-accent/60 focus:bg-bg"
          />
        </div>

        {/* Tipo de projeto */}
        <fieldset className="mt-5">
          <legend className="mb-2 text-sm font-medium text-text">
            O que você precisa?
          </legend>
          <div className="grid grid-cols-2 gap-2.5">
            {PROJECT_TYPES.map((opt) => {
              const TypeIcon = TYPE_ICONS[opt.value];
              const active = type === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setType(opt.value);
                    if (error) setError(null);
                  }}
                  aria-pressed={active}
                  className={`group flex items-start gap-3 rounded-xl border p-3 text-left transition-all active:translate-y-px ${
                    active
                      ? "border-accent/50 bg-accent-soft"
                      : "border-line bg-white/[0.02] hover:border-line-strong hover:bg-white/[0.04]"
                  }`}
                >
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      active
                        ? "bg-accent/20 text-accent"
                        : "bg-white/[0.05] text-text-muted group-hover:text-text"
                    }`}
                  >
                    <TypeIcon size={18} weight={active ? "fill" : "duotone"} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium leading-tight text-text">
                      {opt.label}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-text-faint">
                      {opt.desc}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Quantidade de páginas (só pra multipáginas) */}
        {type === "multipaginas" && (
          <div className="mt-4 flex flex-col gap-2">
            <label htmlFor="qtd-paginas" className="text-sm font-medium text-text">
              Quantas páginas, mais ou menos?{" "}
              <span className="font-normal text-text-faint">(estimativa)</span>
            </label>
            <input
              id="qtd-paginas"
              type="number"
              inputMode="numeric"
              min={2}
              max={50}
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="Ex.: 5"
              className="h-12 w-32 rounded-xl border border-line bg-bg/60 px-4 text-text placeholder:text-text-faint outline-none transition-colors focus:border-accent/60 focus:bg-bg"
            />
          </div>
        )}

        {/* Erro inline */}
        {error && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 font-medium text-on-accent shadow-[0_10px_30px_-12px_rgba(59,110,246,0.55)] transition-all hover:bg-accent-hover active:translate-y-px active:scale-[0.99]"
        >
          Continuar
          <ArrowRight size={18} weight="bold" />
        </button>

        <p className="mt-3 text-center text-xs text-text-faint">
          No próximo passo você responde um briefing rápido pra gente montar tudo.
        </p>
      </div>
    </form>
  );
}
