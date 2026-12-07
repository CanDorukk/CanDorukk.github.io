# SEO Faz 1B Raporu — İçerik genişletme, iç bağlantılar, Spreader ve Kalmar sayfaları

- Tarih: 2026-12-07
- Durum: **push, merge ve canlıya alma yapılmadı**, onay bekleniyor.
- Önceki raporlar: `docs/SEO_GEO_AUDIT.md`, `docs/SEO_PHASE_1A_REPORT.md`

## Dallar ve commit'ler

| Aşama | Dal | Commit / etiket |
| --- | --- | --- |
| Canlıdaki sürüm (yedek) | `backup/pre-seo`, `demo-6` | `38ac225`, etiket `pre-seo-v1` |
| Faz 1A | `seo-optimization` | `a0e0093` + son kontroller `b478e74`, etiket `seo-faz-1a` |
| Faz 1B | `seo-phase-1b` (`seo-optimization` üzerinden) | Bu rapordaki commit |

Yedek ZIP'ler `C:\Users\Can\Desktop\koray_abi_yedekler\` klasöründe, dokunulmadı.

---

## 1. Faz 1A son kontroller (`b478e74`)

- **Ana sayfa title:** "Kalmar Satış, Kiralama ve Servis | Mersin – KG". Şablon eklenmez; description'da teknik servis, tamir, revizyon, yedek parça, satış ve kiralama korunuyor.
- **SISU / Hyster kontrolü:**
  - Alt metinler doğru: "SISU marka reach stacker", "Hyster marka ağır tonaj forklift".
  - "Kalmar" denen iki fotoğrafta (spreader söküm-montaj ve teknik çalışma) makinenin üzerinde Kalmar logosu görünüyor, gözle doğrulandı.
  - Bulunan sorun: "Kalmar Reach Stacker" sayfasının paylaşım görseli SISU, "Kalmar Ağır Tonaj Forkliftler" sayfasınınki Hyster fotoğrafıydı.
  - Çözüm:
    - Fotoğraflara logodan doğrulanan marka bilgisi (`brand`) eklendi.
    - `shareImage()` yalnızca müşteri fotoğrafı ve Kalmar veya markasız iş fotoğrafını paylaşım ve JSON-LD görseli yapar. Stok, SISU ve Hyster görsellerde `og.png` kullanılır.
    - Kalmar Reach Stacker paylaşım görseli Kalmar logolu saha fotoğrafı oldu.
    - Birim testi: `tests/share-images.test.ts`.
- **Kiralama açıklaması:** "bakım dahil" ve "arıza durumunda yedek makine" vaatleri çıkarıldı.

---

## 2. Faz 1B'de yapılanlar

### 2.1 Hizmet "kapsam" metinleri yayında (5 hizmet)

- **Önce:** `bodyIsDraft: true` nedeniyle yayında gizliydi.
- **Sonra:** temizlenip genişletilerek açıldı. Demo 6'nın mevcut "Hizmet kapsamı" bölümü kullanılıyor; yeni tasarım yok.

| Hizmet | Temizlenen doğrulanmamış ifade | Eklenen içerik | Kelime (önce → sonra) |
| --- | --- | --- | --- |
| Teknik Servis ve Tamir | — | Hangi makineler, arıza tespiti, servis kapsamı (motor, şanzıman, hidrolik, elektrik), bakım planlaması, teklif süreci, talepte istenen bilgiler | 118 → 279 |
| Makine Revizyonu | "Ek ihtiyaçlar onayınız alınmadan işleme alınmaz" (süreç taahhüdü) → "sizinle paylaşılarak planlanır" | Revizyon tanımı, kapsam, çalışma sırası, süre ve maliyetin neye bağlı olduğu (rakam yok) | 108 → 266 |
| Makine Satışı | "Satıştaki makineler katalogda yer alır" (ilan yok); madde "Nakliye ve sahada devreye alma desteği" → "Nakliye ve teslim koşullarının teklif aşamasında planlanması" | Makine seçimi kriterleri, **"Şu anda sitede yayında satılık makine ilanı bulunmuyor"**, satış öncesi kontroller | 64 → 170 |
| Makine Kiralama | "Kiralık makineler katalogda listelenir"; maddeler "Bakım dahil uzun vadeli kiralama" → "Sürekli operasyonlar için uzun vadeli kiralama", "Yedek Makine: arıza durumunda geçici makine" → "Makine Seçimi" | Değerlendirme kriterleri, **"yayında kiralık makine ilanı bulunmuyor"**, sorumlulukların teklifte netleşmesi | 63 → 160 |
| Yedek Parçalar | — | Parça grupları, orijinal ve muadil değerlendirmesi, talepte istenen bilgiler | 61 → 161 |

