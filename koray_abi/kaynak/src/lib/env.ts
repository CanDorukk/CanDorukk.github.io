/**
 * Ortam doğrulaması. Statik export: değerler build sırasında sayfalara gömülür.
 * - Normal build (`npm run build`): NEXT_PUBLIC_SITE_URL boşsa yerel/örnek adres kullanılır.
 * - Yayın build'i (`npm run build:release`, SITE_RELEASE=true): gerçek https alan adı zorunlu.
 */
const PLACEHOLDER_HOSTS = [/^localhost$/, /^127\./, /(^|\.)example\.(com|org|net)$/, /ornek/i];

export const DEFAULT_SITE_URL = "http://localhost:3000";

export function parseSiteUrl(raw: string | undefined, isRelease: boolean): string {
  const value = raw?.trim();
  if (!value) {
    if (isRelease) {
      throw new Error(
        "Yayın build'i için NEXT_PUBLIC_SITE_URL zorunlu (ör. https://www.alanadi.com.tr).",
      );
    }
    return DEFAULT_SITE_URL;
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL geçerli bir URL değil: "${value}"`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("NEXT_PUBLIC_SITE_URL http(s) ile başlamalı.");
  }
  if (url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL yalnızca alan adı içermeli (yol, sorgu veya # olmadan).");
  }
  if (isRelease) {
    if (url.protocol !== "https:")
      throw new Error("Yayın build'inde NEXT_PUBLIC_SITE_URL https olmalı.");
    if (PLACEHOLDER_HOSTS.some((re) => re.test(url.hostname))) {
      throw new Error(`Yayın build'inde örnek alan adı kullanılamaz: ${url.hostname}`);
    }
  }
  return url.origin;
}

const isRelease = process.env.SITE_RELEASE === "true";

export const env = {
  isRelease,
  siteUrl: parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL, isRelease),
} as const;
