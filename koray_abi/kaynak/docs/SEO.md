# SEO ve GEO (yapay zekâ aramaları)

## Sitede yapılanlar

| Alan | Nerede |
| --- | --- |
| Sayfa başlıkları ve açıklamaları ("Kalmar", hizmet, kategori ve "Mersin" anahtar kelimeleriyle) | `src/data/seo.ts` |
| Yerel firma verisi (LocalBusiness: ad, telefon, e-posta, adres, hizmet listesi) ve WebSite | `src/lib/seo.ts` → `organizationLd`, layout |
| Hizmet sayfalarında Service verisi, alt sayfalarda BreadcrumbList | `serviceLd`, `breadcrumbLd`, `Breadcrumb` bileşeni |
| Paylaşım görseli 1200×630 (WhatsApp, Facebook, LinkedIn önizlemesi) ve Twitter kartı | `public/og.png`, `pageMetadata` |
| Logo dosyası (yapılandırılmış veri için) | `public/logo.png` |
| `llms.txt`: ChatGPT, Perplexity, Gemini gibi yapay zekâ araçları için düz metin site özeti | `src/app/llms.txt/route.ts` → `/llms.txt` |
| Sitemap'te son güncelleme tarihi | `src/app/sitemap.ts` |

Kurallar:
- Doğrulanmamış bilgi eklenmez: konum koordinatı, çalışma saatleri, puan/yorum, kuruluş yılı, müşteri sayısı.
- "Yetkili servis/bayi" ifadesi kullanılmaz.
- Testler bunu kontrol eder: `e2e/links-seo.spec.ts`.

## Google'da görünmenin ön koşulu

Site şu an **önizleme sürümü** olarak yayında. Bu sürümde iki ayar var:
- `noindex` ve `robots.txt` → `Disallow: /`, yani Google'a kapalı.
- Yukarıdaki SEO ayarları ancak **yayın build'i** (`npm run build:release`) ile açılır.

Yayın build'ini durduran eksikler (`npm run content:report`). Hepsi müşteri onayı:
1. Site metinlerinin müşteri onayı (`textsApproved`).
2. KVKK, gizlilik ve çerez metinleri: taslaklar hazır, müşteri onayı bekliyor (`legalPages.*.approved`).
3. 8 müşteri fotoğrafının kullanım izni (`usageApproved`).

Ana sayfa görseli müşteri fotoğrafıyla değiştirildi, lisansı belirsiz `hero.jpg` kaldırıldı.

## Yayından sonra yapılacaklar (kullanıcı / müşteri)

1. **Google Search Console:**
   - https://search.google.com/search-console adresinde "Alan adı" mülkü olarak `kgisveistif.tr` ekleyin.
   - Doğrulama için verilen TXT kaydını Veridyen DNS'ine ekleyin.
   - Sonra `https://kgisveistif.tr/sitemap.xml` adresini gönderin.
2. **Google İşletme Profili:**
   - Haritalarda ve "Kalmar servis Mersin" gibi yerel aramalarda en etkili adım budur.
   - Firma sahibi kendi Google hesabıyla oluşturmalı ve doğrulamalı.
   - Ad, adres ve telefon sitedekiyle birebir aynı yazılmalı.
3. **Bing Webmaster Tools:** Search Console'dan içe aktarılabilir. ChatGPT aramaları Bing dizinini de kullanır.
4. **İçerik:**
   - Gerçek iş fotoğrafları ve ilanlar eklendikçe sıralama güçlenir.
   - Müşterinin onaylayacağı sık sorulan sorular eklenebilir (FAQ verisiyle birlikte).
