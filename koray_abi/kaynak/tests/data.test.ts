import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { categories } from "@/data/categories";
import { gallery } from "@/data/gallery";
import { images } from "@/data/images";
import type { ImageAsset } from "@/data/types";
import { products as liveProducts } from "@/data/products";
import { services } from "@/data/services";
import { videos } from "@/data/videos";
import { availabilityLabel, formatCapacity, formatHours } from "@/lib/catalog";
import { visibleProducts } from "@/lib/content";
import { releaseReport } from "@/lib/release-guard";
import { sampleProducts } from "./fixtures/sample-products";

// Yayındaki ilanlar + test için tutulan örnek ilanlar (ilan şablonu ve veri kuralları birlikte denetlenir).
const products = [...liveProducts, ...sampleProducts];

const publicFile = (src: string) => existsSync(join(process.cwd(), "public", src));
const unique = (list: string[]) => new Set(list).size === list.length;

describe("veri bütünlüğü", () => {
  it("aktif katalogda örnek ilan yok", () => {
    expect(liveProducts.filter((p) => p.isSample).map((p) => p.slug)).toEqual([]);
  });

  it("slug'lar benzersiz ve URL uyumlu", () => {
    for (const list of [categories, products, services]) {
      const slugs = list.map((x) => x.slug);
      expect(unique(slugs)).toBe(true);
      for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
    expect(unique(videos.map((v) => v.id))).toBe(true);
  });

  it("ürünler var olan kategorilere bağlı", () => {
    const slugs = new Set(categories.map((c) => c.slug));
    for (const p of products) expect(slugs.has(p.categorySlug), p.slug).toBe(true);
  });

  it("tüm görsel ve video dosyaları public/ altında mevcut", () => {
    const srcs = [
      ...categories.map((c) => c.image.src),
      ...services.map((s) => s.image.src),
      ...products.flatMap((p) => p.images.map((i) => i.image.src)),
      ...videos.flatMap((v) => [v.src, v.poster]).filter((s): s is string => !!s),
      ...gallery.flatMap((g) => g.items.map((i) => i.image.src)),
      ...services.flatMap((s) => s.photos?.items.map((i) => i.image.src) ?? []),
    ];
    for (const s of srcs) expect(publicFile(s), s).toBe(true);
  });

  it("ürün görsellerinde alt metin var, yayındaki ürün en az bir görsele sahip", () => {
    for (const p of products.filter((x) => x.published)) {
      expect(p.images.length).toBeGreaterThan(0);
      for (const i of p.images) expect(i.alt.trim()).not.toBe("");
    }
  });

  it("videolar 9:16 oranında", () => {
    for (const v of videos) expect(Math.abs(v.width / v.height - 9 / 16)).toBeLessThan(0.01);
  });
});

describe("etiketler", () => {
  it("satış ve kiralama durumlarını bağımsız etiketler", () => {
    expect(availabilityLabel({ sale: "available", rent: "available" })).toBe("Satılık / Kiralık");
    expect(availabilityLabel({ sale: "available", rent: null })).toBe("Satılık");
    expect(availabilityLabel({ sale: null, rent: "available" })).toBe("Kiralık");
    expect(availabilityLabel({ sale: "sold", rent: "available" })).toBe("Kiralık");
    expect(availabilityLabel({ sale: "sold", rent: null })).toBe("Satıldı");
  });
  it("sayıları Türkçe biçimler", () => {
    expect(formatHours(21500)).toBe("21.500 s");
    expect(formatCapacity(undefined)).toBe("—");
  });
});

describe("ürün görselleri", () => {
  it("bir ürün aynı görseli iki kez kullanmaz", () => {
    for (const p of products) {
      const srcs = p.images.map((i) => i.image.src);
      expect(new Set(srcs).size, p.slug).toBe(srcs.length);
    }
  });
});

describe("müşteri fotoğrafları", () => {
  const client = (Object.values(images) as ImageAsset[]).filter((i) => i.client);

  it("8 fotoğrafın tamamı galeride, alt metinli ve dosyası mevcut", () => {
    expect(new Set(client.map((i) => i.src)).size).toBe(8);
    const inGallery = gallery.flatMap((g) => g.items);
    for (const i of client) {
      expect(
        inGallery.some((g) => g.image.src === i.src),
        i.src,
      ).toBe(true);
      expect(i.alt?.trim(), i.src).toBeTruthy();
      expect(publicFile(i.src), i.src).toBe(true);
    }
  });

  it("saha fotoğrafları ilan veya öncesi/sonrası olarak kullanılmaz; ilan görselleri ürün klasöründen", () => {
    for (const p of products)
      for (const i of p.images.filter((x) => x.image.client))
        expect(i.image.src, p.slug).toMatch(/^\/images\/urunler\//);
    for (const s of services)
      for (const b of s.beforeAfter ?? []) expect(b.before?.client || b.after?.client).toBeFalsy();
  });

  it("SISU ve Hyster fotoğrafları Kalmar olarak etiketlenmez", () => {
    expect((images.reachStackerSisu as ImageAsset).alt).not.toMatch(/kalmar/i);
    expect((images.agirForkliftHyster as ImageAsset).alt).not.toMatch(/kalmar/i);
  });

  it("kullanım onayı yoksa yayın build'i durur", () => {
    const unapproved = client.filter((i) => !i.usageApproved);
    const { blockers } = releaseReport();
    for (const i of unapproved)
      expect(
        blockers.some((b) => b.includes(i.src)),
        i.src,
      ).toBe(true);
  });
});

describe("gerçek ilanlar (2026-12-07)", () => {
  it("Kalmar DRS4531-S5: etiket değerleri, fiyat/saat uydurulmaz, katalog ayrı", () => {
    const p = products.find((x) => x.slug === "kalmar-drs4531-s5-reach-stacker")!;
    expect(p).toMatchObject({ year: 2000, capacityTons: 45, brand: "Kalmar", published: true });
    expect(p.hours).toBeUndefined();
    const specs = JSON.stringify(p.specs);
    expect(specs).toContain("69.500 kg");
    expect(specs).toContain("45419");
    expect(specs).not.toMatch(/68\.?500|garanti|saat/i);
    expect(p.catalogSpecs?.note).toMatch(/bu makineye özel ölçüm değildir/);
    expect(p.catalogSpecs?.sources.length).toBeGreaterThan(0);
  });
  it("taslak ilanlar yayında listelenmez", () => {
    const draft = products.filter((x) => !x.published).map((x) => x.slug);
    expect(draft).toContain("kalmar-reach-stacker-taslak");
    for (const slug of draft) expect(visibleProducts(true).map((x) => x.slug)).not.toContain(slug);
  });
});
