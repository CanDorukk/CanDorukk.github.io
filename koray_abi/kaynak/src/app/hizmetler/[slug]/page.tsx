import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { GalleryGrid } from "@/components/media/GalleryGrid";
import { VerticalVideo } from "@/components/media/VerticalVideo";
import { CoverImage } from "@/components/ui/CoverImage";
import { btnPrimary, Label, SubTitle } from "@/components/ui/typography";
import { servicePage as t } from "@/data/pages";
import { services } from "@/data/services";
import { categories } from "@/data/categories";
import { RichText } from "@/components/ui/RichText";
import { LinkChips } from "@/components/ui/LinkChips";
import { videosFor } from "@/lib/catalog";
import { hasRealBeforeAfter, showCaption, showSection } from "@/lib/content";
import { quoteHref, routes } from "@/lib/routes";
import { pageMetadata, serviceLd, shareImage } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { env } from "@/lib/env";
import { seo } from "@/data/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMetadata({
    title: seo.services[s.slug]?.title ?? s.title,
    description: seo.services[s.slug]?.description ?? s.intro,
    path: routes.service(s.slug),
    image: shareImage(s.image),
  });
}

const hatch = "bg-side";

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const vids = showSection("serviceVideos", true) ? videosFor(`service:${s.slug}`) : [];
  const showBody = !!s.body?.length && showSection("serviceDetails", !s.bodyIsDraft);
  const showBeforeAfter =
    !!s.beforeAfter?.length && showSection("beforeAfter", hasRealBeforeAfter(s));
  const others = services.filter((x) => x.slug !== s.slug);
  const related = (s.relatedCategories ?? [])
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter((c) => !!c);
  const photos = (s.photos?.items ?? []).filter((i) =>
    showSection("galleryImages", !i.image.placeholder),
  );

  return (
    <>
      <Breadcrumb current={t.breadcrumb} path={routes.service(s.slug)} name={s.title} />
      <JsonLd data={serviceLd(s, env.siteUrl)} />
      <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] border-b border-line">
        <div className="px-page py-[clamp(28px,4vw,48px)]">
          <Label className="mb-2.5">{t.eyebrow}</Label>
          <h1 className="mt-0 mb-3 font-display text-[clamp(30px,3.6vw,42px)] font-bold text-white">
            {s.title}
          </h1>
          <p className="mt-0 mb-[22px] max-w-[520px] leading-[1.65] text-fg-3">{s.intro}</p>
          <Link
            href={quoteHref({ service: s.slug })}
            className={`inline-block px-[22px] py-3 ${btnPrimary}`}
          >
            {t.cta}
          </Link>
        </div>
        <div className="relative min-h-[280px] bg-line">
          <CoverImage
            image={s.image}
            alt={s.image.alt}
            sizes="(min-width: 1180px) 40vw, (min-width: 760px) 50vw, 100vw"
            priority
            fit
          />
        </div>
      </section>
      <section className="px-page pt-10 pb-16">
        <h2 className="sr-only">{t.itemsTitle}</h2>
        <div className="border-t border-line">
          {s.items.map((it, i) => (
            <div
              key={it.title}
              className="grid grid-cols-[60px_minmax(0,1fr)_minmax(0,1.4fr)] items-baseline gap-4 border-b border-line py-[18px]"
            >
              <span className="font-display text-[22px] font-bold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="m-0 text-[15px] font-semibold text-white">{it.title}</h3>
              <p className="m-0 text-[14px] leading-[1.55] text-fg-3">{it.text}</p>
            </div>
          ))}
        </div>

        {showBody && s.body && (
          <>
            <SubTitle>{t.scopeTitle}</SubTitle>
            <div className="max-w-[820px] leading-[1.75] text-fg-2">
              {s.body.map((p, i) => (
                <p key={i} className="mt-0 mb-3.5 last:mb-0">
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </>
        )}

        {related.length > 0 && (
          <>
            <SubTitle>{t.relatedCategoriesTitle}</SubTitle>
            <LinkChips
              links={related.map((c) => ({ href: routes.category(c.slug), label: c.name }))}
            />
          </>
        )}

        {s.photos && photos.length > 0 && (
          <>
            <SubTitle>{s.photos.title}</SubTitle>
            <GalleryGrid items={photos} mobileScroll />
          </>
        )}

        {showBeforeAfter && s.beforeAfter && (
          <>
            <SubTitle>{t.beforeAfterTitle}</SubTitle>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3">
              {s.beforeAfter.map((b) => (
                <div key={b.title} className="border border-line p-2">
                  <div className="grid grid-cols-2 gap-1">
                    {(
                      [
                        [b.before, t.before, "text-fg-3"],
                        [b.after, t.after, "text-accent"],
                      ] as const
                    ).map(([img, label, tag]) => (
                      <div
                        key={label}
                        className={`relative flex aspect-square items-end p-1.5 ${hatch}`}
                      >
                        {img && (
                          <CoverImage
                            image={img}
                            alt={`${b.title} – ${label}`}
                            sizes="(min-width: 760px) 200px, 45vw"
                          />
                        )}
                        <span
                          className={`relative text-[12px] ${img ? "bg-bg/80 px-1.5 py-0.5" : ""} ${tag}`}
                        >
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 text-[14px]">
                    {b.title}{" "}
                    {!b.before && !b.after && (
                      <span className="text-fg-4">{t.beforeAfterPending}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {vids.length > 0 && (
          <>
            <SubTitle>{t.videosTitle}</SubTitle>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,230px))] gap-4">
              {vids.map((v) => (
                <VerticalVideo key={v.id} video={v} caption={showCaption(v)} />
              ))}
            </div>
          </>
        )}

        <h2 className="sr-only">{t.othersTitle}</h2>
        <div className="mt-10 flex flex-wrap gap-2">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={routes.service(o.slug)}
              className="border border-field px-3.5 py-[9px] text-[14px] text-fg hover:border-accent hover:text-accent"
            >
              {o.title} →
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
