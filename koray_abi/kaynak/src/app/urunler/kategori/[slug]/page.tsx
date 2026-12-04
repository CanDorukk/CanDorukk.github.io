import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalog/CatalogView";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { categories } from "@/data/categories";
import { catalogPage as t } from "@/data/pages";
import { publishedProducts } from "@/lib/catalog";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMetadata({
    title: c.name,
    description: c.short,
    path: routes.category(c.slug),
    image: c.image.src,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <>
      <Breadcrumb current={t.breadcrumb} />
      <CatalogView
        products={publishedProducts()}
        categories={categories.map(({ slug, name }) => ({ slug, name }))}
        activeCategory={c.slug}
        title={c.name}
      />
    </>
  );
}
