import Link from "next/link";
import { VerticalVideo } from "@/components/media/VerticalVideo";
import { ScrollStrip } from "@/components/ui/ScrollStrip";
import { SectionTitle } from "@/components/ui/typography";
import { home } from "@/data/home";
import { listedServices as services } from "@/data/services";
import { videosFor } from "@/lib/catalog";
import { showCaption, showSection } from "@/lib/content";
import { routes } from "@/lib/routes";

/** Demo 6: solda başlık ve diğer hizmetler, sağda dikey videolar. */
export function VideoStrip() {
  const t = home.videos;
  const vids = videosFor("home");
  if (!vids.length || !showSection("homeVideos", true)) return null;
  return (
    <section className="border-y border-line bg-side px-page py-14">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <SectionTitle className="mt-0 mb-3">{t.title}</SectionTitle>
          <p className="mt-0 mb-5 leading-[1.6] text-fg-3">{t.text}</p>
          <div className="flex flex-col gap-px border border-line bg-line">
            {services
              .filter((s) => !s.featured)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={routes.service(s.slug)}
                  className="flex justify-between bg-side px-4 py-3.5 text-[14px] text-fg hover:text-accent"
                >
                  <span>{s.title}</span>
                  <span aria-hidden>→</span>
                </Link>
              ))}
          </div>
        </div>
        {/* Mobilde yatay kaydırmalı şerit (sonraki videonun kenarı görünür). */}
        <div className="min-w-0">
          <ScrollStrip className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-4">
            {vids.map((v) => (
              <div key={v.id} className="max-[559px]:w-[62vw]">
                <VerticalVideo video={v} caption={showCaption(v)} />
              </div>
            ))}
          </ScrollStrip>
        </div>
      </div>
    </section>
  );
}
