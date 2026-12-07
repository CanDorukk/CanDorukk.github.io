import { images } from "./images";
import { site } from "./site";

// Alt sayfa metinleri. Bileşenlerde metin tutulmaz.
export const aboutPage = {
  breadcrumb: "Kurumsal",
  title: "Hakkımızda",
  paragraphs: [
    `${site.brand.full}, Mersin merkezli bir iş ve istif makineleri firmasıdır. Liman, terminal ve lojistik sahalarında kullanılan makineler için satış, kiralama, teknik servis, tamir, revizyon ve yedek parça hizmetleri sunar. Uzmanlık alanımız Kalmar makineleridir; farklı markalardaki iş ve istif makineleri için de çalışırız.`,
    "Dolu ve boş konteyner makinelerinde arıza tespitinden komple revizyona kadar tüm süreci kendi ekibimizle planlar, makinelerin sahada güvenle çalışmasını hedefleriz.",
    "Mersin dışından, Türkiye'nin farklı şehirlerinden ve Kıbrıs'tan gelen talepleri değerlendiriyoruz; yurt dışından gelen satış, kiralama ve servis talepleri de ayrıca ele alınır.",
  ],
  values: [
    { title: "İş Güvenliği", text: "Her işte güvenli çalışma önceliği." },
    { title: "Şeffaf Süreç", text: "Net teklif ve iş raporu." },
    { title: "Hızlı Müdahale", text: "Sahada ve atölyede servis." },
  ],
  image: images.about,
  imageAlt: images.about.alt,
} as const;

/**
 * Kalmar makineleri bilgi sayfası (SEO Faz 1B). Kurumsal sayfa şablonunu kullanır.
 * Firmanın üretici, bayi veya yetkili servis olduğu izlenimi verilmez; marka bilgisi geneldir.
 * Paragraflarda [metin](/yol/) biçimi site içi bağlantıdır.
 */
export const kalmarPage = {
  breadcrumb: "Kalmar Makineleri",
  title: "Kalmar Makineleri",
  paragraphs: [
    "Kalmar, liman, terminal ve lojistik sahalarında kullanılan konteyner ve yük elleçleme makineleri üreten uluslararası bir markadır. [Reach stacker](/urunler/kategori/reach-stacker/)'lar, [dolu](/urunler/kategori/dolu-konteyner-makineleri/) ve [boş konteyner makineleri](/urunler/kategori/bos-konteyner-makineleri/), [ağır tonaj forkliftler](/urunler/kategori/agir-tonaj-forkliftler/) ve [terminal traktörleri](/urunler/kategori/terminal-traktorleri/) markanın bilinen makine grupları arasındadır.",
    "Bu makineler yoğun vardiyalarda, ağır yüklerle ve açık sahalarda çalışır. Düzenli bakım, doğru arıza tespiti ve zamanında parça değişimi; makinenin kullanım ömrü, iş güvenliği ve operasyonun aksamaması açısından önemlidir. Reach stacker'larda konteyneri kavrayan spreader ünitesi ayrıca özen gerektirir.",
    `${site.brand.full}, Mersin merkezli olarak Kalmar makineleri için [teknik servis ve tamir](/hizmetler/teknik-servis/), [makine revizyonu](/hizmetler/revizyon/), [spreader tamiri ve revizyonu](/hizmetler/spreader-tamiri/) ve [yedek parça](/hizmetler/yedek-parca/) hizmeti verir; ikinci el makine [satış](/hizmetler/satis/) ve [kiralama](/hizmetler/kiralama/) taleplerini değerlendirir. Güncel satılık makineler [ürünler](/urunler/) sayfasındadır.`,
    "Gövdesinde SISU yazan Kalmar makineleri de görebilirsiniz: SISU, 1997'de Kalmar ile aynı çatı altında birleşmiştir. Kalmar dışındaki markalarda da iş ve istif makineleri için satış, kiralama ve tamir taleplerini değerlendiriyoruz.",
    `${site.brand.full}, Kalmar makinelerinin üreticisi değildir. Kalmar adı bu sitede, hizmet verilen makinelerin markasını belirtmek için kullanılır; Kalmar, ilgili hak sahibinin tescilli markasıdır.`,
  ],
  machinesTitle: "Makine grupları",
  image: images.spreaderSokumMontaj,
  imageAlt: images.spreaderSokumMontaj.alt,
} as const;

