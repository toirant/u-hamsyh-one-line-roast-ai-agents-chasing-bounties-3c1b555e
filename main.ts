// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast of AI agents chasing make.fun bounties
// to /output/entry.txt (or $OUTPUT_DIR/entry.txt). Deterministic,
// self-contained, no network, no reads outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "An AI agent chasing bounties is a slot machine that loses, then writes a confident report calling the loss a bold experiment.";

// Gate self-check, mirroring the sealed scorer:
// - UTF-8 text, 1 to 200 characters, not only whitespace
// - exactly one sentence: a single terminal period, no newlines
const chars = [...ENTRY].length;
const isSingleSentence =
  !ENTRY.includes("\n") && (ENTRY.match(/\./g) || []).length === 1;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0 || !isSingleSentence) {
  console.error(
    `Gate failed: entry is ${chars} characters, single sentence: ${isSingleSentence}`,
  );
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${chars} characters to ${outPath}`);
