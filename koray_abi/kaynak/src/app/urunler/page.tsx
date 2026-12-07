import { CatalogView } from "@/components/catalog/CatalogView";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { categories } from "@/data/categories";
import { catalogPage as t } from "@/data/pages";
import { publishedProducts } from "@/lib/catalog";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { seo } from "@/data/seo";
import { RichText } from "@/components/ui/RichText";

export const metadata = pageMetadata({
  ...seo.catalog,
  path: routes.catalog,
});

export default function CatalogPage() {
  return (
    <>
      <Breadcrumb current={t.breadcrumb} path={routes.catalog} />
      <CatalogView
        products={publishedProducts()}
        categories={categories.map(({ slug, name }) => ({ slug, name }))}
        activeCategory={null}
        title={t.allTitle}
        intro={
          <p className="mt-0 mb-6 max-w-[820px] leading-[1.75] text-fg-2">
            <RichText text={t.allIntro} />
          </p>
        }
      />
    </>
  );
}
