# Proje Planı

Demo 6 tasarımını birebir uygulayan (Faz 4A.1'e kadar Demo 4), statik hosting'e yüklenebilen, çok sayfalı ve responsive kurumsal web sitesi (Kalmar makineleri: satış, kiralama, teknik servis, revizyon, yedek parça).

**Kapsam: yalnızca frontend.** Backend, veritabanı, yönetim paneli, kimlik doğrulama, Docker ve sunucu tarafı işlem yok. İçerik, tipli TypeScript veri dosyalarından gelir. Değişiklikler kod üzerinden yapılır ve yeniden build alınır.

## 1. Kaynak inceleme özeti

| Kaynak | Durum |
|---|---|
| `Demo 6.html` | Geçerli tasarım referansı (Faz 4A.1'den itibaren). Paketlenmiş prototip, 7 sayfa görünümü. Yalnızca görsel referanstır; içindeki örnek içerik kullanılmaz. **Dokunulmaz.** |
| `Demo 4.html` | İlk tasarım referansı ve içerik kaynağı (metinler, görseller). Çalışma ağacından kaldırıldı; git geçmişinde ve `demo-4` branch'inde duruyor. |
| Fontlar | Saira 400/500/600/700 ve Saira Condensed 600/700 (latin ve latin-ext) → `public/fonts/`; @font-face tanımları Demo 6 ile birebir aynı (`src/app/fonts.css`) |
| Görseller | Demo 4'e gömülü hero görseli → `public/images/hero.jpg` (kurumsal görseli 4A.2'de müşteri fotoğrafıyla değiştirildi). Müşteri fotoğrafları → `public/images/musteri/` (8 adet, yayın onayı bekliyor). Demo 4'teki Unsplash görselleri indirildi; lisansı fotoğraf sayfasından doğrulanan 9 görsel kullanılıyor → `public/images/placeholder/` (`LICENSE.md`). Harici görsel bağlantısı yok. |
| Videolar | `1.mp4`, `2.mp4`, `3.mp4` → `public/videos/video-{1,2,3}.mp4`. Hepsi 478×850 (9:16), H.264 + AAC, faststart (moov dosya başında); süreleri 30,5 / 21,7 / 47,9 sn; toplam ~21 MB. Tarayıcı uyumlu, dönüştürme gerekmiyor. |
| Firma bilgileri | "KG İş ve İstif Makineleri", Koray Güleç, telefon, e-posta, Mersin adresi (Faz 4B) |
| Ürün verisi | Yayında ilan yok (müşterinin şu an ilanı yok); eski 8 örnek ilan yalnızca testlerde |

### Tasarım dili (Demo 6, değiştirilmez)
Zemin `#0E0F10`, yan menü ve kartlar `#18191B`, footer/alt menü `#131415`, çizgi `#26282A`, alan kenarı `#2F3133`, vurgu `#FFC20E`, metin `#E9EAEB` (gri tonlar `#C9CBCD`, `#A7A9AB`, `#8D8F91`). Köşe yuvarlama ve gölge yok; ayrımlar 1px çizgiyle. Başlıklar Saira Condensed 700, cümle düzeninde; gövde Saira 15px. Sabit konteyner yok: içerik sütunu tam genişlik, yatay boşluk `clamp(16px,3vw,40px)`. Kesme noktaları: 760px (tek sütun) ve 1180px (256px sol menü / mobil üst çubuk). Tokenlar `src/app/globals.css` içindedir.

### Demo 6 bölüm envanteri
Sol menü (masaüstü ≥1180px: logo, menü, Ürünler ve Hizmetler açılır grupları, servis hattı, Teklif Al) · Mobil üst çubuk ve açılır menü · Breadcrumb · Ana sayfa (ortalanmış hero, arama kutusu, kategori bağlantıları; 2 öne çıkan hizmet; ürün grupları 2+5; videolar ve diğer hizmetler; güncel ilanlar listesi; sarı kurumsal bandı) · Katalog (arama, kategori sekmeleri, ilan tablosu) · Ürün detay (21:9 görsel ve küçük görseller, teknik özellik ızgarası, sabit teklif kutusu, benzer ilanlar) · Hizmet şablonu (bölünmüş hero, numaralı satırlar, öncesi/sonrası, videolar, diğer hizmetler) · Galeri · İletişim · Footer. Demo 6'da karşılığı olmayan yasal sayfalar ve 404 aynı tasarım diliyle hazırlandı.

### Demo 4 bölüm envanteri (önceki tasarım)
Header (logo, nav, Ürünler ve Hizmetler açılır menüleri, Teklif Al, mobil menü) · Breadcrumb · Ana sayfa (hero ve 4 hizmet kısayolu, öne çıkan kategoriler 2+5, hizmetler 2+3, 3 dikey video, 4 güncel ilan, kurumsal tanıtım) · Katalog (arama, kategori butonları, sonuç sayısı, boş durum, kartlar) · Ürün detay (galeri, rozetler, teknik tablo, satış ve kiralama teklif, benzer makineler) · Hizmet şablonu (hero, numaralı maddeler, öncesi/sonrası, videolar, diğer hizmetler) · Galeri · İletişim · Sarı CTA bandı · Footer.

## 2. Sayfalar ve URL'ler

Tüm rotalar build sırasında statik HTML olarak üretilir (`trailingSlash: true` → `/urunler/index.html`).

| Sayfa | URL |
|---|---|
| Ana Sayfa | `/` |
| Kurumsal | `/kurumsal/` |
| Ürünler (tümü) | `/urunler/` |
| Kategori | `/urunler/kategori/[slug]/` (`generateStaticParams`) |
| Ürün detay | `/urunler/[slug]/` (`generateStaticParams`) |
| Satış · Kiralama · Teknik Servis · Revizyon · Yedek Parça | `/hizmetler/[slug]/` (`generateStaticParams`) |
| Galeri | `/galeri/` |
| İletişim ve Teklif | `/iletisim/` |
| KVKK · Gizlilik · Çerez | `/kvkk/`, `/gizlilik/`, `/cerez-politikasi/` (metin müşteriden gelecek) |
| 404 | `404.html` |

Arama ve filtreler istemci tarafında, veri dosyası üzerinden çalışır. Kategori sayfaları SEO için statik olarak üretilir.

## 3. İletişim ve teklif (backend yok)

- Teklif butonları ve iletişim sayfası **telefon (`tel:`), WhatsApp (`wa.me`) ve e-posta (`mailto:`)** bağlantıları sunar.
- Ürün ve hizmet bağlamı mesaja otomatik eklenir. Örnek: WhatsApp metni "Merhaba, Reach Stacker – Kalmar DRG450 serisi için satış teklifi almak istiyorum."
- Demo 4/6'daki form alanları korunur, ancak "Gönder" butonu sunucuya istek atmaz. Kullanıcının seçimine göre doldurulmuş WhatsApp ya da e-posta taslağını açar. **Sahte gönderim veya "talebiniz alındı" mesajı gösterilmez.**
- KVKK onay kutusu korunur; aydınlatma metnine bağlantı verir (metin: CLIENT_REQUIREMENTS Z4). Form verisi saklanmaz.
- Firma bilgileri geçiciyken (`site.placeholder`) tel/WhatsApp/e-posta bağlantıları ve gönderim butonları devre dışıdır.

## 4. Fazlar

Detaylar: [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md)

| Faz | Konu | Durum |
|---|---|---|
| 0 | Kurulum ve altyapı | ✅ |
| 1 | Demo 4 → layout ve ana sayfa | ✅ |
| 2 | Alt sayfalar, katalog, ürün detay | ✅ |
| 3 | SEO, performans, erişilebilirlik, test | ✅ |
| 4A | Yayın hazırlığı | ✅ |
| 4A.1 | Demo 6 tasarım revizyonu | ✅ |
| 4A.2 | Müşteri fotoğrafları (galeri, hizmet, kurumsal, kategori) | ✅ |
| 4B.1 | Firma bilgileri, logo, örnek ilanların kaldırılması | ✅ |
| 4B.2 | Canlıya alma | ⏳ metin/fotoğraf/yasal onaylar, hosting ve alan adı bekleniyor |

## 5. Müşteriden beklenen içerik

Zorunlu ve isteğe bağlı bilgilerin güncel listesi: [CLIENT_REQUIREMENTS.md](CLIENT_REQUIREMENTS.md). Girilecekleri yer: [CONTENT_GUIDE.md](CONTENT_GUIDE.md). Durum raporu: `npm run content:report`.

## 6. Açık teknik kararlar

| # | Konu | Öneri |
|---|---|---|
| T1 | Geçici görseller | ✅ Unsplash görselleri indirildi (`public/images/placeholder/`), `src/data/images.ts` üzerinden tek noktadan değiştirilebilir |
| T2 | Video posterleri | ✅ Chrome'da videodan kare alınarak üretildi: `public/videos/poster-{1,2,3}.jpg` (478×850) |
| T3 | Görsel optimizasyonu | ✅ `scripts/optimize-images.mjs` (sharp) build öncesi WebP genişlik varyantları üretir; `next/image` özel loader (`src/lib/image-loader.ts`) |
| T4 | Çoklu dil | Şimdilik yok. Metinler veri dosyalarında toplandığı için ileride `/en` eklenebilir. |
| T5 | Analitik ve captcha | Eklenmeyecek |
