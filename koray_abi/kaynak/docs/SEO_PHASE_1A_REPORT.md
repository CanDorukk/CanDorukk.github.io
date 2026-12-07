# SEO Faz 1A Raporu — Tasarımı koruyarak SEO optimizasyonu

- Tarih: 2026-12-07
- Dal: `seo-optimization` (`demo-6` @ `38ac225` üzerinden)
- Durum: **push ve canlıya alma yapılmadı**, onay bekleniyor.
- Dayanak: `docs/SEO_GEO_AUDIT.md`

---

## 1. Yedekleme

| Ne | Konum / ad | Doğrulama |
| --- | --- | --- |
| Canlı sürüm commit'i | `38ac225` | Canlı sitedeki build kimliği `RBSt7WONKNmVbayGhYPGl` yerel `out/` ile aynı. `index.html` ve `hizmetler/revizyon/index.html` canlıdakiyle birebir eşit (diff) |
| Yedek dal | `backup/pre-seo` → `38ac225` | `git branch` |
| Yedek etiket | `pre-seo-v1` (annotated) → `38ac225` | `git tag -n1` |
| Kaynak kod ZIP | `C:\Users\Can\Desktop\koray_abi_yedekler\kaynak_pre-seo-v1_2026-12-07_0320.zip` (28,4 MB, 161 dosya) | `git archive` ile yalnızca git'teki dosyalar alındı: `node_modules`, `.next`, `out`, `.env` yok. Açılıp kontrol edildi (`package.json`, `src/data/site.ts` var) |
| Canlı build ZIP | `C:\Users\Can\Desktop\koray_abi_yedekler\canli-build_pre-seo-v1_2026-12-07_0320.zip` (42,3 MB, 322 dosya) | `/` ayraçlı. Açılıp kontrol edildi (`index.html`, `.htaccess`, build klasörü var). Doğrudan `public_html`'e geri yüklenebilir |
| Ekran görüntüleri ve ölçümler | `C:\Users\Can\Desktop\koray_abi_yedekler\seo-faz-1a-ekran-goruntuleri\` | `before/`, `after/`, `diff/` (60'ar görüntü), `cmp_*.png`, `lh-before.txt`, `lh-after.txt` |

**Geri dönüş**
- Kaynak: `git switch demo-6` (dokunulmadı) veya `git switch -c geri pre-seo-v1`.
- Canlı: canlı build ZIP'ini `public_html`'e açmak yeterli.
- Hiçbir dal silinmedi; force push veya yıkıcı git işlemi yapılmadı.

---

## 2. Yapılan değişiklikler

Hepsi mevcut bileşenler üzerinden yapıldı. Yeni bölüm, menü bağlantısı veya sayfa yok; URL'ler aynı.

### 2.1 Title ve meta description (görünmez) — `src/data/seo.ts`

| Sayfa | Önce | Sonra |
| --- | --- | --- |
| Ana sayfa title | Kalmar Makineleri Satış, Kiralama ve Teknik Servis – Mersin \| KG… (87) | **Kalmar Servis ve Revizyon – Mersin** \| KG İş ve İstif Makineleri (62) |
| Ana sayfa description | 175 karakter | 137: "Mersin'de Kalmar reach stacker, konteyner istifleyici ve forkliftler için teknik servis, tamir, revizyon, yedek parça, satış ve kiralama." |
| Hakkımızda | Hakkımızda | Hakkımızda – Mersin Kalmar Makine Servisi |
| Ürünler | Kalmar Makineleri ve Ekipmanlar | Kalmar İş ve İstif Makineleri (description 161 → 147) |
| Galeri | Galeri ve Videolar | Kalmar Servis Çalışmaları – Galeri |
| İletişim | İletişim ve Teklif | İletişim ve Teklif – Kalmar Servis, Mersin |
| İkinci el description | "Kontrolden geçmiş … makineleri" (stok varmış gibi okunuyordu) | "İkinci el ve revizyonlu Kalmar … talepleri: tedarik, ekspertiz, satış ve kiralama desteği" |
| Revizyon, kiralama, yedek parça, satış description | Mersin yok | "Mersin" eklendi; hepsi ≤155 karakter |

Sabit kalanlar:
- Hizmet title'ları ("Kalmar Teknik Servis ve Tamir – Mersin" vb.) ve kategori title'ları zaten anahtar kelimeli.
- "İş makinaları" (a ile) yazım varyasyonu metne eklenmedi. Yanlış yazımı sayfaya serpiştirmek anahtar kelime doldurma olur.

### 2.2 Görünen metinlerdeki küçük iyileştirmeler (aynı bileşen, aynı stil)

| Yer | Değişiklik | Dosya |
| --- | --- | --- |
| Kategori sayfası H1 | "Reach Stacker" → "**Kalmar** Reach Stacker"; "İkinci El Ekipmanlar" → "İkinci El Kalmar Makineleri". 7 kategorinin hepsinde | `src/data/seo.ts` (`categories[].h1`), `src/app/urunler/kategori/[slug]/page.tsx` |
| Kategori sayfası "ilan yok" kutusu | Başına kategorinin mevcut kısa açıklaması eklendi (ör. "Çok sıralı istifleme ve esnek saha kullanımı."). 7 kategori sayfası artık birbirinin kopyası değil | `CatalogView.tsx` (`noListingsText` prop'u) |
| `/urunler/` H1 | "Tüm Ürünler" → "Kalmar İş ve İstif Makineleri" | `src/data/pages.ts` |
| Ana sayfa hero metni | Başına "Mersin'de" eklendi | `src/data/home.ts` |
| Hizmet sayfası üst görseli | `alt=""` → fotoğrafın mevcut alt metni (müşteri fotoğraflarında). Stok görsellerde boş alt korunur | `src/app/hizmetler/[slug]/page.tsx` |

### 2.3 Yapılandırılmış veri (JSON-LD) — `src/lib/seo.ts`

- **LocalBusiness:**
  - `areaServed: Mersin`. Yalnızca adresteki şehir yazıldı; başka bölge doğrulanmadı.
  - `knowsLanguage: tr`.
  - `knowsAbout` listesine 5 hizmet ve "Spreader söküm, montaj ve tamiri" eklendi (galerideki gerçek işler).
  - `image`: önce gerçek saha fotoğrafı, sonra paylaşım görseli.
- **Service:** `areaServed: Mersin`.
- **Bilinçli olarak eklenmeyenler** (testle korunuyor): `geo`, `openingHours`, puan/yorum, "yetkili".

### 2.4 GEO / llms.txt — `src/app/llms.txt/route.ts`

- **"Firma hakkında kısa bilgiler" bölümü** eklendi:
  - Mersin merkezli olduğu ve verdiği hizmetler.
  - "Kalmar adı, hizmet verilen makinelerin markasını belirtmek için kullanılır. Hizmetler firmanın kendisi tarafından verilir." Yapay zekâ sistemlerinin firmayı bayi sanmasını önler, ama "bağımsızdır" diye doğrulanmamış bir iddia da kurmaz.
  - Servis talebinde istenen bilgiler (model, seri no, belirti).
  - İletişim kanalları.
- Galeri açıklaması ve KVKK bağlantısı eklendi.

### 2.5 Sitemap, robots, canonical

- **Sitemap:** her build'de tüm sayfalara yazılan aynı `lastmod` kaldırıldı (`src/app/sitemap.ts`). Google tutarsız `lastmod`'u yok sayar.
- **Robots ve canonical:** kontrol edildi, değişiklik gerekmedi. `robots.txt` yayında `Allow: /` + sitemap; 20 sayfanın canonical'ı kendine işaret ediyor.

### 2.6 Performans (mobil LCP ve görsel yükleme)

| Değişiklik | Dosya | Etki |
| --- | --- | --- |
| Ana görsel `preload` yerine `loading="eager"` + `fetchpriority="high"` (Next 16 dokümanının önerisi; React ön yüklemeye `fetchpriority=high` ekler) | `CoverImage.tsx` (`priority` prop'u), `Hero.tsx`, `kurumsal/page.tsx`, `hizmetler/[slug]/page.tsx` | Lighthouse "LCP görseline öncelik verilmeli" uyarısı kalktı |
| Mobilde kaydırmalı kategori kartlarına doğru `sizes` (`max-width: 559px` → 70vw) | `FeaturedCategories.tsx` | Mobilde 828 px yerine ~640 px türev iner |
| Video kapakları JPG → WebP (aynı boyut, kalite 74): 165 KB → 86 KB | `public/videos/poster-*.webp`, `src/data/videos.ts` | Ana sayfa ve galeri hafifledi |

### 2.7 IndexNow hazırlığı

- **Anahtar dosyası:** `public/d490edeb4cdc098ba9c034c77927d82e.txt`. IndexNow gereği herkese açıktır, gizli bilgi değildir.
- **Script:** `npm run indexnow` sadece deneme yapar, URL'leri listeler. `npm run indexnow -- --gonder` canlı sitedeki anahtarı kontrol edip Bing ve Yandex'e bildirir.
- **Henüz çalıştırılmadı:** canlıya yüklendikten sonra elle çalıştırılacak. Google IndexNow kullanmaz; Google için Search Console gerekir.

### 2.8 Test ve araç güncellemeleri

- **`scripts/lighthouse.mjs`:** artık olmayan örnek ilan sayfası yerine `/urunler/kategori/reach-stacker/` ölçülüyor.
- **`e2e/links-seo.spec.ts`:** yeni ana sayfa title'ı, description ≤155, `areaServed`, LCP görselinde `fetchpriority=high`, kategori H1'i ve kategoriye özel metin, llms.txt yeni bölüm, sitemap'te `lastmod` olmaması, IndexNow anahtar dosyası.
- **`e2e/interactions.spec.ts`:** kategori H1'i ve kategoriye özel boş durum metni.
- **`scripts/test-release.mjs`:**
  - WhatsApp için eski "yayında olmamalı" kuralı, "yayında olmalı" olarak düzeltildi. **Not:** bu kontrol `38ac225`'te WhatsApp eklendiğinde güncellenmemişti. O commit'te `test:release` çalıştırılmamıştı; Faz 1A sırasında fark edildi.
  - Sitemap'te `lastmod` olmaması ve IndexNow anahtar dosyasının varlığı kontrol ediliyor.

---

## 3. Görsel karşılaştırma (390 / 768 / 1440 px)

- 20 sayfa × 3 genişlik = 60 tam sayfa görüntü.
- Hem önce hem sonra aynı yerel yayın build'inden alındı: hareket azaltılmış, tüm görseller yüklendikten sonra.
- Piksel farkı: kanal farkı toplamı >30 olan pikseller.

| Sayfa grubu | Fark | Açıklama |
| --- | --- | --- |
| 5 hizmet sayfası, Hakkımızda, İletişim, KVKK, Gizlilik, Çerez (30 görüntü) | **%0,00** | Hiç piksel değişmedi |
| Galeri | 1440 / 768: %0,00, 390: %0,05 | Video kapakları WebP'ye geçti; gözle fark yok |
| Ana sayfa | %0,20–0,79 | Hero metninde "Mersin'de" (satır kırılımı biraz değişti) + video kapakları. Bölüm sırası, renkler, kartlar aynı (`cmp_home390.png`) |
| `/urunler/` | %0,50–0,89 | H1 metni "Kalmar İş ve İstif Makineleri" |
| 7 kategori sayfası | 1440: ~%6,5, 768: ~%10, 390: %13–22 | H1'e "Kalmar" eklendi ve kutuya bir cümle geldi. 390 px'te uzun adlarda H1 iki satıra iniyor, sayfa 26–70 px uzuyor. Yüzde yüksek görünüyor çünkü alttaki footer aşağı kayıyor; düzen, stil ve bileşenler aynı (`cmp_kat390.png`, `cmp_kat1440.png`) |

**Korunanlar:** tasarım dili, renkler, fontlar, sidebar ve mobil menü, ana sayfa bölüm sırası, header ve footer, logo, kartlar, URL'ler, görsel yerleşimleri, responsive davranış.

---

## 4. Test sonuçları

| Test | Sonuç |
| --- | --- |
| `npm run lint` | Temiz |
| `npm run typecheck` | Temiz |
| `npm run format:check` | Temiz |
| `npm test` (birim) | 43 / 43 geçti |
| `npm run build` (önizleme) + `npx playwright test` (E2E) | 26 / 26 geçti |
| `npm run build:release` (`NEXT_PUBLIC_SITE_URL=https://kgisveistif.tr`) | Başarılı |
| `npm run test:release` | Geçti |

