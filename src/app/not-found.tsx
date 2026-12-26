import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { copy } from "@/lib/copy";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-ivory">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 py-12 text-center">
        <div className="w-full rounded-2xl border border-gold/35 bg-surface p-8 shadow-[var(--shadow-tray)]">
          <h1 className="font-display text-3xl text-maroon">
            {copy.empty.notFoundTitle}
          </h1>
          <p className="mt-2 text-sm text-ink-muted">{copy.empty.notFoundBody}</p>
          <Link
            href="/s/sona-jewellers"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-maroon px-5 text-sm font-semibold text-ivory hover:bg-maroon-soft"
          >
            {copy.home.primaryCta}
          </Link>
        </div>
      </main>
    </div>
  );
}
