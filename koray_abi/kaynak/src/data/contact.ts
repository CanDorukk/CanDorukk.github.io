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
    kvkkAfter:
      " okudum; talebimin iletilmesi için bilgilerimin yurt dışındaki hizmet sağlayıcılarda işlenmesine açık rıza veriyorum.",
    whatsapp: "WhatsApp ile Gönder →",
    email_: "E-posta ile Gönder →",
    sending: "Gönderiliyor…",
    sent: "Talebiniz bize iletildi. En kısa sürede sizinle iletişime geçeceğiz.",
    sendFailed:
      "Talebiniz şu anda gönderilemedi. Bilgileriniz formda duruyor; lütfen biraz sonra tekrar deneyin veya bize telefon ya da WhatsApp ile ulaşın.",
    sendTimeout:
      "Gönderim zaman aşımına uğradı. Bilgileriniz formda duruyor; lütfen tekrar deneyin veya bize telefon ya da WhatsApp ile ulaşın.",
    howItWorks:
      "E-posta ile Gönder'e bastığınızda talebiniz doğrudan e-posta adresimize iletilir; WhatsApp ile Gönder ise WhatsApp'ta hazır mesaj açar. Bilgileriniz bu sitede saklanmaz.",
    disabled:
      "İletişim kanalları henüz tanımlanmadı. Gerçek telefon, WhatsApp ve e-posta bilgileri eklendiğinde gönderim aktif olacaktır.",
    errorName: "Lütfen adınızı ve soyadınızı yazın.",
    errorMessage: "Lütfen talep türü seçin veya mesajınızı yazın.",
    errorKvkk: "Devam etmek için KVKK aydınlatma metnini onaylayın.",
  },
} as const;
