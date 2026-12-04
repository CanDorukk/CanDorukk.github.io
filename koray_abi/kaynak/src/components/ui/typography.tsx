import Link from "next/link";

type Props = { children: React.ReactNode; className?: string };

/** Küçük sarı üst etiket (Demo 6: 12px, .2em). */
export function Label({ children, className = "" }: Props) {
  return (
    <div className={`text-[12px] tracking-[.2em] text-accent uppercase ${className}`}>
      {children}
    </div>
  );
}

/** Bölüm başlığı (Demo 6: Condensed 700, clamp(26px,2.8vw,32px)). */
export function SectionTitle({ children, className = "m-0" }: Props) {
  return (
    <h2 className={`font-display text-[clamp(26px,2.8vw,32px)] font-bold text-white ${className}`}>
      {children}
    </h2>
  );
}

/** Alt bölüm başlığı (Demo 6: Condensed 700, 26px). */
export function SubTitle({ children, className = "mt-10 mb-3.5" }: Props) {
  return (
    <h2 className={`font-display text-[26px] font-bold text-white ${className}`}>{children}</h2>
  );
}

/** Sayfa başlığı (Demo 6: Condensed 700, clamp(28px,3.4vw,38px)). */
export function PageTitle({ children, className = "mt-0 mb-5" }: Props) {
  return (
    <h1 className={`font-display text-[clamp(28px,3.4vw,38px)] font-bold text-white ${className}`}>
      {children}
    </h1>
  );
}

/** Başlık solda, "… →" bağlantısı sağda (Demo 6). */
export function SectionHeader({
  title,
  link,
  className = "mb-6",
}: {
  title: string;
  link?: { href: string; label: string };
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-4 ${className}`}>
      <SectionTitle>{title}</SectionTitle>
      {link && (
        <Link href={link.href} className="text-[14px] font-semibold">
          {link.label}
        </Link>
      )}
    </div>
  );
}

/** Demo 6 butonları. */
export const btnPrimary =
  "on-accent bg-accent text-center font-semibold text-bg hover:bg-white hover:text-bg";
export const btnOutline =
  "border border-accent text-center font-semibold text-accent hover:bg-accent hover:text-bg";
