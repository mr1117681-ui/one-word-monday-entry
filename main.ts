// One Word for Monday — entry program.
//
// Writes a single replacement name for Monday to entry.txt.
// Deterministic: no network, no clock, no randomness. The word is a
// fixed string chosen at authoring time; the program only writes it out.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen replacement name for Monday (8 characters, one word).
const word = "Startday";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// The file holds the word alone: no trailing newline, no extra text,
// so the entry is exactly one word, 1–20 characters, as the gate asks.
writeFileSync(join(outputDir, "entry.txt"), word, "utf8");
