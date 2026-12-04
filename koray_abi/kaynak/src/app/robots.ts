import type { MetadataRoute } from "next";
import { withBase } from "@/lib/base-path";
import { env } from "@/lib/env";

export const dynamic = "force-static";

// Yayın build'i dışında (test/önizleme) tüm site indekslemeye kapalıdır.
export default function robots(): MetadataRoute.Robots {
  if (!env.isRelease) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${env.siteUrl}${withBase("/sitemap.xml")}`,
  };
}
