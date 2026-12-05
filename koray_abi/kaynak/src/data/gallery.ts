import { images, photo } from "./images";
import type { PhotoGroup } from "./types";

// Galeri: müşterinin gönderdiği gerçek saha fotoğrafları, konuya göre gruplu.
// Fotoğraflar ilan değildir; makineler satılık/kiralık olarak sunulmaz.
export const gallery: PhotoGroup[] = [
  {
    title: "Makineler",
    items: [images.reachStackerSisu, images.agirForkliftHyster, images.forkliftSaha].map(photo),
  },
  {
    title: "Teknik Servis ve Tamir",
    items: [images.teknikServisTaslama, images.operatorKabini].map(photo),
  },
  {
    title: "Spreader Söküm ve Montaj",
    items: [
      images.spreaderSokumMontaj,
      images.spreaderTeknikCalisma,
      images.spreaderHidrolikDetay,
    ].map(photo),
  },
];
