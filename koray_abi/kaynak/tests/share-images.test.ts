import { describe, expect, it } from "vitest";
import { categories } from "@/data/categories";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { KALMAR_GROUP_BRANDS, shareImage } from "@/lib/seo";

const all = Object.values(images);

describe("paylaşım görselleri: marka doğruluğu", () => {
  it("SISU ve Hyster fotoğrafları markasıyla tanımlı; Kalmar grubu dışındakilere Kalmar denmiyor", () => {
    expect(images.reachStackerSisu).toMatchObject({ brand: "SISU" });
    expect(images.agirForkliftHyster).toMatchObject({ brand: "Hyster" });
    for (const i of all.filter((x) => x.brand && !KALMAR_GROUP_BRANDS.includes(x.brand)))
      expect(i.alt ?? "").not.toMatch(/kalmar/i);
  });
  it("Kalmar başlıklı sayfalarda başka marka veya stok görsel paylaşım görseli olmaz", () => {
    const used = [
      ...categories.map((c) => shareImage(c.ogImage ?? c.image)),
      ...services.map((s) => shareImage(s.image)),
    ].filter((s): s is string => !!s);
    for (const src of used) {
      const img = all.find((i) => i.src === src)!;
      expect(img.client, src).toBe(true);
      expect([undefined, ...KALMAR_GROUP_BRANDS], src).toContain(img.brand);
    }
    // SISU 1997'de Kalmar ile birleşti: SISU markalı fotoğraf Kalmar sayfasında kullanılabilir.
    expect(shareImage(images.reachStackerSisu)).toBe(images.reachStackerSisu.src);
    expect(shareImage(images.agirForkliftHyster)).toBeUndefined();
  });
});
