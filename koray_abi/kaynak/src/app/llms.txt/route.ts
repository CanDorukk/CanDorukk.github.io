import { categories } from "@/data/categories";
import { seo } from "@/data/seo";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { withBase } from "@/lib/base-path";
import { publishedProducts } from "@/lib/catalog";
import { env } from "@/lib/env";
import { routes } from "@/lib/routes";

export const dynamic = "force-static";

/**
 * llms.txt: yapay zekâ arama araçları (ChatGPT, Perplexity, Gemini vb.) için sitenin kısa,
 * düz metin özeti. Yalnızca veri dosyalarındaki doğrulanmış bilgiler kullanılır.
 */
export function GET() {
  const url = (p: string) => `${env.siteUrl}${withBase(p)}`;
  const lines = [
    `# ${site.brand.full}`,
    "",
    `> ${seo.home.description}`,
    "",
    `${site.footerText} ${site.copyrightNote.replace(/^© \d+ [^.]+\. /, "")}`,
    "",
    "## İletişim",
    "",
    `- İletişim kişisi: ${site.contactPerson}`,
    `- Telefon: ${site.phone}`,
    `- E-posta: ${site.email}`,
    `- Adres: ${site.address}`,
    `- Teklif ve talep formu: ${url(routes.contact)}`,
    "",
    "## Hizmetler",
    "",
    ...services.map(
      (s) =>
        `- [${s.title}](${url(routes.service(s.slug))}): ${seo.services[s.slug]?.description ?? s.intro}`,
    ),
    "",
    "## Makine kategorileri",
    "",
    ...categories.map(
      (c) =>
        `- [${seo.categories[c.slug]?.title ?? c.name}](${url(routes.category(c.slug))}): ${seo.categories[c.slug]?.description ?? c.short}`,
    ),
    "",
    publishedProducts().length
      ? `Güncel satılık ve kiralık makine ilanları: ${url(routes.catalog)}`
      : "Şu anda yayında makine ilanı yoktur; güncel satılık veya kiralık makine bilgisi için firmayla iletişime geçilmelidir.",
    "",
    "## Diğer sayfalar",
    "",
    `- [Hakkımızda](${url(routes.about)})`,
    `- [Galeri ve videolar](${url(routes.gallery)})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
