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

export const metadata = pageMetadata({
  title: t.title,
  description: t.description,
  path: routes.gallery,
});

export default function GalleryPage() {
  const vids = showSection("galleryVideos", true) ? videosFor("gallery") : [];
  const photos = gallery.filter((g) => showSection("galleryImages", !g.image.placeholder));
  return (
    <>
      <Breadcrumb current={t.breadcrumb} />
      <section className="px-page pt-8 pb-16">
        <PageTitle>{t.title}</PageTitle>
        {vids.length > 0 && (
          <div className="mb-7 grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-4">
            {vids.map((v) => (
              <VerticalVideo key={v.id} video={v} caption={showCaption(v)} />
            ))}
          </div>
        )}
        {photos.length > 0 && <GalleryGrid items={photos} />}
      </section>
    </>
  );
}
