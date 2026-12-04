# Yayına Alma

Site tamamen statiktir: `out/` klasörü yalnızca HTML, CSS, JS, görsel, video ve metin dosyalarından oluşur. Sunucuda **Node.js, PHP, veritabanı, Docker veya özel yazılım gerekmez**. Statik dosya sunabilen her hosting yeterlidir. Standart cPanel paylaşımlı hosting için aşağıdaki adımlar yeterlidir.

İçerik değiştirme: [CONTENT_GUIDE.md](CONTENT_GUIDE.md) · Müşteriden alınacak bilgiler: [CLIENT_REQUIREMENTS.md](CLIENT_REQUIREMENTS.md)

## 1. Build alma (kendi bilgisayarınızda)

1. Node.js ≥ 22.12 kurulu olmalı. Proje klasöründe bir kez: `npm ci`
2. `.env.local` dosyasına gerçek alan adını yazın:
   ```
   NEXT_PUBLIC_SITE_URL=https://www.alanadiniz.com.tr
   ```
   (`https://` ile, sonunda `/` olmadan; `www` kullanılacaksa dahil)
3. `npm run content:report` → "Zorunlu eksikler" listesi `- yok` olmalı.
4. `npm run build:release` → `out/` klasörü oluşur.
   - Zorunlu içerik eksikse veya alan adı geçersizse build durur ve nedenini yazar. Korumaları atlamayın; eksik bilgiyi tamamlayın.
   - `npm run build` yalnızca önizleme içindir: arama motorlarına kapalıdır (noindex) ve örnek içerik gösterir. **Canlıya yüklemeyin.**
5. İsteğe bağlı kontrol: `npm run start` ile `out/` klasörünü http://localhost:3000 adresinde açıp gezin.

Windows ve Linux/macOS'ta aynı komutlar kullanılır (bkz. §8).

## 2. cPanel'e yükleme

