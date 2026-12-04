# Bağımlılıklar

Sürümler `package.json` içinde sabittir (`save-exact`), `package-lock.json` commit edilir. `npm audit` sonucu: 0 açık (03.12.2026).

## Çalışma zamanı

| Paket | Sürüm | Amaç |
|---|---|---|
| next | 16.5.0 | Framework, statik export |
| react, react-dom | 19.3.1 | UI |

## Geliştirme

| Paket | Sürüm | Not |
|---|---|---|
| typescript | 6.0.3 | 7.x mevcut ancak `typescript-eslint` `<6.1` destekliyor |
| tailwindcss, @tailwindcss/postcss | 4.3.5 | |
| eslint, @eslint/js | 10.16.0 / 10.0.1 | 9.x desteği sona erdi |
| @next/eslint-plugin-next | 16.5.0 | Next core-web-vitals kuralları (eslint peer kısıtı yok) |
| eslint-plugin-react-hooks | 7.1.1 | Resmi ESLint 10 desteği |
| typescript-eslint | 8.74.0 | Resmi ESLint 10 ve TS <6.1 desteği |
| prettier | 3.10.2 | |
| prettier-plugin-tailwindcss | 0.8.1 | Sınıf sıralama |
| vitest | 5.1.2 | Veri bütünlüğü ve yardımcı fonksiyon testleri |
| @types/node | 24.19.4 | Node 24 LTS ile uyumlu |
| sharp | 0.35.6 | Build öncesi WebP görsel varyantları (Next'in kullandığı sürümle aynı) |
| @playwright/test | 1.65.2 | e2e testleri; yerelde kurulu Chrome, CI'da `playwright install chromium` |
| @types/react / @types/react-dom | 19.3.3 / 19.3.0 | |

`eslint-config-next` kaldırıldı: içerdiği `eslint-plugin-react`, `eslint-plugin-import` ve `eslint-plugin-jsx-a11y` resmi olarak ESLint ≤9 destekliyor (peer uyarısı). Aynı Next kuralları doğrudan eklentiden kullanılıyor; erişilebilirlik denetimi Faz 3'te Lighthouse/axe ile yapılacak. Kurulumda peer uyarısı yok, `npm audit` 0.

## Kurulmadan kullanılanlar (npx, sabit sürüm)

| Araç | Sürüm | Amaç |
|---|---|---|
| serve | 14.2.5 | `out/` klasörünü yerelde ve e2e testlerinde sunmak |
| lighthouse | 13.7.0 | `npm run lighthouse` ölçümleri |

## Kullanılmayanlar

Backend ve veritabanı kütüphaneleri, UI kit'leri (shadcn, MUI), state, form ve lightbox kütüphaneleri (lightbox native `<dialog>` ile), analitik ve captcha. Çalışma zamanı bağımlılığı yalnızca next, react, react-dom (Faz 3'te kontrol edildi; kullanılmayan paket ve dışa aktarım yok). İhtiyaçlar küçük bileşenlerle karşılanır.

## Ortam

Node.js ≥ 22.12 (geliştirme: 24.20.0), npm 11. Docker gerekmez.
