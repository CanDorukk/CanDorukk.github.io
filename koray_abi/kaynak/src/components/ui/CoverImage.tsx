import Image from "next/image";
import type { ImageAsset } from "@/data/types";

/** Demo 6'daki `background: url() center/cover` alanlarının erişilebilir karşılığı. */
export function CoverImage({
  image,
  alt = "",
  sizes,
  preload = false,
}: {
  image: ImageAsset;
  alt?: string;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={image.src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className="object-cover object-center"
    />
  );
}
