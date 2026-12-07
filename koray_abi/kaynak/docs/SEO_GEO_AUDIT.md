# KG İş ve İstif Makineleri — SEO, GEO ve Organik Büyüme Denetimi

- Denetim tarihi: 2026-12-07
- Canlı site: https://kgisveistif.tr (commit `38ac225`, yayın build'i)
- Kapsam: kaynak kod, git geçmişi, build çıktısı, canlı site taraması, sınırlı web araştırması.
- Bu rapor dışında dosya değiştirilmedi; commit, push veya deployment yapılmadı.

**Kısaltmalar**
- Sorumlu: **CC** = Claude Code (kod ve içerik taslağı), **GL** = geliştirici (sen; hesaplar, cPanel, DNS), **MÜ** = müşteri (bilgi, fotoğraf, doğrulama).
- Öncelik: **P0** hemen, **P1** ilk 30 gün, **P2** 30–90 gün, **P3** fırsat oldukça.

---

## Ölçüm yöntemi ve sınırlar

**Ne yapıldı**
- **Canlı tarama:** sitemap'teki 20 URL tek tek indirildi. Her sayfadan title, description, canonical, robots, H1/H2, JSON-LD türleri, `<main>` içi kelime sayısı, görsel/alt metin ve iç bağlantı sayısı çıkarıldı. Sayfalardaki 61 benzersiz iç bağlantı ve kaynak tek tek istendi.
- **Hız:**
  - PageSpeed Insights API denendi ama anonim günlük kota doluydu, Google'ın resmi Lighthouse skoru alınamadı.
  - Yerine Playwright + Chrome ile mobil ölçüm yapıldı (412 px ekran, 4x CPU yavaşlatma, 1,6 Mbps / 150 ms "yavaş 4G").
  - Bu ölçüm Lighthouse ile aynı şey değildir ve **saha verisi (CrUX) değildir**. Sitenin henüz gerçek kullanıcı verisi yok.
- **Arama sonuçları:**
  - Kullanılan web arama aracı ABD konumlu çalışıyor. **Google.com.tr / Bing Türkiye'deki gerçek sıralamalar ve kişiselleştirilmemiş yerel sonuçlar görülemedi.**
  - Rakip bölümü bu sınırla birlikte okunmalı.
  - Arama hacmi ve rekabet ölçen ücretsiz bir kaynağa (Google Ads Anahtar Kelime Planlayıcı hesap ister, Trends göreli veri verir) bu oturumda erişim yok. Hiçbir hacim veya sıralama rakamı uydurulmadı.
- **Hesap durumları:** Search Console, Business Profile, Bing gibi hesaplara erişimim yok. Yalnızca dışarıdan görülebilen izler kontrol edildi (DNS TXT kayıtları, HTML doğrulama etiketleri).

---

## 1. Mevcut SEO/GEO durum özeti

**Sağlam olan teknik temel**
- **Tarama ve indeksleme:**
  - 20 sayfanın hepsi 200 dönüyor; kırık iç bağlantı 0.
  - Her sayfada kendine işaret eden canonical ve tek H1 var.
  - `robots.txt` her şeye izin veriyor, sitemap'te 20 URL var.
  - Önizleme ve şablon sayfalar (`/404`, `/urunler/_/`) noindex.
  - http→https ve www→www'siz 301 yönlendirmeleri çalışıyor.
- **Meta ve yapılandırılmış veri:**
  - Title'lar Kalmar + hizmet + Mersin odaklı.
  - LocalBusiness, WebSite, Service ve BreadcrumbList JSON-LD var.
  - Her sayfada OG/Twitter kartı var.
  - `llms.txt`, Türkçe `lang`, sıkıştırma (br/gzip) ve statik dosya önbelleği var.
- **Mobil:** taşma yok, CLS 0.

**Organik büyümeyi tutan asıl sorunlar**
- **İçerik inceliği ve kopya şablon:**
  - 7 kategori sayfası ve `/urunler/` gövde olarak aynı: kategori menüsü + "Şu anda yayında satılık veya kiralık makine ilanımız bulunmamaktadır."
  - Bu sayfalarda yaklaşık 48 kelime var, görsel yok, kategoriye özel tek bir paragraf bile yok.
  - Google bunları büyük olasılıkla "ince / neredeyse kopya" sayar. Kategori title'larındaki "Kalmar Reach Stacker – Satış, Kiralama, Servis" vaadini gövde karşılamıyor.
- **Hizmet sayfaları çok kısa:**
  - Kelime sayıları: Teknik servis 118, Revizyon 108, Satış 64, Kiralama 63, Yedek parça 61, Hakkımızda 68.
  - "Kalmar servis", "Kalmar revizyon" gibi niyetleri cevaplayacak derinlik (süreç, kapsam, hangi makineler, saha / atölye, SSS) yok.
- **Henüz hiçbir harici sinyal yok:**
  - Search Console, Bing Webmaster ve Google İşletme Profili kurulmamış; DNS'te doğrulama TXT kaydı yok.
  - Backlink, yorum ve rehber kaydı yok.
  - Site yeni yayına girdi; web aramasında `kgisveistif.tr` için hiçbir sonuç çıkmadı. Bu yeni bir alan adı için normal.
- **"Kalmar" tek kelimesi için gerçekçi beklenti:**
  - "Kalmar" aynı zamanda İsveç'te bir şehir, bir futbol kulübü ve üretici firmanın (kalmarglobal.com) adı.
  - Bu sorguda üretici sitesi, Wikipedia ve şehir sonuçları baskın. Yetkili bayi olmayan bir yerel servisin bu sorguda üst sıraya çıkması **gerçekçi bir hedef değil**.
  - Ulaşılabilir hedef: "Kalmar + niyet + yer" kombinasyonları ("Kalmar servis Mersin", "Kalmar reach stacker tamiri", "Kalmar revizyon") ve Google Haritalar.

**Kısa karne** (değerlendirme benim; ölçülemeyenler belirtildi)

| Alan | Durum |
| --- | --- |
| Teknik SEO | İyi |
| Sayfa içi meta | İyi; ana sayfa title/description uzun |
| İçerik derinliği | Zayıf (en büyük açık) |
| Yerel SEO | Kod hazır; GBP ve harici kayıtlar yok |
| GEO / yapay zekâ | Temel hazır (llms.txt, schema, tutarlı NAP); kaynak gösterilebilir içerik ve SSS yok |
| Otorite / backlink | Yok |
| Hız | Masaüstünde sorun beklenmez; mobil ana sayfada LCP yavaş ağda yüksek |

---

## 2. Daha önce yapılan çalışmalar

"Canlı" sütunu 2026-12-07 tarihli canlı taramayla doğrulandı.

