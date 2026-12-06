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
  // lastModified: build tarihi (site her yüklemede yeniden üretilir).
  const lastModified = new Date();
  return paths.map((p) => ({ url: `${env.siteUrl}${withBase(p)}`, lastModified }));
}
