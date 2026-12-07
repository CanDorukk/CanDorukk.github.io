"use client";

import Link from "next/link";
import { useMemo } from "react";
import { CoverImage } from "@/components/ui/CoverImage";
import { catalogPage as t } from "@/data/pages";
import type { MachineCondition, Product } from "@/data/types";
import { availabilityLabel, conditionLabels, formatCapacity, formatHours } from "@/lib/catalog";
import { quoteHref, routes } from "@/lib/routes";
import {
  filterProducts,
  filterToSearch,
  parseFilter,
  type CatalogFilter,
  type Deal,
} from "@/lib/search";
import { useLocationSearch } from "@/lib/useLocationSearch";

type Cat = { slug: string; name: string };

const field =
  "border border-field bg-side px-3.5 py-[11px] text-white outline-none focus:border-accent";
const tab = "px-3.5 py-2.5 text-[13px] font-medium whitespace-nowrap";
const th = "px-2 py-2.5 font-medium";
const td = "px-2 py-2.5";

/** Demo 6 katalog: başlık + arama/filtreler, kategori sekmeleri ve ilan tablosu. */
export function CatalogView({
  products,
  categories,
  activeCategory,
  title,
  noListingsText,
  intro,
}: {
  products: Product[];
  categories: Cat[];
  activeCategory: string | null;
  title: string;
  /** İlan yokken gösterilen metin; kategori sayfaları kendi açıklamasını ekler. */
  noListingsText?: string;
  /** Başlığın altındaki açıklama (kategori sayfaları; sunucuda üretilir). */
  intro?: React.ReactNode;
}) {
  const [search, setSearch] = useLocationSearch();
  const filter = useMemo(() => parseFilter(search, activeCategory), [search, activeCategory]);
  const nameOf = useMemo(() => {
    const map = new Map(categories.map((c) => [c.slug, c.name]));
    return (slug: string) => map.get(slug) ?? "";
  }, [categories]);
  const list = filterProducts(products, filter, nameOf);
  const update = (patch: Partial<CatalogFilter>) =>
    setSearch(filterToSearch({ ...filter, ...patch }));
  const hasSample = list.some((p) => p.isSample);
  const query = filterToSearch({ ...filter, q: "" });
  // Bu sayfada (kategoride) hiç ilan yoksa arama/filtreler ve ilan sayısı gösterilmez; boş durum
  // kutusu iletişim bağlantısıyla görünür. İlan eklenince kendiliğinden değişir.
  const hasListings = products.some(
    (p) =>
      !activeCategory ||
      p.categorySlug === activeCategory ||
      !!p.extraCategorySlugs?.includes(activeCategory),
  );

  return (
    <section className="px-page pt-8 pb-16">
      <div className="mb-[18px] flex flex-wrap items-center justify-between gap-4">
        <h1 className="m-0 font-display text-[clamp(28px,3.4vw,38px)] font-bold text-white">
          {title}
        </h1>
        {hasListings && (
          <div className="flex w-full flex-wrap gap-2 md:w-auto">
            <select
              aria-label={t.dealLabel}
              value={filter.deal}
              onChange={(e) => update({ deal: e.target.value as Deal })}
              className={`${field} min-w-0 flex-1 md:flex-none`}
            >
              {(Object.keys(t.dealOptions) as Deal[]).map((k) => (
                <option key={k} value={k}>
                  {t.dealOptions[k]}
                </option>
              ))}
            </select>
            <select
              aria-label={t.conditionLabel}
              value={filter.condition}
              onChange={(e) => update({ condition: e.target.value as MachineCondition | "all" })}
              className={`${field} min-w-0 flex-1 md:flex-none`}
            >
              <option value="all">{t.conditionAll}</option>
              {(Object.keys(conditionLabels) as MachineCondition[]).map((k) => (
                <option key={k} value={k}>
                  {conditionLabels[k]}
                </option>
              ))}
            </select>
            <input
              type="search"
              value={filter.q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className={`${field} w-full md:w-[300px]`}
            />
          </div>
        )}
      </div>

      {intro}

      <nav
        aria-label="Kategoriler"
        className="mb-1.5 no-scrollbar flex overflow-x-auto border-b border-line"
      >
        <Link
          href={`${routes.catalog}${query}`}
          aria-current={activeCategory === null ? "page" : undefined}
          className={`${tab} ${activeCategory === null ? "bg-accent text-bg hover:text-bg" : "text-fg-2"}`}
        >
          {t.allButton}
        </Link>
        {categories.map((c) => {
          const on = activeCategory === c.slug;
          return (
            <Link
              key={c.slug}
              href={`${routes.category(c.slug)}${query}`}
              aria-current={on ? "page" : undefined}
              className={`${tab} ${on ? "bg-accent text-bg hover:text-bg" : "text-fg-2"}`}
            >
              {c.name}
            </Link>
          );
        })}
      </nav>

      {hasListings && (
        <div className="py-2.5 text-[12px] text-fg-4" aria-live="polite">
          {list.length} {t.countSuffix}
          {hasSample && ` · ${t.sampleNote}`}
        </div>
      )}

      {list.length === 0 && (
        <div className={`bg-side p-8 text-center text-fg-3 ${hasListings ? "" : "mt-4"}`}>
          {!hasListings ? (
            <>
              <p className="mx-auto mt-0 mb-4 max-w-[560px] leading-[1.7]">
                {noListingsText ?? t.noListings}
              </p>
              <Link
                href={routes.contact}
                className="on-accent inline-block bg-accent px-5 py-3 font-semibold text-bg hover:bg-white hover:text-bg"
              >
                {t.noListingsLink}
              </Link>
            </>
          ) : (
            <>
              {t.empty}{" "}
              <Link href={routes.catalog} onClick={() => setSearch("")}>
                {t.clear}
              </Link>
            </>
          )}
        </div>
      )}

      {/* Mobil (<760px): kart görünümü; yatay kaydırma olmadan tüm bilgiler ve butonlar görünür. */}
      {list.length > 0 && (
        <ul className="m-0 list-none border-t border-line p-0 md:hidden">
          {list.map((p) => (
            <li key={p.slug} className="border-b border-line py-4">
              <Link href={routes.product(p.slug)} className="flex gap-3.5 text-fg hover:text-fg">
                <div className="relative aspect-[4/3] w-28 shrink-0 bg-line">
                  {p.images[0] && (
                    <CoverImage image={p.images[0].image} alt={p.images[0].alt} sizes="112px" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="leading-tight font-semibold text-white">{p.name}</div>
                  <div className="mt-1 text-[12px] text-fg-4">
                    {p.model} · {nameOf(p.categorySlug)}
                    {p.isSample && ` · ${t.sampleBadge}`}
                  </div>
                  <span className="mt-2 inline-block border border-accent px-2 py-[3px] text-[12px] text-accent">
                    {availabilityLabel(p)}
                  </span>
                </div>
              </Link>
              <dl className="mt-3 mb-0 grid grid-cols-3 gap-px bg-line text-[13px]">
                {(
                  [
                    [t.specYear, p.year ?? "—"],
                    [t.specHours, formatHours(p.hours)],
                    [t.specCapacity, formatCapacity(p.capacityTons)],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="bg-bg px-2 py-1.5">
                    <dt className="text-[11px] tracking-[.06em] text-fg-4 uppercase">{k}</dt>
                    <dd className="m-0 text-fg">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link
                  href={routes.product(p.slug)}
                  className="border border-field py-2.5 text-center text-[14px] text-fg hover:border-accent hover:text-accent"
                  aria-label={`${t.detail}: ${p.name} – ${p.model}`}
                >
                  {t.detail}
                </Link>
                <Link
                  href={quoteHref({ product: p.slug })}
                  className="on-accent bg-accent py-2.5 text-center text-[14px] font-semibold text-bg hover:bg-white hover:text-bg"
                  aria-label={`${t.quote}: ${p.name} – ${p.model}`}
                >
                  {t.quote}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      {list.length > 0 && (
        <div className="relative no-scrollbar hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] border-collapse text-[14px]">
            <thead>
              <tr className="text-left text-[12px] tracking-[.06em] text-fg-4 uppercase">
                <th className={th}>{t.colMachine}</th>
                <th className={th}>{t.specYear}</th>
                <th className={th}>{t.specHours}</th>
                <th className={th}>{t.specCapacity}</th>
                <th className={th}>{t.colStatus}</th>
                <th className="px-2 py-2.5">
                  <span className="sr-only">{t.detail}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.slug} className="border-t border-line hover:bg-side">
                  <td className={td}>
                    <Link
                      href={routes.product(p.slug)}
                      className="flex items-center gap-3.5 text-fg hover:text-fg"
                    >
                      <div className="relative aspect-[4/3] w-24 shrink-0 bg-line">
                        {p.images[0] && (
                          <CoverImage
                            image={p.images[0].image}
                            alt={p.images[0].alt}
                            sizes="96px"
                          />
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-white">{p.name}</div>
                        <div className="text-[12px] text-fg-4">
                          {p.model} · {nameOf(p.categorySlug)}
                          {p.isSample && ` · ${t.sampleBadge}`}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className={td}>{p.year ?? "—"}</td>
                  <td className={td}>{formatHours(p.hours)}</td>
                  <td className={td}>{formatCapacity(p.capacityTons)}</td>
                  <td className={td}>
                    <span className="border border-accent px-2 py-[3px] text-[12px] whitespace-nowrap text-accent">
                      {availabilityLabel(p)}
                    </span>
                  </td>
                  <td className={`${td} text-right whitespace-nowrap`}>
                    <Link
                      href={routes.product(p.slug)}
                      className="mr-3 text-[13px] text-fg"
                      aria-label={`${t.detail}: ${p.name} – ${p.model}`}
                    >
                      {t.detail}
                    </Link>
                    <Link
                      href={quoteHref({ product: p.slug })}
                      className="on-accent bg-accent px-3 py-[7px] text-[13px] font-semibold text-bg hover:bg-white hover:text-bg"
                      aria-label={`${t.quote}: ${p.name} – ${p.model}`}
                    >
                      {t.quote}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
