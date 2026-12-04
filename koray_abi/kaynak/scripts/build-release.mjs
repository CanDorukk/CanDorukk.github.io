// Yayın build'i: gerçek alan adı ve geçici içerik kontrolleri zorunlu (bkz. src/lib/env.ts, release-guard.ts).
import { spawnSync } from "node:child_process";
import process from "node:process";

const shell = process.platform === "win32";
const report = spawnSync("npm", ["run", "content:report"], { stdio: "inherit", shell });
if (report.status !== 0) {
  process.stderr.write(
    "\nYayın build'i durduruldu: zorunlu içerik eksik (yukarıdaki rapora bakın).\n",
  );
  process.exit(1);
}

const img = spawnSync(process.execPath, ["scripts/optimize-images.mjs"], { stdio: "inherit" });
if (img.status !== 0) process.exit(img.status ?? 1);

const r = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell,
  env: { ...process.env, SITE_RELEASE: "true" },
});
if (r.status !== 0) process.exit(r.status ?? 1);

const fix = spawnSync(process.execPath, ["scripts/fix-export-segments.mjs"], { stdio: "inherit" });
process.exit(fix.status ?? 1);