1. cPanel → **Dosya Yöneticisi** → `public_html` (ek alan adıysa o alan adının klasörü).
2. Sağ üstte **Ayarlar → Gizli dosyaları göster (dotfiles)** seçeneğini açın.
3. Mevcut dosyaları yedekleyin (seç → Sıkıştır → indir), ardından silin. `cgi-bin` ve `.well-known` klasörlerine dokunmayın.
4. Bilgisayarınızda `out/` klasörünün **içindekileri** seçip ZIP yapın (klasörün kendisini değil; ZIP'in kökünde `index.html` ve `.htaccess` olmalı).
5. ZIP'i `public_html` içine yükleyin → sağ tık → **Extract** → ZIP dosyasını silin.
6. `.htaccess` dosyasının `public_html` içinde olduğunu kontrol edin.

Notlar:

- Site **alan adının köküne** kurulmalıdır (`alanadiniz.com.tr/`). Alt klasöre (`alanadiniz.com.tr/site/`) kurulum desteklenmez; tüm bağlantılar kökten başlar.
- cPanel'deki "Setup Node.js App", PHP sürümü ve veritabanı ayarları gerekmez.
- Dosya izinleri yükleme sonrası varsayılan değerlerdir (klasör 755, dosya 644).
- FTP ile yüklenecekse klasör yapısı aynen korunmalı, aktarım modu "binary/otomatik" olmalıdır. Bazı dosya adlarında `$` karakteri bulunur (ör. `__next.hizmetler.$d$slug.__PAGE__.txt`); bu dosyalar da yüklenmelidir.

### Plesk

- Linux/Apache: aynı adımlar, kök klasör `httpdocs`.
- Windows/IIS: `.htaccess` çalışmaz. `hosting/web.config` dosyasını `out/` içine kopyalayıp birlikte yükleyin. HTTPS yönlendirmesi: Hosting Ayarları → "HTTP'den HTTPS'e kalıcı 301 yönlendirme".

## 3. Yükleme sonrası kontrol

- [ ] `https://alanadiniz/` açılıyor; menüdeki tüm sayfalar çalışıyor.
- [ ] Bir alt sayfa doğrudan açılıp yenileniyor (ör. `/urunler/`, `/hizmetler/revizyon/`).
- [ ] Sonunda `/` olmayan adres (`/urunler`) `/urunler/` adresine yönleniyor.
- [ ] Olmayan bir adres (`/deneme-404/`) tasarımlı "Sayfa bulunamadı" sayfasını gösteriyor.
- [ ] `/robots.txt` içinde `Allow: /` ve `Sitemap: https://alanadiniz/sitemap.xml` var.
- [ ] Sayfa kaynağında `noindex` yok (Ctrl+U → "noindex" arayın; yalnızca 404 sayfasında olabilir).
- [ ] Telefon, e-posta (ve varsa WhatsApp) bağlantıları doğru numaraya/adrese gidiyor.
- [ ] Bir video oynatılıyor.

Sorun giderme:

- **500 Internal Server Error:** Sunucu `.htaccess` içindeki bir satırı desteklemiyor olabilir. Sırayla `<IfModule mod_headers.c>` bloğunun ve `AddType` satırlarının başına `#` koyup deneyin, hosting firmasına hangi modülün kapalı olduğunu sorun.
- **Değişiklik görünmüyor:** Tarayıcı önbelleği; Ctrl+F5. HTML dosyaları her seferinde yeniden doğrulanacak şekilde ayarlıdır.
- **Sayfa geçişlerinde konsolda `__next…txt` 404 hatası:** Build `npm run build:release` ile alınmamış veya `out/` eksik yüklenmiş olabilir (§8).

## 4. Alan adı yönlendirme (DNS)

Alan adının yönetildiği panelde ya hosting firmasının verdiği nameserver'ları girin (ör. `ns1.hostingfirmasi.com`, `ns2…`) ya da şu kayıtları ekleyin:

| Kayıt   | Ad    | Değer                                   |
| ------- | ----- | --------------------------------------- |
| `A`     | `@`   | Hosting'in IP adresi (cPanel ana sayfa) |
| `CNAME` | `www` | `alanadiniz.com.tr`                     |

DNS değişikliğinin yayılması birkaç saat (en fazla 48 saat) sürebilir.

Tek bir adres kullanın (`www` ile veya `www`'siz) ve `NEXT_PUBLIC_SITE_URL` ile aynı olsun. Diğerini yönlendirmek için `.htaccess` içindeki "www'siz adresi www'ye yönlendirme" satırlarının `#` işaretlerini kaldırıp alan adını yazın (`www`'siz kullanılacaksa kuralı tersine çevirin).

## 5. SSL (HTTPS)

1. cPanel → **SSL/TLS Status** → **Run AutoSSL** (ücretsiz sertifika). DNS yönlendirmesi tamamlanmış olmalıdır.
2. `https://alanadiniz` adresinin uyarısız açıldığını doğrulayın.
3. HTTPS yönlendirmesi: cPanel → **Domains** → "Force HTTPS Redirect" açın **ya da** `.htaccess` içindeki "HTTPS'e yönlendirme" satırlarının `#` işaretlerini kaldırın (ikisinden biri yeterli).
4. Birkaç gün sorunsuz çalıştıktan sonra `Strict-Transport-Security` (HSTS) satırı açılabilir. HSTS açıldıktan sonra site bir süre yalnızca HTTPS ile açılır; AutoSSL'in sertifikayı otomatik yenilediğinden emin olun.

## 6. 404 yapılandırması

- Apache/LiteSpeed (cPanel): `.htaccess` içindeki `ErrorDocument 404 /404.html` satırı yeterlidir; ek ayar gerekmez.
- cPanel → "Error Pages" bölümünde 404 için ayrı bir sayfa tanımlanmışsa kaldırın; aksi halde `.htaccess` ayarını geçersiz kılabilir.
- IIS: `hosting/web.config`. Netlify ve Cloudflare Pages `404.html` dosyasını kendiliğinden kullanır.

## 7. Güncelleme yükleme

İçerik değiştikten sonra ([CONTENT_GUIDE.md](CONTENT_GUIDE.md)): `npm run build:release` → §2 adımları. Kaldırılan sayfaların eski dosyaları kalmasın diye sunucudaki site dosyalarını silip yeniden yüklemek önerilir (`.well-known` ve `cgi-bin` hariç).

## 8. Windows build düzeltmesi

Next.js 16.5, Windows'ta build alındığında sayfa ön yükleme dosyalarını (`__next.*.txt`) yanlış klasör yapısıyla yazıyor. `scripts/fix-export-segments.mjs`, `npm run build` ve `npm run build:release` sonunda otomatik çalışıp düzeltir.

- Linux/macOS'ta Next doğru yazdığı için betik hiçbir değişiklik yapmaz (CI'da Linux üzerinde test edilir).
- Tekrar çalıştırmak güvenlidir; ikinci çalıştırmada "0 dosya düzeltildi" yazar (`tests/fix-export-segments.test.ts`).
- Next.js sürümü güncellendiğinde betik gözden geçirilmelidir.

## 9. Yayın öncesi otomatik testler

| Komut | Ne doğrular |
| --- | --- |
| `npm run check` | Lint, tip, format, birim testleri |
| `npm run build && npm run test:e2e` | Önizleme çıktısında tüm sayfalar, bağlantılar, SEO alanları, noindex, etkileşimler |
| `npm run test:release` | Yayın build'i: korumalar eksik içerikte durduruyor mu; geçici kopyada TEST verisiyle alınan yayın build'inde noindex kalkıyor mu, robots/sitemap/canonical gerçek alan adını kullanıyor mu, örnek ilan ve teyitsiz içerik hiçbir sayfada görünmüyor mu. Proje verisine dokunmaz. |

## 10. GitHub Pages önizlemesi

Müşteriye göstermek için önizleme sürümü https://candorukk.github.io/koray_abi/ adresinde yayınlanır (`CanDorukk.github.io` deposu, `koray_abi/` klasörü; kaynak kod `koray_abi/kaynak/`).

- `npm run build:pages` → `out/`. `NEXT_PUBLIC_BASE_PATH=/koray_abi` ile tüm yollar alt klasöre göre üretilir (`src/lib/base-path.ts`). Normal ve yayın build'i bundan etkilenmez; kök kurulum için yine `npm run build:release` kullanılır.
- Önizleme build'idir: noindex, geçici firma bilgileri ve örnek ilanlar görünür. Canlı yayın değildir.
- Depo kökündeki `.nojekyll` dosyası gereklidir (aksi halde GitHub Pages `_next` ve `_img` klasörlerini yayınlamaz).
- Olmayan adreslerde GitHub'ın kendi 404 sayfası görünür (Pages yalnızca depo kökündeki 404.html'i kullanır).
