import { images, photo } from "./images";
import type { Service } from "./types";

// Sıralama Demo 4/6 ile aynıdır (menü, footer ve ana sayfa bu sırayı kullanır).
// "body" metinleri hizmet kapsamını anlatan GEÇİCİ metinlerdir; referans veya müşteri çalışması içermez.
export const services: Service[] = [
  {
    slug: "teknik-servis",
    title: "Teknik Servis ve Tamir",
    short: "Arıza tespitinden komple onarıma, sahada ve atölyede servis.",
    intro:
      "Kalmar makinelerinde arıza tespiti, periyodik bakım ve onarım hizmetlerini sahada veya atölyede planlıyoruz.",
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
    bodyIsDraft: true,
    body: [
      "Arıza bildiriminden sonra makinenin modeli, seri numarası ve belirtileri üzerinden ön değerlendirme yapılır; ihtiyaca göre sahada müdahale veya atölye çalışması planlanır.",
      "Periyodik bakımlar, çalışma saati ve kullanım koşullarına göre planlanır. Onarım öncesinde yapılacak işler ve değişecek parçalar teklif olarak paylaşılır.",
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
    bodyIsDraft: true,
    body: [
      "Revizyon kapsamı, makinenin durumu yerinde incelendikten sonra belirlenir. Komple revizyonun yanı sıra yalnızca aktarma organları, hidrolik sistem veya kabin gibi belirli bölümler için de çalışma yapılabilir.",
      "Söküm sırasında tespit edilen ek ihtiyaçlar onayınız alınmadan işleme alınmaz. Revizyon sonrası makine fonksiyon testlerinden geçirilerek teslim edilir.",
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
    short: "İkinci el ve revizyonlu Kalmar makinelerinin satışı.",
    intro:
      "İhtiyacınıza uygun makineyi seçmenize, durumunu değerlendirmenize ve teslim almanıza destek oluyoruz.",
    image: images.reachStacker,
    items: [
      { title: "Makine Seçimi", text: "Operasyonunuza uygun model ve kapasite önerisi." },
      { title: "Ekspertiz", text: "Satış öncesi durum kontrolü ve raporlama." },
      { title: "Teslimat", text: "Nakliye ve sahada devreye alma desteği." },
    ],
    bodyIsDraft: true,
    body: [
      "Satıştaki makineler katalogda yer alır. Aradığınız model listede yoksa ihtiyacınızı iletebilirsiniz.",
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
      { title: "Uzun Dönem", text: "Bakım dahil uzun vadeli kiralama." },
      { title: "Yedek Makine", text: "Arıza durumunda geçici makine desteği." },
    ],
    bodyIsDraft: true,
    body: [
      "Kiralama süresi, çalışma koşulları ve bakım sorumlulukları teklif aşamasında birlikte netleştirilir. Kiralık makineler katalogda listelenir.",
    ],
  },
  {
    slug: "yedek-parca",
    title: "Yedek Parçalar",
    short: "Kalmar makineleri için yedek parça tedariki.",
    intro: "Makinenizin modeline ve seri numarasına uygun yedek parçaları tedarik ediyoruz.",
    image: images.depo,
    items: [
      { title: "Parça Sorgulama", text: "Model ve seri numarasına göre parça tespiti." },
      { title: "Tedarik", text: "Orijinal ve muadil parça seçenekleri." },
      { title: "Sevkiyat", text: "Sahaya veya atölyeye gönderim." },
    ],
    bodyIsDraft: true,
    body: [
      "Parça talebinizde makine modeli, seri numarası ve mümkünse parça numarası veya fotoğrafı paylaşmanız doğru parçanın belirlenmesini hızlandırır.",
    ],
  },
];
