import Link from "next/link";

/** Bağlantı çipleri: ana sayfa hero'sundaki kategori bağlantılarıyla aynı stil (Demo 6). */
export function LinkChips({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className="border border-chip px-3 py-1.5 text-[13px] text-fg hover:border-accent hover:text-accent"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}