| # | Çalışma | Dosya | Ne yapıyor | Kaynakta | Canlı |
| --- | --- | --- | --- | --- | --- |
| 1 | Sayfa bazlı SEO metinleri | `src/data/seo.ts` | Her sayfa, kategori ve hizmet için Kalmar + Mersin odaklı title/description | Var | Çalışıyor (20/20) |
| 2 | Ortak metadata üretici | `src/lib/seo.ts` → `pageMetadata` | Title şablonu "… \| KG İş ve İstif Makineleri", canonical, OG, Twitter `summary_large_image`, varsayılan `og.png` | Var | Çalışıyor |
| 3 | LocalBusiness + WebSite JSON-LD | `src/lib/seo.ts` → `organizationLd`, `src/app/layout.tsx` | Ad, logo, telefon, e-posta, PostalAddress, contactPoint, knowsAbout, hizmet kataloğu; geo, puan, "yetkili" yok | Var | Her sayfada |
| 4 | Service JSON-LD | `serviceLd`, `src/app/hizmetler/[slug]/page.tsx` | Her hizmet için `Service` + provider | Var | 5 hizmet sayfasında |
| 5 | BreadcrumbList JSON-LD | `src/components/layout/Breadcrumb.tsx` | Görünür breadcrumb + veri | Var | Ana sayfa dışında 19 sayfada |
| 6 | Product JSON-LD | `productLd` | İlan sayfaları için | Var | Pasif (ilan yok, şablon noindex) |
| 7 | Sitemap | `src/app/sitemap.ts` | 20 URL, `lastModified` = build zamanı | Var | 20 URL |
| 8 | Robots | `src/app/robots.ts` | Önizlemede `Disallow: /`, yayında `Allow: /` + sitemap | Var | `Allow: /` |
| 9 | Yayın koruması | `src/lib/release-guard.ts`, `scripts/test-release.mjs` | Eksik onay veya geçici içerik varken yayın build'ini durdurur | Var | Build engelsiz |
| 10 | Önizleme noindex | `src/lib/env.ts`, layout | GitHub Pages kopyası indekslenmez | Var | Pages'ta noindex |
| 11 | llms.txt | `src/app/llms.txt/route.ts` | Firma, iletişim, hizmet ve kategori özeti; ilan yok notu; marka notu | Var | 200 |
| 12 | OG görseli + logo | `public/og.png` (1200×630), `public/logo.png` | Paylaşım kartı ve schema logosu | Var | 200 |
| 13 | Yönlendirmeler | `public/.htaccess` | http→https, www→www'siz (301) | Var | Çalışıyor |
| 14 | Güvenlik / önbellek başlıkları | `public/.htaccess` | nosniff, X-Frame-Options, Referrer-Policy, statik dosya önbelleği, sıkıştırma; HSTS kapalı | Var | Çalışıyor |
| 15 | Görsel optimizasyonu | `src/lib/image-loader.ts`, `image-variants.mjs` | Build'de 640–1920 px WebP türevleri, `srcset`/`sizes`, ana görsel preload | Var | Çalışıyor |
| 16 | Font optimizasyonu | `src/lib/fonts.ts` | Self-hosted Saira, preload | Var | Çalışıyor |
| 17 | Video tembel yükleme | `VideoStrip` | `preload="none"` + poster | Var | Çalışıyor |
| 18 | Yasal sayfalar | `src/data/pages.ts`, `LegalPage.tsx` | KVKK, Gizlilik, Çerez | Var | 200, indekslenebilir |
| 19 | Ana görsel değişimi | `src/data/images.ts` | Lisansı belirsiz `hero.jpg` yerine müşteri fotoğrafı | Var | Eski dosya 404 |
| 20 | Belgeler | `docs/SEO.md`, `docs/MUSTERI_ONAY_LISTESI.md` | Yapılanlar ve yayın sonrası adımlar | Var | — |
| 21 | Testler | `e2e/links-seo.spec.ts`, `tests/*` | Schema alanları, yasaklı iddialar (geo, puan, yetkili), llms.txt, breadcrumb | Var | 43 birim + 26 e2e geçiyor |

İlgili commit'ler: `757b630` (Faz 3: SEO temeli), `5675cbe` (SEO/GEO), `2d4dc25` (htaccess), `3dba809` (görsel, yasal), `22420d6` (yayına geçiş), `38ac225` (WhatsApp, KVKK).

**Kaynakta olup canlıda pasif olanlar**
- `productLd` ve ilan detay sayfaları: ilan olmadığı için pasif.
- Öncesi/sonrası bölümü: yayın build'inde gizli.
- Örnek ilanlar: yayında üretilmiyor.

**Hiç yapılmamış olanlar**
- Search Console, Bing ve Business Profile doğrulaması.
- IndexNow.
- SSS ve FAQ içeriği.
- Blog veya bilgi merkezi.
- HSTS.

---

## 3. Sayfa bazlı SEO denetimi

Hepsinde ortak olarak doğru olanlar: 200 durum kodu, `lang="tr"`, canonical kendine işaret ediyor, noindex yok, tek H1, OG var, LocalBusiness + WebSite JSON-LD var. İç bağlantı sayısı (menü + footer dahil) 19–20.

| # | URL | Title (uzunluk) | Desc. | H1 | Kelime | Ek JSON-LD | Not / bulgu |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `/` | Kalmar Makineleri Satış, Kiralama ve Teknik Servis – Mersin \| KG… (87) | 175 | Kalmar makinelerinde tamir, revizyon ve satış | 226 | — | Title ~60 karakterden sonra kesilir, marka kısmı görünmez. Desc. ~155'te kesilir. Kategori kartlarında alt="" (link metni var, sorun değil; 5 kart stok görsel). Mobil LCP yüksek (§4). |
| 2 | `/kurumsal/` | Hakkımızda \| KG… (38) | 161 | Hakkımızda | 68 | Breadcrumb | Title'da anahtar kelime yok. İçerik çok kısa: kuruluş, ekip, atölye, çalışma bölgesi yok. |
| 3 | `/urunler/` | Kalmar Makineleri ve Ekipmanlar \| KG… (59) | 162 | Tüm Ürünler | 48 | Breadcrumb | H1 genel. Gövde = "ilan yok" mesajı. **İnce.** |
| 4 | `/urunler/kategori/dolu-konteyner-makineleri/` | Kalmar Dolu Konteyner Makineleri \| KG… (60) | 143 | Dolu Konteyner Makineleri | 49 | Breadcrumb | Gövde #3 ile aynı. OG görseli stok (Unsplash). **Kopya / ince.** |
| 5 | `/urunler/kategori/bos-konteyner-makineleri/` | Kalmar Boş Konteyner Makineleri \| KG… (59) | 125 | Boş Konteyner Makineleri | 49 | Breadcrumb | Aynı. OG stok. **Kopya / ince.** |
| 6 | `/urunler/kategori/reach-stacker/` | Kalmar Reach Stacker – Satış, Kiralama, Servis \| KG… (74) | 146 | Reach Stacker | 48 | Breadcrumb | En değerli kategori ama gövde boş. OG görseli SISU marka makine (galeri alt metninde "SISU marka"). **Kopya / ince.** |
| 7 | `/urunler/kategori/asansorlu-konteyner-istifleyiciler/` | Kalmar Asansörlü Konteyner İstifleyiciler \| KG… (69) | 129 | Asansörlü Konteyner İstifleyiciler | 49 | Breadcrumb | Aynı. OG stok. |
| 8 | `/urunler/kategori/agir-tonaj-forkliftler/` | Kalmar Ağır Tonaj Forkliftler \| KG… (57) | 133 | Ağır Tonaj Forkliftler | 49 | Breadcrumb | Aynı. OG görseli **Hyster** marka forklift; "Kalmar …" başlığıyla tutarsız. |
| 9 | `/urunler/kategori/terminal-traktorleri/` | Kalmar Terminal Traktörleri \| KG… (55) | 141 | Terminal Traktörleri | 48 | Breadcrumb | Aynı. OG stok. |
| 10 | `/urunler/kategori/ikinci-el-ekipmanlar/` | İkinci El Kalmar Makineleri \| KG… (55) | 151 | İkinci El Ekipmanlar | 49 | Breadcrumb | Aynı. "Kontrolden geçmiş" ifadesi stok yokken vaat gibi okunabilir. |
| 11 | `/hizmetler/teknik-servis/` | Kalmar Teknik Servis ve Tamir – Mersin \| KG… (66) | 161 | Teknik Servis ve Tamir | 118 | Breadcrumb, Service | En iyi hizmet sayfası: 4 gerçek saha fotoğrafı, iyi alt metinler. H2 "Hizmet başlıkları" genel. Süreç, SSS ve kapsanan makineler yok. |
| 12 | `/hizmetler/revizyon/` | Kalmar Makine Revizyonu – Mersin \| KG… (60) | 129 | Makine Revizyonu | 108 | Breadcrumb, Service | Süreç adımları var. Öncesi/sonrası gizli. Gerçek revizyon örneği yok. |
| 13 | `/hizmetler/satis/` | Kalmar Makine Satışı – Mersin \| KG… (57) | 152 | Makine Satışı | 64 | Breadcrumb, Service | İnce. Görsel stok. |
| 14 | `/hizmetler/kiralama/` | Kalmar Makine Kiralama – Mersin \| KG… (59) | 139 | Makine Kiralama | 63 | Breadcrumb, Service | İnce. "Arıza durumunda yedek makine" vaadi müşteriyle teyit edilmeli. Görsel stok. |
| 15 | `/hizmetler/yedek-parca/` | Kalmar Yedek Parça – Mersin \| KG… (55) | 139 | Yedek Parçalar | 61 | Breadcrumb, Service | İnce. Görsel stok. |
| 16 | `/galeri/` | Galeri ve Videolar \| KG… (46) | 138 | Galeri ve Videolar | 89 | Breadcrumb | Alt metinler iyi. Videoların açıklayıcı başlığı yok (`aria-label="Video"`), VideoObject yok. |
| 17 | `/iletisim/` | İletişim ve Teklif \| KG… (46) | 128 | Satış, kiralama ve servis talepleri | 83 | Breadcrumb | NAP tam. Harita yok (koordinat doğrulanmadı). Çalışma saatleri yok. |
| 18 | `/kvkk/` | KVKK Aydınlatma Metni \| KG… (49) | 120 | KVKK Aydınlatma Metni | 415 | Breadcrumb | Uygun. Sitemap'te kalması sorun değil (öncelik düşük). |
| 19 | `/gizlilik/` | Gizlilik Politikası \| KG… (47) | 112 | Gizlilik Politikası | 177 | Breadcrumb | Uygun. |
| 20 | `/cerez-politikasi/` | Çerez Politikası \| KG… (44) | 87 | Çerez Politikası | 97 | Breadcrumb | Uygun. |

