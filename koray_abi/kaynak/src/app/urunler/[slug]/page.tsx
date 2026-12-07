import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import { PhoneText } from "@/components/contact/PhoneText";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { CoverImage } from "@/components/ui/CoverImage";
import { btnOutline, btnPrimary } from "@/components/ui/typography";
import { catalogPage, productPage as t } from "@/data/pages";
import { site } from "@/data/site";
import {
  availabilityLabel,
  categoryName,
  conditionLabels,
  formatCapacity,
  formatHours,
  publishedProducts,
  relatedProducts,
} from "@/lib/catalog";
import { quoteHref, routes } from "@/lib/routes";
import { pageMetadata, productLd, shareImage } from "@/lib/seo";
import { RichText } from "@/components/ui/RichText";
import { LinkChips } from "@/components/ui/LinkChips";
import { services } from "@/data/services";
import { whatsappHref } from "@/lib/contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { env } from "@/lib/env";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
/**
 * Statik export en az bir rota ister. Yayında ilan yoksa tek bir yer tutucu ("_") üretilir;
 * bu sayfa 404 içeriği gösterir, noindex'tir, sitemap'te ve sitede bağlantısı yoktur.
 */
const EMPTY_SLUG = "_";
export const generateStaticParams = () => {
  const params = publishedProducts().map((p) => ({ slug: p.slug }));
  return params.length ? params : [{ slug: EMPTY_SLUG }];
};

const find = async (props: Props) => {
  const slug = (await props.params).slug;
  return publishedProducts().find((p) => p.slug === slug);
};

export async function generateMetadata(props: Props) {
  const p = await find(props);
  if (!p) return { robots: { index: false, follow: false } };
  return pageMetadata({
    title: p.seo?.title ?? `${p.name} – ${p.model}`,
    description:
      p.seo?.description ??
      `${categoryName(p.categorySlug)} · ${availabilityLabel(p)} · ${conditionLabels[p.condition]}${p.year ? ` · ${p.year}` : ""}`,
    path: routes.product(p.slug),
    image: p.images[0] ? shareImage(p.images[0].image) : undefined,
  });
}

const cta = "p-3 text-center font-semibold";

