import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { MobileNav, SideNav } from "@/components/layout/Navigation";
import { listedServices as services } from "@/data/services";
import { site } from "@/data/site";
import { categories } from "@/data/categories";
import { env } from "@/lib/env";
import "./globals.css";
import { fontFaceCss, fontUrl, PRELOAD_FONTS } from "@/lib/fonts";
import { assertReleaseReady } from "@/lib/release-guard";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationLd } from "@/lib/seo";

assertReleaseReady(env.isRelease);

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: site.brand.full, template: `%s | ${site.brand.full}` },
  description: site.footerText,
  robots: env.isRelease ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e0f10" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const navCategories = categories.map(({ slug, name }) => ({ slug, name }));
  const navServices = services.map(({ slug, title }) => ({ slug, title }));
  return (
    <html lang="tr">
      <head>
        {PRELOAD_FONTS.map((f) => (
          <link
            key={f}
            rel="preload"
            href={fontUrl(f)}
            as="font"
            type="font/woff2"
            crossOrigin=""
          />
        ))}
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
      </head>
      <body>
        <div className="flex min-h-screen items-start bg-bg">
          <SideNav
            phone={site.phone}
            contactPerson={site.contactPerson}
            categories={navCategories}
            services={navServices}
          />
          <div className="min-w-0 flex-1">
            <MobileNav categories={navCategories} services={navServices} />
            <main>{children}</main>
            <Footer />
          </div>
        </div>
        <JsonLd data={organizationLd(env.siteUrl)} />
      </body>
    </html>
  );
}
