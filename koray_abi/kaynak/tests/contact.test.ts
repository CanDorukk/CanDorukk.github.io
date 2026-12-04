import { describe, expect, it } from "vitest";
import {
  buildQuoteMessage,
  buildQuoteSubject,
  contactEnabled,
  mailtoHref,
  telHref,
  whatsappHref,
} from "@/lib/contact";
import { site } from "@/data/site";

describe("teklif mesajı", () => {
  it("dolu alanları sırayla ekler, boşları atlar", () => {
    const m = buildQuoteMessage({
      requestType: "Makine Satışı",
      subject: "Reach Stacker – Kalmar DRG450 serisi",
      name: "Ad Soyad",
      phone: "0555",
    });
    expect(m).toContain("Talep türü: Makine Satışı");
    expect(m).toContain("Konu: Reach Stacker – Kalmar DRG450 serisi");
    expect(m).toContain("Ad Soyad: Ad Soyad");
    expect(m).not.toContain("Firma:");
    expect(m).not.toMatch(/\n{3,}/);
  });
  it("konu satırı", () => {
    expect(buildQuoteSubject({ requestType: "Yedek Parça" })).toBe("Teklif talebi – Yedek Parça");
  });
});

describe("geçici iletişim bilgileri", () => {
  it("firma bilgisi geçiciyken tüm bağlantılar devre dışı", () => {
    expect(site.placeholder).toBe(true);
    expect(contactEnabled).toEqual({ phone: false, email: false, whatsapp: false });
    expect(telHref(site.phone)).toBeNull();
    expect(mailtoHref("a", "b")).toBeNull();
    expect(whatsappHref("a")).toBeNull();
  });
});

describe("gerçek bilgiler girildiğinde (test verisi)", () => {
  const real = { placeholder: false, email: "satis@test.example", whatsapp: "+90 532 000 00 00" };
  it("tel: bağlantısı rakam ve + dışındaki karakterleri atar", () => {
    expect(telHref("+90 (212) 000 00 00", real)).toBe("tel:+902120000000");
  });
  it("mailto konu ve gövdeyi Türkçe karakterleriyle kodlar", () => {
    const href = mailtoHref("Teklif – Revizyon", "Şanzıman & hidrolik\nAd: Çağrı", real)!;
    expect(href.startsWith("mailto:satis@test.example?subject=")).toBe(true);
    const u = new URL(href);
    expect(u.searchParams.get("subject")).toBe("Teklif – Revizyon");
    expect(u.searchParams.get("body")).toBe("Şanzıman & hidrolik\nAd: Çağrı");
  });
  it("wa.me numarası yalnızca rakam, metin kodlanmış", () => {
    const href = whatsappHref("Merhaba & İyi günler", real)!;
    expect(href.startsWith("https://wa.me/905320000000?text=")).toBe(true);
    expect(new URL(href).searchParams.get("text")).toBe("Merhaba & İyi günler");
  });
  it("WhatsApp numarası yoksa bağlantı üretilmez", () => {
    expect(whatsappHref("x", { ...real, whatsapp: null })).toBeNull();
  });
});
