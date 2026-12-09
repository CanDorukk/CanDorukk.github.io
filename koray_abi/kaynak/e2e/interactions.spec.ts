import { expect, test } from "@playwright/test";
import { collectErrors } from "./helpers";

test("masaüstü sol menü: açılır gruplar, klavye, Esc, sabit kalır ve kayar", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Ana menü" });
  const prod = nav.getByRole("button", { name: "Ürünler ve Ekipmanlar" });
  const svc = nav.getByRole("button", { name: "Hizmetler" });
  // Demo 6: ilk açılışta ürün grubu açık.
  await expect(prod).toHaveAttribute("aria-expanded", "true");
  await expect(nav.getByRole("link", { name: "Reach Stacker" })).toBeVisible();
  await svc.click();
  await expect(svc).toHaveAttribute("aria-expanded", "true");
  await expect(prod).toHaveAttribute("aria-expanded", "false");
  await expect(nav.getByRole("link", { name: "Makine Revizyonu" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(svc).toHaveAttribute("aria-expanded", "false");
  await expect(svc).toBeFocused();
  await prod.focus();
  await page.keyboard.press("Enter");
  await expect(prod).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "Tüm ürünler" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/urunler\/$/);
  await expect(prod).toHaveAttribute("aria-expanded", "false");
  // 256px genişlik, sayfa kayarken üstte sabit, kendi içinde kayabilir.
  await page.goto("/");
  const aside = page.locator("aside");
  expect((await aside.boundingBox())!.width).toBe(256);
  await page.mouse.wheel(0, 2000);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500);
  expect(Math.abs((await aside.boundingBox())!.y)).toBeLessThan(1);
  expect(await aside.evaluate((e) => getComputedStyle(e).overflowY)).toBe("auto");
  // Kaydırma çubuğu görünmez (yalnızca 1px sağ kenarlık kalır), menü yine kaydırılabilir.
  expect(await aside.evaluate((e) => (e as HTMLElement).offsetWidth - e.clientWidth)).toBe(1);
  await page.setViewportSize({ width: 1440, height: 400 });
  await prod.click();
  expect(await aside.evaluate((e) => e.scrollHeight > e.clientHeight)).toBe(true);
  await aside.hover();
  await page.mouse.wheel(0, 400);
  await expect.poll(() => aside.evaluate((e) => e.scrollTop)).toBeGreaterThan(0);
  expect(await aside.evaluate((e) => (e as HTMLElement).offsetWidth - e.clientWidth)).toBe(1);
  // 1180px altında sol menü gizli, üst çubuk görünür.
  await page.setViewportSize({ width: 1179, height: 900 });
  await expect(aside).toBeHidden();
  await expect(page.getByRole("button", { name: "Menüyü aç" })).toBeVisible();
});

test("ilan varken: ana sayfada satılık makineler bölümü ürüne bağlanır, kategoriler duruyor", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Satılık makineler" })).toBeVisible();
  await expect(
    page.locator('main a[href="/urunler/kalmar-drs4531-s5-reach-stacker/"]').first(),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Reach Stacker" }).first()).toBeVisible();
});

test("klavye odağı görünür (focus-visible)", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => {
    const s = getComputedStyle(document.activeElement!);
    return `${s.outlineStyle} ${s.outlineWidth}`;
  });
  expect(outline).toBe("solid 2px");
});

