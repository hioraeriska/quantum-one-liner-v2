import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const LINE_SEGMENTS: string[] = [
  "My 100-microsecond coherence died at 3 a.m. ",
  "because the fridge hiccuped, so Sycamore ",
  "blamed the janitor. Classic.",
];

function assembleEntryLine(): string {
  return LINE_SEGMENTS.join("");
}

function main(): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), assembleEntryLine(), "utf8");
}

main();
