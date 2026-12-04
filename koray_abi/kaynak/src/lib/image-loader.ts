import { withBase } from "./base-path";
import { IMAGE_WIDTHS, variantName } from "./image-variants.mjs";

/**
 * next/image özel loader'ı (statik export): build öncesi üretilen WebP varyantına yönlendirir.
 * public/images dışındaki dosyalar olduğu gibi döner.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (!src.startsWith("/images/") || !/\.(jpe?g|png)$/i.test(src)) return withBase(src);
  const w = IMAGE_WIDTHS.find((x) => x >= width) ?? 1920;
  return withBase(`/_img/${variantName(src, w)}`);
}

/** Lightbox gibi tam boy gösterimler için en büyük varyant. */
export const largeImage = (src: string) => imageLoader({ src, width: 1920 });
