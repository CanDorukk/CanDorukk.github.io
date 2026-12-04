import { describe, expect, it } from "vitest";
import { DEFAULT_SITE_URL, parseSiteUrl } from "@/lib/env";
import { assertReleaseReady, releaseReport } from "@/lib/release-guard";

describe("parseSiteUrl", () => {
  it("normal build'de boş değer için yerel adres döner", () => {
    expect(parseSiteUrl(undefined, false)).toBe(DEFAULT_SITE_URL);
  });
  it("normal build'de örnek alan adına izin verir", () => {
    expect(parseSiteUrl("https://www.ornekalanadi.com.tr", false)).toBe(
      "https://www.ornekalanadi.com.tr",
    );
  });
  it("yayın build'inde boş değeri reddeder", () => {
    expect(() => parseSiteUrl("", true)).toThrow(/zorunlu/);
  });
  it("yayın build'inde http ve örnek alan adlarını reddeder", () => {
    expect(() => parseSiteUrl("http://firma.com.tr", true)).toThrow(/https/);
    expect(() => parseSiteUrl("https://www.ornekalanadi.com.tr", true)).toThrow(/örnek alan adı/);
    expect(() => parseSiteUrl("https://example.com", true)).toThrow(/örnek alan adı/);
  });
  it("yayın build'inde gerçek alan adını kabul eder, sondaki /'ı kaldırır", () => {
    expect(parseSiteUrl("https://www.firma.com.tr/", true)).toBe("https://www.firma.com.tr");
  });
  it("yol içeren ve geçersiz URL'leri reddeder", () => {
    expect(() => parseSiteUrl("https://firma.com.tr/tr", false)).toThrow(/yalnızca alan adı/);
    expect(() => parseSiteUrl("firma", false)).toThrow(/geçerli bir URL/);
  });
});

describe("yayın koruması", () => {
  it("geçici içerik varken yayın build'ini engeller", () => {
    expect(releaseReport().blockers.length).toBeGreaterThan(0);
    expect(() => assertReleaseReady(true)).toThrow(/Yayın build'i durduruldu/);
  });
  it("normal build'i engellemez", () => {
    expect(() => assertReleaseReady(false)).not.toThrow();
  });
});
