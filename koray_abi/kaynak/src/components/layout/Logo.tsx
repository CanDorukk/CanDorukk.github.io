import { useId } from "react";
import { site } from "@/data/site";

/**
 * KG işareti: sarı kare, köşeli "KG" harfleri ve altta çatal çizgisi. Müşterinin logosu gelene
 * kadar kullanılır; aynı çizim src/app/icon.svg ve favicon/apple-icon dosyalarındadır.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 48 48" aria-hidden focusable="false" className={`shrink-0 ${className}`}>
      <rect width="48" height="48" fill="#ffc20e" />
      <clipPath id={clip}>
        <rect x="7" y="11" width="34" height="25" />
      </clipPath>
      <g
        clipPath={`url(#${clip})`}
        fill="none"
        stroke="#0e0f10"
        strokeWidth="5"
        strokeMiterlimit="10"
      >
        <path d="M9.5 9V38M26 8.6 14 23.5 26 38.4M40.5 13.5H29.5V33.5H38.5V24H33.5" />
      </g>
      <path d="M7 39h34v3H7z" fill="#0e0f10" />
    </svg>
  );
}

/** Logo: işaret + iki satır firma adı. Ekran okuyucular tam firma adını okur. */
export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const { line1, line2, full } = site.brand;
  return (
    <span className="flex items-center gap-3 whitespace-nowrap">
      <LogoMark className={size === "sm" ? "h-9 w-9" : "h-11 w-11"} />
      <span className="sr-only">{full}</span>
      <span aria-hidden className="flex flex-col">
        <span
          className={`font-display leading-none font-bold tracking-[.06em] text-white ${size === "sm" ? "text-[17px]" : "text-[19px]"}`}
        >
          {line1}
        </span>
        <span
          className={`mt-1 leading-none tracking-[.3em] text-accent ${size === "sm" ? "text-[10px]" : "text-[11px]"}`}
        >
          {line2}
        </span>
      </span>
    </span>
  );
}
