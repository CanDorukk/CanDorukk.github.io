import Link from "next/link";
import { home } from "@/data/home";
import { listedServices as services } from "@/data/services";
import { routes } from "@/lib/routes";

/** Demo 6: öne çıkan iki hizmet, numaralı madde ızgarasıyla. */
export function ServicesBlock() {
  const t = home.services;
  return (
    <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] border-b border-line">
      {services
        .filter((s) => s.featured)
        .map((s) => (
          <div
            key={s.slug}
            className="flex flex-col gap-3.5 border-r border-line px-page py-[clamp(28px,4vw,48px)]"
          >
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 bg-accent" />
              <span className="text-[12px] tracking-[.2em] text-fg-4 uppercase">{t.badge}</span>
            </div>
            <h2 className="m-0 font-display text-[clamp(26px,2.8vw,32px)] font-bold text-white">
              {s.title}
            </h2>
            <p className="m-0 leading-[1.6] text-fg-3">{s.intro}</p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-px border border-line bg-line">
              {s.items.map((it, i) => (
                <div key={it.title} className="bg-bg px-3.5 py-3 text-[14px]">
                  <span className="mr-2 font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {it.title}
                </div>
              ))}
            </div>
            <Link href={routes.service(s.slug)} className="text-[14px] font-semibold">
              {t.cardCta}
            </Link>
          </div>
        ))}
    </section>
  );
}
