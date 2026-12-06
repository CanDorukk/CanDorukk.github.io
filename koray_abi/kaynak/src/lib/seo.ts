import type { Metadata } from "next";
import { categories } from "@/data/categories";
import { seo } from "@/data/seo";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { withBase } from "./base-path";
import { phoneDigits } from "./contact";
import { routes } from "./routes";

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
        image: abs(siteUrl, OG_IMAGE.src),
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
        knowsAbout: ["Kalmar", ...categories.map((c) => c.name)],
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
export function serviceLd(
  s: { slug: string; title: string; image: { src: string } },
  siteUrl: string,
) {
  if (site.placeholder) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.title,
    description: seo.services[s.slug]?.description,
    url: abs(siteUrl, routes.service(s.slug)),
    image: abs(siteUrl, s.image.src),
    provider: { "@id": orgId(siteUrl) },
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

export function productLd(
  p: {
    slug: string;
    name: string;
    model: string;
    isSample: boolean;
    images: { image: { src: string } }[];
  },
  category: string,
  siteUrl: string,
) {
  if (p.isSample) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.name} – ${p.model}`,
    model: p.model,
    category,
    url: `${siteUrl}${withBase(`/urunler/${p.slug}/`)}`,
    image: p.images.map((i) => `${siteUrl}${withBase(i.image.src)}`),
  };
}
