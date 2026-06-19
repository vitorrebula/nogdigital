import Link from "next/link";
import { WhatsappLogo, EnvelopeSimple, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import { Wordmark } from "@/components/ui/wordmark";
import { SITE, NAV_LINKS } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg-subtle">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-xs">
            <Wordmark className="text-lg" />
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              Estúdio digital familiar. Sites e Google Ads para profissionais
              liberais que querem ser encontrados.
            </p>
            <p className="mt-3 text-sm text-text-faint">{SITE.region}</p>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Navegação do rodapé">
            <span className="font-mono text-xs uppercase tracking-widest text-text-faint">
              Navegar
            </span>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-text-muted transition-colors hover:text-text"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-text-faint">
              Contato
            </span>
            <a
              href={SITE.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text"
            >
              <WhatsappLogo size={16} weight="fill" /> WhatsApp
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text"
            >
              <EnvelopeSimple size={16} /> {SITE.email}
            </a>
            {SITE.instagram && (
              <a
                href={`https://instagram.com/${SITE.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text"
              >
                <InstagramLogo size={16} /> @{SITE.instagram}
              </a>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} nog digital. Feito à mão, com cuidado de empresa
            familiar.
          </p>
          <p>Sites e gestão de Google Ads.</p>
        </div>
      </div>
    </footer>
  );
}
