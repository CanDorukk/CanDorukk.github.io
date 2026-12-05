import { images } from "./images";

// Kategori görselleri temsilidir; ilan değildir. Gerçek fotoğraflar: Reach Stacker, Ağır Tonaj Forkliftler.
import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "dolu-konteyner-makineleri",
    name: "Dolu Konteyner Makineleri",
    short: "Dolu konteynerlerin istiflenmesi ve saha içi taşınması için ağır hizmet makineleri.",
    image: images.reachStacker,
    featured: true,
  },
  {
    slug: "bos-konteyner-makineleri",
    name: "Boş Konteyner Makineleri",
    short: "Boş konteyner sahalarında yüksek istif ve hızlı elleçleme.",
    image: images.limanHavadan,
    featured: true,
  },
  {
    slug: "reach-stacker",
    name: "Reach Stacker",
    short: "Çok sıralı istifleme ve esnek saha kullanımı.",
    image: images.reachStackerSisu,
  },
  {
    slug: "asansorlu-konteyner-istifleyiciler",
    name: "Asansörlü Konteyner İstifleyiciler",
    short: "Direkli yapı ile kontrollü ve hızlı istifleme.",
    image: images.konteyner,
  },
  {
    slug: "agir-tonaj-forkliftler",
    name: "Ağır Tonaj Forkliftler",
    short: "Ağır yük, çelik ve proje kargosu elleçleme.",
    image: images.agirForkliftHyster,
  },
  {
    slug: "terminal-traktorleri",
    name: "Terminal Traktörleri",
    short: "Terminal içi römork ve konteyner transferi.",
    image: images.terminalTraktoru,
  },
  {
    slug: "ikinci-el-ekipmanlar",
    name: "İkinci El Ekipmanlar",
    short: "Kontrolden geçmiş ikinci el ve revizyonlu makineler.",
    image: images.konteyner,
  },
];
