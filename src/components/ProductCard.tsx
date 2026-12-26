"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { copy } from "@/lib/copy";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  sellerSlug: string;
  product: Product;
  previewSrc: string;
  priority?: boolean;
};

export default function ProductCard({
  sellerSlug,
  product,
  previewSrc,
  priority = false,
}: ProductCardProps) {
  const href = `/s/${encodeURIComponent(sellerSlug)}/${encodeURIComponent(product.code)}`;

  function saveScrollPosition() {
    try {
      sessionStorage.setItem(
        `varn:scroll:${sellerSlug}`,
        String(window.scrollY),
      );
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gold/25 bg-surface shadow-[var(--shadow-tray)] transition-shadow hover:shadow-[var(--shadow-tray-lift)]">
      <Link
        href={href}
        onClick={saveScrollPosition}
        aria-label={copy.grid.viewDesign(product.name)}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-ivory-muted/45">
          <motion.div
            layoutId={`product-photo-${product.code}`}
            className="h-full w-full"
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Keep product photo exact and unfiltered. */}
            <img
              src={previewSrc}
              alt={`${product.name} (${product.purity}, ${product.weight_g.toFixed(2)} g)`}
              width={1200}
              height={1200}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              className="jewellery-photo h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </motion.div>

          <span
            className={`absolute top-2 left-2 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-tight ${
              product.available
                ? "border-gold/40 bg-ivory/95 text-maroon"
                : "border-ink/20 bg-plum/90 text-ivory"
            }`}
          >
            {product.available ? copy.grid.available : copy.grid.soldOut}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-1.5 border-t border-border/80 p-3">
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-display text-base leading-snug text-ink sm:text-lg">
              {product.name}
            </h2>
            <span className="shrink-0 rounded border border-gold/35 bg-ivory px-1.5 py-0.5 text-[11px] font-semibold text-ink-muted tabular-nums">
              {product.code}
            </span>
          </div>

          <p className="text-xs font-medium text-ink-muted tabular-nums sm:text-sm">
            {product.purity} · {copy.detail.weightValue(product.weight_g)}
          </p>

          <p className="mt-auto pt-1 text-xs font-semibold text-maroon">
            {copy.grid.priceOnRequest}
          </p>
        </div>
      </Link>
    </article>
  );
}
