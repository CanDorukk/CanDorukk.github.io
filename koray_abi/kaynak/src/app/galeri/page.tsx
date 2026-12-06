import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { GalleryGrid } from "@/components/media/GalleryGrid";
import { VerticalVideo } from "@/components/media/VerticalVideo";
import { PageTitle } from "@/components/ui/typography";
import { gallery } from "@/data/gallery";
import { galleryPage as t } from "@/data/pages";
import { videosFor } from "@/lib/catalog";
import { showCaption, showSection } from "@/lib/content";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { seo } from "@/data/seo";

export const metadata = pageMetadata({
  ...seo.gallery,
  path: routes.gallery,
});

export default function GalleryPage() {
  const vids = showSection("galleryVideos", true) ? videosFor("gallery") : [];
  const groups = gallery
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => showSection("galleryImages", !i.image.placeholder)),
    }))
    .filter((g) => g.items.length > 0);
  return (
    <>
      <Breadcrumb current={t.breadcrumb} path={routes.gallery} />
      <section className="px-page pt-8 pb-16">
        <PageTitle>{t.title}</PageTitle>
        {vids.length > 0 && (
          <div className="mb-7 grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-4">
            {vids.map((v) => (
              <VerticalVideo key={v.id} video={v} caption={showCaption(v)} />
            ))}
          </div>
        )}
        {groups.map((g, i) => (
          <section key={g.title} aria-labelledby={`galeri-${i}`}>
            <div
              className={`mb-4 flex items-end justify-between gap-4 border-b border-line pb-3 ${i === 0 && vids.length === 0 ? "" : "mt-12"}`}
            >
              <h2
                id={`galeri-${i}`}
                className="m-0 flex items-center gap-3 font-display text-[26px] font-bold text-white"
              >
                <span aria-hidden className="h-[3px] w-6 bg-accent" />
                {g.title}
              </h2>
              <span className="shrink-0 text-[13px] text-fg-4">
                {g.items.length} {t.photoCount}
              </span>
            </div>
            <GalleryGrid items={g.items} />
          </section>
        ))}
      </section>
    </>
  );
}