test("mobil menü açılır, bağlantı ile gezinir", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menüyü aç" }).click();
  const mobile = page.getByRole("navigation", { name: "Mobil menü" });
  await expect(mobile).toBeVisible();
  // Gruplar kapalı açılır; menü ekranın kalanını kaplar, arkadaki sayfa kaymaz.
  await expect(mobile.getByRole("link", { name: "Reach Stacker" })).toHaveCount(0);
  const box = (await mobile.boundingBox())!;
  expect(Math.round(box.y + box.height)).toBe(800);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await mobile.getByRole("button", { name: "Ürünler ve Ekipmanlar" }).click();
  await expect(mobile.getByRole("link", { name: "Reach Stacker" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(mobile).toBeHidden();
  await page.getByRole("button", { name: "Menüyü aç" }).click();
  await mobile.getByRole("link", { name: "Kurumsal" }).first().click();
  await expect(page).toHaveURL(/\/kurumsal\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Hakkımızda/i);
});

for (const width of [375, 1440])
  test(`katalog (${width}px): ilan çok kategoride listelenir, boş kategoride mesaj ve iletişim`, async ({
    page,
  }) => {
    const errors = collectErrors(page);
    await page.setViewportSize({ width, height: 900 });
    const product = 'main a[href="/urunler/kalmar-drs4531-s5-reach-stacker/"]';
    for (const path of [
      "/urunler/",
      "/urunler/kategori/reach-stacker/",
      "/urunler/kategori/dolu-konteyner-makineleri/",
      "/urunler/kategori/ikinci-el-ekipmanlar/",
    ]) {
      await page.goto(path);
      await expect(page.locator(`${product} >> visible=true`).first(), path).toBeVisible();
      await expect(page.getByText("1 ilan listeleniyor")).toBeVisible();
    }
    await page.goto("/urunler/kategori/bos-konteyner-makineleri/");
    const msg = page.getByText("Bu kategoride şu anda yayında ilan bulunmuyor", { exact: false });
    await expect(msg).toBeVisible();
    await expect(page.getByRole("searchbox")).toHaveCount(0);
    await expect(page.getByText(/ilan listeleniyor/)).toHaveCount(0);
    const box = (await msg.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    await page
      .getByRole("navigation", { name: "Kategoriler" })
      .getByRole("link", { name: "Terminal Traktörleri" })
      .click();
    await expect(page).toHaveURL(/\/urunler\/kategori\/terminal-traktorleri\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kalmar Terminal Traktörleri");
    await page.getByRole("link", { name: "İletişime geçin →" }).click();
    await expect(page).toHaveURL(/\/iletisim\/$/);
    expect(errors).toEqual([]);
  });

test("iletişim: gerçek telefon ve e-posta bağlantıları, WhatsApp aktif", async ({ page }) => {
  await page.goto("/iletisim/?hizmet=revizyon");
  await expect(page.getByText("Konu:")).toContainText("Makine Revizyonu");
  await expect(page.getByRole("button", { name: /WhatsApp ile Gönder/ })).toBeEnabled();
  await expect(page.locator(`main a[href="https://wa.me/905550644964"]`)).toHaveText(
    "+90 555 064 49 64",
  );
  await expect(page.getByRole("button", { name: /E-posta ile Gönder/ })).toBeEnabled();
  await expect(page.getByText("henüz tanımlanmadı", { exact: false })).toHaveCount(0);
  const main = page.locator("main");
  await expect(main.locator('a[href="tel:+905550644964"]')).toHaveText("0555 064 49 64");
  await expect(main.locator('a[href="mailto:koraygulec002@gmail.com"]')).toBeVisible();
  await expect(main).toContainText("Koray Güleç");
  await expect(main).toContainText("3 Ocak Mahallesi, 5415 Sokak, No: 12, Akdeniz / Mersin");
  expect(await page.locator('a[href*="wa.me"]').count()).toBe(1);
  await page.getByRole("button", { name: "Konuyu kaldır" }).click();
  await expect(page.getByText("Konu:")).toHaveCount(0);
});

test("firma adı ve logo: menü, mobil üst çubuk, footer", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page).toHaveTitle(/– KG$/);
  await expect(page.locator("aside").getByRole("link").first()).toHaveAccessibleName(
    "KG İş ve İstif Makineleri",
  );
  await expect(page.locator("footer")).toContainText("© 2026 KG İş ve İstif Makineleri");
  await expect(page.locator("footer a[href='tel:+905550644964']")).toBeVisible();
  await expect(page.locator("body")).not.toContainText("Rıhtım Makina");
  await page.setViewportSize({ width: 375, height: 800 });
  await expect(page.locator("svg").filter({ visible: true }).first()).toBeVisible();
});

test("videolar: 9:16, contain, yalnızca oynatılınca yüklenir", async ({ page }) => {
  const videoRequests: string[] = [];
  page.on("request", (r) => {
    if (r.url().endsWith(".mp4")) videoRequests.push(r.url());
  });
  await page.goto("/galeri/");
  const v = page.locator("video").first();
  await expect(page.locator("video")).toHaveCount(3);
  const info = await v.evaluate((el: HTMLVideoElement) => ({
    preload: el.preload,
    fit: getComputedStyle(el).objectFit,
    ratio: el.getBoundingClientRect().width / el.getBoundingClientRect().height,
    state: el.readyState,
  }));
  expect(info.preload).toBe("none");
  expect(info.fit).toBe("contain");
  expect(info.ratio).toBeCloseTo(9 / 16, 2);
  expect(info.state).toBe(0);
  expect(videoRequests).toEqual([]);
  // Demo 6 kontrolleri: tarayıcının hazır kontrolleri yok; sarı oynat dairesi ve alt şerit.
  expect(await v.evaluate((el: HTMLVideoElement) => el.controls)).toBe(false);
  const card = page.locator("video").first().locator("..");
  await card.getByRole("button", { name: "Sesi kapat" }).click();
  expect(await v.evaluate((el: HTMLVideoElement) => el.muted)).toBe(true);
  await card.getByRole("button", { name: /– oynat$/ }).click();
  await expect
    .poll(() => v.evaluate((el: HTMLVideoElement) => el.currentTime), { timeout: 15000 })
    .toBeGreaterThan(0.3);
  expect(videoRequests.length).toBeGreaterThan(0);
  await expect(card.getByRole("slider", { name: "Video ilerlemesi" })).not.toHaveAttribute(
    "aria-valuemax",
    "0",
  );
  // İkinci video başlayınca ilki durur.
  const card2 = page.locator("video").nth(1).locator("..");
  await card2.getByRole("button", { name: "Sesi kapat" }).click();
  await card2.getByRole("button", { name: /– oynat$/ }).click();
  await expect.poll(() => v.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  await card2.getByRole("button", { name: "Duraklat" }).click();
  await expect
    .poll(() =>
      page
        .locator("video")
        .nth(1)
        .evaluate((el: HTMLVideoElement) => el.paused),
    )
    .toBe(true);
});

test("hizmet fotoğrafları: mobilde yatay kaydırmalı şerit, masaüstünde ızgara", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/hizmetler/teknik-servis/");
  const strip = page
    .getByRole("button", { name: /– büyüt$/ })
    .first()
    .locator("..");
  const s = await strip.evaluate((e) => ({
    overflow: getComputedStyle(e).overflowX,
    wrap: getComputedStyle(e).flexWrap,
    scrollable: e.scrollWidth > e.clientWidth,
    left: e.getBoundingClientRect().left,
    width: e.getBoundingClientRect().width,
  }));
  expect(s).toMatchObject({ overflow: "auto", wrap: "nowrap", scrollable: true });
  expect(Math.round(s.left)).toBe(0);
  expect(Math.round(s.width)).toBe(375);
  const tops = await strip
    .getByRole("button")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  await strip.evaluate((e) => e.scrollBy({ left: 400 }));
  await expect.poll(() => strip.evaluate((e) => e.scrollLeft)).toBeGreaterThan(0);
  await strip.getByRole("button").nth(1).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 1440, height: 900 });
  expect(await strip.evaluate((e) => getComputedStyle(e).flexWrap)).toBe("wrap");
  expect(await strip.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(false);
});

test("ana sayfa diğer kategoriler: mobilde yatay kaydırmalı şerit, masaüstünde ızgara", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  const strip = page
    .locator("main a[href$='/urunler/kategori/ikinci-el-ekipmanlar/']")
    .last()
    .locator("..");
  const s = await strip.evaluate((e) => ({
    display: getComputedStyle(e).display,
    overflow: getComputedStyle(e).overflowX,
    scrollable: e.scrollWidth > e.clientWidth,
    width: Math.round(e.getBoundingClientRect().width),
  }));
  expect(s).toEqual({ display: "flex", overflow: "auto", scrollable: true, width: 375 });
  const tops = await strip
    .locator("> a")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(tops.length).toBeGreaterThan(1);
  expect(new Set(tops).size).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  await page.setViewportSize({ width: 1440, height: 900 });
  expect(await strip.evaluate((e) => getComputedStyle(e).display)).toBe("grid");
  expect(await strip.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(false);
});

test("ana sayfa videoları: mobilde yatay kaydırmalı şerit, oynatılabilir", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  const strip = page
    .locator("main video")
    .first()
    .locator("xpath=ancestor::div[contains(@class,'snap-x')]");
  const s = await strip.evaluate((e) => ({
    display: getComputedStyle(e).display,
    overflow: getComputedStyle(e).overflowX,
    scrollable: e.scrollWidth > e.clientWidth,
    width: Math.round(e.getBoundingClientRect().width),
  }));
  expect(s).toEqual({ display: "flex", overflow: "auto", scrollable: true, width: 375 });
  const tops = await strip
    .locator("video")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(tops.length).toBe(3);
  expect(new Set(tops).size).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  await page.setViewportSize({ width: 1440, height: 900 });
  expect(await strip.evaluate((e) => getComputedStyle(e).display)).toBe("grid");
});

