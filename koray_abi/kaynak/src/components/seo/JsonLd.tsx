/** schema.org yapılandırılmış verisi. `data` null ise hiçbir şey basılmaz. */
export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      // JSON.stringify + "<" kaçışı: veri yalnızca kendi veri dosyalarımızdan gelir.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
