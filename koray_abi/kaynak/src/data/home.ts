import { site } from "./site";
import { images } from "./images";

// Ana sayfa metinleri. Bileşenlerde metin tutulmaz.
export const home = {
  hero: {
    image: images.hero,
    imageAlt: "Sahada Kalmar reach stacker spreader'ı üzerinde teknik çalışma",
    eyebrow: "Kalmar ve Farklı Markalar · Satış · Kiralama · Servis",
    titleLine1: "Kalmar ve iş makinelerinde",
    titleLine2: "satış, kiralama ve tamir",
    text: "Mersin merkezli; reach stacker, dolu ve boş konteyner makineleri ve ağır tonaj forkliftler için satış, kiralama, teknik servis ve revizyon. Türkiye geneli ve Kıbrıs'tan gelen talepler değerlendirilir.",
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
    title: "Satılık makineler",
    link: "Kataloğa git →",
  },
  about: {
    image: images.about,
    title: "Kalmar makinelerinde uzmanlaşmış ekip",
    text: `${site.brand.full}, Mersin merkezli olarak Kalmar başta olmak üzere farklı markalardaki konteyner elleçleme ve istif makinelerinin satışı, kiralanması, tamiri ve revizyonu üzerine çalışır.`,
    cta: "Hakkımızda →",
  },
} as const;
