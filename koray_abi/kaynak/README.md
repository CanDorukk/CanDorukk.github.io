# Kurumsal Web Sitesi

Demo 6 tasarımına dayalı, statik export edilen Next.js sitesi. Sunucu, Node.js, veritabanı veya Docker gerektirmez; `out/` klasörü herhangi bir web hosting'e (cPanel, Plesk vb.) yüklenebilir.

## Gereksinimler

Node.js ≥ 22.12, npm ≥ 10 (yalnızca build alan bilgisayarda).

## Kurulum

```bash
npm ci
cp .env.example .env.local   # NEXT_PUBLIC_SITE_URL değerini düzenleyin
```

## Komutlar

| Komut                                            | Açıklama                                                                            |
| ------------------------------------------------ | ----------------------------------------------------------------------------------- |
| `npm run dev`                                    | Geliştirme sunucusu (http://localhost:3000)                                         |
| `npm run build`                                  | Önizleme çıktısı → `out/` (noindex; geçici içerik yer tutucularla görünür)          |
| `npm run build:release`                          | Yayın çıktısı: gerçek https alan adı ve zorunlu müşteri içerikleri gerekir          |
| `npm run build:pages`                            | GitHub Pages önizlemesi → `out/` (`/koray_abi` alt klasörü; noindex, geçici içerik) |
| `npm run content:report`                         | Zorunlu / isteğe bağlı eksik içerik raporu                                          |
| `npm run start`                                  | `out/` klasörünü yerelde sunar (serve@14.2.5, npx ile)                              |
| `npm run check`                                  | Lint, typecheck, format kontrolü ve birim testleri                                  |
| `npm run test:e2e`                               | Playwright testleri `out/` üzerinde (önce `npm run build`)                          |
| `npm run test:release`                           | Yayın build'i testi (geçici kopyada; korumalar, noindex, örnek içerik)              |
| `npm run lighthouse`                             | Lighthouse mobil/masaüstü ölçümü `out/` üzerinde (önce `npm run build`)             |
| `npm run lint` / `typecheck` / `test` / `format` | Tek tek çalıştırma                                                                  |

Görseller build öncesinde otomatik olarak WebP varyantlarına dönüştürülür (`scripts/optimize-images.mjs` → `public/_img/`, git'e eklenmez).

## Yayına alma ve içerik

- Yayına alma: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- İçerik değiştirme: [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)
- Müşteriden alınacak bilgiler: [docs/CLIENT_REQUIREMENTS.md](docs/CLIENT_REQUIREMENTS.md)

## İçerik

- Metin ve veriler: `src/data/` (site, kategoriler, ürünler, hizmetler, videolar, galeri, sayfa metinleri)
- İsteğe bağlı bölümlerin aç/kapa ayarı: `src/data/settings.ts`
- Görseller: `public/images/` (kayıtlar `src/data/images.ts`), videolar ve posterler: `public/videos/`
- Referans tasarım: `Demo 6.html` (değiştirmeyin). Önceki Demo 4 sürümü: `demo-4` branch'i

Belgeler: [docs/](docs/)
