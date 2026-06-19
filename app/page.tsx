import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { CinematicHero } from "@/components/ui/cinematic-landing-hero";
import { ParaQuem } from "@/components/para-quem";
import { Servicos } from "@/components/servicos";
import { Visivel } from "@/components/visivel";
import { Processo } from "@/components/processo";
import { Garantia } from "@/components/garantia";
import { Precos } from "@/components/precos";
import { Equipe } from "@/components/equipe";
import { CtaFinal } from "@/components/cta-final";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <CinematicHero
          tagline1="Seu cliente está"
          tagline2="buscando agora."
        />
        <ParaQuem />
        <Servicos />
        <Visivel />
        <Processo />
        <Garantia />
        <Precos />
        <Equipe />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
