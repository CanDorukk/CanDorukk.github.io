/**
 * Alt klasör yayını (ör. GitHub Pages önizlemesi: /koray_abi). Normal ve yayın build'inde boştur;
 * site alan adının kökünden sunulur. next/link ve Next'in kendi dosyaları basePath'i kendisi ekler;
 * public/ altındaki dosyalara verilen yollar (görsel, video, font, form action) withBase ile yazılır.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) => (path.startsWith("/") ? `${basePath}${path}` : path);
