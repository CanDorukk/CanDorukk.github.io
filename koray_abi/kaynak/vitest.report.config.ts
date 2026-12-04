import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// İçerik raporu: npm run content:report (yayın build'inden önce otomatik çalışır).
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { environment: "node", include: ["scripts/content-report.test.ts"] },
});
