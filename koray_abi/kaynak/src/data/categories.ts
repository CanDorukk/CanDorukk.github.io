import { images } from "./images";

// Kategori görselleri temsilidir; ilan değildir. Gerçek fotoğraflar: Reach Stacker, Ağır Tonaj Forkliftler.
// description (SEO Faz 1B, 2026-12-07): makine tipinin genel tanımı ve sitede yer alan hizmetler.
// Stok, fiyat, model/kapasite değeri veya bayilik iddiası içermez. 2026-12-07: müşteri teyidiyle
// Kalmar öncelikli çok markalı kapsam; Mersin merkezli, Türkiye ve Kıbrıs.
// Paragraflarda [metin](/yol/) biçimi site içi bağlantıdır.
import type { Category } from "./types";

const allServices = ["teknik-servis", "revizyon", "yedek-parca", "satis", "kiralama"];

export const categories: Category[] = [
  {
    slug: "dolu-konteyner-makineleri",
    name: "Dolu Konteyner Makineleri",
    short: "Dolu konteynerlerin istiflenmesi ve saha içi taşınması için ağır hizmet makineleri.",
    image: images.reachStacker,
    featured: true,
    description: [
      "Dolu konteyner makineleri (laden container handler), yüklü konteynerlerin liman, terminal ve konteyner sahalarında kaldırılması, taşınması ve istiflenmesi için kullanılan ağır hizmet ekipmanlarıdır. Bu grupta [reach stacker](/urunler/kategori/reach-stacker/)'lar ve yüklü konteyner için tasarlanmış [asansörlü istifleyiciler](/urunler/kategori/asansorlu-konteyner-istifleyiciler/) yer alır; makine seçiminde konteyner ağırlığı, istif yüksekliği ve sıra derinliği belirleyicidir.",
      "KG İş ve İstif Makineleri, Mersin merkezli olarak Kalmar başta olmak üzere farklı markalardaki dolu konteyner makineleri için [teknik servis](/hizmetler/teknik-servis/), [revizyon](/hizmetler/revizyon/) ve [yedek parça](/hizmetler/yedek-parca/) desteği verir; [satış](/hizmetler/satis/) ve [kiralama](/hizmetler/kiralama/) talepleri ihtiyaca göre değerlendirilir.",
    ],
    relatedServices: allServices,
  },
  {
    slug: "bos-konteyner-makineleri",
    name: "Boş Konteyner Makineleri",
    short: "Boş konteyner sahalarında yüksek istif ve hızlı elleçleme.",
    image: images.limanHavadan,
    featured: true,
    description: [
      "Boş konteyner makineleri (empty container handler), boş konteynerlerin depo, liman ve terminal sahalarında yüksek istiflenmesi için kullanılır. Yüklü konteyner makinelerine göre daha hafif yüklerle fakat daha yüksek istif seviyelerinde ve yoğun tempoda çalışırlar; bu nedenle direk, spreader ve hidrolik sistemin düzenli kontrolü önemlidir.",
      "Kalmar başta olmak üzere farklı markalardaki boş konteyner makineleri için arıza tespiti, periyodik bakım, [makine revizyonu](/hizmetler/revizyon/) ve [yedek parça](/hizmetler/yedek-parca/) taleplerinizi iletebilirsiniz. İkinci el veya kiralık makine ihtiyaçları da talebe göre değerlendirilir.",
    ],
    relatedServices: allServices,
  },
  {
    slug: "reach-stacker",
    name: "Reach Stacker",
    short: "Çok sıralı istifleme ve esnek saha kullanımı.",
    image: images.reachStackerSisu,
    // Kart görseli SISU marka; "Kalmar Reach Stacker" paylaşımında Kalmar logolu saha fotoğrafı kullanılır.
    ogImage: images.spreaderSokumMontaj,
    description: [
      "Reach stacker (container reach stacker), teleskopik bomu ve spreader'ı sayesinde konteyneri önündeki sıranın arkasından da alıp bırakabilen, limanlarda ve iç terminallerde yaygın kullanılan konteyner elleçleme makinesidir. Dolu ve boş konteynerlerle çalışabilmesi ve sahada esnek hareket edebilmesi, onu çok amaçlı bir saha makinesi yapar.",
      "Kalmar reach stacker'larda servis çalışmaları çoğunlukla spreader, bom, hidrolik sistem, motor ve şanzıman ile elektrik sistemleri üzerinde yoğunlaşır. Mersin merkezli olarak Kalmar ve farklı markalardaki reach stacker'lar için [teknik servis ve tamir](/hizmetler/teknik-servis/), [makine revizyonu](/hizmetler/revizyon/) ve [spreader tamiri ve revizyonu](/hizmetler/spreader-tamiri/) hizmeti veriyoruz.",
      "Satılık reach stacker ilanları aşağıda listelenir; kiralık reach stacker talepleriniz ile yedek parça ihtiyaçlarınız için de bizimle iletişime geçebilirsiniz. Kalmar makine grupları hakkında genel bilgi için [Kalmar makineleri](/kalmar-makineleri/) sayfasına bakabilirsiniz.",
    ],
    relatedServices: [
      "teknik-servis",
      "spreader-tamiri",
      "revizyon",
      "yedek-parca",
      "satis",
      "kiralama",
    ],
  },
  {
    slug: "asansorlu-konteyner-istifleyiciler",
    name: "Asansörlü Konteyner İstifleyiciler",
    short: "Direkli yapı ile kontrollü ve hızlı istifleme.",
    image: images.konteyner,
    description: [
      "Asansörlü (direkli) konteyner istifleyiciler, konteyneri dikey bir direk boyunca kaldırarak istifleyen makinelerdir. Bom yerine direk kullanıldığı için konteyner makinenin hemen önünde kaldırılır; bu yapı, düzenli sıra yerleşimi olan ve yüksek istif yapılan sahalarda tercih edilir.",
      "Kalmar başta olmak üzere asansörlü konteyner istifleyicilerde direk ve zincir sistemi, hidrolik silindirler, spreader ve aktarma organları için [teknik servis](/hizmetler/teknik-servis/), [revizyon](/hizmetler/revizyon/) ve [yedek parça](/hizmetler/yedek-parca/) desteği verilir; satış ve kiralama talepleri değerlendirilir.",
    ],
    relatedServices: allServices,
  },
  {
    slug: "agir-tonaj-forkliftler",
    name: "Ağır Tonaj Forkliftler",
    short: "Ağır yük, çelik ve proje kargosu elleçleme.",
    image: images.agirForkliftHyster,
    description: [
      "Ağır tonaj forkliftler, standart forkliftlerin kapasitesini aşan yüklerin taşınması için kullanılan yüksek kapasiteli, genellikle dizel forkliftlerdir. Liman, sanayi ve lojistik sahalarında çelik ürünler, makine parçaları ve proje kargoları gibi ağır yüklerin elleçlenmesinde kullanılırlar.",
      "Kalmar ve farklı markalardaki ağır tonaj forkliftlerde motor ve şanzıman, hidrolik ve elektrik sistemleri için [teknik servis ve tamir](/hizmetler/teknik-servis/), kapsamlı yenileme için [makine revizyonu](/hizmetler/revizyon/) ve [yedek parça](/hizmetler/yedek-parca/) desteği verilir. Satış ve kiralama talepleri ihtiyaca göre değerlendirilir.",
    ],
    relatedServices: allServices,
  },
  {
    slug: "terminal-traktorleri",
    name: "Terminal Traktörleri",
    short: "Terminal içi römork ve konteyner transferi.",
    image: images.terminalTraktoru,
    description: [
      "Terminal traktörleri (terminal tractor), liman ve lojistik sahalarında römork ve konteyner şasilerini kısa mesafelerde taşımak için kullanılan çekicilerdir. Gemi ile saha arasında ve terminal içi transferde sürekli çalıştıkları için düzenli bakım ve doğru arıza tespiti operasyonun aksamaması açısından önemlidir.",
      "Kalmar başta olmak üzere terminal traktörleri için [teknik servis](/hizmetler/teknik-servis/) ve [yedek parça](/hizmetler/yedek-parca/) taleplerinizi iletebilirsiniz; satış ve kiralama ihtiyaçları da talebe göre değerlendirilir.",
    ],
    relatedServices: ["teknik-servis", "yedek-parca", "revizyon", "satis", "kiralama"],
  },
  {
    slug: "ikinci-el-ekipmanlar",
    name: "İkinci El Ekipmanlar",
    short: "Satılık ikinci el makineler ve revizyonlu makine talepleri.",
    image: images.konteyner,
    description: [
      "İkinci el ve revizyonlu iş ve istif makineleri, yeni makine yatırımına göre filo ihtiyacını daha kısa sürede karşılamak isteyen işletmeler için bir seçenektir. Kalmar başta olmak üzere reach stacker, konteyner istifleyici ve ağır tonaj forklift gibi makineler için satış ve kiralama talebi iletebilirsiniz; güncel satılık makineler aşağıda listelenir.",
      "İkinci el makine seçiminde çalışma saati, bakım geçmişi, bom veya direk ile spreader durumu, hidrolik kaçaklar ve şasi kontrol edilmelidir. Satış öncesi ekspertiz ve gerekirse [makine revizyonu](/hizmetler/revizyon/) ile makinenin durumu değerlendirilir; ayrıntılar için [makine satışı](/hizmetler/satis/) sayfasına bakabilirsiniz.",
    ],
    relatedServices: ["satis", "kiralama", "revizyon", "teknik-servis", "yedek-parca"],
  },
];