### 2.2 Kategori açıklamaları (7 kategori)

- H1'in altına 2–3 paragraf eklendi: makine tipinin genel tanımı, kullanım alanı, firmanın sitede zaten yazan hizmetleri.
- **"İlgili hizmetler" çipleri:** ana sayfa hero'sundaki kategori çipleriyle aynı stil. Küçük üst etiket, ana sayfadaki "Öne çıkan hizmet" etiketiyle aynı stilde.
- Faz 1A'da "ilan yok" kutusuna eklenen kısa cümle kaldırıldı; açıklama artık bu işi görüyor, kutu ortak metne döndü.
- Kelime sayısı ~48'den 119–169'a çıktı.
- **İkinci el:** kısa metin "Kontrolden geçmiş ikinci el ve revizyonlu makineler" stok izlenimi veriyordu, "İkinci el ve revizyonlu makine talepleri" oldu. Ana sayfada değişiklik yok; bu metin ana sayfada gösterilmiyor (piksel farkı %0).

### 2.3 İç bağlantılar

- Paragraf içi bağlantılar için `[metin](/yol/)` biçimi eklendi (`src/components/ui/RichText.tsx`). Bağlantı rengi sitenin mevcut sarı bağlantı stili.
- **Kategori → hizmet:** açıklama içi bağlantılar ve "İlgili hizmetler" çipleri.
- **Hizmet → kategori:** "Hizmet verilen makineler" çipleri (`LinkChips`, hero çip stili) ve metin içi bağlantılar.
- **Hizmet ↔ hizmet:** teknik servis, revizyon, yedek parça ve spreader birbirine metin içinden bağlanıyor. Mevcut "Diğer hizmetler" listesi Spreader'ı da içeriyor.
- **Reach stacker → Spreader ve Kalmar sayfası; Kalmar sayfası → 7 kategori ve 6 hizmet.**

### 2.4 Spreader Tamiri ve Revizyonu — `/hizmetler/spreader-tamiri/`

- Mevcut hizmet şablonu kullanıldı: başlık, giriş, numaralı maddeler, Hizmet kapsamı, Hizmet verilen makineler, fotoğraflar, Diğer hizmetler.
- Fotoğraflar müşterinin Kalmar reach stacker spreader çalışması (logo görünüyor).
- **Menüde yok:** `unlisted: true`. Sidebar, mobil menü, footer ve ana sayfa listelerinde gösterilmiyor. Testle doğrulanıyor.
- **Bağlantı verilen yerler:** teknik servis, revizyon ve yedek parça metinleri, reach stacker / dolu / boş kategori çipleri, Kalmar sayfası, "Diğer hizmetler", iletişim formundaki hizmet listesi.
- Title "Kalmar Spreader Tamiri ve Revizyonu | KG …", Service + BreadcrumbList JSON-LD, sitemap ve llms.txt.

### 2.5 Kalmar Makineleri bilgi sayfası — `/kalmar-makineleri/`

