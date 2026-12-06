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
        <p className="mt-0 mb-6 text-[13px] text-fg-4">Son güncelleme: {p.updated}</p>
        <div className="leading-[1.75] text-fg-2">
          {p.blocks.map((b, i) =>
            typeof b === "string" ? (
              <p key={i} className="mt-0 mb-3.5">
                {b}
              </p>
            ) : "h" in b ? (
              <h2 key={i} className="mt-8 mb-3 font-display text-[22px] font-bold text-white">
                {b.h}
              </h2>
            ) : (
              <ul key={i} className="mt-0 mb-3.5 list-disc pl-5">
                {b.list.map((li) => (
                  <li key={li} className="mb-1.5">
                    {li}
                  </li>
                ))}
              </ul>
            ),
          )}
        </div>
      </section>
    </>
  );
}