test("ana sayfa sarı kurumsal bant: görsel mobilde gizli, masaüstünde görünür", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  const band = page.locator("section.bg-accent");
  await expect(band.getByRole("heading", { level: 2 })).toBeVisible();
  await expect(band.locator("img.object-contain")).toBeHidden();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(band.locator("img.object-contain")).toBeVisible();
});

test("yasal sayfalar: taslak metinler başlıklı, firma bilgisiyle; geçici uyarı yok", async ({
  page,
}) => {
  for (const [path, heading] of <const>[
    ["/kvkk/", "Haklarınız"],
    ["/gizlilik/", "Sitede toplanan bilgiler"],
    ["/cerez-politikasi/", "Sitemizde kullanılan çerezler"],
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 2, name: heading })).toBeVisible();
    await expect(page.locator("main")).toContainText("koraygulec002@gmail.com");
    await expect(page.locator("main")).toContainText("Son güncelleme:");
    await expect(page.locator("main")).not.toContainText(/geçici içerik|sağlanacaktır/);
  }
  expect(await page.evaluate(() => document.cookie)).toBe("");
});

test("ana sayfa hero: müşteri fotoğrafı, eski lisanssız görsel yok", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator("section").first().locator("img").first()).toHaveAttribute(
    "src",
    /spreader-teknik-calisma/,
  );
  expect((await request.get("/images/hero.jpg")).status()).toBe(404);
});

