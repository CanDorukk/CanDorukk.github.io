import { telHref } from "@/lib/contact";

/** Telefon: gerçek bilgi varsa tel: bağlantısı, geçiciyse düz metin (tıklanamaz). */
export function PhoneText({ phone, className = "" }: { phone: string; className?: string }) {
  const href = telHref(phone);
  return href ? (
    <a href={href} className={className}>
      {phone}
    </a>
  ) : (
    <span className={className}>{phone}</span>
  );
}
