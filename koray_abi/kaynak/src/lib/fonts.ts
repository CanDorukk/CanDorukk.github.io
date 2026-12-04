import { withBase } from "./base-path";

/**
 * Demo 6 ile aynı @font-face tanımları (latin + latin-ext; vietnamese alt kümesi gerekmiyor).
 * Dosyalar public/fonts altında. CSS dosyası yerine <head> içinde üretilir; böylece font yolları
 * alt klasör yayınında da (basePath) doğru olur.
 */
const RANGES = {
  "latin-ext":
    "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
  latin:
    "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
} as const;

const FACES: [family: string, file: string, weights: number[]][] = [
  ["Saira", "saira", [400, 500, 600, 700]],
  ["Saira Condensed", "saira-condensed", [600, 700]],
];

export const fontUrl = (name: string) => withBase(`/fonts/${name}.woff2`);

export const PRELOAD_FONTS = ["saira-400-latin", "saira-500-latin", "saira-condensed-700-latin"];

export const fontFaceCss = FACES.flatMap(([family, file, weights]) =>
  weights.flatMap((w) =>
    (Object.keys(RANGES) as (keyof typeof RANGES)[]).map(
      (sub) =>
        `@font-face{font-family:"${family}";font-style:normal;font-weight:${w};${family === "Saira" ? "font-stretch:normal;" : ""}font-display:swap;src:url("${fontUrl(`${file}-${w}-${sub}`)}") format("woff2");unicode-range:${RANGES[sub]}}`,
    ),
  ),
).join("");
