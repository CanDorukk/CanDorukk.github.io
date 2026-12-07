import type { MachineCondition, Product } from "@/data/types";

/** Türkçe duyarlı, aksan/harf farkına toleranslı arama anahtarı ("KİRALIK" ~ "kiralik"). */
export function normalizeTr(s: string): string {
  return s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export type Deal = "all" | "sale" | "rent";

export interface CatalogFilter {
  q: string;
  category: string | null;
  deal: Deal;
  condition: MachineCondition | "all";
}

export const emptyFilter: CatalogFilter = { q: "", category: null, deal: "all", condition: "all" };

const conditions: MachineCondition[] = ["new", "used", "refurbished", "needs-revision"];

/** URL sorgu parametreleri → filtre (geçersiz değerler yok sayılır). */
export function parseFilter(search: string, category: string | null = null): CatalogFilter {
  const p = new URLSearchParams(search);
  const deal = p.get("islem");
  const cond = p.get("durum");
  return {
    q: (p.get("q") ?? "").slice(0, 80),
    category,
    deal: deal === "satilik" ? "sale" : deal === "kiralik" ? "rent" : "all",
    condition: conditions.includes(cond as MachineCondition) ? (cond as MachineCondition) : "all",
  };
}

export function filterToSearch(f: CatalogFilter): string {
  const p = new URLSearchParams();
  if (f.q.trim()) p.set("q", f.q.trim());
  if (f.deal !== "all") p.set("islem", f.deal === "sale" ? "satilik" : "kiralik");
  if (f.condition !== "all") p.set("durum", f.condition);
  const s = p.toString();
  return s ? `?${s}` : "";
}

export function filterProducts(
  products: Product[],
  f: CatalogFilter,
  categoryName: (slug: string) => string,
): Product[] {
  const q = normalizeTr(f.q);
  const terms = q ? q.split(" ") : [];
  return products.filter((p) => {
    if (f.category && p.categorySlug !== f.category && !p.extraCategorySlugs?.includes(f.category))
      return false;
    if (f.deal === "sale" && !(p.sale === "available" || p.sale === "reserved")) return false;
    if (f.deal === "rent" && p.rent !== "available") return false;
    if (f.condition !== "all" && p.condition !== f.condition) return false;
    if (!terms.length) return true;
    const hay = normalizeTr(`${p.name} ${p.model} ${categoryName(p.categorySlug)}`);
    return terms.every((t) => hay.includes(t));
  });
}
