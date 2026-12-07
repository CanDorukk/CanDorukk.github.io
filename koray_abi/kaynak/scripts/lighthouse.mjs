// Lighthouse ölçümü (out/ üzerinde): npm run build && npm run lighthouse
// Önizleme build'i bilerek noindex olduğundan yalnızca "is-crawlable" denetimi atlanır.
// Ham raporlar: lighthouse/ (git'e eklenmez).
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import process from "node:process";

const PORT = 4174;
const base = `http://localhost:${PORT}`;
const pages = [
  "/",
  "/urunler/",
  "/urunler/kategori/reach-stacker/",
  "/hizmetler/revizyon/",
  "/galeri/",
  "/iletisim/",
  "/urunler/kalmar-drs4531-s5-reach-stacker/",
];
const shell = process.platform === "win32";
mkdirSync("lighthouse", { recursive: true });

const server = spawn("npx", ["--yes", "serve@14.2.5", "out", "-l", String(PORT)], {
  shell,
  stdio: "ignore",
});
for (let i = 0; i < 60; i++) {
  if (
    await fetch(base).then(
      () => true,
      () => false,
    )
  )
    break;
  await new Promise((r) => setTimeout(r, 500));
}

const rows = [];
try {
  for (const preset of ["mobile", "desktop"]) {
    for (const p of pages) {
      const file = `lighthouse/${preset}${p.replace(/\//g, "_") || "_"}.json`;
      const args = [
        "--yes",
        "lighthouse@13.7.0",
        base + p,
        "--quiet",
        "--output=json",
        `--output-path=${file}`,
        "--chrome-flags=--headless=new",
        "--skip-audits=is-crawlable",
        ...(preset === "desktop" ? ["--preset=desktop"] : []),
      ];
      spawnSync("npx", args, { shell, stdio: "inherit" });
      const r = JSON.parse(readFileSync(file, "utf8"));
      const c = r.categories;
      const a = r.audits;
      rows.push({
        preset,
        page: p,
        perf: Math.round(c.performance.score * 100),
        a11y: Math.round(c.accessibility.score * 100),
        bp: Math.round(c["best-practices"].score * 100),
        seo: Math.round(c.seo.score * 100),
        lcp: a["largest-contentful-paint"].displayValue,
        cls: a["cumulative-layout-shift"].displayValue,
        tbt: a["total-blocking-time"].displayValue,
        kb: Math.round(a["total-byte-weight"].numericValue / 1024),
      });
    }
  }
} finally {
  server.kill();
  if (shell) spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
}
console.table(rows);