**Heading hiyerarşisi**
- Atlama yok (H1 → H2).
- Hizmet sayfalarındaki H2'ler ("Hizmet başlıkları", "Diğer hizmetler") anahtar kelime ve anlam taşımıyor.
- Kategori ve ürün sayfalarında H2 hiç yok.

**Görseller**
- Dosya adları anlamlı (`spreader-teknik-calisma`, `reach-stacker-sisu-saha`).
- Müşteri fotoğraflarında alt metinler iyi.
- Hizmet sayfası üst görselleri ve kategori kartları `alt=""` ile dekoratif işaretli. Bu erişilebilirlik açısından doğru, ama görsel arama fırsatı kaçıyor.
- 5 kategori + 3 hizmet sayfası hâlâ Unsplash stok görseli kullanıyor. Lisans sorunu yok, ancak özgünlük ve güven açısından zayıf.

---

## 4. Eksikler ve hatalar

### 4.1 Teknik

| # | Bulgu | Kanıt | Öncelik | Sorumlu | Beklenen fayda |
| --- | --- | --- | --- | --- | --- |
| T1 | Kategori sayfaları ve `/urunler/` neredeyse kopya, ince içerik | §3 #3–10: hepsi ~48 kelime, aynı gövde | **P0** | CC (taslak) + MÜ (teyit) | Kategori sorgularında indekslenme ve sıralama şansı |
| T2 | Ana sayfa title 87, description 175 karakter | Canlı tarama | P1 | CC | Sonuçta tam ve tıklanabilir başlık |
| T3 | Mobil ana sayfa LCP ≈ 5,3 sn (yavaş 4G, 4x CPU). Diğer sayfalar 1,1–2,5 sn. CLS 0, TBT ~130–175 ms | Playwright ölçümü | P1 | CC | Core Web Vitals "iyi" eşiği (LCP ≤ 2,5 sn). Gerçek değer PSI ve CrUX ile teyit edilmeli |
| T4 | Ana sayfa toplam aktarım ~1,16 MB. Kategori kartlarında 1920 px türevler ve video posterleri (44–71 KB) | Ölçüm | P2 | CC | Daha hızlı mobil yükleme |
| T5 | Sitemap `lastmod` her sayfada build zamanı | `sitemap.xml` | P3 | CC | Google tutarsız `lastmod`'u yok sayar; içerik tarihine bağlamak daha doğru |
| T6 | HSTS kapalı | `.htaccess` | P3 | CC + GL | Güvenlik; SEO etkisi küçük |
| T7 | IndexNow yok | `/indexnow.txt` 404 | P2 | CC + GL | Bing ve Yandex hızlı keşif |
| T8 | Videolarda başlık ve açıklama yok, VideoObject yok | `aria-label="Video"` | P2 | CC + MÜ | Video aramada görünürlük, erişilebilirlik |
| T9 | Kategori görselleri marka tutarsızlığı (SISU, Hyster) | Galeri alt metinleri | P1 | MÜ (Kalmar fotoğrafı) + CC | Güven; "Kalmar" iddiasıyla görsel uyumu |
| T10 | LocalBusiness'ta `openingHours`, `geo`, `areaServed`, `sameAs` yok | JSON-LD | P1 | MÜ (bilgi) + CC | Yerel aramada zengin bilgi. Uydurulmadı, müşteriden gelmeli |
| T11 | Doğrulama izi yok (Google, Bing, Yandex) | DNS TXT yalnızca SPF; HTML'de verification meta yok | **P0** | GL | İndeksleme kontrolü ve sitemap bildirimi |

**Sorun olmayanlar (kontrol edildi)**
- Kırık bağlantı: 61 kaynakta 0.
- 404 davranışı: doğru durum kodu ve noindex.
- Yönlendirmeler, canonical, robots.
- Nofollow yok (gerek de yok).
- Mobil taşma yok.
- Yapılandırılmış veri parse hatası yok.
- Sıkıştırma ve statik önbellek açık.

**Statik export'un SEO etkisi**
- **Olumlu:** HTML sunucuda hazır, JS çalışmadan tüm içerik okunuyor (Google, Bing ve yapay zekâ botları için ideal). Ayrıca hızlı ve ucuz barındırma.
- **Sınırlar:**
  - Form sunucuya veri göndermiyor (WhatsApp ve mailto), bu yüzden dönüşüm ölçümü ancak istemci tarafı analitikle yapılabilir.
  - Her içerik değişikliği yeni build ve yükleme gerektiriyor; blog yayın sıklığını etkiler.
  - Sayfa başına özel HTTP başlığı yalnızca `.htaccess` ile verilebiliyor.
- Hiçbiri sıralamayı engellemez.

### 4.2 İçerik

| # | Bulgu | Öncelik | Sorumlu |
| --- | --- | --- | --- |
| C1 | Hizmet sayfaları 60–120 kelime. Kapsam, süreç, kapsanan makine tipleri, saha ve atölye bilgisi, SSS yok | **P0** | CC taslak + MÜ teyit |
| C2 | Hakkımızda 68 kelime. Kuruluş, ekip, atölye, çalıştığı bölgeler, deneyim yok (uydurulamaz, müşteriden alınmalı) | P1 | MÜ + CC |
| C3 | SSS / FAQ yok | P1 | CC + MÜ |
| C4 | Gerçek iş örneği (vaka) sayfası yok. Revizyon öncesi/sonrası fotoğrafları yok | P1 | MÜ (fotoğraf, izin) + CC |
| C5 | Bilgi içeriği (bakım, arıza rehberi) yok | P2 | CC + MÜ teknik teyit |
| C6 | "Kalmar" ilişkisi netleştirilmeli. Footer ve llms.txt'te "Kalmar, ilgili hak sahibinin tescilli markasıdır" var; "bağımsız servis" ifadesi sayfa gövdesinde yok | P1 | CC |

