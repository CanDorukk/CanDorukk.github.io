"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageAsset } from "@/data/types";
import { Lightbox } from "./Lightbox";

export function GalleryGrid({ items }: { items: { image: ImageAsset; alt: string }[] }) {
  const [zoom, setZoom] = useState<number | null>(null);
  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-1.5">
        {items.map((it, i) => (
          <button
            key={it.image.src}
            type="button"
            onClick={() => setZoom(i)}
            aria-label={`${it.alt} – büyüt`}
            className="relative block aspect-[4/3] cursor-zoom-in border-0 bg-line p-0"
          >
            <Image
              src={it.image.src}
              alt={it.alt}
              fill
              sizes="(min-width: 1180px) 25vw, (min-width: 760px) 33vw, 100vw"
              className="object-cover object-center"
            />
          </button>
        ))}
      </div>
      <Lightbox items={items} index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} />
    </>
  );
}
