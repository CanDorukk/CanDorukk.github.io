import { site } from "./site";
import { images } from "./images";

// Ana sayfa metinleri. Bileşenlerde metin tutulmaz.
export const home = {
  seoTitle: "Kalmar Makineleri Satış, Kiralama ve Teknik Servis",
  hero: {
    image: images.hero,
    imageAlt: "Liman sahasında konteyner elleçleme makinesi",
    eyebrow: "Kalmar Makineleri · Satış · Kiralama · Servis",
    titleLine1: "Kalmar makinelerinde",
    titleLine2: "tamir, revizyon ve satış",
    text: "Dolu ve boş konteyner makineleri, reach stacker ve ağır tonaj forkliftler için satış, kiralama, teknik servis ve komple revizyon hizmetleri.",
    searchPlaceholder: "Model, kategori veya makine adı…",
    searchButton: "Ara",
  },
  services: { badge: "Öne çıkan hizmet", cardCta: "Detaylı bilgi →" },
  categories: {
    title: "Konteyner elleçleme makineleri",
    link: "Tüm kategoriler →",
    badge: "Öne çıkan",
    /** Kategoride ilan varsa "<sayı> ilan →", yoksa cardCta gösterilir. */
    countSuffix: "ilan →",
    cardCta: "Makineleri gör →",
  },
  videos: {
    title: "Atölyemizden ve sahadan",
    text: "Saha ve Makine Görüntüleri",
  },
  listings: {
    title: "Satılık ve kiralık makineler",
    link: "Kataloğa git →",
  },
  about: {
    image: images.about,
    title: "Kalmar makinelerinde uzmanlaşmış ekip",
    text: `${site.brand.full}, Kalmar marka konteyner elleçleme makinelerinin satışı, kiralanması, tamiri ve revizyonu üzerine çalışır.`,
    cta: "Hakkımızda →",
  },
} as const;
