export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  /** Geçici görsel (Unsplash) — gerçek müşteri görseliyle değiştirilecek. */
  placeholder?: boolean;
  /** Geçici görselin lisansı (ör. "Unsplash"). Lisansı bilinmeyen geçici görsel yayını engeller. */
  license?: string;
  /** Varsayılan Türkçe alt metin (galeri ve içerik görsellerinde kullanılır). */
  alt?: string;
  /** Müşterinin gönderdiği gerçek fotoğraf. */
  client?: boolean;
  /**
   * Müşteri fotoğrafının sitede yayınlanma onayı (fotoğraftaki çalışanların izni ve görünen
   * firma adları dahil). Onaysız müşteri fotoğrafı yayın build'ini durdurur.
   */
  usageApproved?: boolean;
  /**
   * Fotoğrafta görünen makinenin markası (logodan doğrulanmış). Kalmar grubu (Kalmar, SISU) dışındaki
   * markalar (ör. Hyster) "Kalmar …" sayfalarının paylaşım görseli veya yapılandırılmış verisi olmaz.
   */
  brand?: string;
  /** Kırpılan alanlarda odak noktası (CSS object-position, ör. "50% 30%"). Varsayılan: orta. */
  position?: string;
}

/** Başlıklı fotoğraf grubu (galeri bölümleri, hizmet çalışma fotoğrafları). */
export interface PhotoGroup {
  title: string;
  items: { image: ImageAsset; alt: string }[];
}

export interface SiteInfo {
  /** mark: logo işaretindeki harfler; line1 + line2: logo yazısı; full: firma adı (SEO, metinler). */
  brand: { mark: string; line1: string; line2: string; full: string };
  /** true iken marka/iletişim bilgileri geçicidir; yayın build'i durur. */
  placeholder: boolean;
  /**
   * Demo 4'ten gelen genel site metinleri (ana sayfa, kurumsal, kategori ve hizmet açıklamaları,
   * CTA) müşteri tarafından onaylandı mı. false iken yayın build'i durur.
   */
  textsApproved: boolean;
  contactPerson: string;
  /** Yapılandırılmış veri (schema.org PostalAddress) için adres parçaları; `address` ile aynı adres. */
  addressParts: { street: string; district: string; city: string; country: string };
  /** Yurt içi biçimde yazılabilir (0555 …); tel: bağlantısı +90 ile üretilir. */
  phone: string;
  email: string;
  /**
   * FormSubmit gizli kimliği (aktivasyondan sonra FormSubmit'in verdiği dize). Boşsa form
   * e-posta adresine gönderir; ikisi de aynı kutuya düşer.
   */
  formSubmitId?: string;
  address: string;
  whatsapp: string | null;
  phoneLines: { label: string; phone: string }[];
  footerText: string;
  copyrightNote: string;
}

export interface Category {
  slug: string;
  name: string;
  short: string;
  image: ImageAsset;
  /** Ana sayfada büyük kart olarak gösterilir. */
  featured?: boolean;
  /**
   * Kategori sayfasında başlığın altındaki açıklama paragrafları. Paragraf içinde
   * [metin](/yol/) biçiminde site içi bağlantı verilebilir.
   */
  description?: string[];
  /** Kategori sayfasında "İlgili hizmetler" olarak bağlanan hizmet slug'ları. */
  relatedServices?: string[];
  /** Paylaşım (OG) görseli; verilmezse kart görseli markası uygunsa kullanılır, değilse og.png. */
  ogImage?: ImageAsset;
  parentSlug?: string;
}

export type SaleStatus = "available" | "reserved" | "sold";
export type RentStatus = "available" | "rented";
export type MachineCondition = "new" | "used" | "refurbished" | "needs-revision";

export interface Product {
  slug: string;
  name: string;
  model: string;
  categorySlug: string;
  /** Ürünün ayrıca listelendiği kategoriler (detay sayfası ve canonical tek: /urunler/<slug>/). */
  extraCategorySlugs?: string[];
  /** Makinenin markası (etiket/logo ile doğrulanmış). */
  brand?: string;
  year?: number;
  hours?: number;
  capacityTons?: number;
  /** Satış ve kiralama birbirinden bağımsızdır; null = o işlem için listelenmiyor. */
  sale: SaleStatus | null;
  rent: RentStatus | null;
  condition: MachineCondition;
  images: { image: ImageAsset; alt: string }[];
  /** Bu makineye ait, etiket veya müşteri tarafından doğrulanmış özellikler. */
  specs: { label: string; value: string }[];
  /** Ürün açıklaması; [metin](/yol/) site içi bağlantıdır. */
  description?: string[];
  /**
   * Modelin genel katalog değerleri (makineye özel doğrulanmış değer değildir); ayrı başlıkta,
   * kaynak ve uyarı notuyla gösterilir.
   */
  catalogSpecs?: {
    title: string;
    note: string;
    rows: { label: string; value: string }[];
    sources: { label: string; href: string }[];
  };
  /** Arama motoru başlığı (firma adı şablonla eklenir) ve açıklaması. */
  seo?: { title: string; description: string };
  relatedServices?: string[];
  featured?: boolean;
  /** Örnek ilan — "Örnek ilan" rozeti gösterilir, canlıda engellenir. */
  isSample: boolean;
  published: boolean;
}

export interface ServiceItem {
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  intro: string;
  image: ImageAsset;
  featured?: boolean;
  items: ServiceItem[];
  /** Detaylı içerik alanı (paragraflar). [metin](/yol/) biçiminde site içi bağlantı verilebilir. */
  body?: string[];
  /** true: menü, footer ve ana sayfa listelerinde gösterilmez (sayfa yine yayında ve bağlantılıdır). */
  unlisted?: boolean;
  /** Hizmet sayfasında "Hizmet verilen makineler" olarak bağlanan kategori slug'ları. */
  relatedCategories?: string[];
  /** true: body metni geçicidir (müşteri teyidi yok) → yayın build'inde gizlenir. */
  bodyIsDraft?: boolean;
  /** Revizyon öncesi/sonrası alanları; görsel yoksa Demo 6 yer tutucusu gösterilir. */
  beforeAfter?: { title: string; before: ImageAsset | null; after: ImageAsset | null }[];
  /** Gerçek çalışma fotoğrafları (öncesi/sonrası değildir). */
  photos?: PhotoGroup;
}

export type VideoPlacement = "home" | "gallery" | `service:${string}`;

export interface Video {
  id: string;
  /** Boşsa Demo 6'daki "9:16 dikey video alanı" yer tutucusu gösterilir. */
  src: string | null;
  poster: string | null;
  width: number;
  height: number;
  durationSec?: number;
  title: string;
  description: string;
  /** Başlık/açıklama geçici mi (müşteri teyidi bekleniyor). */
  placeholderText: boolean;
  placements: VideoPlacement[];
}
