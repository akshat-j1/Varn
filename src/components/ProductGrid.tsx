"use client";

import { useEffect, useMemo, useState } from "react";
import { copy } from "@/lib/copy";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

export type ProductGridItem = {
  product: Product;
  previewSrc: string;
};

type ProductGridProps = {
  sellerSlug: string;
  items: readonly ProductGridItem[];
};

export default function ProductGrid({ sellerSlug, items }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const key = `varn:scroll:${sellerSlug}`;
    try {
      const saved = sessionStorage.getItem(key);
      if (!saved) return;
      const y = Number.parseFloat(saved);
      if (Number.isFinite(y) && y > 0) {
        sessionStorage.removeItem(key);
        requestAnimationFrame(() => {
          window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
        });
      }
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }, [sellerSlug]);

  const categories = useMemo(
    () => Array.from(new Set(items.map((entry) => entry.product.category))),
    [items],
  );

  const filteredItems = useMemo(() => {
    if (selectedCategory === "all") return items;
    return items.filter((entry) => entry.product.category === selectedCategory);
  }, [items, selectedCategory]);

  async function handleShare() {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: copy.brand.name, url: shareUrl });
        return;
      }
      if (navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // User dismissed share dialog or clipboard permission unavailable.
    }
  }

  return (
    <section aria-label={copy.grid.heading} className="w-full">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-ink sm:text-3xl">
            {copy.grid.heading}
          </h2>
          <p className="text-sm text-ink-muted tabular-nums">
            {copy.grid.count(filteredItems.length)}
          </p>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-gold/50 bg-surface px-3.5 text-sm font-medium text-maroon transition-colors hover:bg-ivory-muted"
        >
          <span aria-hidden="true">↗</span>
          <span>{copied ? copy.grid.shareCopied : copy.grid.shareLabel}</span>
        </button>
      </div>

      {categories.length > 0 && (
        <div
          role="tablist"
          aria-label={copy.grid.filterAria}
          className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:px-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${
              selectedCategory === "all"
                ? "border-maroon bg-maroon text-ivory"
                : "border-gold/35 bg-surface text-ink hover:bg-ivory-muted"
            }`}
          >
            {copy.grid.allCategories}
          </button>

          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${
                  active
                    ? "border-maroon bg-maroon text-ivory"
                    : "border-gold/35 bg-surface text-ink hover:bg-ivory-muted"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-xl border border-gold/30 bg-surface p-8 text-center shadow-[var(--shadow-tray)]">
          <h3 className="font-display text-xl text-ink">{copy.empty.catalogueTitle}</h3>
          <p className="mt-2 text-sm text-ink-muted">{copy.empty.catalogueBody}</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-xl border border-gold/30 bg-surface p-8 text-center shadow-[var(--shadow-tray)]">
          <h3 className="font-display text-xl text-ink">{copy.empty.categoryTitle}</h3>
          <p className="mt-2 text-sm text-ink-muted">{copy.empty.categoryBody}</p>
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-maroon px-5 text-sm font-medium text-ivory hover:bg-maroon-soft"
          >
            {copy.empty.resetFilter}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filteredItems.map((entry, idx) => (
            <ProductCard
              key={entry.product.id}
              sellerSlug={sellerSlug}
              product={entry.product}
              previewSrc={entry.previewSrc}
              priority={idx < 4}
            />
          ))}
        </div>
      )}
    </section>
  );
}