- **Şablon:** kurumsal sayfa (görsel, paragraflar, sağdaki kutu). Kutu, kurumsal sayfadaki "değerler" kutusunun aynı stiliyle 7 kategoriye bağlanıyor.
- **İçerik:**
  - Kalmar'ın genel tanımı: liman ve terminal elleçleme makinesi üreten uluslararası marka, bilinen makine grupları.
  - Bakımın önemi.
  - KG'nin verdiği hizmetler.
  - **"KG İş ve İstif Makineleri, Kalmar makinelerinin üreticisi değildir. Kalmar adı bu sitede, hizmet verilen makinelerin markasını belirtmek için kullanılır."**
  - Sayfada "yetkili", "bayi", "distribütör", "temsilci" kelimeleri yok; testle korunuyor.
- **JSON-LD:** WebPage, `about: Brand "Kalmar"`, yayıncı firma. `brand` ve `manufacturer` kullanılmadı, yani firma ile marka arasında ilişki kurulmuyor. Ayrıca BreadcrumbList.
- Menüde yok; reach stacker kategorisinden ve llms.txt'ten bağlantılı.

### 2.6 Metadata, sitemap, llms.txt

- Sitemap 20'den 22 URL'ye çıktı (`/kalmar-makineleri/`, `/hizmetler/spreader-tamiri/`).
- Canonical: yeni sayfalar kendine işaret ediyor (`pageMetadata`).
- llms.txt: Spreader hizmetler listesinde, Kalmar sayfası "üreticisi değildir" notuyla.
- `organizationLd` hizmet kataloğuna Spreader eklendi (otomatik).
- Uzunluklar:
  - Title (firma adı dahil): ana sayfa 46, diğerleri 55–69.
  - Description: hepsi ≤155 (teknik servis 161 → 152, Kalmar 150).

### 2.7 Anahtar kelime yaklaşımı (doldurma yok)

| Arama | Nerede doğal olarak karşılanıyor |
| --- | --- |
| Kalmar | Kalmar Makineleri sayfası (H1, title), tüm kategori H1'leri |
| Kalmar Mersin | Ana sayfa title ("… \| Mersin"), hizmet ve kategori metinlerinde bir kez "Mersin'de / Mersin'den" |
| Kalmar teknik servis / tamiri | Teknik servis title ve metni, reach stacker kategorisi |
| Kalmar satış / kiralama | Ana sayfa title, satış ve kiralama sayfaları (stok olmadığı açıkça yazıyor) |
| Reach stacker | Kategori sayfası (tanım + hizmetler), hizmet metinlerinde bağlantılı |
| Spreader | Spreader sayfası, teknik servis, revizyon, reach stacker metinleri, galeri |

Her sayfada anahtar ifade başlıkta bir kez, metinde 1–2 kez ve bağlam içinde geçiyor. Gizli metin, şehir kopyası sayfası veya anahtar kelime listesi yok.

---

## 3. Tasarım koruma ve görsel karşılaştırma (Faz 1A → Faz 1B)

