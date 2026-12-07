import { categories } from "@/data/categories";
import { videos } from "@/data/videos";
import { visibleProducts } from "./content";
import type { MachineCondition, Product, VideoPlacement } from "@/data/types";

/** Sitede gösterilen ilanlar (yayın build'inde örnek ilanlar hariç; bkz. lib/content.ts). */
export const publishedProducts = (): Product[] => visibleProducts();

/** Ürün bu kategoride listeleniyor mu (ana kategori veya ek kategoriler). */
export const inCategory = (p: Pick<Product, "categorySlug" | "extraCategorySlugs">, slug: string) =>
  p.categorySlug === slug || !!p.extraCategorySlugs?.includes(slug);

export const categoryName = (slug: string): string =>
  categories.find((c) => c.slug === slug)?.name ?? "";

export const categoriesWithCount = () =>
  categories.map((c) => ({
    ...c,
    count: publishedProducts().filter((p) => inCategory(p, c.slug)).length,
  }));

/** Ana sayfa ilanları: önce öne çıkanlar, yetmezse diğer ilanlar (veri sırasıyla). */
export const featuredProducts = (limit = 4) => {
  const all = publishedProducts();
  return [...all.filter((p) => p.featured), ...all.filter((p) => !p.featured)].slice(0, limit);
};

export const videosFor = (placement: VideoPlacement) =>
  videos.filter((v) => v.placements.includes(placement));

/** Demo 4/6 etiketleri: "Satılık / Kiralık", "Satılık", "Kiralık" … */
export function availabilityLabel(p: Pick<Product, "sale" | "rent">): string {
  const parts: string[] = [];
  if (p.sale === "available" || p.sale === "reserved") parts.push("Satılık");
  if (p.rent === "available") parts.push("Kiralık");
  if (parts.length) return parts.join(" / ");
  if (p.sale === "sold") return "Satıldı";
  if (p.rent === "rented") return "Kirada";
  return "Bilgi için arayın";
}

export const conditionLabels: Record<MachineCondition, string> = {
  new: "Sıfır",
  used: "İkinci el",
  refurbished: "Revizyonlu",
  "needs-revision": "Revizyon gerektirir",
};

const nf = new Intl.NumberFormat("tr-TR");
export const formatHours = (h?: number) => (h == null ? "—" : `${nf.format(h)} s`);
export const formatCapacity = (t?: number) => (t == null ? "—" : `${nf.format(t)} t`);

/** Benzer makineler (Demo 4/6 kuralı): aynı kategori veya öne çıkan kategoriler, veri sırasıyla, en fazla 3. */
export function relatedProducts(p: Product, limit = 3): Product[] {
  const featured = new Set(categories.filter((c) => c.featured).map((c) => c.slug));
  return publishedProducts()
    .filter(
      (x) => x.slug !== p.slug && (inCategory(x, p.categorySlug) || featured.has(x.categorySlug)),
    )
    .slice(0, limit);
}
