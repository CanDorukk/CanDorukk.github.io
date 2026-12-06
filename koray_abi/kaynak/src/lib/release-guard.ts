import { categories } from "@/data/categories";
import { gallery } from "@/data/gallery";
import { home } from "@/data/home";
import { legalPages } from "@/data/pages";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { videos } from "@/data/videos";
import type { ImageAsset } from "@/data/types";
import { hasRealBeforeAfter, visibleProducts } from "./content";

export interface ReleaseReport {
  /** Zorunlu: biri bile varsa yayın build'i durur. */
  blockers: string[];
  /** İsteğe bağlı: ilgili bölüm yayında otomatik gizlenir veya stok görsel kalır; yayını engellemez. */
  warnings: string[];
}

export function releaseReport(): ReleaseReport {
  const blockers: string[] = [];
  const warnings: string[] = [];

  // — Zorunlu —
  if (site.placeholder)
    blockers.push("Firma adı, telefonlar, e-posta, adres ve telif notu geçici (src/data/site.ts)");
  if (!site.textsApproved)
    blockers.push(
      "Site metinleri (ana sayfa, kurumsal, kategori/hizmet açıklamaları) müşteri onayı bekliyor (src/data/site.ts → textsApproved)",
    );
  for (const [slug, p] of Object.entries(legalPages))
    if (!p.approved)
      blockers.push(`Yasal metin müşteri onayı bekliyor: /${slug}/ (src/data/pages.ts → approved)`);
  const live = visibleProducts(true);
  for (const p of live)
    if (p.images.some((i) => i.image.placeholder))
      blockers.push(`Gerçek ilanda geçici görsel: ${p.slug}`);
  const used: ImageAsset[] = [
    home.hero.image,
    home.about.image,
    ...categories.map((c) => c.image),
    ...services.map((s) => s.image),
  ];
  // Müşteri fotoğrafları: kullanım onayı yoksa yayın durur.
  const clientPhotos = [
    ...used,
    ...gallery.flatMap((g) => g.items.map((i) => i.image)),
    ...services.flatMap((s) => s.photos?.items.map((i) => i.image) ?? []),
  ].filter((i) => i.client && !i.usageApproved);
  for (const src of new Set(clientPhotos.map((i) => i.src)))
    blockers.push(
      `Müşteri fotoğrafının yayın onayı yok: ${src} (src/data/images.ts → usageApproved)`,
    );
  const unlicensed = new Set(used.filter((i) => i.placeholder && !i.license).map((i) => i.src));
  for (const src of unlicensed)
    blockers.push(`Kaynağı/lisansı bilinmeyen geçici görsel: ${src} (src/data/images.ts)`);

  // — İsteğe bağlı —
  if (!site.whatsapp) warnings.push("WhatsApp numarası yok → WhatsApp butonları gizlenir");
  const stock = new Set(used.filter((i) => i.placeholder && i.license).map((i) => i.src));
  if (stock.size)
    warnings.push(`${stock.size} stok görsel (lisanslı) kategori/hizmet alanlarında kullanılıyor`);
  if (gallery.some((g) => g.items.some((i) => i.image.placeholder)))
    warnings.push("Galeri fotoğrafları geçici → yayında yalnızca gerçek fotoğraflar gösterilir");
  for (const s of services) {
    if (s.beforeAfter?.length && !hasRealBeforeAfter(s))
      warnings.push(`Öncesi/sonrası fotoğrafları yok (${s.slug}) → bölüm gizlenir`);
    if (s.body?.length && s.bodyIsDraft)
      warnings.push(`Hizmet kapsamı metni teyit edilmedi (${s.slug}) → bölüm gizlenir`);
  }
  if (!videos.some((v) => v.placements.some((p) => p.startsWith("service:"))))
    warnings.push("Hizmet sayfalarına uygun video yok → video bölümü gizlenir");
  for (const v of videos)
    if (v.placeholderText)
      warnings.push(`Video başlığı teyit edilmedi (${v.id}) → başlık/açıklama gizlenir`);
  const samples = products.filter((p) => p.published && p.isSample).length;
  if (samples) warnings.push(`${samples} örnek ilan yayında üretilmez`);
  if (live.length === 0)
    warnings.push(
      "Yayında gerçek ilan yok → ana sayfa ilan bölümü gizlenir, katalog boş durumu gösterilir",
    );

  return { blockers, warnings };
}

/** Yayın build'inde zorunlu eksik varsa build'i durdurur. */
export function assertReleaseReady(isRelease: boolean) {
  if (!isRelease) return;
  const { blockers } = releaseReport();
  if (blockers.length) {
    throw new Error(`Yayın build'i durduruldu (zorunlu içerik eksik):\n- ${blockers.join("\n- ")}`);
  }
}
