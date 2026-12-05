# Müşteriden Alınacak Bilgiler

Güncel durum her zaman `npm run content:report` ile görülebilir. Bilgilerin nereye girileceği: [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

Sitede yalnızca müşterinin sağladığı veya onayladığı bilgiler yayınlanır. Eksik bilgi tahminle doldurulmaz.

## Zorunlu: bunlar olmadan yayın build'i oluşmaz

| # | Bilgi | Ayrıntı | Şu anki durum |
| --- | --- | --- | --- |
| Z1 | Firma / marka adı | Tam ad ve logo yazısı | ✅ "KG İş ve İstif Makineleri" (Faz 4B) |
| Z2 | İletişim bilgileri | Telefon, e-posta, açık adres, iletişim kişisi | ✅ Koray Güleç · 0555 064 49 64 · koraygulec002@gmail.com · Akdeniz / Mersin (Faz 4B) |
| Z3 | Kalmar ile ilişkinin ifadesi | Telif/marka notunda nasıl yazılacağı. Yetki belgesi yoksa "yetkili servis/bayi" ifadesi kullanılmaz | Doğrulanmamış |
| Z4 | Yasal metinler | KVKK aydınlatma metni (veri sorumlusu bilgileriyle), gizlilik politikası, çerez politikası (site şu an çerez kullanmıyor) | Yok |
| Z5 | Site metinlerinin onayı | Ana sayfa, kurumsal sayfa, 7 kategori ve 5 hizmet açıklaması okunup onaylanmalı veya düzeltilmeli | Onay bekliyor (müşteri düzeltme iletmedi, açık onay da vermedi; `textsApproved: false`) |
| Z6 | Ana sayfa üst görseli | Gerçek fotoğraf **veya** Demo 4'teki hero görselinin kullanım izninin teyidi | Kaynağı/lisansı bilinmiyor (kurumsal görseli müşteri fotoğrafıyla değiştirildi) |
| Z9 | Müşteri fotoğraflarının yayın onayı | Gönderilen 8 fotoğrafın sitede kullanımı; yüzü görünen çalışanların izni; görünen başka firma adlarının (ÖZKIRAÇ, SUNLINK MARITIME vb.) yayında kalması ([CONTENT_GUIDE.md](CONTENT_GUIDE.md) §5.1) | Onay bekliyor |
| Z7 | Alan adı | Kullanılacak adres (`www` ile mi, `www`'siz mi) | Bilinmiyor |
| Z8 | Hosting | Statik dosya barındırabilen hosting (cPanel yeterli). Yüklemeyi kimin yapacağı | Bilinmiyor |

## İsteğe bağlı: gelmezse yayın durmaz

| # | Bilgi | Gelmezse |
| --- | --- | --- |
| O1 | Ürün ilanları (model, yıl, çalışma saati, kapasite, durum, satış/kiralama, teknik özellikler) ve her ilan için gerçek fotoğraflar | Müşterinin şu an ilanı yok (Faz 4B); 8 örnek ilan kaldırıldı. Katalogda "ilan yok" mesajı görünür; ana sayfa ilan bölümü, arama kutusu ve ilan sayıları gizlenir. Kategori ve hizmet sayfaları çalışır |
| O2 | WhatsApp: 0555 064 49 64 numarasının WhatsApp için de kullanılabileceğinin onayı | WhatsApp butonu gösterilmez; telefon ve e-posta kalır |
| O3 | Logo (SVG/PNG) | Müşterinin logosu yok; sitede basit "KG" işareti + firma adı kullanılıyor (favicon dahil). Onay veya düzeltme bekleniyor |
| O4 | Revizyon öncesi/sonrası fotoğrafları (kabin ve şasi, hidrolik sistem, boya ve yenileme) | Bölüm gizlenir |
| O5 | Hizmetlerle ilgili videolar (tamir, bakım, revizyon) | Hizmet sayfalarında video bölümü olmaz |
| O6 | Mevcut 3 videonun başlık ve açıklama onayı | Videolar başlıksız gösterilir |
| O7 | "Hizmet kapsamı" taslak metinlerinin onayı (5 hizmet) | Bölüm gizlenir |
| O8 | Ek galeri fotoğrafları (atölye, saha, makineler) | 8 müşteri fotoğrafı geldi; ek fotoğraf gelmezse mevcutlar kalır |
| O9 | Kalan kategori ve hizmet görselleri (dolu/boş konteyner, asansörlü istifleyici, terminal traktörü, ikinci el; satış, kiralama, yedek parça) | Lisanslı Unsplash stok görselleri kalır |
| O10 | Kurumsal metin, referanslar, sertifikalar | Onaylanan Demo 4 metni kullanılır |
| O11 | Sosyal medya hesapları, harita konumu | Gösterilmez |

## Teknik notlar

- Fiyat gösterilmez; tüm ilanlarda "Teklif Al" kullanılır.
- Kategori listesi Demo 4'teki 7 kategoridir; değişiklik istenirse bildirilmelidir.
- Hosting ve alan adı satın alma işlemleri müşteri tarafından yapılır. Panel şifreleri yazılı belgelere eklenmez.