---

## 5. Anahtar kelime ve hedef sayfa eşleştirme

**Hacim ve rekabet:** bu oturumda ücretsiz ve güvenilir bir kaynakla ölçülemedi, tablolara "ölçülmedi" diye girmek yerine sütun kaldırıldı. Ölçmek için:
- Google Ads Anahtar Kelime Planlayıcı (ücretsiz hesap, reklam vermeden aralık verir).
- Google Trends (göreli ilgi).
- Search Console "Performans" raporu (yayından 2–4 hafta sonra gerçek gösterim verir).

**Rekabet yorumu:** aşağıdaki "Rekabet" sütunu yalnızca bu oturumda görülen sonuçlara dayalı niteliksel bir tahmindir.

### 5.1 Marka

| Kelime grubu | Niyet | Hedef sayfa | Mevcut yeterlilik | Eksik | Yeni sayfa? | Rekabet | Öncelik |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Kalmar | Belirsiz (marka, şehir, kulüp) | `/` | Title'da var | Bu sorguda üretici ve Wikipedia baskın | Hayır | Çok yüksek | P3 (doğrudan hedeflenmez) |
| Kalmar Türkiye | Marka / bayi arayışı | `/` + yeni "Kalmar makineleri hakkında" sayfası | Zayıf | Türkiye'de Kalmar makineleri için bağımsız hizmet anlatımı | Evet (bilgi sayfası) | Yüksek | P2 |
| Kalmar Mersin, Mersin Kalmar | Yerel ticari | `/` + GBP | Title ve schema'da Mersin var | Mersin vurgusu gövdede zayıf | Hayır | Düşük–orta (Mersin'e özel sonuç görülmedi) | **P0** |
| Kalmar makine / makina / makineleri | Bilgi + ticari | `/`, `/urunler/` | Title var, gövde ince | Makine tipleri özeti | Hayır (T1 ile çözülür) | Orta | P1 |
| Kalmar forklift | Ürün | `/urunler/kategori/agir-tonaj-forkliftler/` | Gövde boş | Kalmar forklift kapasite sınıfları (genel), servis kapsamı | Hayır | Orta | P1 |

### 5.2 Satış ve kiralama

| Kelime grubu | Niyet | Hedef sayfa | Yeterlilik | Eksik | Yeni sayfa? | Öncelik |
| --- | --- | --- | --- | --- | --- | --- |
| Kalmar satış, satılık Kalmar, ikinci el Kalmar | İşlem | `/hizmetler/satis/`, `/urunler/kategori/ikinci-el-ekipmanlar/` | İnce | Satış süreci (talep → tedarik → ekspertiz → nakliye), ikinci el alırken kontrol listesi. **Stok olmadığı açıkça söylenmeli, sahte ilan yok** | Hayır; mevcutlar genişletilmeli | P1 |
| Kalmar kiralama, kiralık Kalmar, Reach Stacker kiralama | İşlem | `/hizmetler/kiralama/` | İnce | Kiralama modeli (kısa, uzun), bakım dahil mi, hangi bölgeler. Müşteriden teyit gerekir | Hayır | P1 |
| Satılık Reach Stacker | İşlem | `/urunler/kategori/reach-stacker/` | Boş | Stok yok. "Talebe göre tedarik" anlatımı. Sahibinden ve Machineseeker gibi ilan siteleri baskın olacağından düşük şans | Hayır | P2 |
| İş makinesi kiralama, konteyner makinesi satış/kiralama | Geniş işlem | `/hizmetler/kiralama/` | İnce | Kapsam çok geniş; büyük kiralama firmaları baskın | Hayır | P3 |

### 5.3 Teknik servis ve revizyon (en yüksek fırsat)

| Kelime grubu | Niyet | Hedef sayfa | Yeterlilik | Eksik | Yeni sayfa? | Öncelik |
| --- | --- | --- | --- | --- | --- | --- |
| Kalmar servis, Kalmar teknik servis, Kalmar servis Mersin | Ticari, yerel | `/hizmetler/teknik-servis/` | Orta (en iyi sayfa) | Saha / atölye ayrımı, müdahale bölgesi, hangi modeller, süreç, SSS. **"Yetkili servis" denmemeli; "Kalmar makinelerine bağımsız teknik servis" doğru ifade** | Hayır | **P0** |
| Kalmar tamir, Kalmar arıza, Kalmar tamir Mersin | Sorun çözme | `/hizmetler/teknik-servis/` + rehber yazıları | Zayıf | Arıza belirtileri, ilk kontrol, ne zaman servis çağrılır | Evet (bilgi yazıları) | P1 |
| Kalmar bakım | Bilgi + ticari | Teknik servis + bakım rehberi | Zayıf | Periyodik bakım kontrol listesi (genel; model özel değer uydurulmaz) | Evet | P1 |
| Kalmar revizyon, Reach Stacker revizyonu, Forklift revizyonu | Ticari | `/hizmetler/revizyon/` | Orta | Revizyon kapsamı, süre etkenleri, vaka çalışmaları, öncesi/sonrası | Vaka sayfaları | **P0** |
| Reach Stacker tamiri, Spreader tamiri / revizyonu | Ticari, niş | Teknik servis + yeni "Spreader tamiri ve revizyonu" sayfası | Yalnızca fotoğraf altlarında geçiyor | Spreader'a özel anlatım. Gerçek saha fotoğrafları zaten var | **Evet, P1.** Fotoğraf kanıtı mevcut, rekabet muhtemelen düşük | P1 |
| Hidrolik sistem tamiri, konteyner makinesi tamiri | Ticari | Teknik servis (alt başlık) / yeni yazı | Tek satır | Hidrolik arıza belirtileri ve onarım süreci | Opsiyonel | P2 |
| Forklift tamiri, Mersin forklift tamiri | Yerel ticari, geniş | Teknik servis | Zayıf | Geniş sorgu, çok sayıda yerel forklift servisi var. Ağır tonaj forklift vurgusu ayrıştırır | Hayır | P2 |
| Kalmar yedek parça (Mersin) | İşlem | `/hizmetler/yedek-parca/` | İnce | Parça talep süreci (seri no, fotoğraf), parça grupları. TVH gibi büyük tedarikçiler güçlü | Hayır | P1 |

### 5.4 Ürün ve sektör

| Kelime grubu | Niyet | Hedef sayfa | Yeterlilik | Öncelik |
| --- | --- | --- | --- | --- |
| Reach stacker (nedir) | Bilgi | Kategori sayfası + "Reach stacker nedir" yazısı | Boş | P1 |
| Dolu / boş konteyner makinesi, konteyner istifleyici, konteyner forklift | Bilgi + ticari | İlgili kategori sayfaları | Boş | P1 (T1) |
| Ağır tonaj forklift, terminal traktörü | Bilgi + ticari | İlgili kategoriler | Boş | P1 |
| Liman makineleri, konteyner elleçleme makineleri | Geniş | `/urunler/` + ana sayfa | İnce | P2 |
| İş ve istif makineleri / makinaları | Geniş, firma adı ile örtüşür | `/` | Firma adında var | P2 |

### 5.5 Yerel

| Kelime grubu | Niyet | Hedef | Not | Öncelik |
| --- | --- | --- | --- | --- |
| Mersin Kalmar, Kalmar servis / tamir / kiralama / yedek parça Mersin | Yerel ticari | GBP + `/` + hizmet sayfaları | Harita sonucu belirleyici; **GBP olmadan zayıf kalır** | **P0** |
| Mersin forklift, Mersin forklift tamiri | Yerel, geniş | Teknik servis + GBP | Rekabet yüksek olabilir | P2 |
| Mersin iş / istif makineleri (makinaları) | Yerel, geniş | `/` + GBP kategorisi | Firma adı avantajı | P1 |
| Mersin liman makineleri, Mersin reach stacker | Yerel niş | `/` + reach stacker kategorisi | Mersin Limanı bağlamı anlatılabilir; müşteri adı verilmeden | P1 |

