import Link from "next/link";
import { copy } from "@/lib/copy";

type SiteHeaderProps = {
  title?: string;
  backHref?: string;
  backLabel?: string;
};

export default function SiteHeader({
  title = copy.brand.name,
  backHref,
  backLabel,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-gold/60 bg-maroon text-ivory">
      <div className="mx-auto flex min-h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          {backHref ? (
            <Link
              href={backHref}
              aria-label={backLabel ?? copy.nav.backToCatalogue}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-ivory/25 bg-maroon-dark/50 px-2.5 text-sm font-medium text-ivory transition-colors hover:bg-maroon-soft"
            >
              <span aria-hidden="true">←</span>
            </Link>
          ) : null}
          <Link
            href="/"
            className="truncate font-display text-2xl tracking-wide text-ivory"
          >
            {title}
          </Link>
        </div>

        <nav aria-label="Main navigation" className="flex shrink-0 items-center gap-1.5">
          <Link
            href="/s/sona-jewellers"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ivory/95 transition-colors hover:bg-maroon-soft"
          >
            {copy.nav.catalogue}
          </Link>
          <Link
            href="/styleguide"
            className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ivory/85 transition-colors hover:bg-maroon-soft sm:inline-flex"
          >
            {copy.nav.styleguide}
          </Link>
        </nav>
      </div>
    </header>
  );
}
