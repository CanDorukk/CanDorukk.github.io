import { defineConfig, devices } from "@playwright/test";
import process from "node:process";

// e2e testleri build çıktısı (out/) üzerinde, statik sunucuyla çalışır: önce `npm run build`.
const PORT = 4173;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Yerelde kurulu Chrome kullanılır; CI'da `npx playwright install chromium` ile indirilen tarayıcı.
    ...devices["Desktop Chrome"],
    channel: process.env.CI ? undefined : "chrome",
  },
  webServer: {
    command: `npx --yes serve@14.2.5 out -l ${PORT} --no-port-switching`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
});
