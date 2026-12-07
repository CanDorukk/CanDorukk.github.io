import { expect, test } from "@playwright/test";
import { sitemapPaths } from "./helpers";

const paths = sitemapPaths();

test("iç bağlantılar ve dosyalar kırık değil", async ({ page, request }) => {
  test.setTimeout(120_000);
  const targets = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    const urls = await page.evaluate(() =>
      [
        ...document.querySelectorAll<HTMLElement>(
          "a[href], img[src], video[src], video[poster], link[href]",
        ),
      ]
        .flatMap((e) => [
          e.getAttribute("href"),
          e.getAttribute("src"),
          e.getAttribute("poster"),
          ...(e.getAttribute("srcset") ?? "").split(",").map((s) => s.trim().split(" ")[0]),
        ])
        .filter((u): u is string => !!u && u.startsWith("/")),
    );
    urls.forEach((u) => targets.add(u.split("#")[0]!));
  }
  const broken: string[] = [];
  for (const u of targets) {
    const res = await request.get(u, { maxRedirects: 2 });
    if (res.status() !== 200) broken.push(`${u} → ${res.status()}`);
  }
  expect(broken).toEqual([]);
});

test("benzersiz title/description, canonical, Open Graph, noindex (önizleme)", async ({ page }) => {
  const titles = new Map<string, string>();
  const descs = new Map<string, string>();
  for (const path of paths) {
    await page.goto(path);
    const m = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
      ogTitle: document.querySelector('meta[property="og:title"]')?.getAttribute("content"),
      ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute("content"),
      robots: document.querySelector('meta[name="robots"]')?.getAttribute("content"),
      lang: document.documentElement.lang,
    }));
    expect(m.title, path).toBeTruthy();
    expect(m.desc.length, `${path} description`).toBeGreaterThan(20);
    expect(titles.has(m.title), `${path} title tekrar: ${titles.get(m.title)}`).toBe(false);
    expect(descs.has(m.desc), `${path} description tekrar: ${descs.get(m.desc)}`).toBe(false);
    titles.set(m.title, path);
    descs.set(m.desc, path);
    expect(m.canonical, `${path} canonical`).toBeTruthy();
    expect(new URL(m.canonical).pathname, `${path} canonical`).toBe(path);
    expect(m.ogTitle && m.ogImage, `${path} og`).toBeTruthy();
    expect(m.robots).toContain("noindex");
    expect(m.lang).toBe("tr");
    expect(path, "URL yalnızca küçük harf ASCII").toMatch(/^\/[a-z0-9/-]*$/);
  }
});

