import type { NextConfig } from "next";

// Alt klasör yayını (bkz. src/lib/base-path.ts, scripts/build-pages.mjs). Normalde boş.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
if (basePath && !/^\/[A-Za-z0-9_-]+$/.test(basePath)) {
  throw new Error(`NEXT_PUBLIC_BASE_PATH "/klasor" biçiminde olmalı: "${basePath}"`);
}

const nextConfig: NextConfig = {
  output: "export",
  ...(basePath ? { basePath } : {}),
  trailingSlash: true,
  images: {
    // Statik export: görseller build öncesi scripts/optimize-images.mjs ile WebP varyantlarına dönüştürülür.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
    imageSizes: [256, 384],
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
