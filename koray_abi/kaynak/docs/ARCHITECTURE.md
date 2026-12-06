# Mimari

## 1. Yaklaşım

Next.js App Router ve `output: "export"` kullanılır. `npm run build` tamamen statik bir `out/` klasörü üretir (HTML, CSS, JS, medya). Node.js sunucusu, API route, Server Action, middleware, ISR, `cookies()`/`headers()` ya da runtime görsel optimizasyonu **kullanılmaz**.

```
src/data/*.ts (tipli içerik) ──► Server Components (build anında render) ──► out/*.html
                                     └─ küçük client adacıkları: menü, katalog filtresi, galeri, video, teklif mesajı
public/ (images, videos) ─────────────────────────────────────────────────► out/ (aynen kopyalanır)
```

## 2. Klasör yapısı

```
├─ Demo 6.html                 # referans tasarım (dokunulmaz)
├─ docs/
├─ public/
│  ├─ fonts/                   # Saira ve Saira Condensed woff2 (Demo 6'dan)
│  ├─ images/                  # musteri/ (müşteri fotoğrafları; ana sayfa hero dahil), placeholder/ (geçici Unsplash görselleri)
│  └─ videos/                  # video-1..3.mp4 (+ poster-1..3.jpg)
├─ src/
│  ├─ app/
│  │  ├─ globals.css            # Tailwind v4 ve Demo 6 tokenları (@theme, px-page)
│  │  ├─ layout.tsx             # SideNav + içerik sütunu (MobileNav, main, Footer), metadata
│  │  ├─ page.tsx               # Ana sayfa
│  │  ├─ kurumsal/ galeri/ iletisim/
│  │  ├─ urunler/page.tsx, urunler/[slug]/, urunler/kategori/[slug]/
│  │  ├─ hizmetler/[slug]/
│  │  ├─ kvkk/ gizlilik/ cerez-politikasi/
│  │  ├─ not-found.tsx, sitemap.ts, robots.ts   # force-static
│  ├─ components/
│  │  ├─ layout/   Navigation (SideNav, MobileNav), Logo (KG işareti + firma adı), Breadcrumb, Footer
│  │  ├─ sections/ Hero, FeaturedCategories, ServicesBlock, VideoStrip, Listings, AboutTeaser
│  │  ├─ catalog/  CatalogView (client: arama/filtre, ilan tablosu), ProductGallery (client)
│  │  ├─ media/    VerticalVideo, GalleryGrid (client), Lightbox (client, <dialog>)
│  │  ├─ contact/  QuoteForm (client: WhatsApp/e-posta taslağı), PhoneText
│  │  ├─ legal/    LegalPage
│  │  ├─ seo/      JsonLd
│  │  └─ ui/       typography (Eyebrow, SectionTitle, ArrowLink), CoverImage
│  ├─ data/                     # TEK içerik kaynağı
│  │  ├─ site.ts                # firma bilgileri, iletişim hatları
│  │  ├─ images.ts              # görsel kataloğu (geçici ↔ gerçek görsel tek noktadan)
│  │  ├─ home.ts                # ana sayfa ve CTA bandı metinleri
│  │  ├─ categories.ts
│  │  ├─ products.ts   (şu an boş; örnekler tests/fixtures/sample-products.ts)
│  │  ├─ services.ts
│  │  ├─ videos.ts              # dosya, poster, başlık, gösterileceği yerler
│  │  ├─ gallery.ts
│  │  ├─ pages.ts               # alt sayfa, kurumsal, yasal ve 404 metinleri
│  │  ├─ settings.ts            # isteğe bağlı bölümlerin aç/kapa ayarı
│  │  ├─ contact.ts             # talep türleri ve form metinleri
│  │  └─ types.ts
│  └─ lib/                      # env, routes, catalog, search (Türkçe arama/filtre), contact (tel/wa.me/mailto), seo, useLocationSearch, release-guard
├─ scripts/                     # build-release, optimize-images, fix-export-segments, lighthouse, content-report, test-release
├─ hosting/web.config           # IIS (Windows Plesk) için
├─ tests/                       # Vitest (birim)
└─ e2e/                         # Playwright (out/ üzerinde)
```

