import { site } from "@/data/site";
import type { SiteInfo } from "@/data/types";

/**
 * İletişim bağlantıları. Firma bilgileri geçiciyken (site.placeholder) tüm tel:/wa.me/mailto
 * bağlantıları devre dışıdır (null döner) — sahte numaraya yönlendirme yapılmaz.
 * Fonksiyonlar test için başka bir SiteInfo ile de çağrılabilir; sitede varsayılan `site` kullanılır.
 */
type ContactInfo = Pick<SiteInfo, "placeholder" | "email" | "whatsapp" | "formSubmitId">;

export const contactState = (info: ContactInfo = site) => ({
  phone: !info.placeholder,
  email: !info.placeholder && !!info.email,
  whatsapp: !info.placeholder && !!info.whatsapp,
});

export const contactEnabled = contactState();

/** "+90 (532) 000 00 00" → "+905320000000"; yurt içi "0532 000 00 00" → "+905320000000" */
export const phoneDigits = (phone: string) =>
  phone.replace(/[^\d+]/g, "").replace(/^0(?=[1-9]\d{9}$)/, "+90");

export function telHref(phone: string, info: ContactInfo = site): string | null {
  return contactState(info).phone ? `tel:${phoneDigits(phone)}` : null;
}

export function mailtoHref(subject: string, body: string, info: ContactInfo = site): string | null {
  if (!contactState(info).email) return null;
  return `mailto:${info.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** WhatsApp numarası uluslararası biçimde yazılmalı (ör. "+90 532 000 00 00"); başındaki 0 kabul edilmez. */
export function whatsappHref(text = "", info: ContactInfo = site): string | null {
  if (!contactState(info).whatsapp || !info.whatsapp) return null;
  const number = info.whatsapp.replace(/\D/g, "");
  return text
    ? `https://wa.me/${number}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${number}`;
}

export interface QuoteInput {
  requestType?: string;
  subject?: string;
  name: string;
  company?: string;
  phone?: string;
  email?: string;
  machine?: string;
  message?: string;
}

/** Teklif mesajı metni (WhatsApp ve e-posta gövdesi). Boş alanlar eklenmez. */
export function buildQuoteMessage(q: QuoteInput): string {
  const lines = [
    "Merhaba, web siteniz üzerinden teklif/bilgi talebi iletmek istiyorum.",
    "",
    q.requestType && `Talep türü: ${q.requestType}`,
    q.subject && `Konu: ${q.subject}`,
    q.machine && `Makine modeli / seri no: ${q.machine}`,
    q.message && `Mesaj: ${q.message}`,
    "",
    `Ad Soyad: ${q.name}`,
    q.company && `Firma: ${q.company}`,
    q.phone && `Telefon: ${q.phone}`,
    q.email && `E-posta: ${q.email}`,
  ];
  return lines
    .filter((l): l is string => typeof l === "string")
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function buildQuoteSubject(q: Pick<QuoteInput, "requestType" | "subject">): string {
  return ["Teklif talebi", q.requestType, q.subject].filter(Boolean).join(" – ");
}

/**
 * Formun doğrudan e-posta gönderimi: FormSubmit (formsubmit.co, ücretsiz, sunucusuz).
 * İlk gönderimde alıcı adrese bir aktivasyon e-postası gider; alıcı bağlantıya tıklayana kadar
 * mesajlar iletilmez. Aktivasyondan sonra FormSubmit'in verdiği gizli kimlik (ör. "a1b2c3...")
 * `site.formSubmitId` olarak yazılırsa e-posta adresi istek adresinde görünmez.
 */
export const FORM_SUBMIT_ORIGIN = "https://formsubmit.co";

export function formSubmitUrl(info: ContactInfo = site): string | null {
  if (!contactState(info).email) return null;
  return `${FORM_SUBMIT_ORIGIN}/ajax/${encodeURIComponent(info.formSubmitId || info.email)}`;
}

/** FormSubmit'e gönderilecek alanlar. `_honey` dolu gelirse (bot) FormSubmit mesajı iletmez. */
export function formSubmitPayload(q: QuoteInput, honey = "") {
  return {
    _subject: buildQuoteSubject(q),
    _template: "box",
    _captcha: "false",
    _honey: honey,
    ...(q.email ? { _replyto: q.email } : {}),
    "Talep türü": q.requestType ?? "",
    Konu: q.subject ?? "",
    "Ad Soyad": q.name,
    Firma: q.company ?? "",
    Telefon: q.phone ?? "",
    "E-posta": q.email ?? "",
    "Makine modeli / seri no": q.machine ?? "",
    Mesaj: q.message ?? "",
  };
}
