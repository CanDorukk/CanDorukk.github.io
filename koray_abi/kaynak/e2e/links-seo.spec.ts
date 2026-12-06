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
  await expect(page).toHaveTitle(/^Kalmar Makineleri .*Mersin \| KG İş ve İstif Makineleri$/);

  await page.goto("/hizmetler/revizyon/");
  const svc = await ld();
  expect(svc.find((d) => d["@type"] === "Service")).toMatchObject({
    name: "Makine Revizyonu",
    provider: { "@id": expect.stringMatching(/#firma$/) },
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

  const llms = await request.get("/llms.txt");
  expect(llms.status()).toBe(200);
  const txt = await llms.text();
  expect(txt).toContain("# KG İş ve İstif Makineleri");
  expect(txt).toContain("0555 064 49 64");
  expect(txt).toContain("/hizmetler/teknik-servis/");
  expect(txt).not.toMatch(/yetkili servis|yetkili bayi/i);

  expect((await request.get("/urunler/reach-stacker-drg450/")).status()).toBe(404);
  expect(paths.some((p) => /^\/urunler\/(?!kategori\/)[^/]+\/$/.test(p))).toBe(false);
});
