import Image from "next/image";
import type { ImageAsset } from "@/data/types";

/**
 * Demo 6'daki `background: url() center/cover` alanlarının erişilebilir karşılığı.
 * fit: fotoğraf kırpılmadan sığdırılır; boş kalan kenarları aynı fotoğrafın bulanık, koyu
 * kopyası doldurur (aynı dosya, ek indirme yok).
 */
export function CoverImage({
  image,
  alt = "",
  sizes,
  priority = false,
  fit = false,
}: {
  image: ImageAsset;
  alt?: string;
  sizes: string;
  /** Ekranın üstündeki LCP görseli: tembel yükleme kapalı, fetchpriority="high". */
  priority?: boolean;
  fit?: boolean;
}) {
  if (fit)
    return (
      <span className="absolute inset-0 block overflow-hidden">
        <Image
          src={image.src}
          alt=""
          aria-hidden
          fill
          sizes={sizes}
          loading={priority ? "eager" : undefined}
          className="scale-110 object-cover opacity-45 blur-2xl"
        />
        <Image
          src={image.src}
          alt={alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="object-contain"
        />
      </span>
    );
  return (
    <Image
      src={image.src}
      alt={alt}
      fill
      sizes={sizes}
      loading={priority ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      className="object-cover object-center"
      style={image.position ? { objectPosition: image.position } : undefined}
    />
  );
}
