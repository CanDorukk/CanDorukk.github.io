import type { Product } from "./types";

/**
 * Satılık / kiralık ilanlar. Müşterinin şu anda yayında ilanı yok (Faz 4B); liste boşken ana sayfa
 * ilan bölümü gizlenir, katalogda "ilan yok" mesajı görünür, ilan sayfası ve sitemap girdisi
 * üretilmez. İlan eklendiğinde bu bölümler kendiliğinden görünür.
 *
 * Yeni ilan şablonu (alanlar: src/data/types.ts → Product; görsel: src/data/images.ts):
 *
 * {
 *   slug: "reach-stacker-drg450",          // küçük harf, ASCII, tire
 *   name: "Reach Stacker",
 *   model: "Kalmar DRG450",
 *   categorySlug: "reach-stacker",         // src/data/categories.ts
 *   year: 2015,                            // bilinmiyorsa alanı silin
 *   hours: 18000,
 *   capacityTons: 45,
 *   sale: "available",                     // "available" | "reserved" | "sold" | null
 *   rent: null,                            // "available" | "rented" | null
 *   condition: "used",                     // "new" | "used" | "refurbished" | "needs-revision"
 *   images: [{ image: images.ornekGorsel, alt: "Reach stacker – önden görünüm" }],
 *   specs: [{ label: "Motor", value: "Dizel" }],
 *   isSample: false,
 *   published: true,
 * },
 */
export const products: Product[] = [];
