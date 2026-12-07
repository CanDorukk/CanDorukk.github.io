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
 * başka firmaların tabelaları ve marka adları görünür; kullanım kararı 2026-12-07'de verildi (usageApproved: true).
 * Model, yıl, kapasite gibi bilgiler fotoğraftan doğrulanamadığı için yazılmaz.
 * position: kırpılan alanlarda odak noktası. brand: fotoğraftaki makinenin logodan doğrulanan markası.
 */
const client = (
  name: string,
  width: number,
  height: number,
  alt: string,
  position?: string,
  brand?: string,
): ImageAsset => ({
  src: `/images/musteri/${name}.jpg`,
  width,
  height,
  alt,
  client: true,
  usageApproved: true,
  ...(position ? { position } : {}),
  ...(brand ? { brand } : {}),
});

const real = {
  reachStackerSisu: client(
    "reach-stacker-sisu-saha",
    899,
    1599,
    "Gece saha aydınlatması altında SISU marka reach stacker",
    "50% 25%",
    "SISU",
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
    "Kalmar",
  ),
  spreaderTeknikCalisma: client(
    "spreader-teknik-calisma",
    2048,
    1536,
    "Söküm sırasında spreader üzerinde yapılan teknik çalışma",
    "50% 70%",
    "Kalmar",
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
    "Hyster",
  ),
} satisfies Record<string, ImageAsset>;

/**
 * Satılık ürün fotoğrafları (public/images/urunler; orijinaller koray_abi_yedekler'de).
 * Kalmar DRS4531-S5: gövdede "SISU DRS4531-S5", bomda Kalmar logosu, direksiyonda Kalmar logosu.
 * SISU 1997'de Kalmar ile aynı çatı altında birleşti (kalmar.fi tarihçe); marka "Kalmar" yazılır.
 * Teknik etiket fotoğrafı telefon ekran görüntüsünden kırpıldı; içerik değiştirilmedi.
 * Arka görünüm (farklı saha) ve Reysaş logolu ikinci makine teyit edilene kadar yayında değil.
 */
const urun = (name: string, width: number, height: number, alt: string, position?: string) => ({
  ...client(name, width, height, alt, position, "Kalmar"),
  src: `/images/urunler/${name}.jpg`,
});
export const productImages = {
  drsYan: urun(
    "kalmar-drs4531-s5-reach-stacker-yan",
    2000,
    1500,
    "Satılık Kalmar DRS4531-S5 reach stacker yandan görünüm, gövdede SISU DRS4531-S5 yazısı",
  ),
  drsCapraz: urun(
    "kalmar-drs4531-s5-capraz-gorunum",
    2000,
    1500,
    "Kalmar DRS4531-S5 reach stacker çapraz görünüm, bom üzerinde Kalmar logosu",
  ),
  drsSpreader: urun(
    "kalmar-drs4531-s5-spreader-on-gorunum",
    2000,
    1500,
    "Kalmar DRS4531-S5 reach stacker spreader tarafından önden görünüm",
  ),
  drsKabin: urun(
    "kalmar-drs4531-s5-operator-kabini",
    2000,
    1500,
    "Kalmar DRS4531-S5 operatör kabini, direksiyon ve gösterge paneli",
  ),
  drsKumanda: urun(
    "kalmar-drs4531-s5-kumanda-kolu",
    2000,
    1500,
    "Kalmar DRS4531-S5 kabininde kumanda kolu ve koltuk",
  ),
  drsEtiket: urun(
    "kalmar-drs4531-s5-teknik-etiket",
    660,
    760,
    "Kalmar DRS4531-S5 teknik etiketi: seri no 45419, 2000 yılı, 69500 kg, 24 V, azami yük 45000 kg",
  ),
} satisfies Record<string, ImageAsset>;

/** Galeri ve hizmet fotoğraf grupları için { image, alt } öğesi. */
export const photo = (image: ImageAsset) => ({ image, alt: image.alt ?? "" });

// Ana sayfa hero: müşterinin saha fotoğrafı (Kalmar reach stacker spreader çalışması). Üzerinde koyu
// katman olduğu için yoğun detay sorun olmaz. Lisansı belirsiz eski hero.jpg kaldırıldı.
export const images = {
  ...real,
  hero: { ...real.spreaderTeknikCalisma, position: "50% 55%" },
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
