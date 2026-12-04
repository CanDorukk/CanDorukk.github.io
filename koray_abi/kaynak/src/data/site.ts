import type { SiteInfo } from "./types";

// GEÇİCİ: Firma bilgileri müşteriden gelene kadar Demo 4 ve Demo 6 yer tutucuları kullanılır.
export const site: SiteInfo = {
  brand: { first: "RIHTIM", second: "MAKİNA", tagline: "SERVİS", full: "Rıhtım Makina" },
  placeholder: true,
  textsApproved: false,
  phone: "+90 (000) 000 00 00",
  email: "info@ornekfirma.com.tr",
  address: "Örnek Mah. Liman Cad. No:0, İlçe / İl",
  whatsapp: null,
  phoneLines: [
    { label: "Satış", phone: "+90 (000) 000 00 01" },
    { label: "Kiralama", phone: "+90 (000) 000 00 02" },
    { label: "Teknik Servis", phone: "+90 (000) 000 00 03" },
  ],
  footerText: "Kalmar makinelerinde satış, kiralama, teknik servis, tamir ve revizyon hizmetleri.",
  copyrightNote:
    "© 2026 Rıhtım Makina (geçici marka adı). Kalmar, ilgili hak sahibinin tescilli markasıdır.",
};
