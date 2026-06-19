import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Wordmark } from "@/components/ui/wordmark";
import { Footer } from "@/components/footer";
import { BriefingForm } from "@/components/briefing-form";

export const metadata: Metadata = {
  title: "Briefing do seu site — nog digital",
  description:
    "Responda algumas perguntas pra gente montar o protótipo do seu site.",
};

/*
  Passo 2 do funil. Lê os dados do mini-formulário do hero pela URL
  (searchParams é uma Promise no Next 16) e injeta como valores iniciais do
  briefing completo.
*/
export default async function BriefingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;

  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex h-[72px] max-w-3xl items-center justify-between px-5 sm:px-8">
          <Wordmark className="text-base" />
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text"
          >
            <ArrowLeft size={16} />
            Voltar ao site
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-text-faint">
          Briefing · passo 2 de 2
        </p>
        <h1 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
          Vamos montar o seu site
        </h1>
        <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-text-muted">
          Responde com calma — não precisa ter tudo na ponta da língua. No fim, a
          gente gera um resumo pra você enviar e já começar o protótipo.
        </p>

        <div className="mt-12">
          <BriefingForm
            initialName={first(sp.nome)}
            initialType={first(sp.tipo)}
            initialPages={first(sp.paginas)}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
