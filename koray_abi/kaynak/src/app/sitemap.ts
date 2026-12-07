import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { services } from "@/data/services";
import { publishedProducts } from "@/lib/catalog";
import { env } from "@/lib/env";
import { withBase } from "@/lib/base-path";
import { routes } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    routes.home,
    routes.about,
    routes.kalmar,
    routes.catalog,
    ...categories.map((c) => routes.category(c.slug)),
    ...publishedProducts().map((p) => routes.product(p.slug)),
    ...services.map((s) => routes.service(s.slug)),
    routes.gallery,
    routes.contact,
    routes.kvkk,
    routes.privacy,
    routes.cookies,
  ];
  // lastModified verilmez: her build'de tüm sayfalara aynı tarihi yazmak yanlış sinyal olur
  // (Google, tutarlı ve doğru olmayan lastmod değerini yok sayar).
  return paths.map((p) => ({ url: `${env.siteUrl}${withBase(p)}` }));
}
