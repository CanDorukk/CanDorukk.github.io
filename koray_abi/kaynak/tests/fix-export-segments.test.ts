import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";
import { afterEach, describe, expect, it } from "vitest";

const run = (dir: string) =>
  execFileSync(process.execPath, ["scripts/fix-export-segments.mjs", dir], { encoding: "utf8" });

const tree = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile())
    .map((e) => path.relative(dir, path.join(e.parentPath, e.name)).split(path.sep).join("/"))
    .sort();

let dir = "";
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const put = (rel: string) => {
  mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
  writeFileSync(path.join(dir, rel), rel);
};

describe("fix-export-segments", () => {
  it("Windows düzenini düzeltir, tekrar çalıştırınca değişiklik yapmaz", () => {
    dir = mkdtempSync(path.join(tmpdir(), "seg-"));
    put("index.html");
    put("__next._tree.txt");
    put("kurumsal/index.html");
    put("kurumsal/__next.kurumsal/__PAGE__.txt");
    put("hizmetler/revizyon/__next.hizmetler/$d$slug/__PAGE__.txt");
    put("_next/static/chunks/a.js");
    expect(run(dir)).toContain("2 dosya");
    const fixed = tree(dir);
    expect(fixed).toContain("kurumsal/__next.kurumsal.__PAGE__.txt");
    expect(fixed).toContain("hizmetler/revizyon/__next.hizmetler.$d$slug.__PAGE__.txt");
    expect(fixed).toContain("_next/static/chunks/a.js");
    expect(run(dir)).toContain("0 dosya");
    expect(tree(dir)).toEqual(fixed);
  });

  it("Linux/macOS düzeninde (düz dosya adları) hiçbir şeyi değiştirmez", () => {
    dir = mkdtempSync(path.join(tmpdir(), "seg-"));
    put("kurumsal/__next.kurumsal.__PAGE__.txt");
    put("hizmetler/revizyon/__next.hizmetler.$d$slug.__PAGE__.txt");
    const before = tree(dir);
    expect(run(dir)).toContain("0 dosya");
    expect(tree(dir)).toEqual(before);
  });
});
