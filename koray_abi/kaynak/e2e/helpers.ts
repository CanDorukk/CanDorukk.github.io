import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";

/** sitemap.xml'deki tüm sayfa yolları (build çıktısından). */
export function sitemapPaths(): string[] {
  const xml = readFileSync("out/sitemap.xml", "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
}

/** Sayfadaki konsol hatalarını ve yakalanmamış istisnaları toplar. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => {
    // Kaynak hataları aşağıda URL ile birlikte kaydedilir.
    if (m.type() === "error" && !m.text().startsWith("Failed to load resource"))
      errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(`${r.status()} ${new URL(r.url()).pathname}`);
  });
  return errors;
}

export const WIDTHS = [320, 375, 390, 768, 1024, 1440, 1920];
