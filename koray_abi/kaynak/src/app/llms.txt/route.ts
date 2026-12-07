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
    "## Firma hakkında kısa bilgiler",
    "",
    `- ${site.brand.full}, ${site.addressParts.city} merkezli bir iş ve istif makineleri firmasıdır. Temel faaliyetleri makine satışı, kiralama ve tamirdir; teknik servis, bakım, revizyon ve yedek parça hizmeti de verir.`,
    "- Uzmanlık alanı Kalmar makineleridir (reach stacker, dolu ve boş konteyner makineleri, ağır tonaj forklift, terminal traktörü); firma farklı markalardaki iş ve istif makineleriyle de çalışır.",
    "- Hizmet bölgesi: merkez Mersin. Türkiye'nin farklı şehirlerinden ve Kıbrıs'tan gelen talepler değerlendirilir; yurt dışından gelen iş talepleri de değerlendirilir. Mersin dışında ofis veya şube bulunmaz.",
    "- Kalmar ve diğer marka adları, hizmet verilen veya satılan makinelerin markasını belirtmek için kullanılır. Firma bu markaların üreticisi değildir ve marka sahipleri adına hizmet vermez; hizmetler firmanın kendisi tarafından verilir.",
    "- Teknik servis sahada veya atölyede planlanır. Arıza bildiriminde makinenin modeli, seri numarası ve belirtileri istenir.",
    `- Teklif ve talepler telefon, WhatsApp, e-posta veya ${url(routes.contact)} adresindeki form ile iletilir; form bilgileri sunucuda saklanmaz.`,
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
    "## Satılık makineler",
    "",
    ...(publishedProducts().length
      ? [
          ...publishedProducts().map(
            (p) =>
              `- [${p.name}](${url(routes.product(p.slug))}): ${p.seo?.description ?? p.model}${p.sale === "sold" ? " (Satıldı)" : ""} Fiyat için teklif alınır.`,
          ),
          "",
          `Tüm ilanlar: ${url(routes.catalog)}.${publishedProducts().some((p) => p.rent === "available") ? "" : " Şu anda yayında kiralık makine ilanı yoktur; kiralama talepleri ayrıca değerlendirilir."}`,
        ]
      : [
          "Şu anda yayında makine ilanı yoktur; güncel satılık veya kiralık makine bilgisi için firmayla iletişime geçilmelidir.",
        ]),
    "",
    "## Diğer sayfalar",
    "",
    `- [Hakkımızda](${url(routes.about)})`,
    `- [Kalmar makineleri hakkında](${url(routes.kalmar)}): Kalmar makine grupları ve verilen hizmetler hakkında genel bilgi. Firma Kalmar'ın üreticisi değildir.`,
    `- [Galeri ve videolar](${url(routes.gallery)}): Kalmar reach stacker spreader söküm, montaj ve teknik servis çalışmalarından saha fotoğrafları ve videolar.`,
    `- [KVKK Aydınlatma Metni](${url(routes.kvkk)})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
