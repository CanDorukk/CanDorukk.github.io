import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalog/CatalogView";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { categories } from "@/data/categories";
import { catalogPage as t } from "@/data/pages";
import { publishedProducts } from "@/lib/catalog";
import { routes } from "@/lib/routes";
import { pageMetadata, shareImage } from "@/lib/seo";
import { seo } from "@/data/seo";
import { services } from "@/data/services";
import { servicePage } from "@/data/pages";
import { RichText } from "@/components/ui/RichText";
import { LinkChips } from "@/components/ui/LinkChips";
import type { Category } from "@/data/types";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMetadata({
    title: seo.categories[c.slug]?.title ?? c.name,
    description: seo.categories[c.slug]?.description ?? c.short,
    path: routes.category(c.slug),
    image: shareImage(c.ogImage ?? c.image),
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <>
      <Breadcrumb
        current={t.breadcrumb}
        path={routes.category(c.slug)}
        name={c.name}
        parent={{ name: t.breadcrumb, path: routes.catalog }}
      />
      <CatalogView
        products={publishedProducts()}
        categories={categories.map(({ slug, name }) => ({ slug, name }))}
        activeCategory={c.slug}
        title={seo.categories[c.slug]?.h1 ?? c.name}
        intro={<CategoryIntro category={c} />}
      />
    </>
  );
}

/** Kategori açıklaması ve ilgili hizmet bağlantıları (Demo 6 metin ve çip stilleri). */
function CategoryIntro({ category: c }: { category: Category }) {
  const related = (c.relatedServices ?? [])
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s) => !!s);
  if (!c.description?.length && !related.length) return null;
  return (
    <div className="mb-6">
      <div className="max-w-[820px] leading-[1.75] text-fg-2">
        {c.description?.map((p, i) => (
          <p key={i} className="mt-0 mb-3.5 last:mb-0">
            <RichText text={p} />
          </p>
        ))}
      </div>
      {related.length > 0 && (
        <>
          <h2 className="mt-5 mb-2.5 text-[12px] font-normal tracking-[.2em] text-fg-4 uppercase">
            {servicePage.relatedServicesTitle}
          </h2>
          <LinkChips
            links={related.map((s) => ({ href: routes.service(s.slug), label: s.title }))}
          />
        </>
      )}
    </div>
  );
}