- 22 sayfa × 390 / 768 / 1440 px ekran görüntüsü alındı.
- Arşiv: `C:\Users\Can\Desktop\koray_abi_yedekler\seo-faz-1b-ekran-goruntuleri\`. Klasörde `faz1a/`, `faz1b/`, `diff_faz1a_faz1b/` ve yakın görünümler var: `v_kat1440.png`, `v_kat390.png`, `v_svc1440.png`, `v_spr1440.png`, `v_kalmar1440.png`, `v_kalmar390.png`.

| Sayfa | Fark | Not |
| --- | --- | --- |
| **Ana sayfa** (3 genişlik) | **%0,00** | Bölüm sırası, kartlar, menü, footer birebir aynı |
| Kurumsal, Ürünler, Galeri, İletişim, KVKK, Gizlilik, Çerez | **%0,00** | Değişmedi |
| 5 hizmet sayfası | Sayfa uzadı (1440: +384–596 px) | Yeni bölümler: "Hizmet kapsamı" (Demo 6'da tasarlanmış mevcut bölüm) ve "Hizmet verilen makineler" (mevcut SubTitle + hero çip stili) |
| 7 kategori sayfası | Sayfa uzadı (1440: +75–168 px, 390: +418–712 px) | H1 altında paragraf + çipler; sekmeler, kutu ve footer aynı |
| 2 yeni sayfa | — | Mevcut hizmet ve kurumsal şablonları |

Renk, font, sidebar, mobil menü, kart, header, footer, logo ve URL'lerde değişiklik yok. Yeni menü bağlantısı eklenmedi.

---

## 4. Testler

| Test | Sonuç |
| --- | --- |
| Lint / typecheck / format | Temiz |
| Birim (`npm test`) | 45 / 45 (+2: paylaşım görseli marka doğruluğu) |
| E2E (`npx playwright test`) | 29 / 29 (+3 Faz 1B testi) |
| Kırık bağlantı (e2e, 22 sayfadaki tüm href/src) | 0 |
| Taşma, tek H1, alt metin, konsol hatası (e2e, 22 sayfa × 320 / 375 / 390 / 768 / 1024 / 1440 / 1920 px) | Geçti |
| Yayın build'i + `test:release` | Geçti. Yeni kontroller: hizmet kapsamı yayında; Spreader ve Kalmar sayfaları var; ana sayfada bu iki sayfaya bağlantı yok; hiçbir sayfada "yetkili servis/bayi, garanti, stokta, yedek makine, bakım dahil" yok |

**Lighthouse** (yerel, mobil):

| Sayfa | Puan (1A → 1B) | TBT (1A → 1B) |
| --- | --- | --- |
| Ana sayfa | 96 → 98 | 150 → 30 ms |
| Kategori | 99 → 100 | — |
| Revizyon | 97 → 100 | — |
| Galeri | 99 → 100 | — |
| İletişim | 100 → 100 | — |

- Masaüstü tüm sayfalar 100; SEO ve erişilebilirlik 100.
- Kategori ve hizmet sayfalarında aktarım boyutu +0–20 KB (metin).

---

## 5. Menü yerleşimi önerisi (onay bekliyor; uygulanmadı)

| Sayfa | Önerilen yer | Etkisi |
| --- | --- | --- |
| Spreader Tamiri ve Revizyonu | Sidebar ve mobil menü "Hizmetler" alt listesinde Makine Revizyonu'ndan sonra; footer "Hizmetler" listesi | Alt liste ve footer bir satır uzar. **Not:** ana sayfa video bölümünün yanındaki hizmet listesi de öne çıkmayan hizmetleri gösterdiği için orada da bir satır belirir |
| Kalmar Makineleri | Sidebar'da "Kurumsal"ın altında ayrı satır (veya Kurumsal'ın alt bağlantısı); footer "Hızlı Bağlantılar" | Sidebar bir satır uzar |

Onay gelince yapılacak iş:
- Spreader'da `unlisted` işaretini kaldırmak.
- Kalmar için navigasyon ve footer'a bir bağlantı eklemek.
- Testlerdeki "menüde yok" kontrolünü güncellemek.

---

## 6. Müşteriden teyit gerektiren bilgiler

Metinler sitede zaten yer alan hizmet kapsamından yazıldı; aşağıdakiler gerçekte doğrulanmadı.

| # | Konu | Sitede nasıl geçiyor | Neden teyit |
| --- | --- | --- | --- |
| 1 | Hizmet bölgesi | Yalnızca "Mersin" (adres) | Mersin dışına (Adana, Hatay, İskenderun vb.) gidiliyorsa eklenebilir; şimdilik eklenmedi |
| 2 | Atölye | "sahada veya atölyede" (mevcut metin) | Müşteri kabul edilen bir atölye var mı? Google İşletme Profili adres gösterimi için de gerekli |
| 3 | Terminal traktörü ve asansörlü istifleyici servisi | Kategori metinlerinde servis ve parça desteği | Bu makine tiplerinde gerçekten çalışılıyor mu? |
| 4 | Ekspertiz | "Satış öncesi durum kontrolü ve raporlama" (mevcut madde) | Yazılı rapor veriliyor mu? |
| 5 | Kiralama modeli | Kısa ve uzun dönem, "talebe göre değerlendirilir" | Kendi filosu mu, aracılık mı? |
| 6 | Yedek parça | "Orijinal ve muadil", "sahaya veya atölyeye gönderim" (mevcut maddeler) | Tedarik ve gönderim gerçekten yapılıyor mu? |
| 7 | Revizyon adımları | Kumlama, boya, kabin yenileme, kaynak (mevcut maddeler) | Kendi bünyesinde mi, iş ortağıyla mı? |
| 8 | Spreader işleri | Arıza tespiti, hidrolik ve elektrik, söküm-montaj, revizyon (kaynak, yapısal onarım) | Fotoğraflar söküm-montajı gösteriyor; revizyon ve yapısal onarım kapsamı teyit edilmeli |
| 9 | Video konuları | Videolarda başlık gizli | Spreader videosu varsa Spreader sayfasına ve VideoObject'e eklenebilir |
| 10 | Menü yerleşimi | §5 | Onay |
| 11 | Fotoğraf | 5 kategori ve 3 hizmet stok görsel | Kalmar makine fotoğrafları gelirse değiştirilir |

---

## 7. Faz 1A + 1B birleşik özet

| Alan | Canlıdaki sürüm (`pre-seo-v1`) | Faz 1A + 1B |
| --- | --- | --- |
| Sayfa sayısı (sitemap) | 20 | 22 (+Spreader, +Kalmar) |
| Ana sayfa title / description | 87 / 175 karakter | "Kalmar Satış, Kiralama ve Servis \| Mersin – KG" (46) / 137 |
| Kategori sayfaları | ~48 kelime, birbirinin kopyası | 119–169 kelime, özgün tanım + ilgili hizmetler; H1'de "Kalmar" |
| Hizmet sayfaları | 61–118 kelime, kapsam gizli | 160–279 kelime, kapsam açık, doğrulanmamış vaatler temiz |
| İç bağlantı | Menü, footer, "Diğer hizmetler" | + metin içi bağlantılar, kategori ↔ hizmet çipleri |
| JSON-LD | LocalBusiness, Service, Breadcrumb | + `areaServed` Mersin, `knowsAbout`, marka doğru görseller, Kalmar WebPage (`about` Brand) |
| Paylaşım görselleri | SISU, Hyster ve stok görseller "Kalmar" sayfalarında | Yalnızca Kalmar / markasız gerçek fotoğraf, değilse `og.png` |
| llms.txt | Temel özet | + firma bölümü, marka ilişkisi notu, Spreader ve Kalmar sayfaları |
| Sitemap | Build zamanı `lastmod` | `lastmod` yok |
| IndexNow | Yok | Anahtar dosyası + `npm run indexnow` (canlıdan sonra elle) |
| Mobil Lighthouse (ana sayfa) | 87, 882 KB | 98, 718 KB |
| Tasarım | Demo 6 | Demo 6 (ana sayfa piksel farkı %0) |

---

## 8. Onay sonrası adımlar (henüz yapılmadı)

1. Menü yerleşimi kararı (§5).
2. `seo-phase-1b` dalı `demo-6`'ya birleştirilir.
3. GitHub Pages önizlemesi güncellenir.
4. "Canlıya çek" denince yayın build'i ve ZIP hazırlanır.
5. Yüklemeden sonra:
   - `npm run indexnow -- --gonder` çalıştırılır.
   - Search Console'da yeni iki URL için URL denetimi yapılır (sitemap zaten gönderildi; yeni URL'ler sitemap'te).
   - pagespeed.web.dev ile ölçüm alınır.
