import { expect, test } from "@playwright/test";
import { collectErrors, sitemapPaths, WIDTHS } from "./helpers";

const paths = sitemapPaths();

for (const width of WIDTHS) {
  test(`tüm sayfalar ${width}px: taşma yok, tek h1, alt metinler, konsol hatası yok`, async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    const errors = collectErrors(page);
    for (const path of paths) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      const r = await page.evaluate(() => {
        const d = document.documentElement;
        const wide = [...document.querySelectorAll("body *")]
          .filter((e) => {
            const b = e.getBoundingClientRect();
            // Kendi içinde yatay kayan alanlar (katalog tablosu, kategori sekmeleri) sayfayı taşırmaz.
            const scroller = (el: Element | null): boolean =>
              !!el &&
              el !== document.body &&
              (["auto", "scroll"].includes(getComputedStyle(el).overflowX) ||
                scroller(el.parentElement));
            return (
              b.width > 0 &&
              b.right > d.clientWidth + 1 &&
              !e.closest("dialog") &&
              !scroller(e.parentElement)
            );
          })
          .slice(0, 3)
          .map((e) => `${e.tagName}.${String(e.className).slice(0, 50)}`);
        // Sayfa içinde görünür kaydırma çubuğu olmamalı (yalnızca sayfanın kendi dikey çubuğu):
        // kendi içinde kayan her alan çubuğu gizler (no-scrollbar). Başsız tarayıcı çubuğu yer
        // kaplamadan çizdiği için ölçüm yerine stil denetlenir. Form alanları (textarea) hariç.
        const bars = [...document.querySelectorAll("body *:not(textarea, select)")]
          .filter((e) => {
            const s = getComputedStyle(e);
            return (
              [s.overflowX, s.overflowY].some((o) => o === "auto" || o === "scroll") &&
              s.scrollbarWidth !== "none"
            );
          })
          .map((e) => `${e.tagName}.${String(e.className).slice(0, 50)}`);
        return {
          bars,
          overflow: d.scrollWidth - d.clientWidth,
          wide,
          h1: document.querySelectorAll("h1").length,
          noAlt: document.querySelectorAll("img:not([alt])").length,
        };
      });
      expect(r.overflow, `${path} yatay taşma: ${r.wide.join(", ")}`).toBe(0);
      expect(r.bars, `${path} görünür iç kaydırma çubuğu`).toEqual([]);
      expect(r.h1, `${path} h1 sayısı`).toBe(1);
      expect(r.noAlt, `${path} alt metni olmayan görsel`).toBe(0);
    }
    expect(errors).toEqual([]);
  });
}
