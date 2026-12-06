"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** 560px altında yatay kaydırmalı şerit için sınıflar (masaüstü düzeni `className` ile verilir). */
const strip =
  "relative max-[559px]:no-scrollbar max-[559px]:-mx-[clamp(16px,3vw,40px)] max-[559px]:snap-x max-[559px]:snap-mandatory max-[559px]:scroll-px-[clamp(16px,3vw,40px)] max-[559px]:flex max-[559px]:flex-nowrap max-[559px]:overflow-x-auto max-[559px]:px-[clamp(16px,3vw,40px)] max-[559px]:*:flex-none max-[559px]:*:snap-start";

/**
 * Mobilde (560px altı) tek satır, kaydırma noktalarına oturan yatay şerit; sonraki öğenin kenarı
 * görünür, şerit sayfa kenarına kadar uzanır, altta konum noktaları. Daha geniş ekranlarda `className`
 * düzeni (ızgara/flex) aynen kalır. Öğe genişliği mobilde çocuklar tarafından verilir.
 */
export function ScrollStrip({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(0);

  const visible = () =>
    [...(ref.current?.children ?? [])].filter(
      (k): k is HTMLElement => (k as HTMLElement).offsetParent !== null,
    );

  useEffect(() => {
    const update = () => setCount(visible().length);
    update();
    addEventListener("resize", update);
    return () => removeEventListener("resize", update);
  }, []);

  // Görünür öğenin sırası: sol kenara en yakın öğe; sona gelindiyse son öğe.
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const kids = visible();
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

  return (
    <>
      <div ref={ref} onScroll={onScroll} className={`${className} ${strip}`}>
        {children}
      </div>
      {count > 1 && (
        <div aria-hidden className="mt-3 flex justify-center gap-1.5 min-[560px]:hidden">
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 transition-all ${i === active ? "w-5 bg-accent" : "w-1.5 bg-fg-5"}`}
            />
          ))}
        </div>
      )}
    </>
  );
}
