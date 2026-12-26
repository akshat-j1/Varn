import SiteHeader from "@/components/SiteHeader";
import { copy } from "@/lib/copy";

export default function SellerUploadPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-ivory">
      <SiteHeader backHref="/" backLabel={copy.nav.home} />
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 py-12">
        <div className="rounded-2xl border border-gold/35 bg-surface p-6 text-center shadow-[var(--shadow-tray)] sm:p-8">
          <h1 className="font-display text-3xl text-maroon">
            {copy.seller.uploadTitle}
          </h1>
          <p className="mt-2 text-sm text-ink-muted">{copy.seller.uploadBody}</p>
        </div>
      </main>
    </div>
  );
}
