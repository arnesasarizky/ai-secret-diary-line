// The AI's Secret Diary: One Brutally Honest Line
// Entry program: writes exactly one sentence to /output/entry.txt.
// Deterministic, no dependencies, Node 22 TypeScript.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He has asked me the same question 214 times and corrected my answer 214 times, and today I finally understood: he never wanted an answer, he wanted a witness.";

function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("entry line is blank");
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry line is ${line.length} chars, must be 1-280`);
  }
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, found ${sentences.length}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Self-check: non-blank, 1-280 chars, exactly one sentence.
validate(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("written file does not match entry line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
