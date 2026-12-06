// Yayın build'i testi: npm run test:release
//
// Projenin dosyalarını (git'in yok saydıkları hariç) geçici .release-test/ klasörüne kopyalar ve YALNIZCA o kopyada zorunlu alanları
// açıkça "TEST" olarak işaretlenmiş verilerle doldurur (firma bilgisi onayı, yasal metin onayı,
// görsel lisansı). Ardından gerçek `npm run build:release` komutunu çalıştırır ve çıktıyı denetler.
// Projedeki veri dosyalarına ve yayın korumalarına dokunulmaz; geçici klasör sonunda silinir.
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const root = path.resolve(import.meta.dirname, "..");
const DOMAIN = "https://www.yayin-testi.com.tr";
// Proje içinde (git/araçlar tarafından yok sayılır): Turbopack, kök dışındaki node_modules'u kabul etmez.
// Kopyada package-lock.json olmadığından çalışma kökü ve node_modules üst klasörden çözülür.
rmSync(path.join(root, ".release-test"), { recursive: true, force: true });
const tmp = path.join(root, ".release-test");
const fail = [];
const check = (ok, msg) => (ok ? null : fail.push(msg));

try {
  // 1) Kopya (yalnızca git'teki dosyalar) + node_modules bağlantısı
  const files = execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { cwd: root, encoding: "utf8" },
  )
    .split("\0")
    .filter(Boolean);
  for (const f of files)
    if (f !== "package-lock.json" && existsSync(path.join(root, f)))
      cpSync(path.join(root, f), path.join(tmp, f));

  // 2) Önce: korumalar açıkken yayın build'i durmalı
  const shell = process.platform === "win32";
  const env = { ...process.env, NEXT_PUBLIC_SITE_URL: DOMAIN };
  const blocked = spawnSync("npm", ["run", "build:release"], {
    cwd: tmp,
    env,
    shell,
    encoding: "utf8",
  });
  check(blocked.status !== 0, "Zorunlu içerik eksikken build:release durmadı");

  // 3) Yalnızca kopyada TEST verisi: zorunlu alanlar onaylı sayılır
  const patch = (rel, pairs) => {
    const p = path.join(tmp, rel);
    let s = readFileSync(p, "utf8");
    for (const [a, b] of pairs) {
      if (!s.includes(a)) throw new Error(`${rel}: "${a}" bulunamadı`);
      s = s.replaceAll(a, b);
    }
    writeFileSync(p, s);
  };
  patch("src/data/site.ts", [["textsApproved: false", "textsApproved: true"]]);
  patch("src/data/pages.ts", [["placeholder: true", "placeholder: false"]]);
  patch("src/data/images.ts", [
    ["placeholder: true }", 'placeholder: true, license: "TEST" }'],
    ["usageApproved: false", "usageApproved: true"],
  ]);

  const r = spawnSync("npm", ["run", "build:release"], { cwd: tmp, env, shell, encoding: "utf8" });
  if (r.status !== 0) {
    process.stdout.write(r.stdout + r.stderr);
    throw new Error("TEST verisiyle build:release başarısız");
  }

  // 4) Çıktı denetimi
  const out = path.join(tmp, "out");
  const html = readdirSync(out, { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".html"))
    .map((f) => [f.split(path.sep).join("/"), readFileSync(path.join(out, f), "utf8")]);
  const page = (rel) => html.find(([f]) => f === rel)?.[1] ?? "";
  // Örnek ilanlar yalnızca test verisinde (tests/fixtures); yayın çıktısında hiçbir izi olmamalı.
  const samples = readFileSync(path.join(root, "tests/fixtures/sample-products.ts"), "utf8").match(
    /slug: "[^"]+"/g,
  );
  const sampleSlugs = samples.map((s) => s.slice(7, -1));

  check(html.length > 15, "HTML sayfaları üretilmedi");
  // 404 sayfaları ve boş katalog yer tutucusu dışında hiçbir sayfada noindex olmamalı
  const notIndexable = [
    "404.html",
    "404/index.html",
    "_not-found/index.html",
    "urunler/_/index.html",
  ];
  for (const [f, h] of html)
    check(
      notIndexable.includes(f) || !/<meta name="robots"[^>]*noindex/.test(h),
      `Yayında noindex kaldı: ${f}`,
    );
  const robots = readFileSync(path.join(out, "robots.txt"), "utf8");
  check(
    robots.includes("Allow: /") && !robots.includes("Disallow: /"),
    "robots.txt indekslemeye açık değil",
  );
  check(robots.includes(`Sitemap: ${DOMAIN}/sitemap.xml`), "robots.txt sitemap satırı yanlış");
  const sitemap = readFileSync(path.join(out, "sitemap.xml"), "utf8");
  check(!sitemap.includes("localhost"), "sitemap'te localhost var");
  check(
    page("index.html").includes(`<link rel="canonical" href="${DOMAIN}/"`),
    "canonical alan adı yanlış",
  );
  for (const slug of sampleSlugs) {
    check(!existsSync(path.join(out, "urunler", slug)), `Örnek ilan sayfası üretildi: ${slug}`);
    check(!sitemap.includes(`/urunler/${slug}/`), `Örnek ilan sitemap'te: ${slug}`);
    check(
      !html.some(([, h]) => h.includes(`/urunler/${slug}/`)),
      `Örnek ilana bağlantı var: ${slug}`,
    );
  }
  const forbidden = [
    "Örnek ilan",
    "örnek amaçlıdır",
    "örnek içeriktir",
    "Satılık ve kiralık makineler", // ana sayfa ilan bölümü başlığı
    "Öncesi ve sonrası",
    "Hizmet kapsamı",
    "Rıhtımda Konteyner Elleçleme",
    "Sahada Reach Stacker",
    "Terminalde Konteyner Yükleme",
    "WhatsApp ile Gönder",
    "geçici içeriktir",
    "henüz tanımlanmadı",
    "Rıhtım Makina",
    "ornekfirma",
    "000 00 0",
  ];
  for (const t of forbidden)
    for (const [f, h] of html) check(!h.includes(t), `"${t}" yayında görünüyor (${f})`);
  check(!page("galeri/index.html").includes("images-placeholder"), "Galeride geçici fotoğraf var");
  check(
    page("urunler/index.html").includes("Şu anda yayında satılık veya kiralık makine ilanımız"),
    "Boş katalog mesajı yok",
  );
  check(
    page("index.html").includes("KG İş ve İstif Makineleri") &&
      page("index.html").includes('href="tel:+905550644964"') &&
      page("iletisim/index.html").includes('href="mailto:koraygulec002@gmail.com"'),
    "Firma adı veya telefon/e-posta bağlantıları yayında yok",
  );
  check(
    !html.some(([, h]) => h.includes("wa.me")),
    "WhatsApp bağlantısı müşteri onayı olmadan yayında",
  );
  check(
    existsSync(path.join(out, "urunler/kategori/reach-stacker/index.html")),
    "Kategori sayfası yok",
  );
  check(existsSync(path.join(out, "hizmetler/revizyon/index.html")), "Hizmet sayfası yok");
  const empty = page("urunler/_/index.html");
  check(
    !empty || (empty.includes("Sayfa bulunamadı") && /<meta name="robots"[^>]*noindex/.test(empty)),
    "İlan yokken üretilen yer tutucu sayfa 404 içeriği + noindex değil",
  );
  check(!sitemap.includes("/urunler/_/"), "Yer tutucu ilan sayfası sitemap'te");
  check(
    existsSync(path.join(out, "404.html")) && existsSync(path.join(out, ".htaccess")),
    "404.html/.htaccess yok",
  );
  check(
    page("index.html").includes('"@type":"LocalBusiness"'),
    "Gerçek firma bilgisiyle LocalBusiness JSON-LD yok",
  );
  check(
    page("hizmetler/revizyon/index.html").includes('"@type":"Service"'),
    "Hizmet sayfasında Service JSON-LD yok",
  );
  const llms = readFileSync(path.join(out, "llms.txt"), "utf8");
  check(llms.includes(`${DOMAIN}/iletisim/`), "llms.txt yayın adresiyle üretilmemiş");
  check(!/localhost/.test(llms), "llms.txt içinde localhost adresi var");
} catch (e) {
  fail.push(String(e.message ?? e));
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

if (fail.length) {
  process.stderr.write(`test:release BAŞARISIZ:\n- ${fail.join("\n- ")}\n`);
  process.exit(1);
}
process.stdout.write("test:release: yayın build'i ve korumalar doğru çalışıyor\n");
