# Geliştirme Yol Haritası

Durum: ✅ tamamlandı · 🔄 devam ediyor · ⏳ bekliyor

Her faz sonunda `npm run check` ve `npm run build` çalıştırılır, sonuçlar raporlanır, bu dosya güncellenir. Bir sonraki faza onay olmadan geçilmez.

## Faz 0 — Kurulum ve altyapı · ✅ (03.12.2026)

- [x] Next.js 16 (App Router, `output: "export"`, `trailingSlash`), TypeScript (strict), Tailwind v4
- [x] Demo 4 tasarım tokenları (`globals.css`), self-host Barlow fontları (`next/font/local`)
- [x] Demo 4'ten varlık çıkarma: 14 font dosyası, hero ve kurumsal görselleri; 3 video → `public/videos`
- [x] Ortam doğrulaması (`src/lib/env.ts`) ve `.env.example`
- [x] ESLint (next core-web-vitals ve TypeScript), Prettier (Tailwind sınıf sıralama), Vitest
- [x] `.gitignore`, `.npmrc` (save-exact, engine-strict), GitHub Actions CI (check ve build)
- [x] README

**Kabul kriterleri ve sonuç**
- `npm run dev` → sayfa 200, video 200 (`video/mp4`) ✅
- `npm run build` → `out/` (index.html, 404.html, `_next`, images, videos) ✅
- `NEXT_PUBLIC_SITE_URL` olmadan canlı build anlaşılır bir hatayla durur ✅
- `npm run check` (lint, typecheck, format, test 5/5) ✅
- `npm ci` temiz kurulum, 0 güvenlik açığı ✅

## Faz 1 — Demo 4 → layout ve ana sayfa · ✅ (03.12.2026)

- [x] Tipli merkezi veri: `src/data/` (site, images, categories, products, services, videos, home) + bütünlük testleri
- [x] Header (masaüstü nav, Ürünler/Hizmetler açılır menüleri, Teklif Al), mobil menü, Breadcrumb, CtaBand, Footer
- [x] Ana sayfa: Hero, öne çıkan kategoriler (2+5), hizmetler (2+3), dikey videolar, güncel ilanlar, kurumsal tanıtım
- [x] 3 gerçek video Demo 4 alanlarında; posterler Chrome ile üretildi; geçici başlıklar
- [x] Unsplash görselleri indirildi (`public/images/placeholder/`), harici görsel bağlantısı yok
- [x] Fontlar Demo 4 @font-face/unicode-range ile birebir
- [x] ESLint resmi olarak ESLint 10 destekleyen eklentilere taşındı (peer uyarısı yok)
- [x] `build` (yerel/test, örnek URL serbest, noindex) / `build:release` (gerçek https alan adı + geçici içerik koruması)

**Kabul kriterleri ve sonuç**
- 375, 768, 1440 px karşılaştırması (Demo 4 ile aynı iframe ortamında, tüm başlık/paragraf/bağlantı/bölüm kutularının konum ve boyut ölçümü): sayfa yükseklikleri 9926 / 6496 / 4625 px, **her iki sitede aynı**; tüm öğeler piksel düzeyinde aynı konumda ✅
  - Beklenen farklar: Demo 4'teki video yer tutucuları yerine gerçek videolar; footer'daki "KVKK · Çerez Politikası" metni bağlantıya dönüştü (görünüm aynı)
- Açılır menüler ve mobil menü görsel olarak Demo 4 ile aynı ✅; odakla açılma, Esc ile kapanma, `aria-expanded` ✅
- Videolar: `object-fit: contain`, oran 0,5624 (kutu 0,5626), ilk yüklemede indirilmez (readyState 0), oynatma çalışıyor ✅
- Konsol hatası yok; tüm görsellerde `alt` var; tek `h1` ✅
- JS kapalıyken içerik ve linkler görünür (statik HTML) ✅
- `npm run check` (lint, typecheck, format, 15 test) ve `npm run build` ✅; `build:release` beklendiği gibi durur ✅

**Bilinen eksikler (sonraki fazlar):** Ana sayfadaki bağlantıların hedef sayfaları (ürünler, hizmetler, galeri, iletişim, kurumsal, yasal) Faz 2'de üretilecek; şu an 404 verir.

## Faz 2 — Alt sayfalar ve katalog · ✅ (03.12.2026)

