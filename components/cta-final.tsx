import { Reveal } from "@/components/ui/reveal";
import { WhatsappButton } from "@/components/ui/whatsapp-button";

export function CtaFinal() {
  return (
    <section id="contato" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] border border-accent/25 bg-bg-elevated px-6 py-16 sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 80% 0%, rgba(59,110,246,0.22), transparent 55%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-text sm:text-[2.6rem] sm:leading-[1.05]">
              Vamos colocar o seu nome onde os clientes procuram?
            </h2>
            <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed text-text-muted">
              Me manda um oi no WhatsApp. A primeira conversa é sem compromisso
              e você já sai dela entendendo o próximo passo.
            </p>
            <div className="mt-9 flex justify-center">
              <WhatsappButton label="Começar uma conversa" size="lg" />
            </div>
            <p className="mt-5 text-sm text-text-faint">
              Costumo responder no mesmo dia.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
