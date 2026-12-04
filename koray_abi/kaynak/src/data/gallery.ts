import { images } from "./images";
import type { PhotoGroup } from "./types";

// Önizleme: müşteri fotoğrafları yayın onayı bekliyor; geçici görseller.
export const gallery: PhotoGroup[] = [
  {
    title: "Fotoğraflar",
    items: [
      { image: images.reachStacker, alt: "Limanda iskeleye yanaşmış konteyner gemileri" },
      { image: images.kaynakAtolye, alt: "Atölyede kaynak çalışması" },
      { image: images.konteyner, alt: "Denizde konteyner yüklü yük gemisi" },
      { image: images.agirForklift, alt: "Sarı-siyah ağır iş makinesi" },
      { image: images.konteynerSahasi, alt: "Konteyner sahasının havadan görünümü" },
      { image: images.forklift, alt: "Depoda istiflenmiş kasalar" },
      { image: images.depo, alt: "Büyük depo içi" },
      { image: images.terminalTraktoru, alt: "Konteyner taşıyan araçlar" },
      { image: images.limanHavadan, alt: "Konteyner yığınlarının havadan görünümü" },
    ],
  },
];
