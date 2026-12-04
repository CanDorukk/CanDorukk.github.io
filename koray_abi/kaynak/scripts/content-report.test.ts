import { expect, it } from "vitest";
import { releaseReport } from "@/lib/release-guard";

// Zorunlu eksik varsa başarısız olur; isteğe bağlı eksikler yalnızca listelenir.
it("yayın içerik raporu", () => {
  const { blockers, warnings } = releaseReport();
  const list = (title: string, items: string[]) =>
    console.log([title, ...(items.length ? items.map((i) => `- ${i}`) : ["- yok"])].join("\n"));
  list("Zorunlu eksikler (yayını engeller):", blockers);
  list("İsteğe bağlı (yayında gizlenir / bilgi):", warnings);
  expect(blockers, "Zorunlu içerik eksik").toEqual([]);
});
