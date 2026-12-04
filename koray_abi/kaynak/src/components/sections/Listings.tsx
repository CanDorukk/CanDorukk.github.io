import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { SectionHeader } from "@/components/ui/typography";
import { home } from "@/data/home";
import { availabilityLabel, featuredProducts, formatCapacity } from "@/lib/catalog";
import { routes } from "@/lib/routes";

/** Demo 6 "Güncel ilanlar" listesi. */
export function Listings() {
  const t = home.listings;
  const items = featuredProducts(4);
  // Yayında ilan yoksa bölüm hiç gösterilmez.
  if (items.length === 0) return null;
  return (
    <section className="px-page py-14">
      <SectionHeader
        title={t.title}
        link={{ href: routes.catalog, label: t.link }}
        className="mb-4"
      />
      <div className="border-t border-line">
        {items.map((p) => (
          <Link
            key={p.slug}
            href={routes.product(p.slug)}
            className="grid grid-cols-[90px_minmax(0,1fr)_auto] items-center gap-4 border-b border-line py-3 text-fg hover:bg-side hover:text-fg"
          >
            <div className="relative aspect-[4/3] bg-line">
              {p.images[0] && (
                <CoverImage image={p.images[0].image} alt={p.images[0].alt} sizes="90px" />
              )}
            </div>
            <div>
              <div className="font-semibold">{p.name}</div>
              <div className="text-[13px] text-fg-4">
                {[p.model, p.year, p.capacityTons != null && formatCapacity(p.capacityTons)]
                  .filter(Boolean)
                  .join(" · ")}
              </div>
            </div>
            <span className="border border-accent px-2 py-[3px] text-[12px] whitespace-nowrap text-accent">
              {availabilityLabel(p)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