## 3. Veri modeli (TypeScript)

```ts
// Satış ve kiralama birbirinden bağımsız: Product.sale / Product.rent (null = listelenmiyor)
type SaleStatus = "available" | "reserved" | "sold";
type RentStatus = "available" | "rented";
type Condition = "new" | "used" | "refurbished" | "needs-revision";

interface Product {
  slug: string; name: string; model: string; categorySlug: string;
  year?: number; hours?: number; capacityTons?: number;
  sale: SaleStatus | null; rent: RentStatus | null; condition: Condition;
  images: { src: string; alt: string }[]; specs: { label: string; value: string }[];
  summary?: string; featured?: boolean;
  isSample: boolean;            // örnek ilan: "Örnek ilan" rozeti gösterilir
  published: boolean;           // false ise hiçbir yerde üretilmez
}
```

- Kategori, hizmet, video ve galeri için de benzer tipler tanımlanır. Kategoriler `parentSlug` alanıyla genişletilebilir.
- **Bütünlük testleri (Vitest):** benzersiz slug'lar, var olan kategori referansları, `public/` altında gerçekten bulunan görsel ve video dosyaları, boş olmayan alt metinler.
- **Yayın koruması (`src/lib/release-guard.ts`, `src/lib/content.ts`):** `releaseReport()` eksikleri zorunlu / isteğe bağlı olarak ayırır (`npm run content:report`). Zorunlu eksik (geçici firma bilgisi, onaylanmamış site metinleri, yasal metinler, gerçek ilanda geçici görsel, lisansı bilinmeyen görsel) `build:release`'i durdurur. Gerçek ilan yoksa ana sayfa ilan bölümü gizlenir; statik export en az bir rota istediği için `/urunler/_/` yer tutucusu (404 içeriği, noindex) üretilir. Yayın akışı `npm run test:release` ile uçtan uca test edilir. İsteğe bağlı bölümler `src/data/settings.ts` ile kapatılabilir; açıksa ve içerik geçiciyse yayında `showSection()` ile otomatik gizlenir. Örnek ilanlar yayında `visibleProducts()` ile hiç üretilmez.
- **Katalog filtreleri:** `?q=&islem=satilik|kiralik&durum=<condition>`. URL `useSyncExternalStore` + `history.replaceState` ile okunur/yazılır (`useSearchParams` yok → filtresiz liste build'de HTML olarak üretilir). Kategori seçimi ayrı statik sayfadır.
- **Yeni ürün/kategori/hizmet:** yalnızca `src/data/*.ts` dosyasına kayıt eklenir; rotalar `generateStaticParams` ile üretilir (`dynamicParams = false`), bileşen değişmez. `npm run build` (yerel/test) engellenmez.

## 4. Tasarım aktarımı

- Faz 4A.1'den itibaren referans Demo 6'dır (önceki Demo 4 sürümü `demo-4` branch'inde). Demo 6'daki inline stiller Tailwind sınıflarına çevrilir. Renk, font ve kesme noktası tokenları `@theme` içinde, değerler Demo 6'dan birebir alınarak tanımlanır. Tek bilinçli sapma: footer alt satırı `#6F7173` yerine `#7D7F81` (WCAG AA kontrastı).
- Fontlar Demo 6'daki `@font-face` + `unicode-range` tanımlarıyla yüklenir (next/font kullanılmaz; vietnamese alt kümesi alınmadı). Tanımlar `src/lib/fonts.ts` ile `<head>` içinde üretilir; font yolları alt klasör yayınında da (basePath) doğru olur. Böylece `→`, `☰` gibi karakterlerin yedek font davranışı ve satır yükseklikleri Demo 6 ile aynı kalır. `body { line-height: normal }` (Tailwind preflight'ın 1.5 değeri Demo 6'da yok).
- Demo 6'da JS ile yapılan `isMobile`/`isDesk` ve `c2`/`c2r` kontrolleri CSS breakpoint'lerine taşınır (`md` 760px, `xl` 1180px). Sol menü ve mobil üst çubuk HTML'de birlikte bulunur, CSS ile biri gösterilir; ilk açılışta düzen kayması olmaz.
- Sol menü: `position: sticky`, `height: 100vh`, kendi içinde kayar. Açılır gruplar `<button aria-expanded aria-controls>`; Esc grubu kapatır ve odağı düğmeye döndürür. Demo 6 gibi ilk açılışta ürün grubu açıktır, bir bağlantıya tıklanınca kapanır.
- Katalog tablosu ve kategori sekmeleri kendi kutularında yatay kayar (Demo 6); sayfa yatay taşmaz.
- Doğrulama: Demo 6 ile yeni sitenin ekran görüntüleri (390 ve 1440 px, tüm sayfa türleri) yan yana karşılaştırılır; e2e testleri 320–1920 px arası 7 genişlikte taşma, h1, alt metni ve konsol hatasını denetler.

## 5. Medya

- **Video:** `aspect-ratio: 9/16`, `object-fit: contain` (kırpma ve esnetme yok), native `controls` (tam ekran dahil, iOS'ta native oynatıcı), `playsInline`, `preload="none"` + `poster`: sayfa açılışında yalnızca poster (~50–70 KB) yüklenir, video oynatılınca indirilir. JS gerektirmez. `src` boşsa Demo 6'daki yer tutucu görünür.
- **Görsel:** `npm run build`/`dev` öncesi `scripts/optimize-images.mjs` (sharp) `public/images` altındaki her JPG/PNG için 256–1920 px arası 8 WebP varyantı üretir (`public/_img/`, git'e eklenmez, değişmeyen dosyalar atlanır). `next/image` özel loader'ı (`src/lib/image-loader.ts`, `images.loaderFile`) `srcset`'i bu dosyalara yönlendirir. Hero `preload` ile, diğerleri lazy yüklenir. Lightbox en büyük varyantı kullanır. Orijinal JPG'ler OG görseli için `out/`'a kopyalanır.

## 6. SEO ve performans

- Her sayfada `pageMetadata()` (`src/lib/seo.ts`): benzersiz başlık ve açıklama, canonical, OpenGraph (varsayılan görsel: hero); `lang="tr"`. Favicon: `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`.
- JSON-LD yalnızca doğrulanmış veriden: `Organization` (`site.placeholder` false ise), `Product` (fiyatsız, yalnızca `isSample: false` ilanlarda). Yükleme tarihi bilinmediği için `VideoObject` eklenmedi.
- `sitemap.ts` ve `robots.ts` (`dynamic = "force-static"`) build anında `out/sitemap.xml` ve `out/robots.txt` üretir.
- `npm run build` çıktısında `robots: noindex` vardır; yalnızca `build:release` ile kalkar.
- Ölçüm: `npm run lighthouse` (sonuçlar: DEVELOPMENT_ROADMAP Faz 3).
- Windows'ta build: Next 16.5 segment prefetch dosyalarını yanlış yazar; `scripts/fix-export-segments.mjs` (postbuild) düzeltir.

## 7. Güvenlik (statik site)

- Kullanıcı verisi toplanmaz ve sunucuya gönderilmez.
- `wa.me` ve `mailto:` metinleri `encodeURIComponent` ile kodlanır.
- Harici script yok, fontlar self-host.
- Güvenlik başlıkları: `public/.htaccess` (Apache/LiteSpeed) ve `hosting/web.config` (IIS). CSP: `default-src 'self'`; Next.js'in satır içi betikleri nedeniyle `script-src 'unsafe-inline'` gerekir. HSTS ve HTTPS yönlendirmesi SSL sonrası açılır (DEPLOYMENT.md).
- Klavye: `:focus-visible` çerçevesi (yalnızca klavyede görünür).

## 8. Ortam değişkenleri

| Değişken | Zorunlu | Açıklama |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `build:release`'te evet (https, örnek alan adı olamaz) | Canonical, sitemap, OG. `npm run build`'de boşsa `http://localhost:3000`. Doğrulama: `src/lib/env.ts` |
| `SITE_RELEASE` | — | `build:release` script'i tarafından `true` yapılır; `robots: noindex` kalkar ve yayın koruması çalışır |
