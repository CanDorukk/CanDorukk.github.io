"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ImageAsset } from "@/data/types";
import { Lightbox } from "./Lightbox";

/**
 * Fotoğraflar kendi oranlarında, kırpılmadan ("justified" satırlar: bir satırdaki fotoğraflar aynı
 * yükseklikte, genişlikleri oranlarıyla büyür; son satır aşırı büyümesin diye boş dolgu). Üzerine gelince açıklama
 * ve sarı çerçeve; mobilde açıklama lightbox'ta. Tıklayınca lightbox.
 *
 * `mobileScroll`: 560px altında alt alta dizmek yerine tek satır, yatay kaydırmalı şerit (kaydırma
 * noktalarına oturur, sonraki fotoğrafın kenarı görünür, şerit sayfa kenarına kadar uzanır).
 */
export function GalleryGrid({
  items,
  mobileScroll = false,
}: {
  items: { image: ImageAsset; alt: string }[];
  mobileScroll?: boolean;
}) {
  const [zoom, setZoom] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  // Şeritte görünür fotoğrafın sırası (noktalar için): sol kenara en yakın öğe.
  const onScroll = () => {
    const el = stripRef.current;
    if (!el) return;
    const kids = [...el.querySelectorAll<HTMLElement>("button")];
    const x = el.scrollLeft + el.clientWidth * 0.3;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setActive(
      atEnd
        ? kids.length - 1
        : Math.max(
            0,
            kids.findLastIndex((k) => k.offsetLeft <= x),
          ),
    );
  };
  const strip = mobileScroll
    ? "relative max-[559px]:no-scrollbar max-[559px]:-mx-[clamp(16px,3vw,40px)] max-[559px]:snap-x max-[559px]:snap-mandatory max-[559px]:scroll-px-[clamp(16px,3vw,40px)] max-[559px]:flex-nowrap max-[559px]:overflow-x-auto max-[559px]:px-[clamp(16px,3vw,40px)] max-[559px]:[--row-h:240px]"
    : "";
  const stripItem = mobileScroll
    ? "max-[559px]:h-(--row-h) max-[559px]:max-w-[80vw] max-[559px]:flex-none max-[559px]:snap-start"
    : "";
  return (
    <>
      <div
        ref={mobileScroll ? stripRef : undefined}
        onScroll={mobileScroll ? onScroll : undefined}
        className={`flex flex-wrap gap-3 [--row-h:240px] min-[560px]:[--row-h:220px] lg:[--row-h:300px] ${strip}`}
      >
        {items.map((it, i) => (
          <button
            key={it.image.src}
            type="button"
            onClick={() => setZoom(i)}
            aria-label={`${it.alt} – büyüt`}
            className={`group relative block grow-(--ar) basis-[calc(var(--row-h)*var(--ar))] cursor-zoom-in overflow-hidden border border-line bg-side p-0 transition-colors hover:border-accent ${stripItem}`}
            style={
              {
                "--ar": it.image.width / it.image.height,
                aspectRatio: `${it.image.width} / ${it.image.height}`,
              } as React.CSSProperties
            }
          >
            <Image
              src={it.image.src}
              alt={it.alt}
              width={it.image.width}
              height={it.image.height}
              sizes="(min-width: 1180px) 30vw, (min-width: 560px) 50vw, 100vw"
              className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3.5 pt-10 pb-3 text-left text-[13px] leading-snug text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
            >
              {it.alt}
            </span>
          </button>
        ))}
        <span
          aria-hidden
          className={`grow-[3] basis-0 ${mobileScroll ? "max-[559px]:hidden" : ""}`}
        />
      </div>
      {mobileScroll && items.length > 1 && (
        <div aria-hidden className="mt-3 flex justify-center gap-1.5 min-[560px]:hidden">
          {items.map((it, i) => (
            <span
              key={it.image.src}
              className={`h-1.5 transition-all ${i === active ? "w-5 bg-accent" : "w-1.5 bg-fg-5"}`}
            />
          ))}
        </div>
      )}
      <Lightbox items={items} index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} />
    </>
  );
}
