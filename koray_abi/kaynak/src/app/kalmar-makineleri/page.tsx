import Link from "next/link";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { CoverImage } from "@/components/ui/CoverImage";
import { RichText } from "@/components/ui/RichText";
import { categories } from "@/data/categories";
import { kalmarPage as t } from "@/data/pages";
import { seo } from "@/data/seo";
import { routes } from "@/lib/routes";
import { brandInfoPageLd, pageMetadata, shareImage } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { env } from "@/lib/env";

export const metadata = pageMetadata({
  ...seo.kalmar,
  path: routes.kalmar,
  image: shareImage(t.image),
});

/** Kalmar makineleri bilgi sayfası: kurumsal sayfa şablonu (görsel, paragraflar, yan kutu). */
export default function KalmarPage() {
  return (
    <>
      <Breadcrumb current={t.breadcrumb} path={routes.kalmar} />
      <JsonLd
        data={brandInfoPageLd(
          {
            name: t.title,
            description: seo.kalmar.description,
            path: routes.kalmar,
            brand: "Kalmar",
          },
          env.siteUrl,
        )}
      />
      <section className="px-page pt-10 pb-16">
        <h1 className="mt-0 mb-5 font-display text-[clamp(30px,3.6vw,40px)] font-bold text-white">
          {t.title}
        </h1>
        <div className="relative mb-7 h-[clamp(240px,30vw,440px)] bg-line">
          <CoverImage
            image={t.image}
            alt={t.imageAlt}
            sizes="(min-width: 1180px) calc(100vw - 336px), 100vw"
            priority
          />
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-8">
          <div className="leading-[1.75] text-fg-2">
            {t.paragraphs.map((p, i) => (
              <p key={i} className="mt-0 mb-3.5 last:mb-0">
                <RichText text={p} />
              </p>
            ))}
          </div>
          <div>
            <h2 className="sr-only">{t.machinesTitle}</h2>
            <div className="flex flex-col gap-px border border-line bg-line">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={routes.category(c.slug)}
                  className="bg-bg p-4 hover:text-white"
                >
                  <div className="font-semibold text-accent">{c.name}</div>
                  <div className="text-[14px] text-fg-3">{c.short}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
