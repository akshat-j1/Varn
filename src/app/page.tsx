import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { copy } from "@/lib/copy";
import { sampleSeller } from "@/data/sample";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-ivory">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-10 sm:py-16">
        <div className="rounded-2xl border border-gold/40 bg-surface p-6 shadow-[var(--shadow-tray)] sm:p-10">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-gold uppercase">
            <span className="inline-block h-px w-6 bg-gold" aria-hidden="true" />
            {copy.home.eyebrow}
          </p>

          <h1 className="mt-3 font-display text-3xl leading-tight text-maroon sm:text-5xl">
            {copy.home.heading}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {copy.home.body}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/s/${sampleSeller.slug}`}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-maroon px-6 text-base font-semibold text-ivory shadow-[var(--shadow-tray)] transition-colors hover:bg-maroon-soft"
            >
              {copy.home.primaryCta}
            </Link>
            <Link
              href="/styleguide"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-gold/55 bg-ivory px-6 text-base font-semibold text-maroon transition-colors hover:bg-ivory-muted"
            >
              {copy.home.secondaryCta}
            </Link>
          </div>
        </div>

        <section
          aria-label="Features"
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          {copy.home.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gold/25 bg-surface p-5 shadow-[var(--shadow-tray)]"
            >
              <div className="mb-3 h-0.5 w-8 bg-gold" aria-hidden="true" />
              <h2 className="font-display text-xl text-ink">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {item.text}
              </p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-gold/30 bg-ivory-muted/60 px-4 py-5 text-center text-xs text-ink-muted">
        <p>
          {copy.brand.name} — {copy.brand.tagline}
        </p>
      </footer>
    </div>
  );
}