export const catalogPage = {
  breadcrumb: "Ürünler ve Ekipmanlar",
  allTitle: "Satılık ve Kiralık İş Makineleri",
  /** Tüm ürünler sayfası açıklaması ([metin](/yol/) bağlantıdır). */
  allIntro:
    "Kalmar başta olmak üzere iş ve istif makineleri: reach stacker, dolu ve boş konteyner makineleri, ağır tonaj forklift ve terminal traktörü. İlanlarda fiyat yerine teklif alınır; makinenin durumu ve güncel bilgisi için bizimle iletişime geçebilirsiniz. Marka hakkında genel bilgi: [Kalmar makineleri](/kalmar-makineleri/).",
  allButton: "Tümü",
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
    "Bu kategoride şu anda yayında ilan bulunmuyor. Aradığınız makine için bizimle iletişime geçebilirsiniz.",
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
  whatsappCta: "WhatsApp ile Sor →",
  /** WhatsApp mesajı: ürün adı ve sayfa adresi otomatik eklenir. */
  whatsappText: (name: string, url: string) =>
    `Merhaba, "${name}" hakkında bilgi ve teklif almak istiyorum. ${url}`,
  descriptionTitle: "Makine hakkında",
  sources: "Kaynak:",
  relatedServicesTitle: "İlgili hizmetler",
  categoriesTitle: "Listelendiği kategoriler",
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
  relatedCategoriesTitle: "Hizmet verilen makineler",
  relatedServicesTitle: "İlgili hizmetler",
} as const;

export const galleryPage = {
  photoCount: "fotoğraf",
  breadcrumb: "Galeri ve Videolar",
  title: "Galeri ve Videolar",
} as const;

export const notFoundPage = {
  eyebrow: "404",
  title: "Sayfa bulunamadı",
  text: "Aradığınız sayfa taşınmış veya kaldırılmış olabilir.",
  home: "Ana Sayfa →",
  catalog: "Ürünlere Git",
} as const;

/**
 * Yasal metin bloğu: düz paragraf, ara başlık ({ h }) veya madde listesi ({ list }).
 */
export type LegalBlock = string | { h: string } | { list: readonly string[] };

const controller = `${site.brand.full} (${site.contactPerson})`;
const contactLine = `Adres: ${site.address} · E-posta: ${site.email} · Telefon: ${site.phone}`;

/**
 * Yasal sayfalar. Metinler bu sitenin gerçek işleyişine göre hazırlanmıştır: form verisi
 * sitenin sunucusunda saklanmaz, FormSubmit (formsubmit.co) ile e-postaya iletilir;
 * çerez/analitik/üçüncü taraf gömülü içerik yoktur. Yayın kararı 2026-12-07, form 2026-12-07.
 * `approved: false` yapılırsa yayın build'i durur.
 */
