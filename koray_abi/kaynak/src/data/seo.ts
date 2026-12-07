import { site } from "./site";

/**
 * Arama motoru başlık ve açıklamaları (title / meta description). Sayfadaki görünen metinlerden
 * ayrıdır; yalnızca sitede zaten yazan hizmet ve kapsamları içerir. "Yetkili servis/bayi" gibi
 * doğrulanmamış ifadeler kullanılmaz. Başlıklara şablonla " | <firma adı>" eklenir.
 * Kapsam (2026-12-07 müşteri teyidi): Mersin merkezli, Kalmar öncelikli çok markalı; Türkiye ve Kıbrıs.
 * Kapsam (2026-12-07 müşteri teyidi): Mersin merkezli, Kalmar öncelikli çok markalı; Türkiye ve Kıbrıs.
 * Hedef: başlık (firma adı dahil) ~60–70, açıklama ≤155 karakter; uzun başlıkta kesilen kısım firma adıdır.
 * categories[].h1: kategori sayfasında görünen başlık (tasarım aynı, yalnızca "Kalmar" ile netleştirilir).
 */
export const seo = {
  home: {
    /** Tam başlık (şablon eklenmez). */
    title: "Kalmar Satış, Kiralama ve Servis | Mersin – KG",
    description:
      "Mersin merkezli KG İş ve İstif Makineleri; Kalmar ve farklı markalarda satış, kiralama, tamir ve revizyon hizmetleri sunar. Türkiye ve Kıbrıs.",
  },
  about: {
    title: "Hakkımızda – Mersin İş ve İstif Makineleri",
    description:
      "KG İş ve İstif Makineleri: Mersin merkezli; Kalmar başta olmak üzere iş ve istif makinelerinde satış, kiralama, tamir, revizyon ve yedek parça.",
  },
  kalmar: {
    title: "Kalmar Makineleri Hakkında",
    description:
      "Kalmar reach stacker, konteyner istifleyici, forklift ve terminal traktörü hakkında genel bilgi; Mersin merkezli servis, revizyon ve yedek parça.",
  },
  catalog: {
    title: "Satılık ve Kiralık İş Makineleri, Reach Stacker",
    description:
      "Satılık ikinci el Kalmar reach stacker ve iş ve istif makineleri: dolu ve boş konteyner makineleri, forklift, terminal traktörü. Mersin merkezli KG.",
  },
  gallery: {
    title: "Kalmar ve İş Makinesi Servis Çalışmaları",
    description:
      "Sahadan ve atölyeden fotoğraf ve videolar: Kalmar reach stacker, spreader ve forklift üzerinde teknik servis, söküm ve montaj çalışmaları.",
  },
  contact: {
    title: "İletişim ve Teklif – Mersin",
    description: `Kalmar ve iş makineleri için satış, kiralama, servis ve yedek parça talebi: ${site.phone}, ${site.email}. Akdeniz / Mersin.`,
  },
  categories: {
    "dolu-konteyner-makineleri": {
      h1: "Kalmar Dolu Konteyner Makineleri",
      title: "Kalmar Dolu Konteyner Makineleri",
      description:
        "Dolu konteyner makineleri (laden container handler): Kalmar başta olmak üzere satış, kiralama, tamir, revizyon ve yedek parça. Mersin merkezli.",
    },
    "bos-konteyner-makineleri": {
      h1: "Kalmar Boş Konteyner Makineleri",
      title: "Kalmar Boş Konteyner Makineleri",
      description:
        "Boş konteyner makineleri (empty container handler): Kalmar ve farklı markalarda satış, kiralama, tamir, revizyon ve yedek parça. Mersin merkezli.",
    },
    "reach-stacker": {
      h1: "Kalmar Reach Stacker",
      title: "Kalmar Reach Stacker – Satılık, Kiralık, Tamir",
      description:
        "Satılık Kalmar reach stacker; reach stacker kiralama, tamiri, revizyonu, spreader tamiri ve yedek parça. Mersin merkezli, Türkiye ve Kıbrıs.",
    },
    "asansorlu-konteyner-istifleyiciler": {
      h1: "Kalmar Asansörlü Konteyner İstifleyiciler",
      title: "Kalmar Asansörlü Konteyner İstifleyiciler",
      description:
        "Asansörlü (direkli) konteyner istifleyiciler: Kalmar başta olmak üzere satış, kiralama, tamir, revizyon ve yedek parça desteği. Mersin merkezli.",
    },
    "agir-tonaj-forkliftler": {
      h1: "Kalmar Ağır Tonaj Forkliftler",
      title: "Ağır Tonaj Forklift – Kalmar ve Farklı Markalar",
      description:
        "Ağır tonaj ve dizel forkliftler: Kalmar ve farklı markalarda forklift satışı, kiralama, tamiri, bakımı, revizyonu ve yedek parça. Mersin merkezli.",
    },
    "terminal-traktorleri": {
      h1: "Kalmar Terminal Traktörleri",
      title: "Kalmar Terminal Traktörleri",
      description:
        "Terminal traktörleri (terminal tractor): Kalmar başta olmak üzere satış, kiralama, teknik servis ve yedek parça talepleri. Mersin merkezli.",
    },
    "ikinci-el-ekipmanlar": {
      h1: "İkinci El Kalmar Makineleri",
      title: "İkinci El Kalmar ve İş Makineleri",
      description:
        "İkinci el Kalmar reach stacker ve iş makineleri: satılık ilanlar, ekspertiz, revizyon ve kiralama talepleri. Mersin merkezli, Türkiye ve Kıbrıs.",
    },
  } as Record<string, { h1: string; title: string; description: string }>,
  services: {
    "teknik-servis": {
      title: "Kalmar ve İş Makinesi Teknik Servis – Mersin",
      description:
        "Kalmar başta olmak üzere reach stacker, konteyner makinesi ve forkliftlerde arıza tespiti, bakım ve tamir. Mersin merkezli; Türkiye ve Kıbrıs.",
    },
    revizyon: {
      title: "Kalmar ve İş Makinesi Revizyonu – Mersin",
      description:
        "Reach stacker, konteyner makinesi ve forkliftlerde komple revizyon: söküm, mekanik ve hidrolik revizyon, kaynak, boya, test. Mersin merkezli.",
    },
    satis: {
      title: "Satılık Kalmar ve İş Makineleri – Mersin",
      description:
        "İkinci el Kalmar reach stacker ve iş ve istif makinesi satışı: güncel ilanlar, makine seçimi ve ekspertiz. Mersin merkezli; Türkiye ve Kıbrıs.",
    },
    kiralama: {
      title: "Kalmar ve İş Makinesi Kiralama – Mersin",
      description:
        "Reach stacker, konteyner istifleyici ve forklift kiralama talepleri: kısa ve uzun dönem, işe uygun makine seçimi. Mersin merkezli.",
    },
    "spreader-tamiri": {
      title: "Kalmar Spreader Tamiri ve Revizyonu",
      description:
        "Reach stacker spreader'larında arıza tespiti, hidrolik ve elektrik onarımı, söküm-montaj ve revizyon. Kalmar başta olmak üzere, Mersin merkezli.",
    },
    "yedek-parca": {
      title: "Kalmar ve İş Makinesi Yedek Parça – Mersin",
      description:
        "Kalmar ve farklı markalardaki iş makineleri için model ve seri numarasına göre yedek parça: hidrolik, motor, şanzıman, elektrik, spreader.",
    },
  } as Record<string, { title: string; description: string }>,
} as const;