---

## 5. Performans: önce ve sonra

- Ölçüm: Lighthouse 13.7.0, yerel yayın build'i, `npm run lighthouse`. Mobil: Lighthouse'un varsayılan yavaşlatması.
- Tek ölçüm; TBT çalıştırmadan çalıştırmaya ±100 ms oynayabiliyor.

| Sayfa (mobil) | Perf önce → sonra | LCP | TBT | Aktarım |
| --- | --- | --- | --- | --- |
| `/` | **87 → 96** | 2,6 → 2,5 sn | 420 → 150 ms | **882 → 713 KB** |
| `/urunler/` | 99 → 99 | 0,8 → 0,8 sn | 130 → 120 ms | 359 → 360 KB |
| `/urunler/kategori/reach-stacker/` | 99 → 99 | 0,8 → 0,8 sn | 130 → 120 ms | 359 → 360 KB |
| `/hizmetler/revizyon/` | 99 → 97 | 1,9 → 1,9 sn | 80 → 180 ms | 470 → 470 KB |
| `/galeri/` | 99 → 99 | 2,1 → 1,7 sn | 70 → 90 ms | 971 → 894 KB |
| `/iletisim/` | 94 → 100 | 0,8 → 0,8 sn | 290 → 90 ms | 281 → 281 KB |

