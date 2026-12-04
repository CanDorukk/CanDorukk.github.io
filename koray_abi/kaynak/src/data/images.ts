import type { ImageAsset } from "./types";

/**
 * Görsel kataloğu. Geçici görseller Demo 4'te kullanılan Unsplash fotoğraflarıdır
 * (Unsplash License; bkz. public/images/placeholder/LICENSE.md). Gerçek görsel geldiğinde
 * dosyayı public/images altına koyup yalnızca bu dosyadaki ilgili kaydı güncelleyin.
 */
const ph = (name: string, width = 1600, height = 1067): ImageAsset => ({
  src: `/images/placeholder/${name}.jpg`,
  width,
  height,
  placeholder: true,
  license: "Unsplash",
});

// hero.jpg ve kurumsal.jpg Demo 4'e gömülü görsellerdir; kaynak/lisans bilinmediği için yayından önce
// gerçek görselle değiştirilmeleri veya kullanım izninin teyit edilmesi gerekir (zorunlu).
export const images = {
  hero: { src: "/images/hero.jpg", width: 2000, height: 1333, placeholder: true },
  about: { src: "/images/kurumsal.jpg", width: 1200, height: 800, placeholder: true },
  reachStacker: ph("reach-stacker"),
  konteynerSahasi: ph("konteyner-sahasi"),
  agirForklift: ph("agir-forklift"),
  forklift: ph("forklift"),
  depo: ph("depo", 1600, 2133),
  terminalTraktoru: ph("terminal-traktoru"),
  kaynakAtolye: ph("kaynak-atolye"),
  konteyner: ph("konteyner"),
  limanHavadan: ph("liman-havadan"),
} satisfies Record<string, ImageAsset>;
