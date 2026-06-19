import { CinematicHero } from "@/components/ui/cinematic-landing-hero";

/*
  Rota de preview isolada: /cinematic
  O CinematicHero pina a viewport e sequestra ~7000px de scroll (takeover de
  tela cheia, mockup de MacBook com a página do Google), por isso fica aqui
  sozinho, fora da home.

  Copy reescrita pra nog digital via props (PT-BR), no mesmo tom da seção
  "Visível". A nota 5,0 é "nota máxima" (placeholder ilustrativo no preview).
*/
export default function CinematicHeroPreview() {
  return (
    <div className="overflow-x-hidden w-full min-h-screen">
      <CinematicHero
        brandName="nog"
        tagline1="Seu trabalho é bom."
        tagline2="A internet precisa saber."
        cardHeading="Visível pra quem já procura."
        cardDescription={
          <>
            A <span className="text-white font-semibold">nog</span> coloca seu
            serviço na frente de quem está buscando — no site, na busca do
            Google e direto no seu WhatsApp.
          </>
        }
        searchQuery="melhor profissional perto de mim"
        ctaHeading="Apareça primeiro."
        ctaDescription="Você vê um protótipo do seu site antes de pagar nada. Se gostar, a gente coloca no ar."
      />
    </div>
  );
}