- [x] Kurumsal, Ürünler, 7 kategori sayfası, 8 ürün detayı, 5 hizmet sayfası, Galeri, İletişim, KVKK / Gizlilik / Çerez, 404 (toplam 32 statik çıktı)
- [x] Katalog: Türkçe duyarlı arama (İ/ı/ş/ğ), kategori (statik sayfa bağlantıları), satılık/kiralık ve makine durumu filtreleri; filtreler URL'de (`?q=&islem=&durum=`), `useSearchParams` yok (filtresiz liste statik HTML), boş durum, "Örnek ilan" rozetleri
- [x] Ürün detay: görsel galerisi ve lightbox (`<dialog>`), teknik tablo, satış/kiralama teklif butonları (ürün bağlamıyla), benzer makineler (Demo 4 kuralı)
- [x] Hizmet sayfaları: numaralı kapsam maddeleri, detaylı içerik alanı ("Hizmet kapsamı"), revizyonda öncesi/sonrası alanları (görseller eklenene kadar Demo 4 yer tutucusu), diğer hizmetler
- [x] Videolar: galeride 3 video; hizmet sayfalarında yalnızca `service:<slug>` eşleşmesi olan videolar (mevcut videolar liman/saha görüntüsü olduğu için hiçbir hizmet sayfasına bağlanmadı); ana sayfa açıklaması "Saha ve Makine Görüntüleri"
- [x] İletişim: Demo 4 formu korunarak WhatsApp ve e-posta taslağı açan iki gönderim butonu; `?urun=&talep=` / `?hizmet=` ile konu ve talep türü otomatik; sunucuya gönderim ve başarı mesajı yok. Firma bilgileri geçici olduğu için tel/WhatsApp/e-posta bağlantıları ve butonları devre dışı, kullanıcıya açıklama gösteriliyor
- [x] SEO altyapısı: sayfa bazlı başlık/açıklama/canonical/OG (`src/lib/seo.ts`), `sitemap.xml` (28 URL), `robots.txt` (yayın dışı build'de `Disallow: /`)
- [x] Unsplash lisansları fotoğraf sayfalarından doğrulandı; doğrulanamayan 2 görsel kaldırıldı (`public/images/placeholder/LICENSE.md`)
- [x] Yayın koruması genişletildi: geçici yasal metinler, eksik öncesi/sonrası görselleri, galeri görselleri

**Kabul kriterleri ve sonuç**
- Demo 4 alt sayfalarıyla aynı iframe ortamında ölçüm (1440 px): Kurumsal, Ürünler, Ürün detay ve Galeri sayfa yükseklikleri ve öğe konumları **aynı** ✅; Kurumsal ve Galeri 768 px'te de aynı ✅
  - Beklenen farklar: katalogda eklenen satılık/kiralık ve durum filtreleri (1440'ta aynı satırda, fark yok; 375 px'te +52 px); iletişimde iki kanal butonu ve açıklama satırı (+51 px); hizmet sayfalarında eklenen "Hizmet kapsamı" metni; Demo 4'teki hizmet sayfası videoları içerikle ilgisiz olduğu için kaldırıldı
- 16 sayfa × 375 / 768 / 1440 px: yatay taşma yok, her sayfada tek `h1`, alt metni olmayan görsel yok ✅
- `out/` statik sunucuda (`serve`): 27 sayfa ve 59 dosya taranarak kırık bağlantı yok; doğrudan URL ve yenileme 200; olmayan sayfa 404 + tasarımlı 404 sayfası ✅
- Arama/filtre (Türkçe karakter, URL ile paylaşım, kategori geçişinde filtre korunması, geri tuşu), ürün galerisi ve lightbox (oklar, Esc), teklif bağlamı (ürün→kiralama, hizmet→yedek parça), video oynatma (9:16, contain, preload none) ✅; konsol hatası yok ✅
- `npm run check` (lint, typecheck, format, 25 test) ve `npm run build` ✅; `build:release` geçici içerik nedeniyle beklendiği gibi durur ✅

**Müşteriden beklenenler:** gerçek iletişim ve WhatsApp bilgileri (gelince bağlantılar kendiliğinden aktifleşir), hizmetlere uygun videolar, revizyon öncesi/sonrası fotoğrafları, yasal metinler.

## Faz 3 — SEO, performans, erişilebilirlik, test · ✅ (03.12.2026)

- [x] Görsel optimizasyonu (T3): `scripts/optimize-images.mjs` (sharp) build öncesi 8 genişlikte WebP üretir, `next/image` özel loader ile `srcset` kullanır. 1600 px'te JPG 4,57 MB → WebP 2,23 MB
- [x] Videolar: `preload="none"` korundu; e2e testi sayfa açılışında hiç `.mp4` isteği olmadığını doğrular
- [x] SEO: her sayfada benzersiz title/description, canonical, OG (varsayılan görsel), `lang="tr"`, favicon (`icon.svg`, `favicon.ico`, `apple-icon.png`), sitemap, robots. JSON-LD yalnızca gerçek veriyle (`Organization` → firma bilgisi gerçekse; `Product` → örnek olmayan ilanlarda); şu an hiçbir sayfada üretilmiyor
- [x] Erişilebilirlik: klavye odak çerçevesi (`:focus-visible`, yalnızca klavyede), kontrast düzeltmesi (footer alt satırı `#6f7173` → `#7d7f81`, menüdeki ilan sayıları `fg-5`), hizmet sayfası başlık sırası, kart bağlantısının erişilebilir adı
- [x] İçerik ve yayın koruması: zorunlu / isteğe bağlı ayrımı (`npm run content:report`), `src/data/settings.ts` ile bölüm aç/kapa; yayında örnek ilanlar üretilmez, isteğe bağlı geçici içerik otomatik gizlenir, WhatsApp yoksa buton gösterilmez
- [x] Hosting: `public/.htaccess` (404, MIME, önbellek, güvenlik başlıkları, HTTPS/www yönlendirme şablonu), `hosting/web.config` (IIS), `docs/DEPLOYMENT.md`
- [x] **Next.js 16.5 Windows export hatası** bulundu ve giderildi: segment prefetch dosyaları yanlış yazılıyordu (sayfa geçişlerinde 404 istekleri) → `scripts/fix-export-segments.mjs` (postbuild)
- [x] Ana sayfada `<title>` eksikti → düzeltildi
- [x] Playwright e2e (18 test, `out/` üzerinde), CI'a eklendi; Lighthouse betiği (`npm run lighthouse`)

**Kabul kriterleri ve sonuç**
- Lighthouse 13.7 (6 sayfa; önizleme build'i noindex olduğu için yalnızca `is-crawlable` denetimi atlandı):

  | | Performance | Accessibility | Best Practices | SEO |
  |---|---|---|---|---|
  | Mobil | 94–100 | 100 | 100 | 100 |
  | Masaüstü | 98–100 | 100 | 100 | 100 |

  Mobil LCP 0,8–2,9 sn, TBT ≤ 60 ms, CLS ≤ 0,083. Katalogdaki 0,08–0,09 CLS, Demo 4'teki font yükleme davranışından (Barlow Condensed değişimi) kaynaklanır; "iyi" sınırının (0,1) altında, tasarımı korumak için değiştirilmedi.
- e2e: 28 sayfa × 320 / 375 / 390 / 768 / 1024 / 1440 / 1920 px → 200 yanıtı, yatay taşma yok, tek `h1`, tüm görsellerde alt metin, konsol hatası ve 4xx kaynak yok ✅; kırık iç bağlantı ve dosya yok ✅; title ve description'lar benzersiz, canonical = URL, OG mevcut, URL'ler küçük harf ASCII ✅; 404 sayfası 404 kodu ile ✅; menüler (fare, klavye, Esc, mobil), filtreler (Türkçe arama, URL, yenileme, kategori geçişi, boş durum), ürün galerisi ve lightbox (ok tuşları, Esc), teklif bağlamı, video (9:16, contain, oynatılınca yükleme), iletişim (geçici bilgide gönderim kapalı, tel/mailto/wa.me yok) ✅
- Gerçek bilgi girildiğinde tel/mailto/wa.me bağlantılarının doğru üretildiği birim testleriyle doğrulandı (test verisiyle; Türkçe karakter ve özel karakter kodlaması dahil) ✅
- `.htaccess`'teki CSP ve güvenlik başlıklarıyla sunulan sitede ihlal ve hata yok ✅ (Apache'nin kendisi yerelde test edilemedi; başlıklar aynı değerlerle statik sunucuda denendi)
- `npm run check` (lint, typecheck, format, 34 birim testi), `npm run build`, `npm run test:e2e` ✅; `build:release` zorunlu içerik eksik olduğu için beklendiği gibi durur ✅

**Build çıktısı (out/):** toplam 37,3 MB: videolar 20,5 MB (yalnızca oynatılınca indirilir), WebP varyantları 9,1 MB (sayfa başına yalnızca ekrana uygun olan iner), orijinal görseller 4,6 MB (OG görseli için), HTML 1,1 MB, JS 663 KB + CSS 30 KB (tüm sayfalar toplamı), fontlar 0,25 MB. Sayfa başına aktarım: 0,3–1,1 MB (Lighthouse).

## Faz 4A — Yayın hazırlığı · ✅ (03.12.2026)

- [x] "En az bir gerçek ilan" zorunluluğu kaldırıldı. İlan yoksa ana sayfa ilan bölümü gizlenir, katalogda "Şu anda yayında ilan bulunmuyor" mesajı ve iletişim bağlantısı çıkar; kategori ve hizmet sayfaları çalışır. Menüde 0 olan ilan sayıları gösterilmez. Ana sayfa ilanları: önce öne çıkanlar, sonra diğerleri
- [x] İlan yokken statik export'un `/urunler/[slug]` için en az bir rota istemesi (build hatası, `test:release` ile bulundu) → tek yer tutucu `/urunler/_/` (404 içeriği, noindex, sitemap'te ve sitede bağlantısı yok)
- [x] Doğrulanmamış bilgi koruması genişletildi: Demo 4 site metinleri için zorunlu müşteri onayı (`site.textsApproved`). Başlığı gizlenen videoların `aria-label`'ında teyitsiz başlık kalıyordu → genel "Video"
- [x] `npm run test:release`: proje içindeki geçici `.release-test/` kopyasında (git ve araçlar tarafından yok sayılır) önce korumaların build'i durdurduğunu, sonra TEST verisiyle alınan yayın build'inde noindex'in kalktığını, robots/sitemap/canonical'ın alan adını kullandığını, örnek ilan ve teyitsiz içeriğin hiçbir sayfada olmadığını doğrular. Proje verisine dokunmaz; CI'da Linux'ta da çalışır
- [x] `fix-export-segments.mjs`: hedef klasör argümanı; Windows düzeni, tekrar çalıştırma ve Linux düzeni için birim testleri; gerçek çıktıda 2. ve 3. çalıştırma "0 dosya"
- [x] Belgeler: `docs/CONTENT_GUIDE.md`, `docs/CLIENT_REQUIREMENTS.md`; `docs/DEPLOYMENT.md` cPanel adımları (gizli dosyalar, ZIP/Extract, kök dizin zorunluluğu, AutoSSL, Force HTTPS, Error Pages, 500 hatası, kontrol listesi) ile yeniden yazıldı

