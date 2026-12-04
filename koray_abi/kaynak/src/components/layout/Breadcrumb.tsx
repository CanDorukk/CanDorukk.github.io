import Link from "next/link";
import { routes } from "@/lib/routes";

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav
      aria-label="Konum"
      className="flex gap-2 border-b border-line px-page py-[18px] text-[13px] text-fg-4"
    >
      <Link href={routes.home} className="text-fg-4">
        Ana Sayfa
      </Link>
      <span aria-hidden>/</span>
      <span className="text-fg" aria-current="page">
        {current}
      </span>
    </nav>
  );
}
