import type { Photo, Product, Seller } from "../lib/types";

const sampleSellerId = "sample-seller";

export const sampleSeller: Seller = {
  id: sampleSellerId,
  owner_id: "sample-owner",
  slug: "sona-jewellers",
  shop_name: "Sona Heritage Jewellers",
  whatsapp: "919876543210",
};

// Fictional catalogue entries with dummy HUIDs.
export const sampleProducts: Product[] = [
  {
    id: "sample-01",
    seller_id: sampleSellerId,
    code: "G001",
    name: "Phool Studs",
    category: "Earrings",
    weight_g: 2.4,
    purity: "22K",
    huid: "DEMO01",
    available: true,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "sample-02",
    seller_id: sampleSellerId,
    code: "G002",
    name: "Meenakari Jhumke",
    category: "Earrings",
    weight_g: 7.65,
    purity: "22K",
    huid: "DEMO02",
    available: true,
    created_at: "2026-01-02T00:00:00Z",
  },
  {
    id: "sample-03",
    seller_id: sampleSellerId,
    code: "G003",
    name: "Patli Chain",
    category: "Chains",
    weight_g: 4.15,
    purity: "18K",
    huid: "DEMO03",
    available: true,
    created_at: "2026-01-03T00:00:00Z",
  },
  {
    id: "sample-04",
    seller_id: sampleSellerId,
    code: "G004",
    name: "Mogra Haar",
    category: "Necklaces",
    weight_g: 18.2,
    purity: "22K",
    huid: "DEMO04",
    available: false,
    created_at: "2026-01-04T00:00:00Z",
  },
  {
    id: "sample-05",
    seller_id: sampleSellerId,
    code: "G005",
    name: "Bel Design Kada",
    category: "Bangles",
    weight_g: 11.35,
    purity: "22K",
    huid: "DEMO05",
    available: true,
    created_at: "2026-01-05T00:00:00Z",
  },
  {
    id: "sample-06",
    seller_id: sampleSellerId,
    code: "G006",
    name: "Gulabi Nag Angoothi",
    category: "Rings",
    weight_g: 3.1,
    purity: "18K",
    huid: "DEMO06",
    available: false,
    created_at: "2026-01-06T00:00:00Z",
  },
  {
    id: "sample-07",
    seller_id: sampleSellerId,
    code: "G007",
    name: "Chand Pendant",
    category: "Pendants",
    weight_g: 2.85,
    purity: "18K",
    huid: "DEMO07",
    available: true,
    created_at: "2026-01-07T00:00:00Z",
  },
  {
    id: "sample-08",
    seller_id: sampleSellerId,
    code: "G008",
    name: "Kaale Moti Mangalsutra",
    category: "Mangalsutras",
    weight_g: 8.75,
    purity: "22K",
    huid: "DEMO08",
    available: true,
    created_at: "2026-01-08T00:00:00Z",
  },
];

export const samplePhotos: Photo[] = sampleProducts.flatMap((product) => [
  {
    id: `${product.id}-p1`,
    product_id: product.id,
    path: `/sample/${product.code.toLowerCase()}-1-full.svg`,
    width: 1200,
    height: 1200,
    sort: 1,
  },
  {
    id: `${product.id}-p2`,
    product_id: product.id,
    path: `/sample/${product.code.toLowerCase()}-2-full.svg`,
    width: 1200,
    height: 1200,
    sort: 2,
  },
  {
    id: `${product.id}-p3`,
    product_id: product.id,
    path: `/sample/${product.code.toLowerCase()}-3-full.svg`,
    width: 1200,
    height: 1200,
    sort: 3,
  },
]);

export type ResolvedPhoto = {
  previewSrc: string;
  fullSrc: string;
  alt: string;
  width: number;
  height: number;
};

const angleLabels = ["saamne se", "close-up detail", "hallmark view"] as const;

export function getSampleSellerBySlug(slug: string): Seller | null {
  if (slug === sampleSeller.slug || slug === "demo") {
    return sampleSeller;
  }
  return null;
}

export function getSampleProductByCode(code: string): Product | null {
  const normalized = code.trim().toLowerCase();
  return (
    sampleProducts.find((item) => item.code.toLowerCase() === normalized) ?? null
  );
}

export function getSampleProductPhotos(product: Product): ResolvedPhoto[] {
  const slug = product.code.toLowerCase();
  return angleLabels.map((angle, idx) => ({
    previewSrc: `/sample/${slug}-${idx + 1}-preview.svg`,
    fullSrc: `/sample/${slug}-${idx + 1}-full.svg`,
    alt: `${product.name} (${product.purity}, ${product.weight_g.toFixed(2)} g) — ${angle}`,
    width: 1200,
    height: 1200,
  }));
}

export function getSampleCategories(): string[] {
  return Array.from(new Set(sampleProducts.map((p) => p.category)));
}
