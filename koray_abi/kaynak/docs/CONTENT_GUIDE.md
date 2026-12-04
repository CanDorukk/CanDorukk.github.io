# İçerik Rehberi

Sitedeki tüm içerik `src/data/` klasöründeki dosyalardadır. Bileşenlere ve tasarıma dokunmak gerekmez. Her değişiklikten sonra:

```bash
npm run content:report   # eksik/geçici içerik listesi
npm run build            # önizleme: npm run start ile http://localhost:3000
npm run build:release    # yayın çıktısı → out/ (yükleme: DEPLOYMENT.md)
```

Dosyalar TypeScript'tir. Tırnak, virgül ve süslü parantezleri bozmayın; build hata verirse satır numarasını gösterir.

## 1. Merkezi dosyalar

| Dosya | İçerik |
| --- | --- |
| `src/data/site.ts` | Marka adı, telefonlar, e-posta, adres, WhatsApp, footer metni, telif notu, metin onayı |
| `src/data/pages.ts` | Kurumsal sayfa, katalog/ürün/hizmet/galeri sayfa metinleri, KVKK/gizlilik/çerez metinleri, 404 |
| `src/data/home.ts` | Ana sayfa metinleri (hero, arama kutusu, bölüm başlıkları) |
| `src/data/contact.ts` | İletişim formu metinleri ve talep türleri |
| `src/data/categories.ts` | Ürün kategorileri |
| `src/data/products.ts` | Ürün ilanları |
| `src/data/services.ts` | Hizmet sayfaları (maddeler, kapsam metni, öncesi/sonrası) |
| `src/data/images.ts` | Görsel kataloğu (tüm görseller buradan seçilir) |
| `src/data/videos.ts` | Videolar ve gösterileceği yerler |
| `src/data/gallery.ts` | Galeri fotoğrafları |
| `src/data/settings.ts` | İsteğe bağlı bölümleri açma/kapama |
| `public/images/`, `public/videos/` | Görsel ve video dosyaları |

## 2. İletişim bilgileri ve marka

`src/data/site.ts`:

```ts
brand: { first: "MARKA", second: "ADI", tagline: "SERVİS", full: "Marka Adı" },
placeholder: false,          // gerçek bilgiler girildi
textsApproved: true,         // site metinleri müşteri tarafından onaylandı
phone: "+90 (212) 000 00 00",
email: "info@alanadiniz.com.tr",
address: "Mahalle, Cadde No, İlçe / İl",
whatsapp: "+90 532 000 00 00",   // yoksa null → WhatsApp butonu gösterilmez
phoneLines: [ { label: "Satış", phone: "..." }, ... ],
copyrightNote: "© 2026 Marka Adı. ...",
```

- `placeholder: false` yapılınca telefon (`tel:`), e-posta (`mailto:`) ve WhatsApp (`wa.me`) bağlantıları ve iletişim formundaki gönderim butonları kendiliğinden açılır.
- WhatsApp numarası ülke koduyla yazılmalıdır (`+90 …`, başında `0` olmadan).
- `textsApproved: true` yalnızca ana sayfa, kurumsal, kategori ve hizmet açıklamaları müşteri tarafından okunup onaylandıktan sonra yapılır.

## 3. Ürün ekleme

1. Fotoğrafları `public/images/urunler/` altına koyun (ör. `drg450-1.jpg`). Önerilen: JPG, en az 1600 px genişlik, 4:3 oran.
2. `src/data/images.ts` içine ekleyin (genişlik/yükseklik dosyanın gerçek ölçüsü olmalı):
   ```ts
   drg450a: { src: "/images/urunler/drg450-1.jpg", width: 1600, height: 1200 },
   ```
3. `src/data/products.ts` listesine kayıt ekleyin:
   ```ts
   {
     slug: "reach-stacker-kalmar-drg450-2016",   // adres: /urunler/<slug>/ — küçük harf, Türkçe karakter yok, tire ile
     name: "Reach Stacker",
     model: "Kalmar DRG450",
     categorySlug: "reach-stacker",              // categories.ts'teki slug
     year: 2016,                                 // bilinmiyorsa satırı silin
     hours: 18000,
     capacityTons: 45,
     sale: "available",                          // "available" | "reserved" | "sold" | null
     rent: null,                                 // "available" | "rented" | null
     condition: "used",                          // "new" | "used" | "refurbished" | "needs-revision"
     images: [{ image: images.drg450a, alt: "Kalmar DRG450 reach stacker – önden" }],
     specs: [{ label: "Motor", value: "..." }],
     featured: true,                             // ana sayfada önce gösterilir
     isSample: false,
     published: true,
   },
   ```
4. Gerçek ilanda geçici (`placeholder`) görsel kullanılırsa yayın build'i durur.

Ana sayfadaki ilan listesi ("Satılık ve kiralık makineler") yalnızca yayında en az bir gerçek ilan varsa görünür.

## 4. Ürün kaldırma

