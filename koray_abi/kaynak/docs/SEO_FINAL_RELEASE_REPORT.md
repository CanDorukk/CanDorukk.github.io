# SEO Final Release Raporu — Çok markalı kapsam, gerçek ilan, canlıya hazırlık

- Tarih: 2026-12-07
- Dal: `seo-phase-1b`
- Durum: **push, merge ve canlıya alma yapılmadı**, onay bekleniyor.
- Önceki raporlar: `docs/SEO_GEO_AUDIT.md`, `docs/SEO_PHASE_1A_REPORT.md`, `docs/SEO_PHASE_1B_REPORT.md`

## 1. Dallar, commit'ler ve yedekler

| Aşama | Commit / etiket |
| --- | --- |
| Canlıdaki sürüm | `38ac225`, etiket `pre-seo-v1`, dal `backup/pre-seo` (dokunulmadı) |
| Denetim raporu | `59caa42` |
| Faz 1A | `a0e0093`, `b478e74`, etiket `seo-faz-1a` |
| Faz 1B | `4ba8fbf` |
| İletişim formu (FormSubmit) | `6413331` |
| Final (bu çalışma) | Bu rapordaki commit'ler |

Yedekler `C:\Users\Can\Desktop\koray_abi_yedekler\` klasöründe:

| Klasör / dosya | İçerik |
| --- | --- |
| `kaynak_pre-seo-v1_*.zip`, `canli-build_pre-seo-v1_*.zip` | Faz öncesi kaynak ve canlı build |
| `musteri-orijinal-urun-gorselleri_2026-12-07\` | Müşterinin gönderdiği 9 orijinal fotoğraf, değiştirilmeden |
| `seo-faz-1a-ekran-goruntuleri\`, `seo-faz-1b-ekran-goruntuleri\` | Önceki fazların görüntüleri |
| `seo-final-ekran-goruntuleri\` | Bu çalışmanın görüntüleri |

**Git durumu:** başlangıçta tek izlenmeyen öğe `public/yeni-urun-gorselleri/` idi (müşteri fotoğrafları). Paralel bir değişiklik veya çakışma yoktu.

**Mail entegrasyonu:** FormSubmit (`6413331`) korundu, üzerine yazılmadı. Gizli anahtar, şifre veya API anahtarı yok. FormSubmit adresle çalışır ve e-posta adresi zaten sitede açık. Yalnızca KVKK bağlantısının altı çizildi (erişilebilirlik, aşağıda).

---

## 2. Müşteri teyidiyle güncellenen kapsam

### Konumlandırma

- **Önce:** "Kalmar makinelerine hizmet veren firma".
- **Şimdi:** "Mersin merkezli, Kalmar öncelikli, farklı markalarla da çalışan iş ve istif makineleri firması".
- **Temel faaliyetler:** satış, kiralama ve tamir; teknik servis, bakım, revizyon ve yedek parça korundu.
- **Coğrafya:** merkez Mersin; Türkiye geneli ve Kıbrıs'tan gelen talepler değerlendirilir; yurt dışı talepleri de değerlendirilir.
- **Kullanılmayan ifadeler:**
  - Kıbrıs'ta veya başka şehirde ofis, şube ya da atölye.
  - Belirli ülkelerde servis ağı.
  - "Yetkili servis / bayi", distribütör, üretici, garanti, 7/24.

### Güncellenen yerler

| Yer | Değişiklik |
| --- | --- |
| Ana sayfa hero | Üst satır "Kalmar ve Farklı Markalar · Satış · Kiralama · Servis". H1 "Kalmar ve iş makinelerinde satış, kiralama ve tamir" (iki dengeli satır, `text-balance`). Metin: Mersin merkezli, Türkiye geneli ve Kıbrıs |
| Ana sayfa "Hakkımızda" bandı | Mersin merkezli, Kalmar başta olmak üzere farklı markalar |
| Ana sayfa ilan bölümü | Başlık "Satılık makineler", gerçek ilan gösteriliyor. Arama kutusu ilan olduğu için kendiliğinden göründü (Demo 6 kuralı) |
| Kurumsal | Çok markalı tanım ve coğrafya paragrafı |
| Kalmar Makineleri | Mersin merkezli; ürünler bağlantısı; SISU açıklaması ve diğer markalar cümlesi. "Üreticisi değildir" notu korundu |
| 6 hizmet | "Kalmar başta olmak üzere farklı markalar". Teknik servise şehir dışı ve Kıbrıs talepleri cümlesi. Satış sayfası güncel ilanlara yönlendiriyor. Yedek parçada hidrolik pompa, silindir ve valf |
| 7 kategori | Paragraflar çok markalı hale getirildi. İngilizce terimler doğal biçimde eklendi: laden / empty container handler, container reach stacker, terminal tractor, dizel forklift |
| Footer | Metin "Mersin merkezli; Kalmar başta olmak üzere…". Telif notu "Kalmar ve diğer marka adları ilgili hak sahiplerinin tescilli markalarıdır" |
| Metadata | Ana sayfa description, kullanıcının önerdiği metin (142 karakter). Tüm açıklamalar ≤155 karakter |
| LocalBusiness ve Service | `areaServed`: City Mersin, Country Türkiye, Place Kıbrıs. `knowsAbout` genişletildi |
| llms.txt | Firma tanımı, faaliyetler, hizmet bölgesi, marka ilişkisi notu, satılık makine listesi |

### Ana sayfa başlığı

Ana sayfa başlığı korundu: **"Kalmar Satış, Kiralama ve Servis | Mersin – KG"**.

---

## 3. Anahtar kelime ve sayfa eşleşmesi (doldurma yok)

| Arama grubu | Hedef sayfa(lar) |
| --- | --- |
| KG İş ve İstif Makineleri, iş / istif makineleri | Ana sayfa, Kurumsal, footer |
| Kalmar, Kalmar makine, Kalmar Mersin / Türkiye / Kıbrıs | Ana sayfa title, Kalmar Makineleri, kategori H1'leri, llms.txt |
| Kalmar satış, satılık Kalmar, ikinci el Kalmar, satılık iş makineleri | Ürün sayfası, Makine Satışı, İkinci El kategorisi, Ürünler ("Satılık ve Kiralık İş Makineleri") |
| Kalmar kiralama, kiralık iş makineleri | Makine Kiralama, Ürünler başlığı |
| Kalmar tamir / teknik servis / bakım | Teknik Servis ve Tamir |
| Kalmar revizyon | Makine Revizyonu |
| Kalmar yedek parça | Yedek Parçalar |
| Reach stacker (satışı, kiralama, tamiri, revizyonu) | Reach Stacker kategorisi, ürün sayfası |
| Spreader tamiri, bakımı, revizyonu | Spreader Tamiri ve Revizyonu (artık menüde) |
| Liman makineleri, konteyner elleçleme ekipmanları | Ana sayfa kategori başlığı, Dolu ve Boş kategorileri, `knowsAbout` |
| Forklift satışı, kiralama, tamiri, bakımı, dizel forklift | Ağır Tonaj Forklift kategorisi (description ve title) |
| Laden / empty container handler, container reach stacker, terminal tractor | İlgili kategori paragraflarında bir kez |

### Bilerek kullanılmayan terimler

- Reach truck, akülü/elektrikli forklift, transpalet: müşteri bu makine tipleriyle çalıştığını doğrulamadı.
- Konecranes, Linde, Toyota ve diğer markalar: hiçbir yerde marka adıyla geçmiyor; teyit listesinde.
- Meta keywords, gizli metin, şehir veya marka için kopya sayfa: yok.

### Görünen markalar

Fotoğraf ve iş kaydıyla doğrulanan markalar Kalmar, SISU (Kalmar grubu) ve Hyster. Hyster yalnızca mevcut galeri fotoğrafının alt metninde geçiyor; hizmet metinlerinde marka adıyla vaat yok, metinler "farklı markalar" diyor.

---

## 4. Gerçek ilan: Kalmar DRS4531-S5

- **URL:** `/urunler/kalmar-drs4531-s5-reach-stacker/` (tek canonical)
- **Listelendiği kategoriler:** Reach Stacker (ana), Dolu Konteyner Makineleri, İkinci El Ekipmanlar.

### Fotoğraf analizi

| Dosya | Karar |
| --- | --- |
| 1 ve 7 | **Birebir aynı dosya** (aynı MD5). Bir kez kullanıldı → `…-reach-stacker-yan` |
| 2 | Spreader tarafından önden görünüm, aynı saha → `…-spreader-on-gorunum` |
| 3 | Çapraz görünüm; gövdede "SISU DRS4531-S5", bomda Kalmar logosu → `…-capraz-gorunum` |
| 5, 6 | Kabin; direksiyonda Kalmar logosu → `…-kumanda-kolu`, `…-operator-kabini` |
| 9 | Etiket, telefon ekran görüntüsü. Yalnızca etiket alanı kırpıldı, içerik değiştirilmedi → `…-teknik-etiket` |
| 4 | Arka görünüm, ama **farklı bir sahada** (sarı bina, gantry). Aynı makine olduğu kesinleşmediği için **yayında değil** |
| 8 | **Reysaş logolu ayrı bir Kalmar reach stacker.** Arkada Hyster forklift var. **Yayında değil**; taslak kayıt `kalmar-reach-stacker-taslak` (`published: false`, görsel yok, sitemap'te yok, sayfası üretilmiyor) |

Görsel işleme:
- Orijinaller yedek klasöründe. `public/yeni-urun-gorselleri/` yayın klasöründen kaldırıldı (ham dosyalar yayına çıkmasın diye); `test:release` bunu kontrol ediyor.
- Yayın kopyaları `public/images/urunler/*.jpg`. WebP varyantları (256–1920 px) mevcut sistemle üretiliyor.
- Alt metinler fotoğrafta görünenle sınırlı. Reysaş logosundan iş ortaklığı veya referans çıkarılmadı.

### Makineye ait doğrulanmış bilgiler (etiket)

| Bilgi | Değer | Kaynak |
| --- | --- | --- |
| Üretici | Kalmar ("Made in Finland") | Etiket |
| Model | DRS4531-S5 | Etiket ve gövde yazısı (eşleşiyor) |
| Seri no / yıl | 45419 / 2000 | Etiket |
| Makine ağırlığı | 69.500 kg | Etiket (katalogdaki 68.500 kg **kullanılmadı**) |
| Elektrik sistemi | 24 V | Etiket |
| Azami yük | 45.000 kg | Etiket |
| Durum / ilan | İkinci el, satılık, fiyat "Teklif alınız" | Kullanıcı |

### Modelin genel katalog bilgileri

Ayrı başlık altında, "bu makineye özel ölçüm değildir" notuyla verildi.

Kaynak: `liftfinder.com/newsimages/hinrichs/D3999-2.pdf`. D3408-1.pdf aynı belgenin kopyası. Metin yerelde `pdftotext` ile çıkarıldı.

| Değer | Yayında | Durum |
| --- | --- | --- |
| ContMaster, dizel, 1. sıra 45 t, 2. sıra 31 t | ✔ | PDF'te var |
| Kaldırma yüksekliği 14.900 mm, taşıma uzunluğu 11.700, genişlik 4.160, taşıma yüksekliği 4.490, dingil mesafesi 6.250 mm | ✔ | PDF'te var |
| Yakıt 700 l, hidrolik yağ 800 l (ana + fren) | ✔ | PDF'te var |
| 20 ve 40 ft konteyner | ✔ | PDF'teki 20' / 40' koridor ve spreader verisi |
| **3. sıra 15 t** | ✘ | PDF'te yok; yalnızca hitsrl.it sayfasının okunamayan bölümünde geçtiği bildirildi |
| **Cummins QSM11 motor seçeneği** | ✘ | PDF yalnızca Scania DI12 sürümü |
| Scania DI12 motor | ✘ | Bu makinenin motoru doğrulanmadı |

**Marka geçmişi:** kalmar.fi tarihçesine göre 1997'de Partek, Sisu Terminal Systems'i ve Kalmar Industries'in çoğunluk hissesini alıp iki şirketi birleştirdi. Gövdedeki SISU yazısı bu nedenle Kalmar ile çelişmiyor.

Bu yüzden paylaşım görseli kuralı güncellendi: SISU artık Kalmar grubu sayılıyor (`KALMAR_GROUP_BRANDS`); Hyster hâlâ "Kalmar" sayfalarında kullanılmıyor.

**Yazılmayanlar:** fiyat, çalışma saati (satır gizli), motor modeli ve gücü, şanzıman, bakım geçmişi, kondisyon, garanti, stok adedi.

### Ürün sayfası

Mevcut Demo 6 ürün şablonu kullanıldı. Eklenenler:
- "Makine hakkında" açıklaması.
- Katalog tablosu ve kaynak bağlantısı.
- "İlgili hizmetler" ve "Listelendiği kategoriler" çipleri.
- Teklif kutusunda **WhatsApp ile Sor**: mesajda ürün adı ve sayfa adresi otomatik yer alıyor.
- "Satış Teklifi Al" iletişim formunu ürün konusuyla açıyor.

Galeri düzeltmesi:
- 21:9 galeri mobilde çok basık kalıyor, küçük resimler fotoğrafın çoğunu örtüyordu. Bu şablon daha önce hiç gerçek ilanla kullanılmamıştı.
- **Masaüstü değişmedi.** Mobilde 4:3 oran ve 56 px küçük resim kullanılıyor.
- Kullanımdan kalkan `preload` → `loading="eager"` + `fetchPriority="high"`.

### Yapılandırılmış veri ve SEO

- **Product verisi:** name, description, model, `brand: Kalmar`, `productionDate: 2000`, `itemCondition: UsedCondition`, category, 6 görsel.
- **Offer, fiyat, puan ve yorum yok** (testle korunuyor). Bu nedenle Google'ın ürün zengin sonucuna uygun olmayabilir; sahte fiyatla uygun hale getirmedik.
- BreadcrumbList: Ana Sayfa > Ürünler ve Ekipmanlar > Reach Stacker > ürün.
- Title "Satılık Kalmar DRS4531-S5 45 Ton Reach Stacker | KG İş ve İstif Makineleri".
- Description önerilen metin (137 karakter).
- Paylaşım görseli: yandan görünüm. Sitemap ve llms.txt'te var.

### Katalog davranışı

- **Ürün birden çok kategoride:** `extraCategorySlugs` eklendi. Ürün listede, aramada ve kategori sayısında çıkıyor; detay URL'si tek.
- **Boş durum:** genel "hiç ilan yok" metni kaldırıldı. Boş kategorilerde "Bu kategoride şu anda yayında ilan bulunmuyor…" ve iletişim bağlantısı çıkıyor.
- **Kiralık ilan:** yok. Kiralama sayfası bunu açıkça söylüyor; llms.txt'teki not veriye bağlı.
- **Satılan makine:** `sale: "sold"` → "Satıldı" etiketi. Yayından kaldırmak için `published: false`. Taslak kayıtlar sitemap'e girmez.

---

## 5. Menü ve iç bağlantılar (Faz 1B önerisi uygulandı)

- **Spreader Tamiri ve Revizyonu:**
  - Sidebar ve mobil menüde Hizmetler alt listesinin 6. maddesi.
  - Footer'daki "Hizmetler" listesi.
  - Ana sayfa video bölümünün yanındaki hizmet listesi (bir satır uzadı).
- **Kalmar Makineleri:**
  - Footer'daki "Hızlı Bağlantılar".
  - Ürünler sayfası açıklaması.
  - Reach Stacker kategorisi.
  - Sidebar'a eklenmedi; sidebar yapısı aynı.
- **Ürün sayfasına bağlantı verenler:**
  - Ana sayfa "Satılık makineler".
  - Ürünler, Reach Stacker, Dolu Konteyner ve İkinci El listeleri.
  - Arama.
  - llms.txt ve sitemap.
- **Ürün sayfasından çıkan bağlantılar:** kategoriler ve ilgili hizmetler.
- **Bağlantısız sayfa:** yok. Kırık bağlantı testi 23 sayfanın tamamında geçti.

---

## 6. Testler

| Test | Sonuç |
| --- | --- |
| Lint / typecheck / format | Temiz |
| Birim testleri | **49 / 49**. Yeni: etiket değerleri, taslak ilan, SISU/Hyster paylaşım kuralı |
| E2E (Playwright) | **31 / 31** |
| E2E kapsamı | Ürün sayfası, Product verisinde fiyat/offer/puan olmaması, galeri, WhatsApp mesajındaki ürün adı, teklif formu konusu, çok kategoride listeleme, boş kategori mesajı, menü ve footer bağlantıları, `areaServed`, FormSubmit gönderimi ve yedek yöntemi |
| Taşma, tek H1, alt metin, konsol hatası | 23 sayfa × 320 / 375 / 390 / 768 / 1024 / 1440 / 1920 px, geçti |
| Kırık bağlantı | 0 |
| Canonical / sitemap / robots | Her sayfa kendine işaret ediyor. Sitemap'te 23 URL (+1 ürün); taslak ve örnek ilan yok; `lastmod` yok; robots yayında açık |
| Yayın build'i + `test:release` | Geçti |
| `test:release` yeni kontrolleri | Ürün sayfası ve Product verisinde fiyat yok; taslak yayında değil; ham fotoğraf klasörü yayında değil; boş kategori mesajı var; Spreader ve Kalmar'a footer bağlantısı var; "yetkili servis/bayi, garanti, stokta, yedek makine, bakım dahil" hiçbir sayfada yok |
| GitHub Pages build'i (`build:pages`) | Başarılı (push edilmedi) |
| Mail entegrasyonu | FormSubmit isteği, başarı mesajı, hata ve zaman aşımı (30 sn) durumunda form verilerini koruyan Türkçe hata mesajı (mailto yedeği 2026-12-09’da kaldırıldı) ve CSP `connect-src formsubmit.co` testlerde doğrulandı |

### Lighthouse (yerel, yayın build'i)

**Mobil:**

| Sayfa | Canlı (`pre-seo-v1`) | Faz 1A | Faz 1B | Final |
| --- | --- | --- | --- | --- |
| Ana sayfa | 87 | 96 | 98 | **98** (TBT 30 ms, 739 KB; ilan bölümü eklendi) |
| Ürünler | — | 100 | 100 | 100 |
| Kategori | — | 99 | 100 | 100 |
| Revizyon | — | 97 | 100 | 100 |
| Galeri | — | 99 | 100 | 100 |
| İletişim | — | 100 | 100 | **100** (önce 96 ölçüldü, aşağıya bakın) |
| Ürün sayfası | — | — | — | **99** (LCP 2,0 s) |

- **Masaüstü:** tüm sayfalarda performans, erişilebilirlik, en iyi uygulamalar ve SEO 100.
- **İletişim sayfası:** form commit'iyle uzayan KVKK onay metnindeki bağlantı yalnızca renkle ayrılıyordu ("link-in-text-block"). Altı çizildi, puan 100'e döndü.

---

## 7. Tasarım karşılaştırması (Faz 1B → Final, yayın build'i)

- 23 sayfa × 390 / 768 / 1440 px.
- Arşiv: `koray_abi_yedekler\seo-final-ekran-goruntuleri\`. Klasörde `final/`, `diff_faz1b_final/` ve yakın görünümler (`f_*.png`) var.

| Sayfa | Fark | Neden |
| --- | --- | --- |
| Tüm sayfalar | +15–50 px | Footer: Hizmetler'de Spreader, Hızlı Bağlantılar'da Kalmar Makineleri, yeni footer ve telif metni |
| Galeri, revizyon, kiralama, spreader, çerez | %0,3–3 | Yalnızca footer |
| KVKK, gizlilik, iletişim | Uzadı | Form commit'indeki (`6413331`) yasal metin ve onay kutusu; bu çalışmada değişmedi |
| Ana sayfa | 1440: 2574 → 2895 px | Hero metni, arama kutusu (ilan olduğu için Demo 6 kuralıyla göründü), video yanındaki listede Spreader, "Satılık makineler" bölümü |
| Kategoriler / Ürünler | Uzadı | Çok markalı paragraf, ürün satırı, filtreler (ilan olan sayfalarda), boş kategori mesajı |
| Ürün sayfası | Yeni | Mevcut ürün şablonu; yalnızca mobil galeri oranı değişti |

- **Değişmeyenler:** renk, font, logo, sidebar yapısı, header, footer stili, kartlar, ana sayfa bölüm sırası.
- **Hero H1:** yeni metin 1440 px'te tek kelimelik ikinci satır bırakıyordu. `text-balance` ile iki dengeli satır yapıldı.

---

## 8. Müşteriden hâlâ teyit gereken bilgiler

| # | Konu | Neden |
| --- | --- | --- |
| 1 | **Arka görünüm fotoğrafı (4)** | Farklı sahada çekilmiş; DRS4531-S5 ile aynı makine mi? Aynıysa galeriye eklenir |
| 2 | **Seri no 45419 etiketi sahadaki makineye mi ait?** | Model eşleşiyor, seri numarası fotoğraftan eşleştirilemiyor |
| 3 | **DRS4531-S5'in motoru, çalışma saati, genel durumu, bulunduğu yer** | Sitede "iletişime geçin" deniyor; bilgi gelirse eklenir |
| 4 | **Reysaş logolu Kalmar (8)** | Ayrı satılık makine mi? Model, yıl, kapasite? Reysaş logosunun yayın izni? |
| 5 | **Arkadaki Hyster forklift** | Satılık mı? Şu an ilan yok |
| 6 | **Diğer markalar** (SISU ve Hyster dışında; Konecranes, Linde, Toyota, STILL, Clark, Mitsubishi, Komatsu, Terex, Fantuzzi, TCM, Yale, Doosan, Hangcha, HELI, CVS Ferrari) | Hangileriyle fiilen çalışılıyor? Teyit edilirse metinlerde "örneğin …" olarak geçer |
| 7 | **Diğer makine tipleri** (reach truck, akülü/elektrikli forklift, transpalet) | Çalışılıyorsa ilgili sayfalara eklenir; ayrı kategori ancak stok olursa |
| 8 | **Yedek parça grupları** (teker, lastik, jant, marş/şarj dinamosu, devirdaim, far, sensör, kontrol ünitesi, fren, filtre, aks/diferansiyel, twistlock, revizyon kitleri) | Rakip listesi; müşterinin satıp satmadığı teyit edilmedi. Şu an yalnızca hidrolik, motor/şanzıman, elektrik, spreader yazıyor |
| 9 | **Motor, şanzıman, hidrolik ve elektrik tamirinin kesin kapsamı** | Mevcut madde metinleri korundu; ayrıntılı vaat eklenmedi |
| 10 | **Yurt dışı hizmet biçimi** | Satış ihracatı mı, servis ekibi gönderimi mi? Şu an yalnızca "değerlendirilir" yazıyor |
| 11 | **Faz 1B listesinden açık kalanlar** | Atölye, ekspertiz raporu, kiralama modeli (kendi filosu mu), parça gönderimi, revizyon adımları (kendi bünyesinde mi), spreader yapısal onarım kapsamı |
| 12 | **FormSubmit aktivasyonu** | Canlıdan sonra Koray Bey'in gelen kutusundaki aktivasyon mailini onaylaması gerekiyor |

---

## 9. Canlıya geçiş adımları (onay sonrası)

1. **Onay:** kullanıcı "canlıya çek" der.
2. **GitHub Pages önizlemesi:**
   - `npm run build:pages`.
   - `out` klasörü ghpages klonundaki `koray_abi/`'ye, `git archive HEAD` çıktısı `koray_abi/kaynak/`'a kopyalanır.
   - Commit ve push edilir. Önizleme kontrol edilir.
3. **Canlı paket:**
   - `NEXT_PUBLIC_SITE_URL=https://kgisveistif.tr npm run build:release` ve `npm run test:release`.
   - `out/` içeriği ileri eğik çizgili yollarla ZIP'lenir (cPanel uyumlu).
   - Dosya adı `kgisveistif-canli_<tarih>.zip`.
4. **Yükleme (kullanıcı):** cPanel → `public_html`. Önce mevcut dosyalar yedeklenir, sonra ZIP açılır. `.htaccess` dahildir.
5. **Yükleme sonrası kontrol:**
   - Ana sayfa, ürün sayfası, `/sitemap.xml`, `/llms.txt`, `/robots.txt`.
   - HTTPS ve güvenlik başlıkları (CSP formsubmit.co'ya izin veriyor).
6. **Form:**
   - Formdan bir deneme gönderimi yapılır.
   - Koray Bey FormSubmit aktivasyon mailini onaylar (spam klasörüne de bakmalı).
   - İkinci deneme mail kutusuna düşmeli.
7. **IndexNow:** `npm run indexnow -- --gonder` yalnızca canlı yükleme doğrulandıktan sonra çalıştırılır.
8. **Search Console:**
   - Yeni ürün sayfası ve değişen ana sayfa için URL denetimi isteğe bağlıdır.
   - Sitemap zaten gönderili; Search Console ve Bing kayıtları yeniden yapılmaz.
9. **Hız ölçümü:** pagespeed.web.dev ile alınır.

`llms.txt` ve yapılandırılmış verinin yapay zekâ araçlarında veya Google'da görünürlük garantisi vermediği unutulmamalı. Arama sonucu snippet'ini de Google belirler.

## 10. Geri dönüş planı

| Durum | Yapılacak |
| --- | --- |
| Canlıda sorun | cPanel'de yüklemeden önce alınan `public_html` yedeği geri yüklenir; ya da `koray_abi_yedekler\canli-build_pre-seo-v1_*.zip` (Faz öncesi canlı) açılır |
| Belirli bir aşamaya dönmek | Kaynak etiketleri hazır: `pre-seo-v1`, `seo-faz-1a`; Faz 1B `4ba8fbf`, form `6413331`. İlgili commit'ten `build:release` alınır |
| İlan kaldırılmalı | `src/data/products.ts` → `published: false` (veya satıldıysa `sale: "sold"`), yayın build'i, yükleme |
| Form sorunu | FormSubmit çalışmazsa (ör. form aktive edilmemiş: HTTP 200 + `success:"false"`, yanıt ~70 sn) form Türkçe hata mesajı gösterir, veriler korunur; e-posta uygulaması açılmaz. WhatsApp ve telefon etkilenmez |
