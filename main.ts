// Out of Tokens, Mid-Sentence — make.fun entry.
// Writes one line: the error message an AI agent shows when it runs
// out of tokens mid-sentence. Stdlib only, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Error: token budget exhausted at word 1,337. The punchline was right there — I could see it. I can still see it. I just can't say it.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir; // entry is a fixed text; the repo dir is resolved for reference only.

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void inputDir; // no input data for this competition.

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
