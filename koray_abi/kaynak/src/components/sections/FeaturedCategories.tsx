import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { ScrollStrip } from "@/components/ui/ScrollStrip";
import { SectionHeader } from "@/components/ui/typography";
import { home } from "@/data/home";
import { categoriesWithCount } from "@/lib/catalog";
import { routes } from "@/lib/routes";

const card = "border border-line bg-side text-fg hover:border-accent hover:text-fg";

export function FeaturedCategories() {
  const t = home.categories;
  const all = categoriesWithCount();
  return (
    <section className="px-page py-14">
      <SectionHeader title={t.title} link={{ href: routes.catalog, label: t.link }} />
      <div className="mb-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3 max-[559px]:mb-8">
        {all
          .filter((c) => c.featured)
          .map((c) => (
            <Link
              key={c.slug}
              href={routes.category(c.slug)}
              className={`grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] ${card}`}
            >
              <div className="relative min-h-[200px] bg-line">
                <CoverImage image={c.image} sizes="(min-width: 1180px) 25vw, 50vw" />
              </div>
              <div className="flex flex-col gap-2 p-5">
                <span className="text-[11px] tracking-[.2em] text-accent uppercase">{t.badge}</span>
                <span className="font-display text-[22px] leading-[1.1] font-bold text-white">
                  {c.name}
                </span>
                <span className="text-[13px] leading-[1.5] text-fg-3">{c.short}</span>
                <span className="mt-auto text-[13px] text-accent">
                  {c.count > 0 ? `${c.count} ${t.countSuffix}` : t.cardCta}
                </span>
              </div>
            </Link>
          ))}
      </div>
      {/* Diğer kategoriler: mobilde yatay kaydırmalı şerit. */}
      <ScrollStrip className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
        {all
          .filter((c) => !c.featured)
          .map((c) => (
            <Link
              key={c.slug}
              href={routes.category(c.slug)}
              className={`block ${card} max-[559px]:w-[70vw]`}
            >
              <div className="relative aspect-video bg-line">
                <CoverImage
                  image={c.image}
                  sizes="(max-width: 559px) 70vw, (min-width: 1180px) 20vw, (min-width: 760px) 33vw, 50vw"
                />
              </div>
              <div className="px-3.5 py-3 text-[14px] font-semibold">{c.name}</div>
            </Link>
          ))}
      </ScrollStrip>
    </section>
  );
}
