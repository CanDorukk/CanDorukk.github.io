"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollStrip } from "@/components/ui/ScrollStrip";
import type { ImageAsset } from "@/data/types";
import { Lightbox } from "./Lightbox";

/**
 * Fotoğraflar kendi oranlarında, kırpılmadan ("justified" satırlar: bir satırdaki fotoğraflar aynı
 * yükseklikte, genişlikleri oranlarıyla büyür; son satır aşırı büyümesin diye boş dolgu). Üzerine gelince açıklama
 * ve sarı çerçeve; mobilde açıklama lightbox'ta. Tıklayınca lightbox.
 *
 * `mobileScroll`: 560px altında alt alta dizmek yerine yatay kaydırmalı şerit (bkz. ScrollStrip).
 */
export function GalleryGrid({
  items,
  mobileScroll = false,
}: {
  items: { image: ImageAsset; alt: string }[];
  mobileScroll?: boolean;
}) {
  const [zoom, setZoom] = useState<number | null>(null);
  const layout = `flex flex-wrap gap-3 [--row-h:240px] min-[560px]:[--row-h:220px] lg:[--row-h:300px]`;
  const content = (
    <>
      {items.map((it, i) => (
        <button
          key={it.image.src}
          type="button"
          onClick={() => setZoom(i)}
          aria-label={`${it.alt} – büyüt`}
          className={`group relative block grow-(--ar) basis-[calc(var(--row-h)*var(--ar))] cursor-zoom-in overflow-hidden border border-line bg-side p-0 transition-colors hover:border-accent ${mobileScroll ? "max-[559px]:h-(--row-h) max-[559px]:max-w-[80vw] max-[559px]:flex-none" : ""}`}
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
    </>
  );
  return (
    <>
      {mobileScroll ? (
        <ScrollStrip className={layout}>{content}</ScrollStrip>
      ) : (
        <div className={layout}>{content}</div>
      )}
      <Lightbox items={items} index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} />
    </>
  );
}