export default async function ProductPage(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  const cat = categoryName(p.categorySlug);
  const rows: [string, string][] = [
    [t.rows.model, p.model],
    [t.rows.year, p.year ? String(p.year) : "—"],
    // Çalışma saati bilinmiyorsa satır gösterilmez (uydurulmaz).
    ...(p.hours != null ? [[t.rows.hours, formatHours(p.hours)] as [string, string]] : []),
    [t.rows.capacity, formatCapacity(p.capacityTons)],
    [t.rows.condition, conditionLabels[p.condition]],
    [t.rows.availability, availabilityLabel(p)],
    ...p.specs.map((s): [string, string] => [s.label, s.value]),
  ];
  const forSale = p.sale === "available" || p.sale === "reserved";
  const forRent = p.rent === "available";
  const wa = whatsappHref(t.whatsappText(p.name, `${env.siteUrl}${routes.product(p.slug)}`));
  const relatedServices = (p.relatedServices ?? [])
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s) => !!s);
  const listedIn = [p.categorySlug, ...(p.extraCategorySlugs ?? [])];

  return (
    <>
      <Breadcrumb
        current={`Ürünler / ${cat}`}
        path={routes.product(p.slug)}
        name={p.name}
        parent={[
          { name: catalogPage.breadcrumb, path: routes.catalog },
          { name: cat, path: routes.category(p.categorySlug) },
        ]}
      />
      <JsonLd data={productLd(p, cat, env.siteUrl)} />
      <section className="px-page pt-6 pb-16">
        <ProductGallery items={p.images} />
        <div className="mt-7 grid grid-cols-[minmax(0,1fr)] items-start gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <Link
              href={routes.category(p.categorySlug)}
              className="block text-[12px] tracking-[.2em] text-accent"
            >
              {cat}
            </Link>
            <h1 className="mt-1.5 mb-1 font-display text-[clamp(28px,3.4vw,38px)] font-bold text-white">
              {p.name}
            </h1>
            <div className="mb-5 text-fg-3">
              {p.model} · {conditionLabels[p.condition]}
              {p.isSample && ` · ${catalogPage.sampleBadge}`}
            </div>
            <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px border border-line bg-line">
              {rows.map(([k, v]) => (
                <div key={k} className="bg-bg px-3.5 py-3">
                  <dt className="text-[12px] text-fg-4">{k}</dt>
                  <dd className="m-0 font-medium text-white">{v}</dd>
                </div>
              ))}
            </dl>
            {p.isSample && <p className="mt-3 mb-0 text-[12px] text-fg-4">{t.sampleNotice}</p>}
            {p.description?.length ? (
              <>
                <h2 className="mt-9 mb-3 font-display text-[26px] font-bold text-white">
                  {t.descriptionTitle}
                </h2>
                <div className="leading-[1.75] text-fg-2">
                  {p.description.map((d, i) => (
                    <p key={i} className="mt-0 mb-3.5 last:mb-0">
                      <RichText text={d} />
                    </p>
                  ))}
                </div>
              </>
            ) : null}
            {p.catalogSpecs && (
              <>
                <h2 className="mt-9 mb-3 font-display text-[26px] font-bold text-white">
                  {p.catalogSpecs.title}
                </h2>
                <p className="mt-0 mb-3.5 text-[14px] leading-[1.6] text-fg-3">
                  {p.catalogSpecs.note}
                </p>
                <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px border border-line bg-line">
                  {p.catalogSpecs.rows.map((r) => (
                    <div key={r.label} className="bg-bg px-3.5 py-3">
                      <dt className="text-[12px] text-fg-4">{r.label}</dt>
                      <dd className="m-0 font-medium text-white">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 mb-0 text-[12px] text-fg-4">
                  {t.sources}{" "}
                  {p.catalogSpecs.sources.map((s, i) => (
                    <span key={s.href}>
                      {i > 0 && " · "}
                      <a href={s.href} target="_blank" rel="noopener noreferrer nofollow">
                        {s.label}
                      </a>
                    </span>
                  ))}
                </p>
              </>
            )}
            {relatedServices.length > 0 && (
              <>
                <h2 className="mt-9 mb-3 font-display text-[26px] font-bold text-white">
                  {t.relatedServicesTitle}
                </h2>
                <LinkChips
                  links={relatedServices.map((s) => ({
                    href: routes.service(s.slug),
                    label: s.title,
                  }))}
                />
              </>
            )}
            {listedIn.length > 1 && (
              <>
                <h2 className="mt-7 mb-3 text-[12px] font-normal tracking-[.2em] text-fg-4 uppercase">
                  {t.categoriesTitle}
                </h2>
                <LinkChips
                  links={listedIn.map((slug) => ({
                    href: routes.category(slug),
                    label: categoryName(slug),
                  }))}
                />
              </>
            )}
          </div>
          <div className="sticky top-5 flex flex-col gap-2.5 border border-t-[3px] border-line border-t-accent bg-side p-[22px]">
            <div className="font-semibold text-white">{t.boxTitle}</div>
            <div className="text-[13px] text-fg-3">{availabilityLabel(p)}</div>
            {forSale && (
              <Link
                href={quoteHref({ product: p.slug, request: "satis" })}
                className={`${cta} ${btnPrimary}`}
              >
                {t.saleCta}
              </Link>
            )}
            {forRent && (
              <Link
                href={quoteHref({ product: p.slug, request: "kiralama" })}
                className={`${cta} py-[11px] ${btnOutline}`}
              >
                {t.rentCta}
              </Link>
            )}
            {!forSale && !forRent && (
              <Link href={quoteHref({ product: p.slug })} className={`${cta} ${btnPrimary}`}>
                {t.quoteCta}
              </Link>
            )}
            {wa && forSale && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cta} py-[11px] ${btnOutline}`}
              >
                {t.whatsappCta}
              </a>
            )}
            <div className="mt-1.5 text-[13px] text-fg-3">
              {t.quickInfo} <PhoneText phone={site.phone} className="text-white" />
            </div>
          </div>
        </div>
        {relatedProducts(p, 3).length > 0 && (
          <>
            <h2 className="mt-12 mb-3.5 font-display text-[26px] font-bold text-white">
              {t.related}
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-3">
              {relatedProducts(p, 3).map((r) => (
                <Link
                  key={r.slug}
                  href={routes.product(r.slug)}
                  className="block border border-line bg-side text-fg hover:border-accent hover:text-fg"
                >
                  <div className="relative aspect-video bg-line">
                    {r.images[0] && (
                      <CoverImage
                        image={r.images[0].image}
                        alt={r.images[0].alt}
                        sizes="(min-width: 1180px) 30vw, (min-width: 760px) 50vw, 100vw"
                      />
                    )}
                  </div>
                  <div className="px-3.5 py-3">
                    <div className="font-semibold">{r.name}</div>
                    <div className="text-[13px] text-fg-4">
                      {r.model} · {availabilityLabel(r)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
