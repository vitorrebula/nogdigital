import Link from "next/link";

/* Wordmark da marca. Tratamento tipografico do nome "nog digital". */
export function Wordmark({
  href = "#topo",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="nog digital, ir para o topo"
      className={`inline-flex items-baseline gap-1 font-semibold tracking-tight ${className}`}
    >
      <span className="text-text">nog</span>
      <span className="text-text-faint font-normal">digital</span>
      <span className="ml-0.5 size-1.5 translate-y-[-0.45em] rounded-full bg-accent" aria-hidden />
    </Link>
  );
}
