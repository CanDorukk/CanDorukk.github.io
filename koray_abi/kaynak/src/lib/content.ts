import { products } from "@/data/products";
import { optionalSections, type OptionalSection } from "@/data/settings";
import type { Product, Service, Video } from "@/data/types";
import { env } from "./env";

/**
 * İsteğe bağlı bölüm görünürlüğü. `isReal`: içerik müşteri tarafından sağlanmış/teyit edilmiş mi.
 * Yayın build'inde geçici içerik hiçbir zaman gösterilmez.
 */
export function showSection(
  key: OptionalSection,
  isReal: boolean,
  release: boolean = env.isRelease,
): boolean {
  if (!optionalSections[key]) return false;
  return isReal || !release;
}

/** Sitede listelenen ilanlar. Yayın build'inde örnek ilanlar (isSample) hiçbir yerde üretilmez. */
export const visibleProducts = (release: boolean = env.isRelease): Product[] =>
  products.filter((p) => p.published && !(release && p.isSample));

export const hasRealBeforeAfter = (s: Service) =>
  !!s.beforeAfter?.length &&
  s.beforeAfter.every((b) => b.before && b.after && !b.before.placeholder && !b.after.placeholder);

export const showCaption = (v: Video, release: boolean = env.isRelease) =>
  showSection("videoCaptions", !v.placeholderText, release);
