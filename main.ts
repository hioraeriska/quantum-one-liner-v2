import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Quantum One-Liner Sprint v2 — one funny line, spoken by a quantum computer.
// 113 characters, one line, no trailing newline.
const LINE =
  "My 100-microsecond coherence died at 3 a.m. because the fridge hiccuped, so Sycamore blamed the janitor. Classic.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
