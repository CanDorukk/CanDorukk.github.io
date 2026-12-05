import { images } from "./images";
import { site } from "./site";

// Alt sayfa metinleri. Bileşenlerde metin tutulmaz.
export const aboutPage = {
  breadcrumb: "Kurumsal",
  title: "Hakkımızda",
  description:
    "Liman, terminal ve lojistik sahalarında kullanılan Kalmar makineleri için satış, kiralama, teknik servis, tamir ve revizyon hizmetleri.",
  paragraphs: [
    `${site.brand.full}, liman, terminal ve lojistik sahalarında kullanılan Kalmar makineleri üzerine satış, kiralama, teknik servis, tamir ve revizyon hizmetleri sunar.`,
    "Dolu ve boş konteyner makinelerinde arıza tespitinden komple revizyona kadar tüm süreci kendi ekibimizle planlar, makinelerin sahada güvenle çalışmasını hedefleriz.",
  ],
  values: [
    { title: "İş Güvenliği", text: "Her işte güvenli çalışma önceliği." },
    { title: "Şeffaf Süreç", text: "Net teklif ve iş raporu." },
    { title: "Hızlı Müdahale", text: "Sahada ve atölyede servis." },
  ],
  image: images.about,
  imageAlt: "Atölyede kaynak çalışması",
} as const;

export const catalogPage = {
  breadcrumb: "Ürünler ve Ekipmanlar",
  allTitle: "Tüm Ürünler",
  allButton: "Tümü",
  description:
    "Dolu ve boş konteyner makineleri, reach stacker, ağır tonaj forklift ve terminal traktörleri: makine kategorileri, satış ve kiralama talepleri.",
  searchPlaceholder: "Model veya makine ara…",
  dealLabel: "İşlem türü",
  dealOptions: { all: "Satış / Kiralama", sale: "Satılık", rent: "Kiralık" },
  conditionLabel: "Makine durumu",
  conditionAll: "Tüm durumlar",
  countSuffix: "ilan listeleniyor",
  sampleNote: "İlan bilgileri örnek içeriktir",
  sampleBadge: "Örnek ilan",
  empty: "Aramanıza uygun ilan bulunamadı.",
  noListings:
    "Şu anda yayında satılık veya kiralık makine ilanımız bulunmamaktadır. Detaylı bilgi ve talepleriniz için bizimle iletişime geçebilirsiniz.",
  noListingsLink: "İletişime geçin →",
  clear: "Filtreleri temizle",
  detail: "Detay",
  quote: "Teklif Al",
  colMachine: "Makine",
  colStatus: "Durum",
  specYear: "Yıl",
  specHours: "Saat",
  specCapacity: "Kapasite",
} as const;

export const productPage = {
  sampleNotice:
    "Bu ilandaki değerler örnek amaçlıdır; doğrulanmış bilgiler ekspertiz sonrası eklenecektir.",
  saleCta: "Satış Teklifi Al",
  rentCta: "Kiralama Teklifi Al",
  quoteCta: "Teklif Al",
  quickInfo: "Hızlı bilgi:",
  related: "Benzer makineler",
  boxTitle: "Bu makine için teklif alın",
  rows: {
    model: "Model",
    year: "Üretim yılı",
    hours: "Çalışma saati",
    capacity: "Kaldırma kapasitesi",
    condition: "Ürün durumu",
    availability: "Satış / Kiralama",
  },
  galleryOpen: "Görseli büyüt",
} as const;

export const servicePage = {
  breadcrumb: "Hizmetler",
  eyebrow: "Hizmetler",
  cta: "Talep Oluştur →",
  scopeTitle: "Hizmet kapsamı",
  /** Ekran okuyucular için (görünmez) madde listesi başlığı. */
  itemsTitle: "Hizmet başlıkları",
  beforeAfterTitle: "Öncesi ve sonrası",
  before: "Önce",
  after: "Sonra",
  beforeAfterPending: "· görseller eklenecek",
  videosTitle: "Videolar",
  othersTitle: "Diğer hizmetler",
} as const;

export const galleryPage = {
  photoCount: "fotoğraf",
  breadcrumb: "Galeri ve Videolar",
  title: "Galeri ve Videolar",
  description: "Sahadan ve makinelerden video ve fotoğraflar.",
} as const;

export const notFoundPage = {
  eyebrow: "404",
  title: "Sayfa bulunamadı",
  text: "Aradığınız sayfa taşınmış veya kaldırılmış olabilir.",
  home: "Ana Sayfa →",
  catalog: "Ürünlere Git",
} as const;

/** Yasal sayfalar: metinler müşteri/hukuk danışmanı tarafından sağlanacak (GEÇİCİ). */
export const legalPages = {
  kvkk: {
    title: "KVKK Aydınlatma Metni",
    description: "Kişisel verilerin korunması hakkında aydınlatma metni.",
    placeholder: true,
    paragraphs: [
      "Bu sayfanın metni, veri sorumlusu bilgileriyle birlikte firma tarafından sağlanacaktır.",
      "Bu web sitesi iletişim formu verilerini sunucuda saklamaz; teklif talepleri kullanıcının kendi WhatsApp veya e-posta uygulaması üzerinden iletilir.",
    ],
  },
  gizlilik: {
    title: "Gizlilik Politikası",
    description: "Web sitesi gizlilik politikası.",
    placeholder: true,
    paragraphs: ["Bu sayfanın metni firma tarafından sağlanacaktır."],
  },
  "cerez-politikasi": {
    title: "Çerez Politikası",
    description: "Web sitesinde kullanılan çerezler hakkında bilgilendirme.",
    placeholder: true,
    paragraphs: [
      "Bu sayfanın metni firma tarafından sağlanacaktır.",
      "Site şu an analitik veya reklam amaçlı çerez kullanmamaktadır.",
    ],
  },
} as const;

export type LegalSlug = keyof typeof legalPages;
