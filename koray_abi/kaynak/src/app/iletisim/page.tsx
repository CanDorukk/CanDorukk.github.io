import { PhoneText } from "@/components/contact/PhoneText";
import { QuoteForm } from "@/components/contact/QuoteForm";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageTitle } from "@/components/ui/typography";
import { contactPage as t } from "@/data/contact";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { publishedProducts } from "@/lib/catalog";
import { contactEnabled, whatsappHref } from "@/lib/contact";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { seo } from "@/data/seo";

export const metadata = pageMetadata({
  ...seo.contact,
  path: routes.contact,
});

export default function ContactPage() {
  const products = publishedProducts().map((p) => ({
    slug: p.slug,
    label: `${p.name} – ${p.model}`,
  }));
  const svc = services.map((s) => ({ slug: s.slug, label: s.title }));
  const wa = whatsappHref();
  return (
    <>
      <Breadcrumb current={t.breadcrumb} path={routes.contact} />
      <section className="px-page pt-8 pb-16">
        <PageTitle>{t.title}</PageTitle>
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="min-w-0 border border-line p-[clamp(18px,3vw,28px)]">
            <QuoteForm products={products} services={svc} />
          </div>
          <div className="flex flex-col gap-px border border-line bg-line">
            {site.phoneLines.map((l) => (
              <div key={l.label} className="bg-bg px-4 py-3.5">
                <div className="text-[12px] text-fg-4">{l.label}</div>
                <PhoneText phone={l.phone} className="font-semibold text-white" />
              </div>
            ))}
            {wa && site.whatsapp && (
              <div className="bg-bg px-4 py-3.5">
                <div className="text-[12px] text-fg-4">{t.whatsappLabel}</div>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white"
                >
                  {site.whatsapp}
                </a>
              </div>
            )}
            <div className="bg-bg px-4 py-3.5 text-[14px] leading-[1.7] text-fg-2">
              {contactEnabled.email ? (
                <a href={`mailto:${site.email}`}>{site.email}</a>
              ) : (
                site.email
              )}
              <br />
              {site.address}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
