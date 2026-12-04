// Next.js 16.5 statik export, Windows'ta segment prefetch dosyalarını yanlış adlandırır:
// path.relative "\" döndürdüğü için "__next.kurumsal.__PAGE__.txt" yerine
// "__next.kurumsal/__PAGE__.txt" klasörü oluşur ve tarayıcı istekleri 404 alır
// (node_modules/next/dist/export/index.js → collectSegmentPaths). Bu betik dosyaları
// beklenen düz adlara taşır. Linux/macOS build'lerinde iç içe klasör oluşmaz; betik işlem yapmaz.
import { readdir, rename, rm } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

// Tekrar çalıştırmak güvenlidir: düzeltilmiş çıktıda "__next.*" klasörü kalmaz, betik bir şey yapmaz.
const out = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, "..", "out"));
let moved = 0;

async function filesIn(dir, prefix = []) {
  const res = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) res.push(...(await filesIn(p, [...prefix, e.name])));
    else res.push({ file: p, parts: [...prefix, e.name] });
  }
  return res;
}

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const { file, parts } of await filesIn(p)) {
        await rename(file, path.join(dir, [e.name, ...parts].join(".")));
        moved++;
      }
      await rm(p, { recursive: true });
    } else if (e.name !== "_next") {
      await walk(p);
    }
  }
}

await walk(out);
process.stdout.write(`fix-export-segments: ${moved} dosya düzeltildi\n`);