- Masaüstünde tüm sayfalar önce ve sonra 100.
- Erişilebilirlik, En İyi Uygulamalar ve SEO kategorileri önce ve sonra 100.
- Revizyon ve iletişimdeki TBT değişimleri sayfa içeriği değişmediği için ölçüm oynaması. Aktarım boyutu aynı kaldı.

**Not:** Google PageSpeed Insights (saha verisi + Google sunucusu) bu oturumda kota nedeniyle çalışmadı. Canlıya alındıktan sonra pagespeed.web.dev ile tekrar ölçülmeli.

---

## 6. Faz 1B önerisi (onay sonrası; tasarım etkisi belirtilmiştir)

| # | İş | Hangi sayfa | İçerik | Tasarım etkisi | Öncelik |
| --- | --- | --- | --- | --- | --- |
| 1 | **Hizmet "detay" paragraflarını açmak** | 5 hizmet sayfası | `services.ts`'te zaten yazılı `body` paragrafları var (`bodyIsDraft: true` olduğu için yayında gizli; GitHub önizlemesinde görünüyordu). `bodyIsDraft: false` yapılınca görünür | **Yeni tasarım yok.** Demo 6'nın mevcut "Hizmet kapsamı" bölümü açılır; sayfa uzar | P0 |
| 2 | Hizmet metinlerini genişletme | 5 hizmet sayfası | Süreç adımları, saha / atölye ayrımı, kapsanan makine tipleri. "Kalmar makinelerine servis" ifadesi; "yetkili" yok | Mevcut bölümlerin içinde metin uzar | P0 |
| 3 | Kategori açıklama paragrafı | 7 kategori sayfası | Makine nedir, nerede kullanılır, KG'nin bu makine için verdiği hizmetler (bağlantılarla), "stok yok, talebe göre tedarik" | H1 altına 1 paragraf (mevcut tipografi). Kutunun üstünde ~3–5 satır | P0 |
| 4 | SSS bloğu + FAQPage | Hizmet sayfaları (her birinde 3–5 soru) | Müşteriden gelen gerçek sorular | Yeni bölüm: Demo 6'daki "Hizmet başlıkları" listesinin aynı stiliyle açılır-kapanır liste | P1 |
| 5 | Spreader tamiri ve revizyonu sayfası | Yeni `/hizmetler/spreader/` | Gerçek saha fotoğrafları mevcut | Mevcut hizmet şablonu, yeni tasarım yok. **Menüye 6. hizmet olarak eklenir** (menü ve footer bir satır uzar) | P1 |
| 6 | Kalmar bilgi sayfası | Yeni `/kalmar/` veya `/kurumsal/` altı | Kalmar makine tipleri ve KG'nin hizmetleri; marka ilişkisi netliği | Hakkımızda şablonu. Menüye eklenip eklenmeyeceği ayrıca karar | P1 |
| 7 | Hakkımızda genişletme | `/kurumsal/` | Müşteriden: firma geçmişi, ekip, atölye, bölge | Mevcut paragraf alanı uzar | P1 |
| 8 | Bilgi merkezi | Yeni `/bilgi/` + yazılar | Audit raporundaki 22 konu | Yeni liste ve yazı şablonu (hizmet sayfası tipografisiyle). Menüye "Bilgi" bağlantısı | P2 |
| 9 | Vaka sayfaları | Revizyon altı veya bilgi merkezi | Öncesi / sonrası (müşteri fotoğrafı + izin) | Revizyon sayfasındaki mevcut öncesi/sonrası bölümü açılır | P2 |
| 10 | Video başlık / açıklama + VideoObject | Ana sayfa, galeri | Müşteriden video konusu ve tarihi | Mevcut altyazı alanı (`showCaption`) açılır; tasarım aynı | P2 |
| 11 | Stok görsellerin gerçek Kalmar fotoğraflarıyla değişimi | 5 kategori kartı, 3 hizmet sayfası; SISU / Hyster görselleri | Müşteriden fotoğraf | Aynı yerleşim, sadece fotoğraf değişir | P1 |

1B'den bağımsız manuel adımlar `docs/SEO_GEO_AUDIT.md` §14'te: Search Console, Bing Webmaster, Google İşletme Profili.

---

## 7. Onay sonrası canlıya alma adımları (henüz yapılmadı)

1. `seo-optimization` dalı `demo-6`'ya birleştirilir.
2. GitHub Pages önizlemesi güncellenir.
3. "Canlıya çek" denince: `NEXT_PUBLIC_SITE_URL=https://kgisveistif.tr npm run build:release`, ardından `/` ayraçlı ZIP hazırlanır ve sen yüklersin.
4. Yüklemeden sonra:
   - Canlı kontrol yapılır.
   - `npm run indexnow -- --gonder` çalıştırılır.
   - Search Console'a sitemap gönderilir.
   - pagespeed.web.dev ile ölçüm alınır.
