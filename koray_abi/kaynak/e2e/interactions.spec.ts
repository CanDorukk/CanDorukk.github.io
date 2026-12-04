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
  expect((await aside.boundingBox())!.y).toBe(0);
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

test("ana sayfa araması kataloğa aranan kelimeyle gider", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("search").getByRole("searchbox").fill("reach");
  await page.getByRole("button", { name: "Ara" }).click();
  await expect(page).toHaveURL(/\/urunler\/\?q=reach$/);
  await expect(page.getByRole("searchbox")).toHaveValue("reach");
  await expect(page.getByText(/ilan listeleniyor/)).toContainText("2 ilan");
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

test("katalog: Türkçe arama, filtreler URL'de, kategori geçişi, boş durum", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/urunler/");
  const count = page.getByText(/ilan listeleniyor/);
  await expect(count).toContainText("8 ilan");
  await page.getByRole("searchbox").fill("AĞIR");
  await expect(count).toContainText("1 ilan");
  await expect(page).toHaveURL(/q=A%C4%9EIR/);
  await page.getByRole("searchbox").fill("");
  await page.getByRole("combobox", { name: "İşlem türü" }).selectOption("rent");
  await expect(page).toHaveURL(/islem=kiralik/);
  const rentCount = Number((await count.textContent())!.split(" ")[0]);
  expect(rentCount).toBeGreaterThan(0);
  expect(rentCount).toBeLessThan(8);
  await page
    .getByRole("navigation", { name: "Kategoriler" })
    .getByRole("link", { name: "Terminal Traktörleri" })
    .click();
  await expect(page).toHaveURL(/\/urunler\/kategori\/terminal-traktorleri\/\?islem=kiralik$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Terminal Traktörleri");
  await page.reload();
  await expect(page.getByRole("combobox", { name: "İşlem türü" })).toHaveValue("rent");
  await page.getByRole("searchbox").fill("olmayan model");
  await expect(page.getByText("Aramanıza uygun ilan bulunamadı.")).toBeVisible();
  await page.getByRole("link", { name: "Filtreleri temizle" }).click();
  await expect(page).toHaveURL(/\/urunler\/$/);
  await expect(count).toContainText("8 ilan");
  expect(errors).toEqual([]);
});

test("ürün detay: küçük görseller, lightbox (ok tuşları, Esc), teklif bağlamı", async ({
  page,
}) => {
  await page.goto("/urunler/reach-stacker-drg450/");
  const thumbs = page.locator("button[aria-pressed]");
  await thumbs.nth(1).click();
  await expect(thumbs.nth(1)).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Görseli büyüt" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("2 / 3");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("3 / 3");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await page.getByRole("link", { name: "Kiralama Teklifi Al" }).click();
  await expect(page).toHaveURL(/\/iletisim\/\?urun=reach-stacker-drg450&talep=kiralama$/);
  await expect(page.getByText("Konu:")).toContainText("Reach Stacker – Kalmar DRG450 serisi");
  await expect(page.getByRole("combobox", { name: "Talep türü seçin" })).toHaveValue("kiralama");
});

test("iletişim: geçici bilgilerle gönderim kapalı, tel/mailto/wa.me bağlantısı yok", async ({
  page,
}) => {
  await page.goto("/iletisim/?hizmet=revizyon");
  await expect(page.getByText("Konu:")).toContainText("Makine Revizyonu");
  await expect(page.getByRole("button", { name: /WhatsApp ile Gönder/ })).toBeDisabled();
  await expect(page.getByRole("button", { name: /E-posta ile Gönder/ })).toBeDisabled();
  await expect(
    page.getByText("İletişim kanalları henüz tanımlanmadı", { exact: false }),
  ).toBeVisible();
  expect(await page.locator('a[href^="tel:"], a[href^="mailto:"], a[href*="wa.me"]').count()).toBe(
    0,
  );
  await page.getByRole("button", { name: "Konuyu kaldır" }).click();
  await expect(page.getByText("Konu:")).toHaveCount(0);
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
