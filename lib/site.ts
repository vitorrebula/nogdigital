/*
  Dados centrais do site da nog digital.
  Os campos marcados com "TODO" precisam ser preenchidos com informacoes reais
  fornecidas pelo cliente. Nada de dados falsos ou genericos (regra da skill).
*/

// TODO: trocar pelo numero real, formato internacional sem simbolos. Ex: 5511999999999
const WHATSAPP_NUMBER = "5500000000000";

// Mensagem que ja vem preenchida ao abrir a conversa.
const WHATSAPP_MESSAGE =
  "Oi! Vim pelo site da nog digital e quero conversar sobre meu projeto.";

export const SITE = {
  // TODO: trocar pelo dominio final (usado em SEO / Open Graph).
  url: "https://nogdigital.com.br",
  name: "nog digital",
  // TODO: confirmar cidade / regiao de atuacao.
  region: "Brasil",
  // TODO: confirmar e-mail de contato.
  email: "contato@nogdigital.com.br",
  // TODO: confirmar @ do Instagram (deixe "" para esconder).
  instagram: "",
  whatsapp: {
    number: WHATSAPP_NUMBER,
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      WHATSAPP_MESSAGE,
    )}`,
  },
} as const;

// Fundador / equipe. Hoje so o fundador.
export const FOUNDER = {
  name: "Vitor Rebula Nogueira",
  role: "Engenheiro de software, fundador da nog digital",
  bio: "Sou engenheiro de software e criei a nog (de Nogueira, da família) pra resolver uma dor que vejo sempre: profissional bom que ninguém acha na internet. Cada projeto passa pela minha mão, do primeiro desenho ao anúncio que traz cliente. E você vê um protótipo do seu site antes de pagar qualquer coisa, só seguindo se gostar.",
  // TODO: colocar a foto em /public/founder.jpg (sugestao: 1200x1500).
  photo: "/founder.jpg",
  // TODO: colocar o video em /public/founder.mp4 e o poster em /public/founder-poster.jpg.
  video: "/founder.mp4",
  videoPoster: "/founder-poster.jpg",
} as const;

export const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Preços", href: "#precos" },
  { label: "Quem faz", href: "#equipe" },
  { label: "Contato", href: "#contato" },
] as const;

/*
  Tipos de projeto — compartilhados entre o mini-formulário do hero e o
  briefing completo (/briefing). O `value` viaja na URL; o `label` é exibido.
*/
export const PROJECT_TYPES = [
  {
    value: "landing",
    label: "Landing page",
    desc: "Uma página, focada em virar contato",
  },
  {
    value: "multipaginas",
    label: "Site multipáginas",
    desc: "Institucional, com várias seções",
  },
  {
    value: "ecommerce",
    label: "E-commerce",
    desc: "Loja pra vender online",
  },
  {
    value: "trafego",
    label: "Tráfego / Anúncios",
    desc: "Anúncios no Google pra atrair cliente",
  },
] as const;

export type ProjectTypeValue = (typeof PROJECT_TYPES)[number]["value"];

export function projectTypeLabel(value: string): string {
  return PROJECT_TYPES.find((t) => t.value === value)?.label ?? value;
}