**Ek uzun kuyruk önerileri** (firma faaliyetiyle uyumlu, yazım varyasyonları dahil)
- reach stacker spreader arızası
- spreader twistlock arızası
- reach stacker hidrolik kaçağı
- konteyner istif makinesi bakımı
- kalmar reachstacker (bitişik yazım)
- rich stacker / riç staker (halk dilindeki yazım; yalnızca SSS'te doğal biçimde bir kez geçebilir)
- kalmar makina servisi
- kalmar ikinci el reach stacker fiyatları (**fiyat verilmez**; "fiyatı etkileyen faktörler" yazısı)
- konteyner makinesi revizyonu ne kadar sürer
- reach stacker kiralama mı satın alma mı
- ağır tonaj forklift kiralama Mersin
- liman ekipmanı bakımı
- empty container handler (boş konteyner makinesi) servis

**Kaçınılacaklar**
- Anahtar kelime doldurma.
- Gizli metin.
- Birbirinin kopyası şehir sayfaları ("Kalmar servis Adana / Hatay / İskenderun…").
- Firma gerçekten o bölgelere hizmet vermiyorsa diğer şehirler hedeflenmemeli. Hizmet bölgesi müşteriden alınmalı (§15).

---

## 6. Rakip analizi

**Sınır:** canlı Google.com.tr / Bing Türkiye sonuçları görülemedi (§Ölçüm yöntemi). Aşağıdakiler, ABD konumlu web aramasında ilgili sorgularda çıkan siteler ve bu sitelerin sayfalarından okunan başlık ve meta verileridir.

| Tür | Site | Görülen sorgular | Başlık / odak | Güçlü | Zayıf / KG fırsatı |
| --- | --- | --- | --- | --- | --- |
| Resmi marka | kalmarglobal.com | Kalmar, reach stacker bakım, servis | "Kalmar, making every move count"; İngilizce; "Reach Stacker Repair, Maintenance & Service" sayfası | Çok yüksek otorite, kapsamlı ürün ve servis sayfaları | Türkçe ve Mersin'e özel içerik görülmedi. Türkiye iletişim bilgisi aramada çıkmadı |
| Ulusal bayi / kiralama | Maktas (maktas.com.tr) | Kalmar Türkiye, reach stacker | 2019 basın bültenlerinde "20 yılı aşkın Kalmar bayisi" olarak geçiyor; site başlığı okunamadı | Basında Kalmar ile bağlantı, kiralama filosu | Mersin'e özel servis içeriği görülmedi |
| Parça tedarikçisi | TVH Türkiye (tvh.com/tr-tr) | Kalmar yedek parça | "Kalmar reach stacker için yedek parçalar? TVH tek tedarikçiniz" | Marka ve makine bazlı derin kategori ağacı, güçlü alan adı | Servis ve revizyon değil, yalnızca parça. Yerel değil |
| Parça kataloğu | IPS (ipsdeta.com) | Kalmar yedek parça | "OEM Kodlu Forklift ve İş Makinesi Yedek Parça Katalogu"; BreadcrumbList var | OEM kod araması | Kalmar'a özel değil; servis yok |
| Yerel forklift servisi | KRS Makina (krsmakina.com) | Kalmar tamir | "Forklift Satış Ve Yedekparça Servis Kiralama"; Kalmar dahil markalara bakım | Çok markalı servis | Sayfa başlıkları zayıf ("Hakkımızda"), schema görülmedi, Kalmar ve konteyner makinesi uzmanlığı yok |
| Pazar yerleri | Machineseeker, Alibaba, reachstacker-parts.com, ccmsv | Satılık / ikinci el, parça | İlan ve katalog | Çok sayıda ilan | Hizmet yok. "Satılık Kalmar" sorgularında bunlar baskın olur; KG stoksuz olduğu için doğrudan rekabet zor |

**Görünür backlink kaynakları:** rakiplerin backlink profilleri ücretsiz araçla ölçülemedi. Görülen tek dolaylı sinyal, Maktas'ın sektör haber sitelerinde (forkliftaction, porttechnology, container-mag) Kalmar basın bültenleriyle anılması.

**KG'nin ayrışabileceği organik fırsatlar**
1. **Türkçe ve Mersin'e özel Kalmar servis / revizyon içeriği.** Görülen sonuçlarda bu boşluk dolu değil. Resmi site İngilizce ve genel; parça siteleri servis anlatmıyor.
2. **Gerçek saha kanıtı.** Spreader söküm ve montaj fotoğrafları ve videoları rakiplerde görülmedi. Bunlar vaka sayfası ve rehberlere dönüştürülebilir.
3. **Niş terimler:** spreader tamiri, reach stacker hidrolik, boş konteyner makinesi servisi. Muhtemelen düşük rekabetli, yüksek niyetli.
4. **Harita sonuçları:** "Kalmar servis Mersin" türü sorgularda GBP ile görünmek.

---

## 7. Local SEO değerlendirmesi

| Konu | Durum | Kanıt | Aksiyon | Sorumlu | Öncelik |
| --- | --- | --- | --- | --- | --- |
| NAP tutarlılığı | Site içinde tutarlı (ad, adres, telefon her yerde aynı) | Footer, iletişim, JSON-LD, llms.txt | Tüm harici kayıtlarda **birebir aynı** yazım: "KG İş ve İstif Makineleri", "3 Ocak Mahallesi, 5415 Sokak, No: 12, Akdeniz / Mersin", "0555 064 49 64" | GL + MÜ | P0 |
| LocalBusiness schema | Var. `geo`, `openingHours`, `areaServed`, `sameAs` yok | JSON-LD | Müşteriden saat, hizmet bölgesi; GBP açılınca harita URL'si → `hasMap`/`sameAs` | MÜ → CC | P1 |
| Organization schema | LocalBusiness içinde | — | Ek gerek yok | — | — |
| Mersin odaklı içerik | Title ve desc.'de var, gövdede zayıf | §3 | Hizmet sayfalarına "Mersin ve çevresinde saha servisi" (bölge müşteriden) ve atölye bilgisi | CC + MÜ | P1 |
| Google İşletme Profili | Yok (doğrulanamadı) | — | §9'daki adımlar. Kategori önerisi: "Forklift tamir servisi", "Endüstriyel ekipman tedarikçisi", "Ağır makine kiralama hizmeti" (GBP listesinde birebir seçilecek) | GL + MÜ (doğrulama) | **P0** |
| Google Haritalar | GBP'ye bağlı | — | Haritada pin doğruluğu müşteri tarafından kontrol edilmeli | MÜ | P0 |
| Yandex Haritalar / Business | Yok | — | Ücretsiz kayıt | GL + MÜ | P2 |
| Apple Business Connect | Yok | — | Ücretsiz; iPhone haritalarında görünürlük | GL + MÜ | P2 |
| Bing Places | Yok | — | GBP'den içe aktarılabilir | GL | P2 |
| Yerel ve sektörel rehberler | Yok | — | Ücretsiz kayıtlar §11 | GL + MÜ | P2 |
| Müşteri yorumları | Yok | — | Gerçek müşterilerden GBP yorumu istenmeli. Sahte yorum yok, sitede yorum schema'sı yok | MÜ | P1 |
| E-posta | Gmail | MX: tina.veridyen.com (alan adında e-posta altyapısı hazır) | `info@kgisveistif.tr` cPanel'den ücretsiz açılabilir; marka tutarlılığı ve güven | GL + MÜ | P2 |

---

## 8. GEO (yapay zekâ aramaları) değerlendirmesi

| Konu | Durum | Değerlendirme |
| --- | --- | --- |
| Arama botları erişimi | `robots.txt`: `User-Agent: * / Allow: /` | Googlebot, Bingbot (Copilot), OAI-SearchBot (ChatGPT Search), PerplexityBot, ClaudeBot hepsi izinli. GPTBot ve bingbot ile 200 döndüğü test edildi |
| Eğitim botları | Ayrı kural yok; hepsine izin var | Karar senin: eğitim amaçlı botlar (GPTBot, Google-Extended, CCBot) ayrıca engellenebilir. Arama görünürlüğünü etkilemez ama modellerin firmayı "bilmesini" azaltabilir. **Öneri: açık kalsın** (küçük işletme için tanınırlık daha değerli) |
| llms.txt | Var, doğru ve tutarlı | Faydalı ama hiçbir büyük arama motoru tarafından sıralama sinyali olarak teyit edilmiş değil; tek başına etkisi sınırlı |
| Anlamsal HTML | İyi: tek H1, `main`, `nav`, breadcrumb, `lang=tr`, JS'siz okunabilir içerik | — |
| Yapılandırılmış veri | LocalBusiness, Service, Breadcrumb | FAQPage (Google artık çoğu siteye zengin sonuç göstermiyor ama yapay zekâ sistemleri için soru-cevap biçimi yararlı), VideoObject eklenebilir |
| Firma bilgisi tutarlılığı | Site içinde tutarlı | Harici kaynak yok. Yapay zekâ sistemleri firmayı doğrulamak için GBP, rehber ve haber gibi bağımsız kaynaklara bakar. **En büyük GEO açığı bu** |
| Kaynak gösterilebilir içerik | Yok | Yapay zekâ cevapları net, olgusal ve alıntılanabilir paragraflardan beslenir (ör. "Reach stacker spreader revizyonunda hangi parçalar kontrol edilir?"). Bilgi merkezi bunu sağlar |
| Hizmet açıklamaları | Kısa | "Ne, kim için, nerede, nasıl" sorularını tek paragrafta cevaplayan özetler eklenmeli |
| SSS | Yok | P1 |
| Marka ilişkisi | "Kalmar tescilli markadır" notu var; "yetkili" iddiası yok | "KG, Kalmar makinelerine **bağımsız** satış, kiralama ve servis hizmeti verir" cümlesi sayfa gövdesinde açıkça yer almalı. Yapay zekâ firmayı yanlışlıkla Kalmar bayisi sanmasın, kullanıcı da yanılmasın |

---

## 9. Ücretsiz platform kayıtları

"Gerçek hesap" ve "Doğrulama" sütunları dışarıdan kontrol edildi; hesaplara erişimim yok.

| Platform | Ücretsiz | Kod tarafı hazırlık | Gerçek hesap | Doğrulama | Manuel yapılacaklar | Öncelik |
| --- | --- | --- | --- | --- | --- | --- |
| Google Search Console | Evet | Sitemap, robots, canonical hazır | Bilinmiyor | **Yok** (DNS'te TXT yok) | Alan adı mülkü → TXT kaydı (cPanel Zone Editor) → doğrula → `sitemap.xml` gönder → ana sayfa ve hizmetler için URL denetimi / dizin oluşturma isteği | **P0** |
| Google Business Profile | Evet | NAP ve schema hazır | Bilinmiyor | Yok | business.google.com → ad, kategori, adres (veya hizmet alanı), telefon, site, saatler, fotoğraflar → doğrulama (video, posta veya telefon; **müşteri yapar**) | **P0** |
| Bing Webmaster Tools | Evet | Hazır | Bilinmiyor | Yok | Search Console'dan içe aktarma (en hızlısı) → sitemap. Copilot ve ChatGPT Search Bing dizinini kullanır | **P0** |
| IndexNow | Evet | **Yok** | — | — | Anahtar dosya + yayın sonrası ping (CC kodlar, GL çalıştırır) | P2 |
| Yandex Webmaster | Evet | Hazır | Bilinmiyor | Yok | Meta etiket veya DNS ile doğrula, sitemap gönder | P3 |
| Yandex Business | Evet | — | Bilinmiyor | — | İşletme kaydı | P3 |
| Apple Business Connect | Evet | — | Bilinmiyor | — | İşletme kaydı (Apple ID gerekir) | P2 |
| Google Analytics 4 | Evet | **Yok** (bilinçli: çerezsiz site) | — | — | Eklenirse çerez onay banner'ı ve Çerez / KVKK metni güncellemesi gerekir. **Öneri:** önce Search Console yeterli; dönüşüm ölçümü gerekirse karar verilsin | P3 (karar) |
| Microsoft Clarity | Evet | Yok | — | — | GA4 ile aynı çerez / KVKK etkisi | P3 |
| LinkedIn şirket profili | Evet | — | Bilinmiyor | — | Gerçek firma bilgileriyle sayfa; sonra `sameAs` | P2 |
| Google Trends | Evet | — | Hesapsız | — | Kelime karşılaştırma (ör. "reach stacker" ile "reachstacker", "makine" ile "makina") | P2 |
| PageSpeed Insights | Evet | — | Hesapsız | — | Bu oturumda kota doldu. Tarayıcıdan pagespeed.web.dev ile ana sayfa ve revizyon ölçülmeli | P1 |
| Rich Results Test | Evet | Schema hazır | Hesapsız | — | Ana sayfa ve bir hizmet sayfası test edilmeli | P1 |
| Schema.org Validator | Evet | Hazır | Hesapsız | — | validator.schema.org ile kontrol | P1 |

---

## 10. İçerik stratejisi

**İlkeler**
- Stok, fiyat veya ilan uydurulmaz.
- Yetkili servis veya bayi iddiası yok.
- Deneyim yılı ve müşteri sayısı müşteriden gelmedikçe yazılmaz.
- Teknik değerler (tork, basınç, bakım saatleri) yalnızca müşteri veya üretici dokümanından teyitle yazılır; aksi hâlde genel ilkeler anlatılır.
- Her yazıda gerçek saha fotoğrafı kullanılır.
- Her yazı ilgili hizmet sayfasına ve iletişime bağlanır.

**Yapısal geliştirmeler (değerlendirme)**

| Geliştirme | Gerekli mi? | Neden |
| --- | --- | --- |
| Kategori sayfalarına özgün içerik (makine nedir, kullanım alanı, KG'nin bu makinede verdiği hizmetler, "stok yok, talebe göre" notu, SSS) | **Evet, P0** | T1'i çözer; tasarım şablonu aynı kalır, yalnızca metin bloğu eklenir |
| Hizmet sayfalarını genişletme (süreç, kapsam, saha / atölye, SSS) | **Evet, P0** | En yüksek ticari niyet |
| Kalmar odaklı bilgilendirme sayfası ("Kalmar makinelerine bağımsız servis") | Evet, P1 | Marka sorguları ve GEO'da ilişki netliği |
| Spreader tamiri ve revizyonu sayfası | Evet, P1 | Gerçek fotoğraf kanıtı var, niş |
| SSS sayfası (veya her sayfada SSS bloğu) | Evet, P1 | Uzun kuyruk ve GEO |
| Teknik bilgi merkezi / blog | Evet, P2 | Statik sitede `/bilgi/[slug]` biçiminde; ayda 2–4 yazı yeterli |
| Gerçek iş örnekleri (vaka) | Evet, P1 | Müşteri izniyle; müşteri adı verilmeden de olur |
| Ürün karşılaştırmaları | P2 | Model bazlı değil, tip bazlı (reach stacker / boş konteyner makinesi) |

**İçerik konu önerileri (22 adet)**

| # | Konu | Hedef kelime | Niyet | Öncelik |
| --- | --- | --- | --- | --- |
| 1 | Kalmar reach stacker teknik servisi: saha ve atölyede süreç | Kalmar servis, reach stacker tamiri | Ticari | P0 |
| 2 | Kalmar makine revizyonu adım adım: söküm, kontrol, test | Kalmar revizyon | Ticari | P0 |
| 3 | Spreader tamiri ve revizyonu: twistlock, hidrolik, elektrik kontrolleri | spreader tamiri, spreader revizyonu | Ticari / bilgi | P1 |
| 4 | Reach stacker nedir, nerede kullanılır? | reach stacker nedir | Bilgi | P1 |
| 5 | Dolu ve boş konteyner makinesi farkları | dolu konteyner makinesi, boş konteyner makinesi | Bilgi | P1 |
| 6 | Reach stacker mı, asansörlü konteyner istifleyici mi? | konteyner istifleyici | Bilgi / karar | P2 |
| 7 | Kalmar makinelerinde periyodik bakım kontrol listesi (genel) | Kalmar bakım | Bilgi | P1 |
| 8 | Reach stacker hidrolik kaçağı: belirtiler ve ilk kontroller | hidrolik sistem tamiri | Sorun çözme | P1 |
| 9 | Konteyner makinesinde motor ve şanzıman arıza belirtileri | Kalmar arıza | Sorun çözme | P2 |
| 10 | İkinci el Kalmar alırken kontrol edilmesi gerekenler (ekspertiz listesi) | ikinci el Kalmar, satılık Kalmar | Ticari araştırma | P1 |
| 11 | Reach stacker kiralamak mı, satın almak mı? | reach stacker kiralama | Karar | P1 |
| 12 | Kalmar yedek parça talebinde seri numarası ve parça kodu nasıl bulunur? | Kalmar yedek parça | Bilgi / işlem | P1 |
| 13 | Orijinal ve muadil yedek parça: ne zaman hangisi? | Kalmar yedek parça | Bilgi | P2 |
| 14 | Ağır tonaj forklift bakımı ve tamirinde dikkat edilecekler | ağır tonaj forklift, forklift tamiri | Bilgi | P2 |
| 15 | Terminal traktörü bakım ve onarımı | terminal traktörü | Bilgi | P3 |
| 16 | Vaka: spreader söküm ve montaj çalışması (mevcut foto ve video) | spreader tamiri | Kanıt | P1 |
| 17 | Vaka: kabin ve şasi revizyonu (müşteri fotoğrafı gelince) | Kalmar revizyon | Kanıt | P2 |
| 18 | Mersin limanı ve lojistik sahalarında konteyner makinesi servisi | Kalmar servis Mersin, Mersin liman makineleri | Yerel | P1 |
| 19 | Revizyon ne kadar sürer, maliyeti neye göre değişir? (rakam yok, faktörler var) | Kalmar revizyon | Ticari araştırma | P2 |
| 20 | Konteyner elleçleme makinelerinde iş güvenliği ve günlük kontroller | konteyner elleçleme makineleri | Bilgi | P2 |
| 21 | Kış ve yaz koşullarında liman makinesi bakımı | Kalmar bakım | Bilgi | P3 |
| 22 | Sık sorulan sorular: servis, revizyon, kiralama, parça | çoklu | Bilgi / GEO | P1 |

---

## 11. Backlink fırsatları (ücretsiz ve doğal)

| Fırsat | Açıklama | Sorumlu | Öncelik |
| --- | --- | --- | --- |
| Google İşletme Profili, Bing Places, Apple, Yandex | Bağlantı değil, ama yerel güven ve NAP sinyali | GL + MÜ | P0–P2 |
| Mersin Ticaret ve Sanayi Odası (MTSO) üye rehberi | Firma oda kaydı varsa üye sayfasında web adresi | MÜ | P1 |
| Sektörel firma rehberleri (ücretsiz listeleme) | Ör. ücretsiz katman sunan Türk sanayi rehberleri. Ücretli paketlere girilmez | GL | P2 |
| Tedarikçi ve iş ortakları | Parça aldığı veya iş yaptığı firmaların "çözüm ortakları" sayfaları (gerçek ilişki varsa) | MÜ | P2 |
| Müşteri referansları | Hizmet verilen lojistik firmaları izin verirse referans ve vaka | MÜ | P2 |
| LinkedIn, YouTube | Saha videoları YouTube'a açıklama ve site linkiyle yüklenebilir; video aramada görünürlük | MÜ + GL | P2 |
| Yerel haber / sektör basını | Gerçek bir haber değeri olursa (yeni atölye, büyük revizyon) | MÜ | P3 |
| Forum / soru-cevap | Spam olmadan, gerçek teknik sorulara uzman cevabı | MÜ | P3 |

**Kaçınılacaklar:** ücretli link, PBN, link çiftlikleri, otomatik rehber kayıt araçları.

---

## 12. Önceliklendirilmiş uygulama yol haritası

| # | Görev | Mevcut durum | Kanıt | Öncelik | Fayda | Sorumlu |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Search Console doğrula + sitemap gönder | Yok | DNS TXT yok | P0 | İndeksleme başlar, gerçek veri gelir | GL |
| 2 | Bing Webmaster (GSC'den içe aktar) | Yok | — | P0 | Bing, Copilot, ChatGPT Search | GL |
| 3 | Google İşletme Profili | Yok | — | P0 | Harita ve "Mersin Kalmar" sorguları | GL kurar, MÜ doğrular |
| 4 | Kategori sayfalarına özgün metin (7 + `/urunler/`) | İnce / kopya | §3 | P0 | Kopya içerik riskinin kalkması | CC taslak, MÜ teyit |
| 5 | Hizmet sayfalarını genişlet + "bağımsız servis" cümlesi | 60–120 kelime | §3 | P0 | Ana ticari sorgular | CC + MÜ |
| 6 | Ana sayfa title (≤60) ve desc. (≤155) kısalt | 87 / 175 | §3 | P1 | Tam görünen snippet | CC |
| 7 | Mobil LCP iyileştirme (ana görsel boyutu ve öncelik, kategori kartı `sizes`, poster sıkıştırma) | LCP ~5,3 sn (lab) | §4 T3 | P1 | Core Web Vitals | CC |
| 8 | SSS bloğu + FAQPage schema | Yok | — | P1 | Uzun kuyruk, GEO | CC + MÜ |
| 9 | Spreader tamiri ve revizyonu sayfası | Yok | — | P1 | Niş, düşük rekabet | CC |
| 10 | Kalmar bilgi sayfası ("bağımsız servis") | Yok | — | P1 | Marka sorguları, GEO | CC |
| 11 | Hakkımızda genişletme | 68 kelime | — | P1 | E-E-A-T, güven | MÜ bilgi, CC yazım |
| 12 | Stok görselleri ve marka tutarsız görselleri gerçek Kalmar fotoğraflarıyla değiştirme | 5 kategori + 3 hizmet stok; SISU / Hyster | §3 | P1 | Güven, görsel arama | MÜ fotoğraf, CC |
| 13 | Schema: `openingHours`, `areaServed`, `hasMap`, `sameAs` | Yok | — | P1 | Yerel zengin bilgi | MÜ bilgi, CC |
| 14 | Video başlık ve açıklamaları + VideoObject | Yok | — | P2 | Video görünürlüğü | CC + MÜ |
| 15 | Bilgi merkezi altyapısı (`/bilgi/`) + ilk 4 yazı | Yok | — | P2 | Uzun kuyruk, GEO, backlink | CC |
| 16 | IndexNow | Yok | — | P2 | Bing / Yandex hızlı keşif | CC + GL |
| 17 | Apple, Yandex, Bing Places, LinkedIn kayıtları | Yok | — | P2 | NAP sinyali | GL + MÜ |
| 18 | `info@kgisveistif.tr` | Gmail | MX hazır | P2 | Güven, tutarlılık | GL + MÜ |
| 19 | Sitemap `lastmod` düzeltme, HSTS | — | — | P3 | Küçük teknik iyileştirme | CC |
| 20 | GA4 / Clarity kararı | Bilinçli olarak yok | — | P3 | Dönüşüm ölçümü; çerez banner'ı gerektirir | GL karar |

---

## 13. 30 / 60 / 90 günlük plan

**İlk 30 gün (temel ve indeksleme)**
- **GL:**
  - Search Console + Bing Webmaster doğrulama, sitemap gönderimi, ana sayfalar için dizin oluşturma isteği.
  - GBP oluşturma.
  - PageSpeed ve Rich Results testleri.
- **MÜ:**
  - GBP doğrulaması.
  - §15'teki bilgiler.
  - Kalmar makine fotoğrafları.
- **CC:**
  - Görev 4–8: kategori ve hizmet metinleri, ana sayfa snippet'i, LCP, SSS.
  - Görev 13: müşteri bilgisi gelince.
- **Ölçüt:** 20 sayfanın GSC'de "Dizine eklendi" olması, GBP'nin aktif olması.

**31–60 gün (içerik ve yerel güç)**
- **CC:**
  - Spreader sayfası, Kalmar bilgi sayfası, Hakkımızda.
  - Bilgi merkezi altyapısı + 4 yazı (konu 1, 2, 4, 7).
  - IndexNow.
- **MÜ:**
  - İlk gerçek müşterilerden GBP yorumu.
  - Vaka fotoğrafları.
  - MTSO rehber kaydı kontrolü.
- **GL:**
  - Apple, Yandex, Bing Places, LinkedIn.
  - `info@` adresi.
- **Ölçüt:** GSC'de "Kalmar servis", "Kalmar revizyon", "Mersin" içeren ilk gösterimler; GBP'de arama ve harita görüntülenmeleri.

**61–90 gün (genişleme ve ölçüm)**
- **CC:**
  - 4–6 yeni yazı (konu 3, 8, 10, 11, 12, 18).
  - Video schema.
  - GSC verisine göre title ve desc. ayarları (gösterimi olup tıklanmayan sayfalar).
- **MÜ:** vaka yazısı için iş örnekleri, YouTube videoları.
- **GL:** aylık GSC raporu, Trends karşılaştırmaları, GA4 kararı.
- **Ölçüt:** hedef niş sorgularda ilk 10 (GSC ortalama konum), formdan ve WhatsApp'tan gelen talepler (müşterinin kendi sayımı).

---

## 14. Senin manuel olarak yapman gerekenler (GL)

1. **Search Console:** search.google.com/search-console → "Alan adı" mülkü → `kgisveistif.tr` → TXT değerini cPanel Zone Editor'a ekle → doğrula → Site haritaları: `sitemap.xml`.
2. **URL denetimi:** `/`, `/hizmetler/teknik-servis/`, `/hizmetler/revizyon/` için "Dizine eklenmesini iste".
3. **Bing Webmaster:** bing.com/webmasters → "Google Search Console'dan içe aktar".
4. **Google İşletme Profili:**
   - business.google.com üzerinden profili oluştur.
   - Adres, hizmet alanı ve doğrulama yöntemini müşteriyle birlikte seç. Doğrulamayı **müşterinin telefonu veya adresi** üzerinden yapın.
5. **Testler:**
   - pagespeed.web.dev ile ana sayfa ve `/hizmetler/revizyon/` (mobil) ölç, sonucu bana ilet.
   - search.google.com/test/rich-results ile ana sayfa ve bir hizmet sayfasını test et.
6. **Diğer kayıtlar (P2):** Apple Business Connect, Yandex, LinkedIn şirket sayfası, `info@kgisveistif.tr` (cPanel → E-posta Hesapları).
7. **Karar ver:**
   - Yapay zekâ eğitim botları açık mı kalsın? Öneri: açık.
   - GA4 veya Clarity eklensin mi? Eklenirse çerez banner'ı ve metin değişikliği gerekir.

---

## 15. Müşteriden alınması gerekenler

| # | Bilgi | Kullanım yeri | Öncelik |
| --- | --- | --- | --- |
| 1 | Çalışma saatleri | GBP, schema `openingHours`, iletişim sayfası | P0 |
| 2 | Hizmet verilen bölgeler (yalnız Mersin mi, Adana, Hatay, İskenderun vb. sahalara gidiliyor mu?) | GBP hizmet alanı, `areaServed`, içerik | P0 |
| 3 | Adreste müşteri kabul edilen bir atölye var mı, yoksa yalnızca sahada mı çalışılıyor? | GBP adres gösterimi | P0 |
| 4 | GBP doğrulaması (telefon, video veya posta) | GBP | P0 |
| 5 | Kalmar makinelerinin (tercihen logo veya model görünen) gerçek fotoğrafları; kategori başına en az 1 | Kategori görselleri, stok görsel değişimi | P1 |
| 6 | Çalışılan Kalmar model aileleri (ör. reach stacker DRF / DRG serileri; müşteri ne biliyorsa) | Hizmet ve kategori içerikleri | P1 |
| 7 | Gerçek iş örnekleri: yapılan revizyon veya tamir, öncesi/sonrası fotoğrafları, yayın izni (müşteri adı gizli olabilir) | Vaka sayfaları, revizyon sayfası | P1 |
| 8 | Firma geçmişi, ekip, atölye imkânları. Deneyim yılı ancak doğrulanabiliyorsa | Hakkımızda | P1 |
| 9 | Kiralama modeli (filo var mı, aracılık mı, bakım dahil mi, yedek makine vaadi gerçek mi?) | Kiralama sayfası doğruluğu | P1 |
| 10 | Yedek parça: stoklu mu, siparişle mi; orijinal ve muadil tedarik kaynakları (genel ifade) | Yedek parça sayfası | P1 |
| 11 | Sık gelen müşteri soruları (5–10 adet) | SSS | P1 |
| 12 | Ticari unvan, vergi levhasındaki resmi ad | KVKK veri sorumlusu, schema `legalName` | P1 |
| 13 | Oda kaydı (MTSO), varsa sosyal medya / LinkedIn / YouTube hesapları | Rehber, `sameAs` | P2 |
| 14 | Form ve e-posta adresi tercihi (`info@kgisveistif.tr`?) | İletişim, KVKK, NAP | P2 |
| 15 | Müşterilerden GBP yorumu isteme onayı | Yerel SEO | P2 |

---

## Kaynaklar (rakip ve bağlam araştırması)

- Kalmar reach stacker bakım ve servis (resmi): https://www.kalmarglobal.com/equipment/reachstackers/maintenance-of-reachstackers/
- Kalmar ana sayfa: https://www.kalmarglobal.com/
- Maktas – Kalmar Eco Reachstacker (2019): https://www.kalmarglobal.com/news--insights/press_releases/2019/kalmars-eco-efficient-eco-reachstacker-selected-by-maktas-turkey/
- Maktas haber: https://www.forkliftaction.com/news/maktas-adds-six-reachstackers.aspx?n=22563
- TVH Türkiye Kalmar reach stacker parçaları: https://www.tvh.com/tr-tr/yedek-parcalar/yedek-parcalar-icin/konteyner-tasima-ekipmanlari/reach-stackers/kalmar
- IPS Kalmar yedek parça: https://www.ipsdeta.com/urun-kategori/kalmar-yedek-parca/
- KRS Makina: https://krsmakina.com/icerik/hakkimizda.html
