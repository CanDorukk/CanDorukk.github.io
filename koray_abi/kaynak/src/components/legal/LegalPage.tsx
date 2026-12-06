import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Label, PageTitle } from "@/components/ui/typography";
import { legalPages, type LegalSlug } from "@/data/pages";

/** Demo 6'da karşılığı yok; Kurumsal sayfasının tasarım diliyle. */
export function LegalPage({ slug }: { slug: LegalSlug }) {
  const p = legalPages[slug];
  return (
    <>
      <Breadcrumb current={p.title} path={`/${slug}/`} />
      <section className="max-w-[880px] px-page pt-10 pb-16">
        <Label className="mb-2.5">Yasal Bilgilendirme</Label>
        <PageTitle>{p.title}</PageTitle>
        {p.placeholder && (
          <div className="mb-6 border-l-2 border-accent bg-side px-3.5 py-2.5 text-[13px] text-fg-2">
            Bu sayfa geçici içeriktir; nihai metin firma tarafından sağlanacaktır.
          </div>
        )}
        <div className="leading-[1.75] text-fg-2">
          {p.paragraphs.map((t, i) => (
            <p key={i} className="mt-0 mb-3.5">
              {t}
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
