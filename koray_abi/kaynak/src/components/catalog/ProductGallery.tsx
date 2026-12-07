"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/media/Lightbox";
import { productPage as t } from "@/data/pages";
import type { ImageAsset } from "@/data/types";

/**
 * Demo 6 ürün görseli (masaüstü 21:9, küçük görseller sol altta) ve tam ekran görüntüleme.
 * Mobilde 21:9 çok basık kaldığı için 4:3 ve daha küçük küçük resimler kullanılır.
 */
export function ProductGallery({ items }: { items: { image: ImageAsset; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const current = items[active];
  if (!current) return null;
  return (
    <>
      <div className="relative aspect-[4/3] max-h-[520px] w-full bg-line md:aspect-[21/9]">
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
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1180px) calc(100vw - 336px), 100vw"
            className="object-cover object-center"
          />
        </button>
        {items.length > 1 && (
          <div className="absolute bottom-2 left-2 no-scrollbar flex max-w-[calc(100%-16px)] gap-1.5 overflow-x-auto md:bottom-4 md:left-4 md:max-w-[calc(100%-32px)] md:gap-2">
            {items.map((it, i) => (
              <button
                key={it.image.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${i + 1}. görseli göster`}
                aria-pressed={i === active}
                className={`relative aspect-[4/3] w-[56px] shrink-0 cursor-pointer border-2 bg-line p-0 md:w-[84px] ${i === active ? "border-accent" : "border-transparent"}`}
              >
                <Image
                  src={it.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 760px) 84px, 56px"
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
