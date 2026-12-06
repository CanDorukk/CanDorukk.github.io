import { site } from "./site";

/**
 * Arama motoru başlık ve açıklamaları (title / meta description). Sayfadaki görünen metinlerden
 * ayrıdır; yalnızca sitede zaten yazan hizmet ve kapsamları içerir. "Yetkili servis/bayi" gibi
 * doğrulanmamış ifadeler kullanılmaz. Başlıklara şablonla " | <firma adı>" eklenir.
 */
export const seo = {
  home: {
    title: "Kalmar Makineleri Satış, Kiralama ve Teknik Servis – Mersin",
    description:
      "Mersin'de Kalmar konteyner elleçleme makineleri için satış, kiralama, teknik servis, tamir, revizyon ve yedek parça: reach stacker, konteyner istifleyici, ağır tonaj forklift.",
  },
  about: {
    title: "Hakkımızda",
    description:
      "KG İş ve İstif Makineleri: Mersin'de liman, terminal ve lojistik sahalarında kullanılan Kalmar makineleri için satış, kiralama, teknik servis, tamir ve revizyon.",
  },
  catalog: {
    title: "Kalmar Makineleri ve Ekipmanlar",
    description:
      "Kalmar dolu ve boş konteyner makineleri, reach stacker, asansörlü konteyner istifleyici, ağır tonaj forklift ve terminal traktörleri: satış ve kiralama talepleri.",
  },
  gallery: {
    title: "Galeri ve Videolar",
    description:
      "Sahadan ve atölyeden fotoğraf ve videolar: Kalmar reach stacker, spreader ve forklift üzerinde teknik servis, söküm ve montaj çalışmaları.",
  },
  contact: {
    title: "İletişim ve Teklif",
    description: `Kalmar makineleri için satış, kiralama, servis ve yedek parça talebi: ${site.phone}, ${site.email}. Akdeniz / Mersin.`,
  },
  categories: {
    "dolu-konteyner-makineleri": {
      title: "Kalmar Dolu Konteyner Makineleri",
      description:
        "Dolu konteynerlerin istiflenmesi ve saha içi taşınması için Kalmar makineleri: satış, kiralama, teknik servis, revizyon ve yedek parça. Mersin.",
    },
    "bos-konteyner-makineleri": {
      title: "Kalmar Boş Konteyner Makineleri",
      description:
        "Boş konteyner sahaları için Kalmar istif makineleri: satış, kiralama, teknik servis, revizyon ve yedek parça desteği. Mersin.",
    },
    "reach-stacker": {
      title: "Kalmar Reach Stacker – Satış, Kiralama, Servis",
      description:
        "Kalmar reach stacker satış, kiralama, teknik servis, revizyon ve yedek parça. Çok sıralı konteyner istifleme ve esnek saha kullanımı için. Mersin.",
    },
    "asansorlu-konteyner-istifleyiciler": {
      title: "Kalmar Asansörlü Konteyner İstifleyiciler",
      description:
        "Kalmar asansörlü (direkli) konteyner istifleyiciler için satış, kiralama, teknik servis, revizyon ve yedek parça desteği. Mersin.",
    },
    "agir-tonaj-forkliftler": {
      title: "Kalmar Ağır Tonaj Forkliftler",
      description:
        "Ağır yük, çelik ve proje kargosu için Kalmar ağır tonaj forkliftler: satış, kiralama, teknik servis, revizyon ve yedek parça. Mersin.",
    },
    "terminal-traktorleri": {
      title: "Kalmar Terminal Traktörleri",
      description:
        "Terminal içi römork ve konteyner transferi için Kalmar terminal traktörleri: satış, kiralama, teknik servis, revizyon ve yedek parça. Mersin.",
    },
    "ikinci-el-ekipmanlar": {
      title: "İkinci El Kalmar Makineleri",
      description:
        "Kontrolden geçmiş ikinci el ve revizyonlu Kalmar makineleri: reach stacker, konteyner istifleyici ve forklift için satış ve kiralama talepleri. Mersin.",
    },
  } as Record<string, { title: string; description: string }>,
  services: {
    "teknik-servis": {
      title: "Kalmar Teknik Servis ve Tamir – Mersin",
      description:
        "Kalmar reach stacker, konteyner istifleyici ve forkliftlerde arıza tespiti, periyodik bakım, motor, şanzıman, hidrolik ve elektrik onarımı; sahada veya atölyede.",
    },
    revizyon: {
      title: "Kalmar Makine Revizyonu – Mersin",
      description:
        "Kalmar makinelerinde komple revizyon: söküm, mekanik ve hidrolik revizyon, kaynak, kumlama, boya, kabin yenileme, test ve teslim.",
    },
    satis: {
      title: "Kalmar Makine Satışı – Mersin",
      description:
        "İkinci el ve revizyonlu Kalmar makine satışı: makine seçimi, ekspertiz, nakliye ve devreye alma desteği. Reach stacker, konteyner istifleyici, forklift.",
    },
    kiralama: {
      title: "Kalmar Makine Kiralama – Mersin",
      description:
        "Kalmar reach stacker, konteyner istifleyici ve forklift kiralama: kısa ve uzun dönem, bakım dahil seçenekler, arıza durumunda yedek makine.",
    },
    "yedek-parca": {
      title: "Kalmar Yedek Parça – Mersin",
      description:
        "Kalmar makineleri için model ve seri numarasına göre yedek parça tespiti; orijinal ve muadil parça tedariki, sahaya veya atölyeye gönderim.",
    },
  } as Record<string, { title: string; description: string }>,
} as const;
