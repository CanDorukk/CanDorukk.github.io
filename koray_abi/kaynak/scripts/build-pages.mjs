// GitHub Pages önizleme build'i: site https://candorukk.github.io/koray_abi/ alt klasöründen sunulur.
// Önizleme build'idir (noindex, geçici içerik); yayın korumaları değişmez. Çıktı: out/
import { spawnSync } from "node:child_process";
import process from "node:process";

const r = spawnSync("npm", ["run", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: {
    ...process.env,
    NEXT_PUBLIC_BASE_PATH: process.env.PAGES_BASE_PATH ?? "/koray_abi",
    NEXT_PUBLIC_SITE_URL: process.env.PAGES_SITE_URL ?? "https://candorukk.github.io",
  },
});
process.exit(r.status ?? 1);
