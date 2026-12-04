// public/images altındaki JPG/PNG dosyalarından WebP genişlik varyantları üretir → public/_img/
// (git'e eklenmez; `npm run build`/`dev` öncesi otomatik çalışır). Dosya güncelse atlanır.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";
import { IMAGE_WIDTHS, QUALITY, variantName } from "../src/lib/image-variants.mjs";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "public", "images");
const outDir = path.join(root, "public", "_img");

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(jpe?g|png)$/i.test(e.name)) yield p;
  }
}

await mkdir(outDir, { recursive: true });
let made = 0;
let skipped = 0;
for await (const file of walk(srcDir)) {
  const src = "/" + path.relative(path.join(root, "public"), file).split(path.sep).join("/");
  const { mtimeMs } = await stat(file);
  for (const w of IMAGE_WIDTHS) {
    const out = path.join(outDir, variantName(src, w));
    const done = await stat(out).catch(() => null);
    if (done && done.mtimeMs >= mtimeMs) {
      skipped++;
      continue;
    }
    await sharp(file)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out);
    made++;
  }
}
process.stdout.write(`optimize-images: ${made} üretildi, ${skipped} güncel\n`);
