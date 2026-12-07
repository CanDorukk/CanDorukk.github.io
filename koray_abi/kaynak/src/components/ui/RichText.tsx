import Link from "next/link";
import { Fragment } from "react";

const LINK = /\[([^\]]+)\]\((\/[^)]*)\)/g;

/**
 * Veri dosyalarındaki paragraflar için: "[metin](/yol/)" parçalarını site içi bağlantıya çevirir,
 * geri kalanı düz metin olarak bırakır. Bağlantı rengi sitenin varsayılan bağlantı stilidir.
 */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]!}>
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return parts.map((p, i) => <Fragment key={i}>{p}</Fragment>);
}

/** Düz metin karşılığı (meta açıklama, llms.txt): bağlantı işaretleri kaldırılır. */
export const plainText = (text: string) => text.replace(LINK, "$1");
