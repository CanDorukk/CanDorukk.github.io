import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { categories } from "@/data/categories";
import { home } from "@/data/home";
import { withBase } from "@/lib/base-path";
import { publishedProducts } from "@/lib/catalog";
import { routes } from "@/lib/routes";

/**
 * Demo 6 hero: ortalanmış başlık, katalog arama kutusu ve kategori bağlantıları.
 * Yayında ilan yokken arama kutusu gösterilmez (aranacak ilan yok); kategori bağlantıları kalır.
 */
export function Hero() {
  const h = home.hero;
  return (
    <section className="relative flex min-h-[560px] items-center bg-side">
      <CoverImage
        image={h.image}
        alt={h.imageAlt}
        sizes="(min-width: 1180px) calc(100vw - 256px), 100vw"
        priority
      />
      <div className="absolute inset-0 bg-[rgba(14,15,16,.78)]" />
      <div className="relative mx-auto w-full max-w-[880px] px-page py-16 text-center">
        <div className="mb-4 text-[12px] tracking-[.3em] text-accent uppercase">{h.eyebrow}</div>
        <h1 className="mt-0 mb-3.5 font-display text-[clamp(34px,4.4vw,48px)] leading-[1.05] font-bold text-balance text-white">
          {h.titleLine1} {h.titleLine2}
        </h1>
        <p className="mx-auto mt-0 mb-7 max-w-[560px] leading-[1.6] text-fg-2">{h.text}</p>
        {publishedProducts().length > 0 && (
          <form
            action={withBase(routes.catalog)}
            method="get"
            role="search"
            className="mx-auto flex max-w-[620px] bg-white"
          >
            <input
              type="search"
              name="q"
              maxLength={80}
              placeholder={h.searchPlaceholder}
              aria-label={h.searchPlaceholder}
              className="min-w-0 flex-1 border-0 bg-transparent px-[18px] py-4 text-bg outline-none"
            />
            <button
              type="submit"
              className="on-accent cursor-pointer border-0 bg-accent px-[26px] font-semibold text-bg"
            >
              {h.searchButton}
            </button>
          </form>
        )}
        <div className="mt-[18px] flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={routes.category(c.slug)}
              className="border border-chip px-3 py-1.5 text-[13px] text-fg hover:border-accent hover:text-accent"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
