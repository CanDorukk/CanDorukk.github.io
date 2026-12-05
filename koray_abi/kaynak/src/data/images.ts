import type { ImageAsset } from "./types";

/**
 * Görsel kataloğu. Geçici görseller Demo 4'te kullanılan Unsplash fotoğraflarıdır
 * (Unsplash License; bkz. public/images/placeholder/LICENSE.md). Gerçek görsel geldiğinde
 * dosyayı public/images altına koyup yalnızca bu dosyadaki ilgili kaydı güncelleyin.
 */
const ph = (name: string, width = 1600, height = 1067): ImageAsset => ({
  src: `/images/placeholder/${name}.jpg`,
  width,
  height,
  placeholder: true,
  license: "Unsplash",
});

/**
 * Müşterinin gönderdiği gerçek saha fotoğrafları (public/images/musteri). Fotoğraflarda çalışanlar,
 * başka firmaların tabelaları ve marka adları görünür; yayın onayı (usageApproved) alınana kadar
 * yayın build'i durur. Model, yıl, kapasite gibi bilgiler fotoğraftan doğrulanamadığı için yazılmaz.
 * position: kırpılan alanlarda odak noktası.
 */
const client = (
  name: string,
  width: number,
  height: number,
  alt: string,
  position?: string,
): ImageAsset => ({
  src: `/images/musteri/${name}.jpg`,
  width,
  height,
  alt,
  client: true,
  usageApproved: false,
  ...(position ? { position } : {}),
});

const real = {
  reachStackerSisu: client(
    "reach-stacker-sisu-saha",
    899,
    1599,
    "Gece saha aydınlatması altında SISU marka reach stacker",
    "50% 25%",
  ),
  forkliftSaha: client("forklift-saha", 1920, 1080, "Sahada kırmızı renkli standart forklift"),
  teknikServisTaslama: client(
    "teknik-servis-taslama",
    1536,
    2048,
    "Teknik personel makine üzerinde taşlama ve tamir çalışması yapıyor",
    "50% 30%",
  ),
  spreaderSokumMontaj: client(
    "spreader-sokum-montaj-genis",
    2048,
    1536,
    "Kalmar reach stacker spreader'ının vinç yardımıyla söküm ve montaj çalışması",
    "50% 70%",
  ),
  spreaderTeknikCalisma: client(
    "spreader-teknik-calisma",
    2048,
    1536,
    "Söküm sırasında spreader üzerinde yapılan teknik çalışma",
    "50% 70%",
  ),
  spreaderHidrolikDetay: client(
    "spreader-hidrolik-detay",
    2048,
    1536,
    "Spreader mekanizması ve hidrolik aksamın yakından görünümü",
  ),
  operatorKabini: client(
    "operator-kabini-calisma",
    1200,
    1600,
    "Konteyner elleçleme makinesinin operatör kabininde teknik çalışma",
    "50% 62%",
  ),
  agirForkliftHyster: client(
    "agir-tonaj-forklift-hyster",
    1200,
    1600,
    "Hyster marka ağır tonaj forklift",
    "50% 58%",
  ),
} satisfies Record<string, ImageAsset>;

/** Galeri ve hizmet fotoğraf grupları için { image, alt } öğesi. */
export const photo = (image: ImageAsset) => ({ image, alt: image.alt ?? "" });

// hero.jpg Demo 4'e gömülü görseldir; kaynak/lisans bilinmediği için yayından önce gerçek görselle
// değiştirilmesi veya kullanım izninin teyit edilmesi gerekir (zorunlu). Müşteri fotoğrafları hero
// için uygun bulunmadı (bkz. docs/CONTENT_GUIDE.md).
export const images = {
  ...real,
  hero: { src: "/images/hero.jpg", width: 2000, height: 1333, placeholder: true },
  /** Kurumsal sayfa ve ana sayfa "Hakkımızda" bandı. */
  about: real.spreaderSokumMontaj,
  reachStacker: ph("reach-stacker"),
  konteynerSahasi: ph("konteyner-sahasi"),
  agirForklift: ph("agir-forklift"),
  forklift: ph("forklift"),
  depo: ph("depo", 1600, 2133),
  terminalTraktoru: ph("terminal-traktoru"),
  kaynakAtolye: ph("kaynak-atolye"),
  konteyner: ph("konteyner"),
  limanHavadan: ph("liman-havadan"),
} satisfies Record<string, ImageAsset>;
