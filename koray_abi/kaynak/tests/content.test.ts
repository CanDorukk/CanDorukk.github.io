import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { videos } from "@/data/videos";
import { hasRealBeforeAfter, showCaption, showSection, visibleProducts } from "@/lib/content";
import { releaseReport } from "@/lib/release-guard";

describe("yayın görünürlüğü", () => {
  it("örnek ilanlar yalnızca önizleme build'inde listelenir", () => {
    expect(visibleProducts(false).length).toBe(products.filter((p) => p.published).length);
    expect(visibleProducts(true).some((p) => p.isSample)).toBe(false);
  });
  it("geçici isteğe bağlı içerik yayında gizlenir, gerçek içerik gösterilir", () => {
    expect(showSection("beforeAfter", false, false)).toBe(true);
    expect(showSection("beforeAfter", false, true)).toBe(false);
    expect(showSection("beforeAfter", true, true)).toBe(true);
  });
  it("öncesi/sonrası fotoğrafları gelmeden bölüm gerçek sayılmaz", () => {
    const rev = services.find((s) => s.slug === "revizyon")!;
    expect(hasRealBeforeAfter(rev)).toBe(false);
  });
  it("teyitsiz video başlıkları yayında gizlenir", () => {
    const v = videos[0]!;
    expect(showCaption(v, false)).toBe(true);
    expect(showCaption({ ...v, placeholderText: true }, true)).toBe(false);
    expect(showCaption({ ...v, placeholderText: false }, true)).toBe(true);
  });
  it("isteğe bağlı eksikler yayını engellemez, zorunlular engeller", () => {
    const { blockers, warnings } = releaseReport();
    expect(blockers.some((b) => /öncesi|video|galeri|whatsapp/i.test(b))).toBe(false);
    expect(warnings.length).toBeGreaterThan(0);
    expect(blockers.some((b) => b.includes("site.ts"))).toBe(true);
  });
});
