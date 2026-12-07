import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { env } from "@/lib/env";
import { routes } from "@/lib/routes";
import { breadcrumbLd } from "@/lib/seo";

/**
 * Konum çubuğu. `path` verilirse arama motorları için BreadcrumbList yapılandırılmış verisi de
 * basılır (`parent`: ara sayfa, ör. kategori sayfasında "Ürünler ve Ekipmanlar"; `name`: yapılandırılmış
 * veride sayfanın adı, görünen metinden farklıysa).
 */
export function Breadcrumb({
  current,
  path,
  name,
  parent,
}: {
  current: string;
  path?: string;
  name?: string;
  parent?: { name: string; path: string } | { name: string; path: string }[];
}) {
  const parents = parent ? (Array.isArray(parent) ? parent : [parent]) : [];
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
      {path && (
        <JsonLd data={breadcrumbLd([...parents, { name: name ?? current, path }], env.siteUrl)} />
      )}
    </nav>
  );
}
