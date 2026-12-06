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
  textsApproved: false,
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
  // Aynı numaranın WhatsApp için kullanılması müşteri onayı bekliyor (CLIENT_REQUIREMENTS.md).
  whatsapp: null,
  phoneLines: [{ label: "Koray Güleç", phone: "0555 064 49 64" }],
  footerText: "Kalmar makinelerinde satış, kiralama, teknik servis, tamir ve revizyon hizmetleri.",
  copyrightNote:
    "© 2026 KG İş ve İstif Makineleri. Kalmar, ilgili hak sahibinin tescilli markasıdır.",
};
