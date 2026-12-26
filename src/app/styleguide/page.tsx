import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { copy } from "@/lib/copy";

const swatches = [
  { name: "Maroon", token: "--color-maroon", hex: "#4A0E1F", use: "Header & primary buttons", textLight: true },
  { name: "Ivory", token: "--color-ivory", hex: "#FBF7F0", use: "Page background", textLight: false },
  { name: "Plum", token: "--color-plum", hex: "#1C0B12", use: "Zoom viewer background", textLight: true },
  { name: "Ink", token: "--color-ink", hex: "#2A1B1E", use: "Primary body text", textLight: true },
  { name: "Antique Gold", token: "--color-gold", hex: "#A8842C", use: "Thin accents & focus rings", textLight: true },
  { name: "Ivory Muted", token: "--color-ivory-muted", hex: "#F3ECE0", use: "Soft photo trays & subtle surfaces", textLight: false },
] as const;

export default function StyleguidePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-ivory">
      <SiteHeader backHref="/" backLabel={copy.nav.home} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-12">
        <header className="border-b border-gold/40 pb-6">
          <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
            {copy.styleguide.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl text-maroon sm:text-5xl">
            {copy.styleguide.title}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-ink-muted">
            {copy.styleguide.body}
          </p>
        </header>

        {/* Palette */}
        <section aria-labelledby="palette-heading" className="mt-8">
          <h2 id="palette-heading" className="font-display text-2xl text-ink">
            Color Tokens
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {swatches.map((swatch) => (
              <div
                key={swatch.name}
                className="overflow-hidden rounded-xl border border-gold/25 bg-surface shadow-[var(--shadow-tray)]"
              >
                <div
                  className={`flex h-24 items-end justify-between p-3 ${
                    swatch.textLight ? "text-ivory" : "text-ink"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span className="font-display text-lg">{swatch.name}</span>
                  <span className="font-mono text-xs tabular-nums">{swatch.hex}</span>
                </div>
                <div className="p-3 text-xs text-ink-muted">
                  <p className="font-mono text-ink">{swatch.token}</p>
                  <p className="mt-1">{swatch.use}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section aria-labelledby="type-heading" className="mt-10">
          <h2 id="type-heading" className="font-display text-2xl text-ink">
            Typography
          </h2>
          <div className="mt-4 space-y-4 rounded-xl border border-gold/25 bg-surface p-5 shadow-[var(--shadow-tray)]">
            <div className="border-b border-border pb-4">
              <p className="text-xs font-medium text-gold uppercase">
                Display — Rozha One
              </p>
              <p className="mt-1 font-display text-3xl text-maroon sm:text-4xl">
                Meenakari Jhumke
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-gold uppercase">
                Body — Mukta (400 / 500 / 600 / 700)
              </p>
              <p className="mt-1 text-base leading-relaxed text-ink">
                Har design ke saath wajan, purity (22K / 18K), HUID code aur
                availability saaf dikhaye jaate hain. Keemat poochne par (on request).
              </p>
              <p className="mt-2 text-sm text-ink-muted tabular-nums">
                Tabular numerals: 2.40 g · 7.65 g · 18.20 g · DEMO04
              </p>
            </div>
          </div>
        </section>

        {/* Controls & touch targets */}
        <section aria-labelledby="controls-heading" className="mt-10">
          <h2 id="controls-heading" className="font-display text-2xl text-ink">
            Buttons & Touch Targets (44px+)
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-gold/25 bg-surface p-5 shadow-[var(--shadow-tray)]">
            <button
              type="button"
              className="min-h-11 rounded-xl bg-maroon px-5 text-sm font-semibold text-ivory hover:bg-maroon-soft"
            >
              {copy.whatsapp.buttonLabel}
            </button>
            <button
              type="button"
              className="min-h-11 rounded-xl border border-gold/55 bg-ivory px-5 text-sm font-semibold text-maroon hover:bg-ivory-muted"
            >
              {copy.grid.shareLabel}
            </button>
            <span className="inline-flex min-h-8 items-center rounded-full border border-gold/40 bg-ivory px-3 text-xs font-medium text-maroon">
              {copy.grid.available}
            </span>
            <span className="inline-flex min-h-8 items-center rounded-full bg-plum px-3 text-xs font-medium text-ivory">
              {copy.grid.soldOut}
            </span>
            <Link
              href="/s/sona-jewellers"
              className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-maroon underline decoration-gold underline-offset-4"
            >
              {copy.home.primaryCta}
            </Link>
          </div>
        </section>

        {/* Dark zoom viewer bar preview */}
        <section aria-labelledby="plum-heading" className="mt-10">
          <h2 id="plum-heading" className="font-display text-2xl text-ink">
            Zoom Viewer Surface (Plum #1C0B12)
          </h2>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/30 bg-plum p-5 text-ivory shadow-[var(--shadow-tray)]">
            <div>
              <p className="font-display text-xl">{copy.zoom.dialogAria}</p>
              <p className="text-sm text-ivory/80">{copy.zoom.hint}</p>
            </div>
            <button
              type="button"
              className="min-h-11 min-w-11 rounded-md border border-ivory/35 bg-plum-soft px-4 text-sm font-medium text-ivory hover:bg-maroon/70"
            >
              {copy.zoom.close}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
