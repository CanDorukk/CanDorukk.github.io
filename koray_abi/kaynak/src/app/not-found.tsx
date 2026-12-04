import Link from "next/link";
import { btnOutline, btnPrimary, Label } from "@/components/ui/typography";
import { notFoundPage as t } from "@/data/pages";
import { routes } from "@/lib/routes";

/** Demo 6'da karşılığı yok; Demo 6 başlık, metin ve buton stilleriyle. */
export default function NotFound() {
  return (
    <section className="px-page py-20">
      <Label className="mb-2.5">{t.eyebrow}</Label>
      <h1 className="mt-0 mb-3.5 font-display text-[clamp(30px,3.6vw,42px)] font-bold text-white">
        {t.title}
      </h1>
      <p className="mt-0 mb-7 max-w-[520px] leading-[1.65] text-fg-3">{t.text}</p>
      <div className="flex flex-wrap gap-2.5">
        <Link href={routes.home} className={`px-[22px] py-3 ${btnPrimary}`}>
          {t.home}
        </Link>
        <Link href={routes.catalog} className={`px-[22px] py-[11px] ${btnOutline}`}>
          {t.catalog}
        </Link>
      </div>
    </section>
  );
}
