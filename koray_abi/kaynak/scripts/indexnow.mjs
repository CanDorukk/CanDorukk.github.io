// IndexNow bildirimi (Bing, Yandex vb.): canlıya yükledikten SONRA elle çalıştırılır.
//   npm run indexnow            → yalnızca gönderilecek URL'leri listeler (deneme)
//   npm run indexnow -- --gonder → api.indexnow.org'a bildirir
// Anahtar dosyası public/<anahtar>.txt olarak sitede yayınlanır (IndexNow gereği herkese açıktır,
// gizli bilgi değildir). Google IndexNow kullanmaz; Google için Search Console'a sitemap gönderilir.
import { readdirSync } from "node:fs";
import process from "node:process";
import { URL } from "node:url";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://kgisveistif.tr";
const keyFile = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("public/ altında IndexNow anahtar dosyası yok");
const key = keyFile.replace(".txt", "");
const host = new URL(SITE).host;

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const keyCheck = await fetch(`${SITE}/${keyFile}`).then((r) => (r.ok ? r.text() : ""));
console.log(
  `${urlList.length} URL, anahtar dosyası canlıda: ${keyCheck.trim() === key ? "evet" : "HAYIR"}`,
);

if (!process.argv.includes("--gonder")) {
  urlList.forEach((u) => console.log("  " + u));
  console.log("Deneme modu. Göndermek için: npm run indexnow -- --gonder");
  process.exit(0);
}
if (keyCheck.trim() !== key) throw new Error("Anahtar dosyası canlıda yok; önce siteyi yükleyin.");
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `${SITE}/${keyFile}`, urlList }),
});
console.log(`IndexNow yanıtı: ${res.status} ${res.statusText}`);
