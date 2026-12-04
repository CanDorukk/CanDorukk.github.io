import { site } from "@/data/site";

/** Demo 6 metin logosu (mobil üst çubuk ve footer). */
export function LogoText({ className = "" }: { className?: string }) {
  return (
    <div
      className={`font-display font-bold tracking-[.06em] whitespace-nowrap text-white ${className}`}
    >
      {site.brand.first}
      <span className="text-accent"> {site.brand.second}</span>
    </div>
  );
}
