/**
 * İsteğe bağlı bölümler — merkezi ayar.
 *
 * false: bölüm her zaman gizli.
 * true : bölüm gerçek içerik varsa gösterilir. Gerçek içerik yoksa yalnızca önizleme
 *        build'inde (npm run build) Demo 6 yer tutucusuyla görünür; yayın build'inde
 *        (npm run build:release) otomatik gizlenir ve yayını engellemez.
 */
export const optionalSections = {
  /** Revizyon sayfası "Öncesi ve sonrası" (görseller: src/data/services.ts → beforeAfter) */
  beforeAfter: true,
  /** Hizmet sayfalarındaki "Hizmet kapsamı" metinleri (src/data/services.ts → body) */
  serviceDetails: true,
  /** Hizmet sayfası videoları (src/data/videos.ts → placements: "service:<slug>") */
  serviceVideos: true,
  /** Ana sayfa video şeridi */
  homeVideos: true,
  /** Galeri sayfası videoları */
  galleryVideos: true,
  /** Galeri sayfası fotoğrafları (src/data/gallery.ts) */
  galleryImages: true,
  /** Video başlık ve açıklamaları (src/data/videos.ts → placeholderText) */
  videoCaptions: true,
} as const;

export type OptionalSection = keyof typeof optionalSections;
