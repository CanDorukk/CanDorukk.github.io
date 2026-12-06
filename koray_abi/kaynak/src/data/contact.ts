// Teklif/iletişim akışı metinleri. Backend yok: mesaj kullanıcının WhatsApp veya e-posta uygulamasında açılır.
export const requestTypes = [
  { key: "satis", label: "Makine Satışı" },
  { key: "kiralama", label: "Makine Kiralama" },
  { key: "servis", label: "Teknik Servis / Tamir" },
  { key: "revizyon", label: "Makine Revizyonu" },
  { key: "parca", label: "Yedek Parça" },
] as const;

export type RequestTypeKey = (typeof requestTypes)[number]["key"];

/** Hizmet sayfasından gelen talep için varsayılan talep türü. */
export const requestTypeForService: Record<string, RequestTypeKey> = {
  "teknik-servis": "servis",
  revizyon: "revizyon",
  satis: "satis",
  kiralama: "kiralama",
  "yedek-parca": "parca",
};

export const contactPage = {
  breadcrumb: "İletişim ve Teklif",
  title: "Satış, kiralama ve servis talepleri",
  text: "Talebinizi iletin, ilgili ekibimiz sizinle iletişime geçsin.",
  whatsappLabel: "WhatsApp",
  form: {
    requestPlaceholder: "Talep türü seçin",
    name: "Ad Soyad",
    company: "Firma",
    phone: "Telefon",
    email: "E-posta",
    machine: "Makine modeli / seri no (opsiyonel)",
    message: "Mesajınız",
    kvkkBefore: "",
    kvkkLink: "KVKK aydınlatma metnini",
    kvkkAfter: " okudum, kabul ediyorum.",
    whatsapp: "WhatsApp ile Gönder →",
    email_: "E-posta ile Gönder →",
    howItWorks:
      "Gönder'e bastığınızda talebiniz WhatsApp veya e-posta uygulamanızda hazır mesaj olarak açılır; gönderimi siz onaylarsınız. Bu sayfa bilgilerinizi kaydetmez.",
    disabled:
      "İletişim kanalları henüz tanımlanmadı. Gerçek telefon, WhatsApp ve e-posta bilgileri eklendiğinde gönderim aktif olacaktır.",
    errorName: "Lütfen adınızı ve soyadınızı yazın.",
    errorMessage: "Lütfen talep türü seçin veya mesajınızı yazın.",
    errorKvkk: "Devam etmek için KVKK aydınlatma metnini onaylayın.",
  },
} as const;