test("iletişim formu: e-posta FormSubmit ile doğrudan gönderilir, mailto hiç açılmaz", async ({
  page,
}) => {
  const bodies: Record<string, string>[] = [];
  let mode: "ok" | "activation" | "server" | "network" | "hang" = "ok";
  const mailtoRequests: string[] = [];
  page.on("request", (r) => {
    if (r.url().startsWith("mailto:")) mailtoRequests.push(r.url());
  });
  await page.route("https://formsubmit.co/**", async (route) => {
    bodies.push(route.request().postDataJSON());
    expect(route.request().url()).toBe("https://formsubmit.co/ajax/koraygulec002%40gmail.com");
    if (mode === "ok")
      return route.fulfill({
        json: { success: "true", message: "The form was submitted successfully." },
      });
    // Aktive edilmemiş form: FormSubmit HTTP 200 + text/html içinde success:"false" döner
    if (mode === "activation")
      return route.fulfill({
        status: 200,
        contentType: "text/html; charset=UTF-8",
        body: JSON.stringify({ success: "false", message: "This form needs Activation." }),
      });
    if (mode === "server") return route.fulfill({ status: 500, body: "{}" });
    if (mode === "network") return route.abort("failed");
    // "hang": yanıt hiç gelmez; formun zaman aşımı devreye girer
  });
  await page.clock.install();
  await page.goto("/iletisim/?hizmet=teknik-servis");
  const form = page.locator("form");
  const send = form.getByRole("button", { name: /E-posta ile Gönder|Gönderiliyor/ });
  const fill = async (msg: string) => {
    await form.getByLabel("Ad Soyad").fill("Test Kişi");
    await form.getByLabel("E-posta").fill("test@example.com");
    await form.getByLabel("Mesajınız").fill(msg);
    await form.getByRole("checkbox").check();
  };

  // Başarı: Türkçe onay mesajı, form temizlenir
  await fill("Spreader arızası");
  await send.click();
  await expect(form.getByRole("status")).toContainText("Talebiniz bize iletildi");
  expect(bodies[0]).toMatchObject({
    "Ad Soyad": "Test Kişi",
    "E-posta": "test@example.com",
    _replyto: "test@example.com",
    Konu: "Teknik Servis ve Tamir",
    _honey: "",
  });
  await expect(form.getByLabel("Ad Soyad")).toHaveValue("");
  await expect(form.getByRole("checkbox")).not.toBeChecked();

  // Hatalar: Türkçe hata mesajı, form verileri korunur, buton tekrar kullanılabilir
  for (const m of ["activation", "server", "network"] as const) {
    mode = m;
    await fill(`Tekrar ${m}`);
    await send.click();
    await expect(form.getByRole("alert")).toContainText("gönderilemedi");
    await expect(form.getByRole("status")).toHaveCount(0);
    await expect(form.getByLabel("Ad Soyad")).toHaveValue("Test Kişi");
    await expect(form.getByLabel("Mesajınız")).toHaveValue(`Tekrar ${m}`);
    await expect(form.getByRole("checkbox")).toBeChecked();
    await expect(send).toBeEnabled();
    await expect(send).toHaveText(/E-posta ile Gönder/);
  }

  // Zaman aşımı: gönderim sürerken buton kilitli; 30 sn sonra hata mesajı ve buton yeniden aktif
  mode = "hang";
  await send.click();
  await expect(send).toBeDisabled();
  await expect(send).toHaveText(/Gönderiliyor/);
  await page.clock.fastForward(31_000);
  await expect(form.getByRole("alert")).toContainText("zaman aşımına uğradı");
  await expect(send).toBeEnabled();
  await expect(form.getByLabel("Mesajınız")).toHaveValue("Tekrar network");

  // Tekrar gönderim başarılı olur
  mode = "ok";
  await send.click();
  await expect(form.getByRole("status")).toContainText("Talebiniz bize iletildi");
  await expect(form.getByRole("alert")).toHaveCount(0);

  expect(page.url()).toContain("/iletisim/");
  expect(mailtoRequests).toEqual([]);
});