**Kabul kriterleri ve sonuç**
- Önizleme build'inde noindex korunuyor (e2e) ✅; yayın build'inde kalkıyor (`test:release`) ✅
- İsteğe bağlı eksikler yayını engellemiyor; zorunlu eksikler engelliyor (birim testi ve `test:release`) ✅
- `npm run check` (36 birim testi), `npm run build`, `npm run test:e2e` (18), `npm run test:release` ✅

## Faz 4A.1 — Demo 6 tasarım revizyonu · ✅ (04.12.2026)

Müşteri Demo 6'yı seçti. Mimari, URL'ler, veri dosyaları, içerik ve özellikler korunarak tüm görsel tasarım Demo 6'ya geçirildi. Demo 4 sürümü `demo-4` branch'inde (c8a61a6), revizyon `demo-6` branch'inde.

- **Yerleşim:** masaüstünde (≥1180px) 256px sabit sol menü (açılır Ürünler/Hizmetler grupları, servis hattı, Teklif Al); altında mobil üst çubuk ve açılır menü. Sarı CTA bandı ve Demo 4 üst şeridi kaldırıldı (Demo 6'da yok).
- **Tokenlar ve fontlar:** `#0E0F10` / `#18191B` / `#FFC20E` / `#E9EAEB` ve Demo 6'nın diğer değerleri; Saira 400–700 ve Saira Condensed 600/700 yerel woff2. Barlow dosyaları silindi.
- **Sayfalar:** ana sayfa (ortalanmış hero ve katalog arama kutusu, öne çıkan hizmetler, ürün grupları, video bölümü, ilan listesi, sarı kurumsal bandı), katalog tablosu, ürün detay (21:9 görsel, özellik ızgarası, sabit teklif kutusu), hizmet, galeri, iletişim, footer Demo 6'ya göre yeniden yazıldı. Yasal sayfalar ve 404 aynı dille uyarlandı.
- **Korunanlar:** arama ve filtreler (işlem türü ve durum seçimleri arama kutusunun yanında), lightbox, video davranışı, WhatsApp/e-posta akışı, SEO, yayın korumaları, isteğe bağlı bölüm gizleme, statik export.
- **Kaldırılan bileşenler:** `Header`, `CtaBand`, `ProductCard`, `ProductCardCompact` (yerine `Navigation`, tablo satırı ve liste satırı). `home.ts`'ten kullanılmayan hero butonları, hizmet kısayolları, CTA bandı ve bölüm üst başlıkları çıkarıldı.
- **Yeni metin alanları:** `site.brand.tagline`, ana sayfa arama kutusu metinleri, rozet etiketleri, katalog tablo başlıkları, ürün teklif kutusu başlığı.
- **Bilinçli farklar:** metinler, ürünler ve görseller proje verisinden gelir (Demo 6 örnek içeriği kullanılmadı); katalogda ek filtre kutuları; footer alt satır rengi `#7D7F81` (kontrast); kategori kartında ilan yoksa sayı yerine "Makineleri gör →"; form Demo 6'daki tek "Talebi gönder" yerine WhatsApp ve e-posta butonlarıyla (sahte gönderim yok).
- **Testler:** e2e menü testi sol menüye göre yeniden yazıldı (açılır gruplar, klavye, Esc, sabit kalma, kendi içinde kayma, 1180px geçişi), ana sayfa arama testi eklendi, taşma testi kendi içinde kayan alanları (tablo, sekmeler) ayırt ediyor. `npm run check` (36 test), build, e2e 19/19, `test:release` ✅.
- **Lighthouse:** mobil performans 95–100 (önceki 94–100), masaüstü 100 (önceki 98–100); erişilebilirlik, en iyi uygulamalar, SEO 100.

## Faz 4A.2 — Müşteri fotoğrafları · ✅ (04.12.2026)

Müşteriden gelen 8 saha fotoğrafı `public/images/musteri/` altına anlamlı adlarla taşındı ve `images.ts`'e alt metin, odak noktası ve kullanım onayı alanıyla eklendi. Yerleşim ve onay durumu: [CONTENT_GUIDE.md](CONTENT_GUIDE.md) §5.1.

- **Galeri** stok görsellerin yerine 3 başlıklı grup: Makineler (1, 8, 2), Teknik Servis ve Tamir (3, 7), Spreader Söküm ve Montaj (4, 5, 6).
- **Hizmetler:** Teknik Servis görseli 3 ve "Sahadan çalışma fotoğrafları" (4, 5, 6, 7); Revizyon görseli 6 ve "Çalışma süreci" (4, 5, 6; öncesi/sonrası alanı ayrı kalır).
- **Kurumsal** ve ana sayfa kurumsal bandı: 4 (kaynağı bilinmeyen `kurumsal.jpg` silindi). **Kategoriler:** Reach Stacker 1, Ağır Tonaj Forkliftler 8. 2 numara standart forklift olduğu için yalnızca galeride.
- **Hero** korunuyor (4 numarada büyük üçüncü taraf tabelası ve telefon numarası var).
- **Yayın koruması:** onaysız müşteri fotoğrafı yayın build'ini durdurur. Fotoğraflar ilan veya öncesi/sonrası olarak kullanılamaz, SISU/Hyster Kalmar diye etiketlenemez (birim testleri).
- **Bileşenler:** `CoverImage` ve `GalleryGrid` görselin `position` odak noktasını uygular; tasarım değişmedi.

## Faz 4A.3 — Arayüz düzeltmeleri (müşteri geri bildirimi) · ✅ (04.12.2026)

- **Kaydırma çubukları:** iç kaydırma alanlarında (sol menü, kategori sekmeleri, tablo, küçük görseller) çubuk gizli (`no-scrollbar`); alanlar kaydırılabilir. e2e tüm sayfaları denetler.
- **Video kontrolleri:** tarayıcının hazır kontrolleri yerine Demo 6 video çubuğu (sarı oynat dairesi, ilerleme, süre, ses, tam ekran); klavye ile ilerletme; bir video başlayınca diğerleri durur. Oynatıcı (`VideoPlayer`) yalnızca dosya bilgisi alır; teyit edilmemiş başlıklar sayfa verisine girmez.
- **Mobil menü:** ekranın kalanını kaplayan katman, arkadaki sayfa kaymaz, Ürünler/Hizmetler grupları kapalı açılır.
- **Mobil katalog:** 760px altında tablo yerine kart görünümü (bilgiler ve Detay/Teklif Al butonları yatay kaydırmasız).
- **Fotoğraflar:** galeri ve hizmet fotoğrafları kırpılmadan kendi oranlarında (eşit yükseklikte satırlar, üzerine gelince açıklama); hizmet üst görseli ve ana sayfa kurumsal bandı `CoverImage fit` ile sığdırılıyor (kenarlar bulanık kopyayla dolar); galeri grup başlıkları sarı çizgi ve fotoğraf sayısıyla; kurumsal sayfa tam genişlik.

## Faz 4B — Gerçek müşteri içerikleri ve canlıya alma · ⏳

### 4B.1 — Firma bilgileri ve ilanlar · ✅ (05.12.2026)

- **Firma:** "KG İş ve İstif Makineleri"; iletişim kişisi, telefon, e-posta ve adres `src/data/site.ts`'e girildi (`placeholder: false`). Eski geçici marka ve yer tutucu iletişim bilgileri tüm siteden kaldırıldı. Telefon (`tel:+905550644964`) ve e-posta (`mailto:`) bağlantıları ve iletişim formundaki e-posta gönderimi açık; WhatsApp müşteri onayına kadar kapalı (`whatsapp: null`). Organization JSON-LD artık üretiliyor.
- **Logo:** müşterinin logosu yok; sarı kare içinde köşeli "KG" işareti + "İŞ VE İSTİF / MAKİNELERİ" yazısı (sol menü, mobil üst çubuk, footer). favicon, icon.svg ve apple-icon aynı işaretle yenilendi.
- **İlanlar:** müşterinin satılık/kiralık makinesi yok. 8 örnek ilan aktif katalogdan çıkarıldı (`products.ts` boş, örnekler `tests/fixtures`'ta). Ana sayfa ilan bölümü, hero arama kutusu, katalog filtreleri ve ilan sayısı gizli; katalogda "ilan yok" mesajı + İletişime geçin butonu. Kategori sayfaları, ilan şablonu, filtre altyapısı korunuyor; ilan eklenince bölümler kendiliğinden görünür.
- **Korunanlar:** 7 kategori, 5 hizmet, 8 müşteri fotoğrafı (`usageApproved: false`), 3 video, metin onayı (`textsApproved: false`), yasal metin korumaları.
- **Testler:** iletişim bağlantıları, örnek ilan yok kuralı, boş katalog (375/1440px), firma adı/logo, Organization JSON-LD; test:release eski marka ve WhatsApp bağlantısı olmadığını denetler.

### 4B.2 — Canlıya alma · ⏳

Metin/fotoğraf/yasal metin onayları, hosting ve alan adı bekleniyor ([CLIENT_REQUIREMENTS.md](CLIENT_REQUIREMENTS.md)). Onay olmadan canlıya alınmaz.

- Zorunlu bilgilerin `src/data/` dosyalarına girilmesi ([CONTENT_GUIDE.md](CONTENT_GUIDE.md)); gelen isteğe bağlı içeriklerin eklenmesi
- `content:report` temiz → `build:release` → [DEPLOYMENT.md](DEPLOYMENT.md) adımları
- Canlıda kontrol listesi, HTTPS/HSTS, Search Console'a sitemap gönderimi

**Kabul kriterleri:** yayın build'i korumalar atlanmadan oluşur · HTTPS ve yönlendirmeler çalışır · sitede yer tutucu veya doğrulanmamış bilgi yoktur