test("robots.txt, sitemap, favicon, 404", async ({ page, request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  expect(paths.length).toBeGreaterThanOrEqual(20);
  for (const f of ["/favicon.ico", "/icon.svg", "/apple-icon.png"])
    expect((await request.get(f)).status(), f).toBe(200);
  const res = await page.goto("/olmayan-bir-sayfa/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Sayfa bulunamadı/i);
});

test("yapılandırılmış veri: LocalBusiness, WebSite, Service, BreadcrumbList; örnek ilan sayfası yok", async ({
  page,
  request,
}) => {
  const ld = async () =>
    Promise.all(
      (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) =>
        JSON.parse(t),
      ),
    );
  await page.goto("/");
  const graph = (await ld()).flatMap((d) => d["@graph"] ?? [d]);
  expect(graph.find((n) => n["@type"] === "LocalBusiness")).toMatchObject({
    name: "KG İş ve İstif Makineleri",
    email: "koraygulec002@gmail.com",
    telephone: "+905550644964",
    address: { addressLocality: "Akdeniz", addressRegion: "Mersin", addressCountry: "TR" },
  });
  expect(JSON.stringify(graph)).not.toMatch(/geo|latitude|aggregateRating|openingHours|yetkili/i);
  expect(graph.some((n) => n["@type"] === "WebSite")).toBe(true);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og\.png$/);
  await expect(page).toHaveTitle("Kalmar Satış, Kiralama ve Servis | Mersin – KG");
  const desc = await page.locator('meta[name="description"]').getAttribute("content");
  expect(desc!.length).toBeLessThanOrEqual(155);
  const biz = graph.find((n) => n["@type"] === "LocalBusiness");
  expect(biz.areaServed).toEqual([
    { "@type": "City", name: "Mersin" },
    { "@type": "Country", name: "Türkiye" },
    { "@type": "Place", name: "Kıbrıs" },
  ]);
  expect(biz.image[0]).toMatch(/spreader-teknik-calisma/);
  // LCP görseli (ana görsel) öncelikli yüklenir.
  await expect(page.locator("main section img[fetchpriority=high]").first()).toHaveAttribute(
    "alt",
    /Kalmar/,
  );

  await page.goto("/hizmetler/revizyon/");
  const svc = await ld();
  expect(svc.find((d) => d["@type"] === "Service")).toMatchObject({
    name: "Makine Revizyonu",
    provider: { "@id": expect.stringMatching(/#firma$/) },
    areaServed: expect.arrayContaining([expect.objectContaining({ name: "Mersin" })]),
  });
  expect(svc.find((d) => d["@type"] === "BreadcrumbList")?.itemListElement).toHaveLength(2);

  await page.goto("/urunler/kategori/reach-stacker/");
  const crumbs = (await ld()).find((d) => d["@type"] === "BreadcrumbList");
  expect(crumbs.itemListElement.map((i: { name: string }) => i.name)).toEqual([
    "Ana Sayfa",
    "Ürünler ve Ekipmanlar",
    "Reach Stacker",
  ]);
  await expect(page).toHaveTitle(/^Kalmar Reach Stacker/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kalmar Reach Stacker");
  // Kategoriye özel boş durum metni: kategori sayfaları birbirinin kopyası değil.
  await expect(page.locator("main")).toContainText("teleskopik bomu ve spreader'ı sayesinde");

  const llms = await request.get("/llms.txt");
  expect(llms.status()).toBe(200);
  const txt = await llms.text();
  expect(txt).toContain("# KG İş ve İstif Makineleri");
  expect(txt).toContain("0555 064 49 64");
  expect(txt).toContain("/hizmetler/teknik-servis/");
  expect(txt).not.toMatch(/yetkili servis|yetkili bayi/i);
  expect(txt).toContain("## Firma hakkında kısa bilgiler");

  // Sitemap'e build zamanı lastmod yazılmaz; IndexNow anahtar dosyası yayında.
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("<lastmod>");
  const key = await request.get("/d490edeb4cdc098ba9c034c77927d82e.txt");
  expect(key.status()).toBe(200);
  expect((await key.text()).trim()).toBe("d490edeb4cdc098ba9c034c77927d82e");

  expect((await request.get("/urunler/reach-stacker-drg450/")).status()).toBe(404);
  // Sitemap'te yalnızca yayındaki gerçek ilan; örnek ve taslak ilan yok.
  expect(paths.filter((p) => /^\/urunler\/(?!kategori\/)[^/]+\/$/.test(p))).toEqual([
    "/urunler/kalmar-drs4531-s5-reach-stacker/",
  ]);
});

test("Faz 1B: kategori açıklaması ve ilgili hizmetler, hizmet kapsamı ve hizmet verilen makineler", async ({
  page,
}) => {
  await page.goto("/urunler/kategori/reach-stacker/");
  const main = page.locator("main");
  await expect(
    main.getByRole("link", { name: "spreader tamiri ve revizyonu", exact: true }),
  ).toHaveAttribute("href", "/hizmetler/spreader-tamiri/");
  await expect(main.getByRole("heading", { name: "İlgili hizmetler" })).toBeVisible();
  await expect(
    main.getByRole("link", { name: "Teknik Servis ve Tamir", exact: true }),
  ).toBeVisible();

  await page.goto("/hizmetler/teknik-servis/");
  await expect(page.getByRole("heading", { name: "Hizmet kapsamı" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Hizmet verilen makineler" })).toBeVisible();
  await expect(
    page.locator("main").getByRole("link", { name: "Spreader Tamiri ve Revizyonu" }).first(),
  ).toBeVisible();

  await page.goto("/hizmetler/kiralama/");
  await expect(page.locator("main")).not.toContainText(/yedek makine|bakım dahil/i);
  await expect(page.locator("main")).toContainText(
    "Şu anda sitede yayında kiralık makine ilanı bulunmuyor",
  );
});

test("Spreader sayfası yayında; Hizmetler menüsünde ve footer'da, Kalmar sayfası footer'da", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/hizmetler/spreader-tamiri/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Spreader Tamiri ve Revizyonu");
  await expect(page).toHaveTitle("Kalmar Spreader Tamiri ve Revizyonu | KG İş ve İstif Makineleri");
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) =>
    JSON.parse(t),
  );
  expect(ld.find((d) => d["@type"] === "Service")).toMatchObject({
    name: "Spreader Tamiri ve Revizyonu",
    areaServed: expect.arrayContaining([expect.objectContaining({ name: "Kıbrıs" })]),
  });
  expect(ld.find((d) => d["@type"] === "BreadcrumbList")?.itemListElement).toHaveLength(2);
  // 2026-12-07 onayı: Hizmetler menüsünde (sidebar) ve footer'da; Kalmar sayfası footer'da.
  await page.locator("aside").getByRole("button", { name: "Hizmetler" }).click();
  await expect(page.locator('aside a[href="/hizmetler/spreader-tamiri/"]')).toHaveCount(1);
  await expect(page.locator('footer a[href="/hizmetler/spreader-tamiri/"]')).toHaveCount(1);
  await expect(page.locator('footer a[href="/kalmar-makineleri/"]')).toHaveCount(1);
  expect(await (await request.get("/llms.txt")).text()).toContain("/hizmetler/spreader-tamiri/");
});

test("Faz 1B: Kalmar bilgi sayfası üretici/bayi izlenimi vermez", async ({ page, request }) => {
  await page.goto("/kalmar-makineleri/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kalmar Makineleri");
  const main = page.locator("main");
  await expect(main).toContainText("Kalmar makinelerinin üreticisi değildir");
  await expect(main).not.toContainText(/yetkili|bayi|distribütör|temsilci/i);
  await expect(main.locator('a[href="/urunler/kategori/reach-stacker/"]').first()).toBeVisible();
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) =>
    JSON.parse(t),
  );
  const web = ld.find((d) => d["@type"] === "WebPage");
  expect(web.about).toEqual({ "@type": "Brand", name: "Kalmar" });
  expect(JSON.stringify(web)).not.toMatch(/manufacturer|"brand"/);
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/kalmar-makineleri/");
});

test("ürün: Kalmar DRS4531-S5 sayfası, Product verisi (fiyatsız), galeri, WhatsApp mesajı", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const url = "/urunler/kalmar-drs4531-s5-reach-stacker/";
  await page.goto(url);
  await expect(page).toHaveTitle(
    "Satılık Kalmar DRS4531-S5 45 Ton Reach Stacker | KG İş ve İstif Makineleri",
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Satılık Kalmar DRS4531-S5 Reach Stacker – 45 Ton",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    new RegExp(`${url}$`),
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /kalmar-drs4531-s5-reach-stacker-yan/,
  );
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) =>
    JSON.parse(t),
  );
  const product = ld.find((d) => d["@type"] === "Product");
  expect(product).toMatchObject({
    name: "Satılık Kalmar DRS4531-S5 Reach Stacker – 45 Ton",
    model: "Kalmar DRS4531-S5",
    brand: { "@type": "Brand", name: "Kalmar" },
    itemCondition: "https://schema.org/UsedCondition",
    productionDate: "2000",
  });
  expect(product.image).toHaveLength(6);
  expect(JSON.stringify(product)).not.toMatch(/offers|price|aggregateRating|review/i);
  expect(
    ld
      .find((d) => d["@type"] === "BreadcrumbList")
      .itemListElement.map((i: { name: string }) => i.name),
  ).toEqual([
    "Ana Sayfa",
    "Ürünler ve Ekipmanlar",
    "Reach Stacker",
    "Satılık Kalmar DRS4531-S5 Reach Stacker – 45 Ton",
  ]);
  const main = page.locator("main");
  // Etiket değerleri ve katalog değerleri ayrı; uydurma bilgi yok.
  await expect(main).toContainText("69.500 kg");
  await expect(main).toContainText("Modelin genel katalog bilgileri");
  await expect(main).toContainText("bu makineye özel ölçüm değildir");
  await expect(main.locator("dt", { hasText: "Çalışma saati" })).toHaveCount(0);
  await expect(main).not.toContainText(/garanti|68\.500/i);
  // WhatsApp mesajında ürün adı
  const wa = await main.locator('a[href^="https://wa.me/"]').getAttribute("href");
  expect(decodeURIComponent(wa!)).toContain("Satılık Kalmar DRS4531-S5 Reach Stacker – 45 Ton");
  // Teklif bağlantısı formda ürünü konu yapar
  await main.getByRole("link", { name: "Satış Teklifi Al" }).click();
  await expect(page.getByText("Konu:")).toContainText("Kalmar DRS4531-S5");

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(url);
  expect(sitemap).not.toContain("taslak");
  const llms = await (await request.get("/llms.txt")).text();
  expect(llms).toContain(url);
  expect(llms).toMatch(/Kıbrıs/);
  expect((await request.get("/urunler/kalmar-reach-stacker-taslak/")).status()).toBe(404);
});
