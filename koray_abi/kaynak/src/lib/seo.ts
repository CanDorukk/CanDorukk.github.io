import type { Metadata } from "next";
import type { ImageAsset, Product } from "@/data/types";
import { categories } from "@/data/categories";
import { images } from "@/data/images";
import { seo } from "@/data/seo";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { withBase } from "./base-path";
import { phoneDigits } from "./contact";
import { routes } from "./routes";

/**
 * Kalmar ile aynı üretici çatısındaki markalar. SISU (Sisu Terminal Systems) 1997'de Kalmar ile
 * birleşti (kalmar.fi tarihçe); gövdesinde SISU yazan makineler Kalmar ile çelişmez.
 */
export const KALMAR_GROUP_BRANDS = ["Kalmar", "SISU"];

/**
 * Paylaşım / yapılandırılmış veri görseli olarak kullanılabilir mi: yalnızca müşterinin gerçek
 * fotoğrafı ve makinesi Kalmar grubu (veya markasız iş fotoğrafı). Stok görseller ile Hyster gibi
 * başka marka makineler "Kalmar …" sayfalarını temsil etmez; bu durumda og.png kullanılır.
 */
export function shareImage(img?: ImageAsset): string | undefined {
  if (!img || !img.client || img.placeholder) return undefined;
  return !img.brand || KALMAR_GROUP_BRANDS.includes(img.brand) ? img.src : undefined;
}

/** Varsayılan paylaşım görseli (1200×630, logo ve hizmet özeti). */
export const OG_IMAGE = { src: "/og.png", width: 1200, height: 630 } as const;

/** Sayfa metadata'sı: başlık, açıklama, canonical, OpenGraph ve Twitter kartı. `path` sonda / ile. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title?: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const img = image
    ? { url: withBase(image) }
    : { url: withBase(OG_IMAGE.src), width: OG_IMAGE.width, height: OG_IMAGE.height };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: withBase(path) },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: site.brand.full,
      title: title ?? site.brand.full,
      description,
      url: withBase(path),
      images: [img],
    },
    twitter: { card: "summary_large_image", title: title ?? site.brand.full, description },
  };
}

const home = (siteUrl: string) => `${siteUrl}${withBase(routes.home)}`;
const abs = (siteUrl: string, path: string) => `${siteUrl}${withBase(path)}`;
/**
 * Hizmet bölgesi (2026-12-07 müşteri teyidi): merkez Mersin; Türkiye geneli ve Kıbrıs'tan gelen
 * talepler değerlendirilir. Kıbrıs'ta veya başka şehirde adres/şube yoktur; yalnızca hizmet bölgesidir.
 * Yurt dışı talepler "değerlendirilir" (metinde); belirli ülkelerde servis ağı iddia edilmez.
 */
const areaServed = () => [
  { "@type": "City", name: site.addressParts.city },
  { "@type": "Country", name: "Türkiye" },
  { "@type": "Place", name: "Kıbrıs" },
];
/** Firma düğümünün kimliği: diğer yapılandırılmış veriler buna bağlanır. */
const orgId = (siteUrl: string) => `${home(siteUrl)}#firma`;

/**
 * Yapılandırılmış veri yalnızca doğrulanmış içerikten üretilir: firma bilgisi geçiciyse
 * firma/WebSite verisi, örnek ilanlarda Product verisi eklenmez. Doğrulanmamış konum
 * (enlem/boylam), çalışma saatleri, puan veya "yetkili servis" bilgisi eklenmez.
 */
export function organizationLd(siteUrl: string) {
  if (site.placeholder) return null;
  const a = site.addressParts;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": orgId(siteUrl),
        name: site.brand.full,
        url: home(siteUrl),
        logo: abs(siteUrl, "/logo.png"),
        // Gerçek saha fotoğrafı (ana sayfa görseli) + paylaşım görseli.
        image: [abs(siteUrl, images.hero.src), abs(siteUrl, OG_IMAGE.src)],
        description: seo.home.description,
        telephone: phoneDigits(site.phone),
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: a.street,
          addressLocality: a.district,
          addressRegion: a.city,
          addressCountry: a.country,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          name: site.contactPerson,
          telephone: phoneDigits(site.phone),
          email: site.email,
          availableLanguage: "Turkish",
        },
        areaServed: areaServed(),
        knowsLanguage: "tr",
        knowsAbout: [
          "Kalmar",
          "İş ve istif makineleri",
          "Konteyner elleçleme ekipmanları",
          "Reach stacker",
          "Forklift",
          ...categories.map((c) => c.name),
          ...services.map((s) => s.title),
          "Spreader söküm, montaj ve tamiri",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Hizmetler",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              url: abs(siteUrl, routes.service(s.slug)),
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${home(siteUrl)}#site`,
        url: home(siteUrl),
        name: site.brand.full,
        inLanguage: "tr-TR",
        publisher: { "@id": orgId(siteUrl) },
      },
    ],
  };
}

/** Hizmet sayfası: Service, sağlayıcı firmaya bağlı. */
export function serviceLd(s: { slug: string; title: string; image: ImageAsset }, siteUrl: string) {
  if (site.placeholder) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.title,
    description: seo.services[s.slug]?.description,
    url: abs(siteUrl, routes.service(s.slug)),
    image: abs(siteUrl, shareImage(s.image) ?? OG_IMAGE.src),
    areaServed: areaServed(),
    provider: { "@id": orgId(siteUrl) },
  };
}

/**
 * Bilgi sayfası: konusu (about) bir marka olan WebPage; yayıncı firma. Marka ile firma arasında
 * bayilik/üretici ilişkisi kurulmaz (brand/manufacturer kullanılmaz).
 */
export function brandInfoPageLd(
  p: { name: string; description: string; path: string; brand: string },
  siteUrl: string,
) {
  if (site.placeholder) return null;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: p.name,
    description: p.description,
    url: abs(siteUrl, p.path),
    inLanguage: "tr-TR",
    about: { "@type": "Brand", name: p.brand },
    isPartOf: { "@id": `${home(siteUrl)}#site` },
    publisher: { "@id": orgId(siteUrl) },
  };
}

/** Konum çubuğu: Ana Sayfa > (üst sayfa) > sayfa. */
export function breadcrumbLd(trail: { name: string; path: string }[], siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Ana Sayfa", path: routes.home }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(siteUrl, t.path),
    })),
  };
}

/**
 * Ürün yapılandırılmış verisi. Fiyat bilgisi olmadığı için Offer (ve sahte fiyat, puan, yorum)
 * kullanılmaz; yalnızca doğrulanmış marka, model, yıl ve durum bilgisi verilir.
 */
export function productLd(
  p: Pick<
    Product,
    "slug" | "name" | "model" | "brand" | "year" | "condition" | "isSample" | "images" | "seo"
  >,
  category: string,
  siteUrl: string,
) {
  if (p.isSample) return null;
  const condition: Partial<Record<Product["condition"], string>> = {
    new: "https://schema.org/NewCondition",
    used: "https://schema.org/UsedCondition",
    refurbished: "https://schema.org/RefurbishedCondition",
  };
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    ...(p.seo ? { description: p.seo.description } : {}),
    model: p.model,
    ...(p.brand ? { brand: { "@type": "Brand", name: p.brand } } : {}),
    ...(p.year ? { productionDate: String(p.year) } : {}),
    ...(condition[p.condition] ? { itemCondition: condition[p.condition] } : {}),
    category,
    url: abs(siteUrl, routes.product(p.slug)),
    image: p.images.map((i) => abs(siteUrl, i.image.src)),
  };
}