- Geçici olarak gizlemek: `published: false` (sayfası, sitemap kaydı ve bağlantıları üretilmez).
- Kalıcı silmek: kaydı listeden silin; kullanılmayan görselleri `images.ts` ve `public/images/` içinden kaldırabilirsiniz.
- Satıldı/kiralandı: `sale: "sold"` veya `rent: "rented"` (ilan "Satıldı"/"Kirada" etiketiyle kalır).
- Örnek ilanlar (`isSample: true`) yayın build'inde zaten hiçbir yerde görünmez. Gerçek ilanlar girildikten sonra listeden silinebilir.

## 5. Görsel değiştirme

1. Yeni dosyayı `public/images/` altına koyun (JPG/PNG; WebP varyantları build sırasında otomatik üretilir).
2. `src/data/images.ts` içinde ilgili kaydın `src`, `width`, `height` değerlerini güncelleyin ve `placeholder` ile `license` alanlarını silin.
3. Eski dosyayı silebilirsiniz.

| Kayıt | Kullanıldığı yer |
| --- | --- |
| `hero` | Ana sayfa üst görseli, paylaşım (OG) görseli |
| `about` | Kurumsal sayfa ve ana sayfa kurumsal bölümü |
| diğerleri | Kategori, hizmet ve galeri görselleri (`categories.ts`, `services.ts`, `gallery.ts` hangi kaydı kullandığını gösterir) |

Görselin bir kısmı kırpılarak gösterilir (kutular sabit oranlıdır); ana konu görselin ortasında olmalıdır.

## 6. Video değiştirme / ekleme

1. Video: MP4 (H.264 + AAC), dikey 9:16 (ör. 1080×1920 veya 720×1280), tercihen 10 MB altı. `public/videos/` içine koyun.
2. Poster (oynatmadan önce görünen kare): videoyla aynı oranda bir JPG (ör. VLC → Video → Anlık görüntü al). `public/videos/` içine koyun.
3. `src/data/videos.ts`:
   ```ts
   {
     id: "video-4",
     src: "/videos/video-4.mp4",
     poster: "/videos/poster-4.jpg",
     width: 1080, height: 1920,
     title: "Başlık",
     description: "Kısa açıklama",
     placeholderText: false,               // başlık/açıklama onaylı
     placements: ["gallery", "service:revizyon"],
   },
   ```
   - `placements`: `"home"` (ana sayfa), `"gallery"` (galeri), `"service:<slug>"` (hizmet sayfası: `teknik-servis`, `revizyon`, `satis`, `kiralama`, `yedek-parca`).
   - `placeholderText: true` iken başlık ve açıklama yayında gösterilmez (video görünür).

Videolar yalnızca ziyaretçi oynattığında indirilir; video kutusu her zaman 9:16'dır, video kırpılmaz.

## 7. Hizmet sayfaları

`src/data/services.ts` → her hizmette:

- `intro`, `items` (numaralı maddeler): Demo 4 metinleri; `site.ts → textsApproved` ile onaylanır.
- `body` ("Hizmet kapsamı" paragrafları): taslak yazıldı. Onaylanınca `bodyIsDraft: true` satırını silin; onaylanmazsa yayında gizli kalır.
- Revizyon `beforeAfter`: her satıra fotoğraf ekleyin:
  ```ts
  { title: "Kabin ve şasi", before: images.kabinOnce, after: images.kabinSonra },
  ```
  Tüm satırlarda hem önce hem sonra fotoğrafı olunca bölüm yayında görünür.

## 8. Galeri

`src/data/gallery.ts` listesine `{ image: images.<kayıt>, alt: "Açıklama" }` ekleyin/silin. Geçici (`placeholder`) görseller yayında gösterilmez; hiç gerçek fotoğraf yoksa galeride yalnızca videolar görünür.

## 9. Yasal metinler

`src/data/pages.ts` → `legalPages` → `kvkk`, `gizlilik`, `cerez-politikasi`: `paragraphs` listesine metni paragraf paragraf yazın ve `placeholder: false` yapın. Üçü de yayın için zorunludur.

## 10. Bölüm gizleme

`src/data/settings.ts`:

| Ayar | Bölüm |
| --- | --- |
| `beforeAfter` | Revizyon "Öncesi ve sonrası" |
| `serviceDetails` | Hizmet sayfası "Hizmet kapsamı" |
| `serviceVideos` | Hizmet sayfası videoları |
| `homeVideos` | Ana sayfa video şeridi |
| `galleryVideos` / `galleryImages` | Galeri videoları / fotoğrafları |
| `videoCaptions` | Video başlık ve açıklamaları |

- `false`: bölüm her zaman gizli.
- `true`: gerçek içerik varsa gösterilir. İçerik geçiciyse önizlemede görünür, yayında otomatik gizlenir.

## 11. Yayında neler kesinlikle görünmez?

- Örnek ilanlar (`isSample: true`): sayfa, bağlantı, sitemap ve yapılandırılmış veri üretilmez.
- Teyitsiz video başlıkları, taslak hizmet metinleri, fotoğrafsız öncesi/sonrası alanı, geçici galeri fotoğrafları.
- Geçici firma bilgisi, yasal metin, onaylanmamış site metinleri ve lisansı bilinmeyen görseller: bunlar varken yayın build'i hiç oluşmaz.

Kontrol: `npm run content:report` ve `npm run test:release`.
