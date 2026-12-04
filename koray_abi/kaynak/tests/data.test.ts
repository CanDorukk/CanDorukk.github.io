import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { videos } from "@/data/videos";
import { availabilityLabel, formatCapacity, formatHours } from "@/lib/catalog";

const publicFile = (src: string) => existsSync(join(process.cwd(), "public", src));
const unique = (list: string[]) => new Set(list).size === list.length;

describe("veri bütünlüğü", () => {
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
    ];
    for (const s of srcs) expect(publicFile(s), s).toBe(true);
  });

  it("ürün görsellerinde alt metin var, ürün en az bir görsele sahip", () => {
    for (const p of products) {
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
