import { images, photo } from "./images";
import type { Service } from "./types";

// Sıralama Demo 4/6 ile aynıdır (menü, footer ve ana sayfa bu sırayı kullanır).
// "unlisted" hizmetler menü, footer ve ana sayfa listelerinde gösterilmez (menü eklemek ayrıca onay ister);
// sayfaları yayındadır, site haritası, llms.txt ve diğer sayfalardaki bağlantılarla bulunur.
// "body" metinleri (SEO Faz 1B, 2026-12-07): sitede zaten yer alan hizmet kapsamından yazıldı.
// Stok, süre, garanti, yetkili servis/bayi gibi doğrulanmamış vaat içermez. 2026-12-07 müşteri teyidi:
// Mersin merkezli; Türkiye geneli ve Kıbrıs'tan talepler, yurt dışı talepleri değerlendirilir;
// Kalmar öncelikli, farklı markalarla da çalışılır. Şube/ofis veya servis ağı iddiası yoktur.
// Paragraflarda [metin](/yol/) biçimi site içi bağlantıdır.
export const services: Service[] = [
  {
    slug: "teknik-servis",
    title: "Teknik Servis ve Tamir",
    short: "Arıza tespitinden komple onarıma, sahada ve atölyede servis.",
    intro:
      "Kalmar başta olmak üzere iş ve istif makinelerinde arıza tespiti, periyodik bakım ve onarım hizmetlerini sahada veya atölyede planlıyoruz.",
    image: images.teknikServisTaslama,
    featured: true,
    photos: {
      title: "Sahadan çalışma fotoğrafları",
      items: [
        images.spreaderSokumMontaj,
        images.spreaderTeknikCalisma,
        images.spreaderHidrolikDetay,
        images.operatorKabini,
      ].map(photo),
    },
    items: [
      {
        title: "Arıza Tespiti",
        text: "Elektronik ve mekanik kontrollerle arızanın kaynağının belirlenmesi.",
      },
      { title: "Bakım ve Onarım", text: "Periyodik bakım planlaması ve onarım çalışmaları." },
      { title: "Motor ve Şanzıman", text: "Motor ve şanzıman sistemlerinde onarım ve ayar." },
      {
        title: "Hidrolik ve Elektrik",
        text: "Hidrolik devre, pompa, silindir ve elektrik sistemleri.",
      },
    ],
    body: [
      "Mersin merkezli olarak Kalmar başta olmak üzere farklı markalardaki [reach stacker](/urunler/kategori/reach-stacker/), konteyner istifleyici, [ağır tonaj forklift](/urunler/kategori/agir-tonaj-forkliftler/) ve terminal traktörlerinde arıza tespiti, periyodik bakım ve onarım çalışmaları yapıyoruz. Arıza bildiriminden sonra makinenin modeli, seri numarası ve belirtileri üzerinden ön değerlendirme yapılır; ihtiyaca göre sahada müdahale veya atölye çalışması planlanır.",
      "Arızanın kaynağı elektronik ve mekanik kontrollerle belirlenir. Motor ve şanzıman, hidrolik devre, pompa ve silindirler ile elektrik sistemleri servis kapsamındadır. Reach stacker spreader'larındaki arızalar için [Spreader Tamiri ve Revizyonu](/hizmetler/spreader-tamiri/) sayfasına bakabilirsiniz.",
      "Periyodik bakımlar, makinenin çalışma saati ve kullanım koşullarına göre planlanır. Düzenli bakım; hidrolik kaçak, aşınma ve elektrik arızalarının büyümeden fark edilmesine yardımcı olur.",
      "Onarım öncesinde yapılacak işler ve değişecek parçalar teklif olarak paylaşılır. Gerekli parçalar için [yedek parça](/hizmetler/yedek-parca/) desteği, kapsamlı yenileme gereken makineler için [makine revizyonu](/hizmetler/revizyon/) planlanabilir.",
      "Mersin dışından, Türkiye'nin farklı şehirlerinden ve Kıbrıs'tan gelen servis taleplerini de değerlendiriyoruz. Talebinizde makine modeli, seri numarası, çalışma saati, makinenin bulunduğu yer ve arızanın kısa tarifini paylaşmanız ön değerlendirmeyi hızlandırır.",
    ],
    relatedCategories: [
      "reach-stacker",
      "dolu-konteyner-makineleri",
      "bos-konteyner-makineleri",
      "asansorlu-konteyner-istifleyiciler",
      "agir-tonaj-forkliftler",
      "terminal-traktorleri",
    ],
  },
  {
    slug: "revizyon",
    title: "Makine Revizyonu",
    short: "Komple, mekanik ve hidrolik revizyon ile yenileme çalışmaları.",
    intro:
      "Yıpranmış makineleri sökümden boyaya kadar planlı bir süreçle yeniden çalışır hale getiriyoruz.",
    image: images.spreaderHidrolikDetay,
    featured: true,
    // Çalışma süreci fotoğraflarıdır; revizyon öncesi/sonrası olarak gösterilmez.
    photos: {
      title: "Çalışma süreci",
      items: [
        images.spreaderSokumMontaj,
        images.spreaderTeknikCalisma,
        images.spreaderHidrolikDetay,
      ].map(photo),
    },
    items: [
      {
        title: "Komple Makine Revizyonu",
        text: "Söküm, kontrol, parça yenileme ve montaj süreçleri.",
      },
      {
        title: "Mekanik ve Hidrolik Revizyon",
        text: "Aktarma organları ve hidrolik sistemlerin yenilenmesi.",
      },
      { title: "Yenileme Çalışmaları", text: "Kaynak, kumlama, boya ve kabin yenileme." },
      { title: "Test ve Teslim", text: "Revizyon sonrası fonksiyon testleri ve teslim." },
    ],
    body: [
      "Makine revizyonu; uzun süre çalışmış veya yıpranmış iş ve istif makinelerinin söküm, kontrol, parça yenileme, montaj ve test aşamalarından geçirilerek yeniden çalışır hale getirilmesidir. Kalmar başta olmak üzere reach stacker, konteyner istifleyici ve ağır tonaj forkliftlerde komple revizyon ya da yalnızca belirli bölümlerin yenilenmesi planlanabilir.",
      "Revizyon kapsamı, makinenin durumu yerinde incelendikten sonra belirlenir. Aktarma organları, hidrolik sistem, kabin ve şasi gibi bölümler ayrı ayrı ele alınabilir; spreader çalışmaları için [Spreader Tamiri ve Revizyonu](/hizmetler/spreader-tamiri/) sayfasına bakabilirsiniz.",
      "Çalışma genel olarak söküm ve ön kontrol, mekanik ve hidrolik revizyon, kaynak ve şasi onarımı, kumlama ve boya, kabin yenileme, montaj ve fonksiyon testleri sırasıyla ilerler. Söküm sırasında ortaya çıkan ek ihtiyaçlar sizinle paylaşılarak planlanır.",
      "Revizyon süresi ve maliyeti; makinenin durumuna, değişecek parçalara ve çalışmanın kapsamına göre değiştiği için her makine için ayrı teklif hazırlanır. Revizyon sonrasında [teknik servis](/hizmetler/teknik-servis/) ve [yedek parça](/hizmetler/yedek-parca/) desteği de alınabilir.",
    ],
    relatedCategories: [
      "reach-stacker",
      "dolu-konteyner-makineleri",
      "asansorlu-konteyner-istifleyiciler",
      "agir-tonaj-forkliftler",
      "ikinci-el-ekipmanlar",
    ],
    beforeAfter: [
      { title: "Kabin ve şasi", before: null, after: null },
      { title: "Hidrolik sistem", before: null, after: null },
      { title: "Boya ve yenileme", before: null, after: null },
    ],
  },
  {
    slug: "satis",
    title: "Makine Satışı",
    short: "Kalmar başta olmak üzere ikinci el iş ve istif makinesi satışı.",
    intro:
      "İhtiyacınıza uygun makineyi seçmenize, durumunu değerlendirmenize ve teslim almanıza destek oluyoruz.",
    image: images.reachStacker,
    items: [
      { title: "Makine Seçimi", text: "Operasyonunuza uygun model ve kapasite önerisi." },
      { title: "Ekspertiz", text: "Satış öncesi durum kontrolü ve raporlama." },
      { title: "Teslim", text: "Nakliye ve teslim koşullarının teklif aşamasında planlanması." },
    ],
    body: [
      "Kalmar başta olmak üzere farklı markalardaki ikinci el ve revizyonlu iş ve istif makinesi satış taleplerinde; operasyonunuza uygun makine tipi, kaldırma kapasitesi ve istif yüksekliği birlikte değerlendirilir. [Reach stacker](/urunler/kategori/reach-stacker/), dolu ve boş konteyner makineleri, ağır tonaj forkliftler ve terminal traktörleri için talep iletebilirsiniz.",
      "Güncel satılık makineleri [Ürünler ve Ekipmanlar](/urunler/) sayfasında bulabilirsiniz; ilanlarda fiyat yerine teklif alınır. Listede olmayan bir model arıyorsanız, aradığınız makine ve özellikleri ilettiğinizde talebiniz değerlendirilir. Türkiye geneli, Kıbrıs ve yurt dışından gelen satış talepleri de değerlendirilir.",
      "Satış öncesinde makinenin çalışma saati, bakım geçmişi, bom ve spreader durumu, hidrolik sistem ve şasi kontrol edilir. Gerekirse satış öncesi [revizyon](/hizmetler/revizyon/), sonrasında [teknik servis](/hizmetler/teknik-servis/) ve [yedek parça](/hizmetler/yedek-parca/) desteği planlanabilir.",
    ],
    relatedCategories: [
      "ikinci-el-ekipmanlar",
      "reach-stacker",
      "dolu-konteyner-makineleri",
      "bos-konteyner-makineleri",
      "agir-tonaj-forkliftler",
    ],
  },
  {
    slug: "kiralama",
    title: "Makine Kiralama",
    short: "Kısa ve uzun dönem esnek kiralama seçenekleri.",
    intro: "Proje bazlı ya da sürekli ihtiyaçlarınız için esnek kiralama modelleri sunuyoruz.",
    image: images.konteynerSahasi,
    items: [
      { title: "Kısa Dönem", text: "Yoğun dönemler ve projeler için." },
      { title: "Uzun Dönem", text: "Sürekli operasyonlar için uzun vadeli kiralama." },
      {
        title: "Makine Seçimi",
        text: "Yüke, sahaya ve istif yüksekliğine uygun makine tipinin belirlenmesi.",
      },
    ],
    body: [
      "Kalmar başta olmak üzere [reach stacker](/urunler/kategori/reach-stacker/), konteyner istifleyici ve forklift kiralama taleplerinde; işin süresi, saha koşulları ve taşınacak yükler birlikte değerlendirilir. Kısa dönem proje ihtiyaçları ve uzun dönem kullanım için talep iletebilirsiniz.",
      "Şu anda sitede yayında kiralık makine ilanı bulunmuyor; uygun makine ve koşullar talebinize göre değerlendirilir.",
      "Kiralama süresi, çalışma saatleri, bakım ve servis sorumlulukları ile nakliye koşulları teklif aşamasında netleştirilir. Kendi filonuzdaki makineler için de [teknik servis](/hizmetler/teknik-servis/) ve [yedek parça](/hizmetler/yedek-parca/) desteği alabilirsiniz.",
    ],
    relatedCategories: [
      "reach-stacker",
      "dolu-konteyner-makineleri",
      "bos-konteyner-makineleri",
      "agir-tonaj-forkliftler",
    ],
  },
  {
    slug: "yedek-parca",
    title: "Yedek Parçalar",
    short: "Kalmar ve farklı markalar için yedek parça tedariki.",
    intro: "Makinenizin modeline ve seri numarasına uygun yedek parçaları tedarik ediyoruz.",
    image: images.depo,
    items: [
      { title: "Parça Sorgulama", text: "Model ve seri numarasına göre parça tespiti." },
      { title: "Tedarik", text: "Orijinal ve muadil parça seçenekleri." },
      { title: "Sevkiyat", text: "Sahaya veya atölyeye gönderim." },
    ],
    body: [
      "Kalmar başta olmak üzere reach stacker, konteyner istifleyici, ağır tonaj forklift ve terminal traktörleri için yedek parça taleplerinde doğru parçanın belirlenmesinde makine modeli ve seri numarası esas alınır.",
      "Hidrolik (pompa, silindir, valf), motor ve şanzıman, elektrik ve spreader parçaları gibi gruplarda talep iletebilirsiniz. Orijinal veya muadil parça seçenekleri, parçanın bulunabilirliğine ve kullanım amacına göre birlikte değerlendirilir.",
      "Parça talebinizde makine modeli, seri numarası ve mümkünse parça numarası veya fotoğrafı paylaşmanız doğru parçanın belirlenmesini hızlandırır. Parçanın montajı veya arızanın tespiti için [teknik servis](/hizmetler/teknik-servis/) desteği planlanabilir.",
    ],
    relatedCategories: [
      "reach-stacker",
      "dolu-konteyner-makineleri",
      "bos-konteyner-makineleri",
      "agir-tonaj-forkliftler",
      "terminal-traktorleri",
    ],
  },
  {
    // SEO Faz 1B; 2026-12-07 kullanıcı onayıyla Hizmetler menüsüne ve footer'a eklendi.
    // Fotoğraflar müşterinin Kalmar reach stacker spreader çalışmasıdır.
    slug: "spreader-tamiri",
    title: "Spreader Tamiri ve Revizyonu",
    short: "Reach stacker spreader'larında arıza tespiti, söküm, montaj ve revizyon.",
    intro:
      "Kalmar reach stacker spreader'larında arıza tespiti, onarım, söküm-montaj ve revizyon çalışmalarını sahada veya atölyede planlıyoruz.",
    image: images.spreaderSokumMontaj,
    photos: {
      title: "Spreader çalışmalarından",
      items: [
        images.spreaderSokumMontaj,
        images.spreaderTeknikCalisma,
        images.spreaderHidrolikDetay,
      ].map(photo),
    },
    items: [
      {
        title: "Arıza Tespiti",
        text: "Kilitleme, uzatma, yan kaydırma ve dönüş hareketlerindeki arızanın kaynağının belirlenmesi.",
      },
      {
        title: "Hidrolik ve Elektrik",
        text: "Spreader hidrolik silindirleri, hortum ve valfler ile sensör ve kablolama kontrolü.",
      },
      {
        title: "Söküm ve Montaj",
        text: "Spreader'ın vinç yardımıyla sökülmesi ve onarım sonrası yeniden montajı.",
      },
      { title: "Revizyon", text: "Aşınan parçaların yenilenmesi, kaynak ve yapısal onarım, test." },
    ],
    body: [
      "Spreader, [reach stacker](/urunler/kategori/reach-stacker/)'ın konteyneri kavrayan ve kilitleyen ön ünitesidir. Konteynerle her temasta çalıştığı için kilitleme mekanizması, uzatma ve yan kaydırma hareketleri, hidrolik aksam ve sensörler yoğun yük altındadır; bu bölümlerdeki bir arıza makinenin tamamen durmasına yol açabilir.",
      "Kalmar reach stacker spreader'larında arıza tespiti, hidrolik ve elektrik onarımı, söküm ve montaj ile revizyon çalışmaları yapıyoruz. Kapsamlı çalışmalarda spreader vinç yardımıyla makineden sökülür, gerekli onarım veya yenileme sonrasında yeniden monte edilerek fonksiyon testleri yapılır.",
      "Çalışma kapsamı, spreader'ın durumu incelendikten sonra belirlenir ve teklif olarak paylaşılır. Gerekli parçalar için [yedek parça](/hizmetler/yedek-parca/), makinenin diğer bölümleri için [teknik servis](/hizmetler/teknik-servis/) ve [makine revizyonu](/hizmetler/revizyon/) hizmetlerimize bakabilirsiniz.",
      "Talebinizde makinenin modeli, seri numarası ve arızanın hangi harekette görüldüğünü paylaşmanız ön değerlendirmeyi hızlandırır. Sahadaki spreader çalışmalarımızdan fotoğraf ve videoları [galeri](/galeri/) sayfasında görebilirsiniz.",
    ],
    relatedCategories: ["reach-stacker", "dolu-konteyner-makineleri", "bos-konteyner-makineleri"],
  },
];

/** Menü, footer ve ana sayfa listelerinde gösterilen hizmetler (Demo 6 sırası). */
export const listedServices = services.filter((s) => !s.unlisted);
