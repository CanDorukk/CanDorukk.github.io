"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/media/Lightbox";
import { productPage as t } from "@/data/pages";
import type { ImageAsset } from "@/data/types";

/** Demo 6 ürün görseli (21:9, küçük görseller sol altta) ve tam ekran görüntüleme. */
export function ProductGallery({ items }: { items: { image: ImageAsset; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const current = items[active];
  if (!current) return null;
  return (
    <>
      <div className="relative aspect-[21/9] max-h-[520px] w-full bg-line">
        <button
          type="button"
          onClick={() => setZoom(active)}
          aria-label={t.galleryOpen}
          className="absolute inset-0 block cursor-zoom-in border-0 bg-transparent p-0"
        >
          <Image
            src={current.image.src}
            alt={current.alt}
            fill
            preload
            sizes="(min-width: 1180px) calc(100vw - 336px), 100vw"
            className="object-cover object-center"
          />
        </button>
        {items.length > 1 && (
          <div className="absolute bottom-4 left-4 no-scrollbar flex max-w-[calc(100%-32px)] gap-2 overflow-x-auto">
            {items.map((it, i) => (
              <button
                key={it.image.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${i + 1}. görseli göster`}
                aria-pressed={i === active}
                className={`relative aspect-[4/3] w-[84px] shrink-0 cursor-pointer border-2 bg-line p-0 ${i === active ? "border-accent" : "border-transparent"}`}
              >
                <Image
                  src={it.image.src}
                  alt=""
                  fill
                  sizes="84px"
                  className="object-cover object-center"
                />
              </button>
            ))}
          </div>
        )}
      </div>
      <Lightbox items={items} index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} />
    </>
  );
}
