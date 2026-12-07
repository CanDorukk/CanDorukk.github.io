import { photo, productImages as img } from "./images";
import type { Product } from "./types";

/**
 * Satılık / kiralık ilanlar. Liste boşken ana sayfa ilan bölümü gizlenir, katalogda "ilan yok"
 * mesajı görünür. published: false ilanlar (taslak) hiçbir yerde üretilmez, sitemap'e girmez.
 * Satılan makine: sale: "sold" yapılır (etiket "Satıldı" olur); yayından kaldırmak için published: false.
 * specs yalnızca makineye ait doğrulanmış bilgiyi içerir; model kataloğu değerleri catalogSpecs'tedir.
 * Fiyat, çalışma saati, motor, bakım geçmişi, garanti gibi doğrulanmamış bilgiler yazılmaz.
 *
 * Yeni ilan şablonu (alanlar: src/data/types.ts → Product; görsel: src/data/images.ts):
 *
 * {
 *   slug: "reach-stacker-drg450",          // küçük harf, ASCII, tire
 *   name: "Reach Stacker",
 *   model: "Kalmar DRG450",
 *   categorySlug: "reach-stacker",         // src/data/categories.ts
 *   year: 2015,                            // bilinmiyorsa alanı silin
 *   hours: 18000,
 *   capacityTons: 45,
 *   sale: "available",                     // "available" | "reserved" | "sold" | null
 *   rent: null,                            // "available" | "rented" | null
 *   condition: "used",                     // "new" | "used" | "refurbished" | "needs-revision"
 *   images: [{ image: images.ornekGorsel, alt: "Reach stacker – önden görünüm" }],
 *   specs: [{ label: "Motor", value: "Dizel" }],
 *   isSample: false,
 *   published: true,
 * },
 */
export const products: Product[] = [
  {
    // 2026-12-07: müşterinin gönderdiği fotoğraflar ve makine etiketi. Etiket: Kalmar, Made in Finland,
    // Type DRS4531-S5, Serial no./year 45419 / 2000, Vehicle weight 69500 kg, 24 V, Max. Load 45000 kg.
    // Gövdedeki "SISU DRS4531-S5" yazısı etiketteki modelle eşleşir; seri numarası fotoğraftan
    // makineyle eşleştirilemez (müşteri teyidi listesinde).
    slug: "kalmar-drs4531-s5-reach-stacker",
    name: "Satılık Kalmar DRS4531-S5 Reach Stacker – 45 Ton",
    model: "Kalmar DRS4531-S5",
    brand: "Kalmar",
    categorySlug: "reach-stacker",
    extraCategorySlugs: ["dolu-konteyner-makineleri", "ikinci-el-ekipmanlar"],
    year: 2000,
    capacityTons: 45,
    sale: "available",
    rent: null,
    condition: "used",
    featured: true,
    images: [
      img.drsYan,
      img.drsCapraz,
      img.drsSpreader,
      img.drsKabin,
      img.drsKumanda,
      img.drsEtiket,
    ].map(photo),
    specs: [
      { label: "Marka", value: "Kalmar (gövdede SISU markalaması)" },
      { label: "Makine tipi", value: "Reach stacker (konteyner istifleyici)" },
      { label: "Seri numarası", value: "45419" },
      { label: "Azami yük (etiket)", value: "45.000 kg" },
      { label: "Makine ağırlığı (etiket)", value: "69.500 kg" },
      { label: "Elektrik sistemi", value: "24 V" },
      { label: "Üretim ülkesi", value: "Finlandiya" },
      { label: "Fiyat", value: "Teklif alınız" },
    ],
    description: [
      "2000 model, ikinci el Kalmar DRS4531-S5 reach stacker satılıktır. Makine etiketine göre azami yükü 45.000 kg, makine ağırlığı 69.500 kg ve elektrik sistemi 24 V'tur. Gövdedeki SISU markalaması, SISU'nun 1997'de Kalmar ile aynı çatı altında birleşmesinden kaynaklanır.",
      "DRS4531-S5, Kalmar'ın ContMaster serisinden, dolu konteyner elleçlemede kullanılan dizel bir [reach stacker](/urunler/kategori/reach-stacker/) modelidir. Aşağıdaki katalog değerleri modelin genel özellikleridir; makinenin güncel durumu, çalışma saati ve motor bilgisi için bizimle iletişime geçin.",
      "Satın alma öncesinde makineyi yerinde görebilir, durum kontrolü talep edebilirsiniz. Satış sonrası [teknik servis](/hizmetler/teknik-servis/), [spreader tamiri](/hizmetler/spreader-tamiri/) ve [yedek parça](/hizmetler/yedek-parca/) desteği de planlanabilir.",
    ],
    catalogSpecs: {
      title: "Modelin genel katalog bilgileri",
      note: "Bu değerler Kalmar ContMaster DRS4531-S5 modelinin üretici teknik verilerinden alınmıştır; bu makineye özel ölçüm değildir. Gerçek kaldırma kapasitesi yük merkezine, makinenin donanımına ve yük tablosuna bağlıdır.",
      rows: [
        { label: "Seri", value: "Kalmar ContMaster" },
        { label: "Yakıt", value: "Dizel" },
        { label: "Nominal kapasite, 1. sıra", value: "45 ton" },
        { label: "Nominal kapasite, 2. sıra", value: "31 ton" },
        { label: "Kaldırma yüksekliği (twistlock altı)", value: "14.900 mm" },
        { label: "Konteyner", value: "20 ve 40 ft" },
        { label: "Taşıma uzunluğu", value: "11.700 mm" },
        { label: "Genişlik", value: "4.160 mm" },
        { label: "Taşıma yüksekliği", value: "4.490 mm" },
        { label: "Dingil mesafesi", value: "6.250 mm" },
        { label: "Yakıt deposu", value: "700 l" },
        { label: "Hidrolik yağ (ana + fren sistemi)", value: "800 l" },
      ],
      sources: [
        {
          label: "Kalmar ContMaster DRS4531-S5 teknik verileri (PDF)",
          href: "https://www.liftfinder.com/newsimages/hinrichs/D3999-2.pdf",
        },
      ],
    },
    seo: {
      title: "Satılık Kalmar DRS4531-S5 45 Ton Reach Stacker",
      description:
        "2000 model ikinci el Kalmar DRS4531-S5, 45 ton nominal kapasiteli Reach Stacker. Teknik özellikler, fotoğraflar ve satış teklifi için KG.",
    },
    relatedServices: ["satis", "teknik-servis", "spreader-tamiri", "yedek-parca", "revizyon"],
    isSample: false,
    published: true,
  },
  {
    // TASLAK — yayında değil. Fotoğrafta Reysaş logolu bir Kalmar reach stacker görünüyor; ayrı bir
    // satılık makine olduğu, model, yıl, kapasite ve fotoğraf/logo kullanım izni teyit edilmedi.
    // Fotoğraf public klasörüne konmadı (orijinali koray_abi_yedekler'de). Arka plandaki Hyster
    // forklift için ilan oluşturulmadı.
    slug: "kalmar-reach-stacker-taslak",
    name: "Satılık Kalmar Reach Stacker",
    model: "Kalmar (model teyit bekliyor)",
    brand: "Kalmar",
    categorySlug: "reach-stacker",
    sale: "available",
    rent: null,
    condition: "used",
    images: [],
    specs: [],
    isSample: false,
    published: false,
  },
];
