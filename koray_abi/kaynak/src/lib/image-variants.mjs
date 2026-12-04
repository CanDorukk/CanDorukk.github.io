// Görsel varyant sözleşmesi: hem build betiği (Node) hem next/image loader'ı kullanır.
export const IMAGE_WIDTHS = [256, 384, 640, 828, 1080, 1280, 1600, 1920];
export const QUALITY = 74;

/** "/images/placeholder/depo.jpg", 640 → "images-placeholder-depo-640.webp" */
export function variantName(src, width) {
  return `${src
    .replace(/^\//, "")
    .replace(/\.[a-z]+$/i, "")
    .replace(/\//g, "-")}-${width}.webp`;
}
