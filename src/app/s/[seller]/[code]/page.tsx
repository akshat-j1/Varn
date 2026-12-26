import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import SiteHeader from "@/components/SiteHeader";
import TiltPhotoFrame from "@/components/TiltPhotoFrame";
import WhatsAppButton from "@/components/WhatsAppButton";
import { copy } from "@/lib/copy";
import {
  getSampleProductByCode,
  getSampleProductPhotos,
  getSampleSellerBySlug,
  sampleProducts,
  sampleSeller,
} from "@/data/sample";

export function generateStaticParams() {
  return [sampleSeller.slug, "demo"].flatMap((seller) =>
    sampleProducts.map((product) => ({
      seller,
      code: product.code,
    })),
  );
}

type PageProps = {
  params: Promise<{ seller: string; code: string }>;
};

export default async function ProductDetailPage({ params }: PageProps) {
  const { seller: sellerSlug, code } = await params;
  const seller = getSampleSellerBySlug(sellerSlug);
  const product = getSampleProductByCode(code);

  if (!seller || !product || product.seller_id !== seller.id) {
    notFound();
  }

  const photos = getSampleProductPhotos(product);
  const related = sampleProducts
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  const facts = [
    { label: copy.detail.codeLabel, value: product.code },
    { label: copy.detail.categoryLabel, value: product.category },
    { label: copy.detail.weightLabel, value: copy.detail.weightValue(product.weight_g) },
    { label: copy.detail.purityLabel, value: product.purity },
    { label: copy.detail.huidLabel, value: product.huid },
    {
      label: copy.detail.availabilityLabel,
      value: product.available ? copy.detail.available : copy.detail.soldOut,
    },
    { label: copy.detail.priceLabel, value: copy.detail.priceValue },
  ];

  return (
    <div className="flex min-h-dvh flex-col bg-ivory">
      <SiteHeader
        title={seller.shop_name}
        backHref={`/s/${encodeURIComponent(sellerSlug)}`}
        backLabel={copy.nav.backToCatalogue}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-10">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-start md:gap-10">
          {/* Prompt 5 + Prompt 7: Gallery inside subtle drag-tilt frame with NO overlay on photos */}
          <TiltPhotoFrame layoutId={`product-photo-${product.code}`}>
            <Gallery photos={photos} />
          </TiltPhotoFrame>

          <div className="flex flex-col gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded border border-gold/40 bg-surface px-2 py-0.5 text-xs font-semibold text-ink-muted tabular-nums">
                  {product.code}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                    product.available
                      ? "border-gold/40 bg-ivory text-maroon"
                      : "border-ink/20 bg-plum text-ivory"
                  }`}
                >
                  {product.available ? copy.detail.available : copy.detail.soldOut}
                </span>
              </div>

              <h1 className="mt-2 font-display text-3xl leading-tight text-maroon sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-1 text-base font-medium text-ink-muted tabular-nums">
                {product.purity} · {copy.detail.weightValue(product.weight_g)}
              </p>
            </div>

            {/* Prompt 6: WhatsApp enquiry button */}
            <WhatsAppButton
              phone={seller.whatsapp}
              productName={product.name}
              productCode={product.code}
              available={product.available}
              fallbackPath={`/s/${encodeURIComponent(sellerSlug)}/${encodeURIComponent(product.code)}`}
            />

            {/* Prompt 6: Product facts */}
            <section
              aria-labelledby="facts-heading"
              className="rounded-xl border border-gold/30 bg-surface p-4 shadow-[var(--shadow-tray)] sm:p-5"
            >
              <h2
                id="facts-heading"
                className="font-display text-xl text-ink"
              >
                {copy.detail.factsHeading}
              </h2>
              <dl className="mt-3 divide-y divide-border/80">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                  >
                    <dt className="text-ink-muted">{fact.label}</dt>
                    <dd className="text-right font-semibold text-ink tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        {/* Related designs */}
        <section aria-labelledby="more-heading" className="mt-12 border-t border-gold/30 pt-8">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="more-heading" className="font-display text-2xl text-ink">
              {copy.detail.moreDesigns}
            </h2>
            <Link
              href={`/s/${encodeURIComponent(sellerSlug)}`}
              className="inline-flex min-h-11 items-center text-sm font-medium text-maroon underline decoration-gold underline-offset-4"
            >
              {copy.nav.backToCatalogue}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {related.map((item) => {
              const thumb = getSampleProductPhotos(item)[0]?.previewSrc ?? "";
              return (
                <Link
                  key={item.id}
                  href={`/s/${encodeURIComponent(sellerSlug)}/${encodeURIComponent(item.code)}`}
                  className="overflow-hidden rounded-xl border border-gold/25 bg-surface shadow-[var(--shadow-tray)] transition-shadow hover:shadow-[var(--shadow-tray-lift)]"
                >
                  <div className="aspect-square w-full bg-ivory-muted/45">
                    {/* eslint-disable-next-line @next/next/no-img-element -- Keep photo exact and unfiltered. */}
                    <img
                      src={thumb}
                      alt={item.name}
                      width={1200}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                      className="jewellery-photo h-full w-full object-contain"
                    />
                  </div>
                  <div className="border-t border-border/80 p-2.5">
                    <p className="truncate font-display text-base text-ink">
                      {item.name}
                    </p>
                    <p className="text-xs text-ink-muted tabular-nums">
                      {item.purity} · {copy.detail.weightValue(item.weight_g)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
