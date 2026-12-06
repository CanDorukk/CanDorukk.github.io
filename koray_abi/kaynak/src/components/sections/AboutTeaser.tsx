import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { home } from "@/data/home";
import { routes } from "@/lib/routes";

/** Demo 6 sarı kurumsal bandı. */
export function AboutTeaser() {
  const t = home.about;
  return (
    <section className="on-accent grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] bg-accent text-bg">
      <div className="px-page py-[clamp(28px,4vw,48px)]">
        <h2 className="mt-0 mb-2.5 font-display text-[clamp(26px,2.8vw,32px)] font-bold">
          {t.title}
        </h2>
        <p className="mt-0 mb-[18px] max-w-[520px] leading-[1.65]">{t.text}</p>
        <Link
          href={routes.about}
          className="inline-block bg-bg px-5 py-[11px] text-[14px] font-semibold text-white hover:text-accent"
        >
          {t.cta}
        </Link>
      </div>
      {/* Mobilde görsel gösterilmez; yalnızca metin ve buton. */}
      <div className="relative min-h-[240px] bg-line max-md:hidden">
        <CoverImage image={t.image} sizes="(min-width: 900px) 40vw, 100vw" fit />
      </div>
    </section>
  );
}