export const legalPages = {
  kvkk: {
    title: "KVKK Aydınlatma Metni",
    description:
      "KG İş ve İstif Makineleri kişisel verilerin korunması aydınlatma metni: işlenen veriler, amaçlar, aktarım ve haklarınız.",
    approved: true,
    updated: "Aralık 2026",
    blocks: [
      { h: "Veri sorumlusu" },
      `6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${controller} tarafından bu metinde açıklanan kapsamda işlenmektedir.`,
      contactLine,
      { h: "İşlenen kişisel veriler" },
      {
        list: [
          "Kimlik ve iletişim bilgileri: ad soyad, firma adı, telefon numarası, e-posta adresi.",
          "Talep bilgileri: ilgilendiğiniz makine veya hizmet, mesaj içeriği ve bizimle paylaştığınız makine bilgileri (model, seri numarası, fotoğraf vb.).",
          "İşlem güvenliği bilgileri: siteyi ziyaret ettiğinizde barındırma sunucusunun otomatik olarak tuttuğu IP adresi, tarih-saat, tarayıcı bilgisi ve ziyaret edilen sayfa kayıtları.",
        ],
      },
      { h: "Toplama yöntemi" },
      'Web sitesindeki teklif formunu "E-posta ile Gönder" ile gönderdiğinizde yazdığınız bilgiler, form iletim hizmeti FormSubmit (formsubmit.co) aracılığıyla e-posta adresimize iletilir; bilgiler web sitemizin sunucusunda saklanmaz. "WhatsApp ile Gönder" seçeneği ise mesajı WhatsApp uygulamanızda açar ve gönderimi siz yaparsınız. Kişisel verileriniz bu form, e-posta, WhatsApp, telefon ve yüz yüze görüşmeler aracılığıyla; sunucu kayıtları ise siteyi ziyaret ettiğinizde otomatik yolla toplanır.',
      { h: "İşleme amaçları ve hukuki sebepler" },
      {
        list: [
          "Satış, kiralama, teknik servis, revizyon ve yedek parça taleplerinizi değerlendirmek, teklif hazırlamak ve sizinle iletişim kurmak: bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (KVKK m. 5/2-c) ve meşru menfaatimiz (m. 5/2-f).",
          "Ticari ve mali kayıtların tutulması, yetkili kurumların taleplerinin karşılanması: hukuki yükümlülüğün yerine getirilmesi (m. 5/2-ç).",
          "Web sitesinin güvenliğinin sağlanması ve teknik sorunların giderilmesi: meşru menfaatimiz (m. 5/2-f) ve ilgili mevzuattan doğan yükümlülükler (m. 5/2-ç).",
        ],
      },
      { h: "Kişisel verilerin aktarılması" },
      "Kişisel verileriniz yalnızca yukarıdaki amaçlarla ve gerekli olduğu ölçüde; web sitesi barındırma hizmeti sağlayıcımıza, muhasebe ve hukuk danışmanlarımıza, talebiniz kapsamında nakliye ve hizmet tedarikçilerine ve kanunen yetkili kamu kurum ve kuruluşlarına aktarılabilir.",
      "Teklif formu üzerinden gönderdiğiniz bilgiler, form iletim hizmeti FormSubmit ve e-posta hizmeti sağlayıcımız Google (Gmail) aracılığıyla iletildiği ve saklandığı için yurt dışındaki sunucularda işlenebilir. Formu gönderirken bu aktarıma açık rızanızı vermiş olursunuz; rıza vermek istemezseniz talebinizi telefon veya WhatsApp ile iletebilirsiniz.",
      { h: "Saklama süresi" },
      "Kişisel verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen saklama süreleri boyunca saklanır; bu sürelerin sonunda silinir, yok edilir veya anonim hale getirilir.",
      { h: "Haklarınız" },
      "KVKK'nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK'nın 7. maddesi çerçevesinde silinmesini veya yok edilmesini ve bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme haklarına sahipsiniz.",
      { h: "Başvuru" },
      `Taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak yazılı şekilde yukarıdaki adrese veya ${site.email} adresine iletebilirsiniz. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır; işlemin ayrıca bir maliyet gerektirmesi halinde Kişisel Verileri Koruma Kurulunca belirlenen tarife uygulanabilir.`,
    ],
  },
  gizlilik: {
    title: "Gizlilik Politikası",
    description:
      "KG İş ve İstif Makineleri web sitesi gizlilik politikası: sitede hangi bilgilerin toplandığı ve nasıl korunduğu.",
    approved: true,
    updated: "Aralık 2026",
    blocks: [
      `Bu politika, ${site.brand.full} web sitesini ziyaret ettiğinizde bilgilerinizin nasıl ele alındığını açıklar. Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi KVKK Aydınlatma Metni'nde yer alır.`,
      { h: "Sitede toplanan bilgiler" },
      {
        list: [
          "Sitede üyelik, hesap veya çevrim içi ödeme yoktur.",
          'Teklif formuna yazdığınız bilgiler web sitemizin sunucusunda saklanmaz; "E-posta ile Gönder" seçildiğinde form iletim hizmeti FormSubmit (formsubmit.co) aracılığıyla e-posta adresimize iletilir.',
          "Sitede ziyaretçi takibi yapan analitik, reklam veya sosyal medya araçları kullanılmaz.",
          "Yazı tipleri, fotoğraflar ve videolar kendi sunucumuzdan yüklenir; formu göndermediğiniz sürece ziyaretiniz sırasında üçüncü taraf sitelere bilgi gönderilmez.",
          "Barındırma sunucusu, güvenlik ve teknik işletim amacıyla IP adresi, tarih-saat, tarayıcı bilgisi ve istenen sayfa gibi standart erişim kayıtlarını tutar.",
        ],
      },
      { h: "Bilgilerin kullanımı ve paylaşımı" },
      "Bizimle e-posta, telefon veya yüz yüze paylaştığınız bilgiler yalnızca talebinizi yanıtlamak, teklif hazırlamak ve hizmetlerimizi sunmak için kullanılır; satılmaz ve pazarlama amacıyla üçüncü kişilerle paylaşılmaz.",
      { h: "Güvenlik" },
      "Site, şifreli bağlantı (HTTPS) üzerinden sunulur ve tarayıcı güvenlik başlıklarıyla korunur.",
      { h: "Değişiklikler ve iletişim" },
      `Bu politika gerektiğinde güncellenir; güncel sürüm bu sayfada yayınlanır. Sorularınız için: ${site.email} · ${site.phone}`,
    ],
  },
  "cerez-politikasi": {
    title: "Çerez Politikası",
    description:
      "KG İş ve İstif Makineleri web sitesi çerez politikası: sitede çerez kullanılmamaktadır.",
    approved: true,
    updated: "Aralık 2026",
    blocks: [
      "Çerezler, ziyaret ettiğiniz web sitelerinin tarayıcınıza kaydettiği küçük metin dosyalarıdır.",
      { h: "Sitemizde kullanılan çerezler" },
      `${site.brand.full} web sitesi çerez kullanmamaktadır. Sitede analitik, reklam, sosyal medya veya kişiselleştirme amaçlı çerez ya da benzeri takip teknolojisi (yerel depolama, piksel vb.) bulunmaz. Bu nedenle sitede çerez onay penceresi gösterilmez.`,
      { h: "Değişiklikler" },
      "İleride ziyaret istatistikleri gibi amaçlarla çerez kullanılmaya başlanırsa bu politika güncellenir ve zorunlu olmayan çerezler için açık onayınız alınmadan çerez kullanılmaz.",
      { h: "Tarayıcı ayarları" },
      "Tarayıcınızın ayarlarından çerezleri dilediğiniz zaman görüntüleyebilir, engelleyebilir veya silebilirsiniz.",
      `Sorularınız için: ${site.email}`,
    ],
  },
} as const satisfies Record<
  string,
  {
    title: string;
    description: string;
    approved: boolean;
    updated: string;
    blocks: readonly LegalBlock[];
  }
>;

export type LegalSlug = keyof typeof legalPages;
