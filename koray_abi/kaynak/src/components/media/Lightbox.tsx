"use client";

import { useEffect, useRef } from "react";
import type { ImageAsset } from "@/data/types";
import { largeImage } from "@/lib/image-loader";

type Item = { image: ImageAsset; alt: string };

/** Tam ekran görsel görüntüleyici (native <dialog>: Esc, odak yönetimi tarayıcıda). */
export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: Item[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const item = index !== null ? items[index] : undefined;
  const step = (n: number) => index !== null && onIndex((index + n + items.length) % items.length);
  const btn = "cursor-pointer border-0 bg-accent px-4 py-2.5 font-semibold text-bg hover:bg-white";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label="Görsel görüntüleyici"
      className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-[rgba(14,15,16,.94)]"
    >
      {item && (
        <div
          className="flex h-full flex-col items-center justify-center gap-3 p-4"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- tam boy görsel, statik export */}
          <img
            src={largeImage(item.image.src)}
            alt={item.alt}
            width={item.image.width}
            height={item.image.height}
            className="max-h-[calc(100%-64px)] w-auto max-w-full object-contain"
          />
          <div className="flex items-center gap-2">
            {items.length > 1 && (
              <button
                type="button"
                className={btn}
                onClick={() => step(-1)}
                aria-label="Önceki görsel"
              >
                ←
              </button>
            )}
            <span className="min-w-16 text-center text-[13px] text-fg-2">
              {(index ?? 0) + 1} / {items.length}
            </span>
            {items.length > 1 && (
              <button
                type="button"
                className={btn}
                onClick={() => step(1)}
                aria-label="Sonraki görsel"
              >
                →
              </button>
            )}
            <button type="button" className={btn} onClick={onClose} aria-label="Kapat" autoFocus>
              ✕
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
