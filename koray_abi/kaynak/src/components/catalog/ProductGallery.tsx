"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/media/Lightbox";
import { productPage as t } from "@/data/pages";
import type { ImageAsset } from "@/data/types";

/**
 * Ürün galerisi: ana fotoğraf kırpılmadan tam sığar (object-contain; mobil 4:3, masaüstü 16:9 kutu),
 * küçük resimler fotoğrafın altında; tıklayınca tam ekran görüntüleme.
 */
export function ProductGallery({ items }: { items: { image: ImageAsset; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const current = items[active];
  if (!current) return null;
  return (
    <>
      <div className="relative aspect-[4/3] max-h-[560px] w-full bg-side md:aspect-[16/9]">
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
            className="object-contain object-center"
          />
        </button>
      </div>
      {items.length > 1 && (
        <div className="mt-2 no-scrollbar flex gap-1.5 overflow-x-auto md:gap-2">
          {items.map((it, i) => (
            <button
              key={it.image.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${i + 1}. görseli göster`}
              aria-pressed={i === active}
              className={`relative aspect-[4/3] w-[64px] shrink-0 cursor-pointer border-2 bg-line p-0 md:w-[96px] ${i === active ? "border-accent" : "border-transparent"}`}
            >
              <Image
                src={it.image.src}
                alt=""
                fill
                sizes="(min-width: 760px) 96px, 64px"
                className="object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}
      <Lightbox items={items} index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} />
    </>
  );
}
