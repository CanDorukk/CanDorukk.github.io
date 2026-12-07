import type { SiteInfo } from "./types";

// Firma bilgileri müşteriden geldi (Faz 4B). Logo müşteriden gelmediği için sitede basit bir
// "KG" işareti (src/components/layout/Logo.tsx) kullanılır.
export const site: SiteInfo = {
  brand: {
    mark: "KG",
    line1: "İŞ VE İSTİF",
    line2: "MAKİNELERİ",
    full: "KG İş ve İstif Makineleri",
  },
  placeholder: false,
  textsApproved: true,
  contactPerson: "Koray Güleç",
  phone: "0555 064 49 64",
  email: "koraygulec002@gmail.com",
  address: "3 Ocak Mahallesi, 5415 Sokak, No: 12, Akdeniz / Mersin, Türkiye",
  addressParts: {
    street: "3 Ocak Mahallesi, 5415 Sokak, No: 12",
    district: "Akdeniz",
    city: "Mersin",
    country: "TR",
  },
  // WhatsApp, telefonla aynı numara (2026-12-07, kullanıcı iletti).
  whatsapp: "+90 555 064 49 64",
  phoneLines: [{ label: "Koray Güleç", phone: "0555 064 49 64" }],
  footerText:
    "Mersin merkezli; Kalmar başta olmak üzere iş ve istif makinelerinde satış, kiralama, tamir ve revizyon.",
  copyrightNote:
    "© 2026 KG İş ve İstif Makineleri. Kalmar ve diğer marka adları, ilgili hak sahiplerinin tescilli markalarıdır.",
};
