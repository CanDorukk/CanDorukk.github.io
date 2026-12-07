// Tüm site içi URL'ler buradan üretilir (trailingSlash: true ile uyumlu).
export const routes = {
  home: "/",
  about: "/kurumsal/",
  catalog: "/urunler/",
  category: (slug: string) => `/urunler/kategori/${slug}/`,
  product: (slug: string) => `/urunler/${slug}/`,
  service: (slug: string) => `/hizmetler/${slug}/`,
  kalmar: "/kalmar-makineleri/",
  gallery: "/galeri/",
  contact: "/iletisim/",
  kvkk: "/kvkk/",
  privacy: "/gizlilik/",
  cookies: "/cerez-politikasi/",
} as const;

/** İletişim sayfasına ürün/hizmet bağlamıyla teklif bağlantısı. */
export function quoteHref(ctx: { product?: string; service?: string; request?: string }): string {
  const p = new URLSearchParams();
  if (ctx.product) p.set("urun", ctx.product);
  if (ctx.service) p.set("hizmet", ctx.service);
  if (ctx.request) p.set("talep", ctx.request);
  const s = p.toString();
  return s ? `${routes.contact}?${s}` : routes.contact;
}
