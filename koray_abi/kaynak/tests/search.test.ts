import { describe, expect, it } from "vitest";
import { sampleProducts as products } from "./fixtures/sample-products";
import { categoryName } from "@/lib/catalog";
import {
  emptyFilter,
  filterProducts,
  filterToSearch,
  normalizeTr,
  parseFilter,
} from "@/lib/search";

const run = (f: Partial<typeof emptyFilter>) =>
  filterProducts(products, { ...emptyFilter, ...f }, categoryName).map((p) => p.slug);

describe("Türkçe arama", () => {
  it("büyük/küçük harf ve Türkçe karakterlere toleranslı", () => {
    expect(normalizeTr("İKİNCİ El")).toBe("ikinci el");
    expect(normalizeTr("Ağır Tonaj Şanzıman")).toBe("agir tonaj sanziman");
  });
  it("model, ad ve kategori adında arar; tüm kelimeler eşleşmeli", () => {
    expect(run({ q: "drg450" })).toEqual(["reach-stacker-drg450"]);
    expect(run({ q: "AGIR tonaj" })).toEqual(["agir-tonaj-forklift-dcg160"]);
    expect(run({ q: "ikinci el" })).toContain("reach-stacker-ikinci-el-drf");
    expect(run({ q: "olmayan makine" })).toEqual([]);
  });
});

describe("filtreler", () => {
  it("kategori", () => {
    expect(run({ category: "dolu-konteyner-makineleri" })).toHaveLength(2);
  });
  it("satılık / kiralık bağımsız", () => {
    const sale = run({ deal: "sale" });
    const rent = run({ deal: "rent" });
    expect(sale).toContain("dolu-konteyner-forklifti-dcg");
    expect(rent).toContain("dolu-konteyner-forklifti-dcg");
    expect(sale).not.toContain("terminal-traktoru-t2");
    expect(rent).toContain("terminal-traktoru-t2");
  });
  it("makine durumu", () => {
    expect(run({ condition: "needs-revision" })).toEqual(["reach-stacker-ikinci-el-drf"]);
  });
  it("URL sorgusu ile gidiş-dönüş, geçersiz değerler yok sayılır", () => {
    const f = {
      ...emptyFilter,
      q: "reach",
      deal: "rent" as const,
      condition: "refurbished" as const,
    };
    expect(parseFilter(filterToSearch(f))).toEqual(f);
    expect(parseFilter("?islem=x&durum=<script>")).toEqual(emptyFilter);
  });
});
