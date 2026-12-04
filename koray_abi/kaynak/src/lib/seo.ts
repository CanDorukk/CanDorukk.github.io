import type { Metadata } from "next";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { basePath, withBase } from "./base-path";

/** Sayfa metadata'sı: başlık, açıklama, canonical ve OpenGraph. `path` sonda / ile. */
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
      images: [{ url: withBase(image ?? images.hero.src) }],
    },
  };
}

/**
 * Yapılandırılmış veri yalnızca doğrulanmış içerikten üretilir: firma bilgisi geçiciyse
 * Organization/WebSite, örnek ilanlarda Product verisi eklenmez.
 */
export function organizationLd(siteUrl: string) {
  if (site.placeholder) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.brand.full,
    url: `${siteUrl}${basePath}`,
    telephone: site.phone,
    email: site.email,
    address: site.address,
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
