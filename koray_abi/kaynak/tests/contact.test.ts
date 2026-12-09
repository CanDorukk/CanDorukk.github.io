import { describe, expect, it } from "vitest";
import {
  buildQuoteMessage,
  buildQuoteSubject,
  contactEnabled,
  mailtoHref,
  phoneDigits,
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

describe("gerçek iletişim bilgileri", () => {
  it("telefon ve e-posta bağlantıları aktif, WhatsApp aktif", () => {
    expect(site.placeholder).toBe(false);
    expect(contactEnabled).toEqual({ phone: true, email: true, whatsapp: true });
    expect(telHref(site.phone)).toBe("tel:+905550644964");
    expect(mailtoHref("a", "b")).toBe("mailto:koraygulec002@gmail.com?subject=a&body=b");
    expect(whatsappHref("a")).toBe("https://wa.me/905550644964?text=a");
  });
  it("yurt içi numara +90 ile aranır", () => {
    expect(phoneDigits("0555 064 49 64")).toBe("+905550644964");
    expect(phoneDigits("+90 555 064 49 64")).toBe("+905550644964");
    expect(phoneDigits("444 0 444")).toBe("4440444");
  });
  it("geçici firma bilgisiyle tüm bağlantılar devre dışı", () => {
    const temp = { placeholder: true, email: "a@b.c", whatsapp: "+90 532 000 00 00" };
    expect(telHref("0532 000 00 00", temp)).toBeNull();
    expect(mailtoHref("a", "b", temp)).toBeNull();
    expect(whatsappHref("a", temp)).toBeNull();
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

describe("FormSubmit", () => {
  it("firma e-postasına ajax adresi üretir, gizli kimlik varsa onu kullanır", async () => {
    const { formSubmitUrl } = await import("@/lib/contact");
    expect(formSubmitUrl()).toBe("https://formsubmit.co/ajax/koraygulec002%40gmail.com");
    expect(
      formSubmitUrl({
        placeholder: false,
        email: "a@b.co",
        whatsapp: null,
        formSubmitId: "abc123",
      }),
    ).toBe("https://formsubmit.co/ajax/abc123");
    expect(formSubmitUrl({ placeholder: true, email: "a@b.co", whatsapp: null })).toBeNull();
  });

  it("konu, yanıt adresi, bot tuzağı ve Türkçe alan adlarıyla gönderir", async () => {
    const { formSubmitPayload } = await import("@/lib/contact");
    const p = formSubmitPayload(
      { name: "Çağrı", email: "c@x.co", requestType: "Teknik Servis", message: "Şanzıman" },
      "",
    );
    expect(p).toMatchObject({
      _subject: "Teklif talebi – Teknik Servis",
      _replyto: "c@x.co",
      _honey: "",
      _captcha: "false",
      "Ad Soyad": "Çağrı",
      Mesaj: "Şanzıman",
    });
    expect(formSubmitPayload({ name: "A" })).not.toHaveProperty("_replyto");
  });
});

describe("teklif formu", () => {
  it("e-posta gönderiminde mailto yedeği yok; istek zaman aşımıyla sınırlı", async () => {
    const { readFileSync } = await import("node:fs");
    const src = readFileSync("src/components/contact/QuoteForm.tsx", "utf8");
    expect(src).not.toMatch(/mailto|window\.location/);
    expect(src).toMatch(/AbortController/);
    expect(src).toMatch(/signal: controller\.signal/);
  });
});
