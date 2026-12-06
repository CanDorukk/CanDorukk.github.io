import { images } from "./images";
import { site } from "./site";

// Alt sayfa metinleri. Bileşenlerde metin tutulmaz.
export const aboutPage = {
  breadcrumb: "Kurumsal",
  title: "Hakkımızda",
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
  imageAlt: images.about.alt,
} as const;

export const catalogPage = {
  breadcrumb: "Ürünler ve Ekipmanlar",
  allTitle: "Tüm Ürünler",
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
 * Yasal sayfalar. Metinler bu sitenin gerçek işleyişine göre hazırlanmış TASLAKLARDIR: form verisi
 * sunucuda saklanmaz, çerez/analitik/üçüncü taraf gömülü içerik yoktur. `approved: false` iken
 * yayın build'i durur; müşteri (gerekirse hukuk danışmanı) onayından sonra true yapılır.
 */
export const legalPages = {
  kvkk: {
    title: "KVKK Aydınlatma Metni",
    description:
      "KG İş ve İstif Makineleri kişisel verilerin korunması aydınlatma metni: işlenen veriler, amaçlar, aktarım ve haklarınız.",
    approved: false,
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
      "Web sitesindeki teklif formuna yazdığınız bilgiler sunucumuzda saklanmaz; form, bilgilerinizle kendi e-posta uygulamanızı açar ve mesajı siz gönderirsiniz. Kişisel verileriniz bu e-postalar, telefon ve yüz yüze görüşmeler aracılığıyla; sunucu kayıtları ise siteyi ziyaret ettiğinizde otomatik yolla toplanır.",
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
      "E-posta yazışmalarımız Google LLC'nin Gmail hizmeti üzerinden yürütülmektedir; e-posta ile ilettiğiniz bilgiler bu hizmet sağlayıcının yurt dışındaki sunucularında işlenebilir.",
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
    approved: false,
    updated: "Aralık 2026",
    blocks: [
      `Bu politika, ${site.brand.full} web sitesini ziyaret ettiğinizde bilgilerinizin nasıl ele alındığını açıklar. Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi KVKK Aydınlatma Metni'nde yer alır.`,
      { h: "Sitede toplanan bilgiler" },
      {
        list: [
          "Sitede üyelik, hesap veya çevrim içi ödeme yoktur.",
          "Teklif formuna yazdığınız bilgiler sunucumuza gönderilmez ve saklanmaz; form yalnızca kendi e-posta uygulamanızda gönderilmeye hazır bir mesaj oluşturur.",
          "Sitede ziyaretçi takibi yapan analitik, reklam veya sosyal medya araçları kullanılmaz.",
          "Yazı tipleri, fotoğraflar ve videolar kendi sunucumuzdan yüklenir; ziyaretiniz sırasında üçüncü taraf sitelere bilgi gönderilmez.",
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
    approved: false,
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
