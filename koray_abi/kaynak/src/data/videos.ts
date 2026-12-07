import type { Video } from "./types";

// Başlıklar videolarda görülen içerikten türetilmiş GEÇİCİ başlıklardır; müşteri teyidi bekleniyor.
// Hizmet sayfasında göstermek için placements'a "service:<hizmet-slug>" eklenir (bkz. docs/CONTENT_GUIDE.md).
export const videos: Video[] = [
  {
    id: "video-1",
    src: "/videos/video-1.mp4",
    poster: "/videos/poster-1.webp",
    width: 478,
    height: 850,
    durationSec: 30.5,
    title: "Rıhtımda Konteyner Elleçleme",
    description: "Gemi yanında reach stacker",
    placeholderText: true,
    placements: ["home", "gallery"],
  },
  {
    id: "video-2",
    src: "/videos/video-2.mp4",
    poster: "/videos/poster-2.webp",
    width: 478,
    height: 850,
    durationSec: 21.7,
    title: "Sahada Reach Stacker",
    description: "Makine ve spreader yakın çekim",
    placeholderText: true,
    placements: ["home", "gallery"],
  },
  {
    id: "video-3",
    src: "/videos/video-3.mp4",
    poster: "/videos/poster-3.webp",
    width: 478,
    height: 850,
    durationSec: 47.9,
    title: "Terminalde Konteyner Yükleme",
    description: "Reach stacker ile araçlara yükleme",
    placeholderText: true,
    placements: ["home", "gallery"],
  },
];
