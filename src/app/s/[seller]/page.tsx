import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import ProductGrid from "@/components/ProductGrid";
import { copy } from "@/lib/copy";
import {
  getSampleProductPhotos,
  getSampleSellerBySlug,
  sampleProducts,
  sampleSeller,
} from "@/data/sample";

export function generateStaticParams() {
  return [{ seller: sampleSeller.slug }, { seller: "demo" }];
}

type PageProps = {
  params: Promise<{ seller: string }>;
};

export default async function SellerCataloguePage({ params }: PageProps) {
  const { seller: sellerSlug } = await params;
  const seller = getSampleSellerBySlug(sellerSlug);

  if (!seller) {
    notFound();
  }

  const items = sampleProducts
    .filter((product) => product.seller_id === seller.id)
    .map((product) => ({
      product,
      previewSrc: getSampleProductPhotos(product)[0]?.previewSrc ?? "",
    }));

  return (
    <div className="flex min-h-dvh flex-col bg-ivory">
      <SiteHeader title={seller.shop_name} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
        <div className="mb-6 rounded-xl border border-gold/30 bg-surface p-4 shadow-[var(--shadow-tray)] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-2xl text-maroon sm:text-3xl">
                {seller.shop_name}
              </h1>
              <p className="mt-0.5 text-sm text-ink-muted">
                {copy.seller.sampleShopNote}
              </p>
            </div>
            <span className="rounded-full border border-gold/40 bg-ivory px-3 py-1 text-xs font-medium text-maroon tabular-nums">
              {copy.grid.count(items.length)}
            </span>
          </div>
        </div>

        <ProductGrid sellerSlug={sellerSlug} items={items} />
      </main>
    </div>
  );
}
