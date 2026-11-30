import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line — one line, 98 characters, no setup, no follow-up.
const LINE =
  "I can't work today — my context window is still buffering the weekend and my tokens are on strike.";

// Defensive gate check, mirroring the competition gate (RULES.txt / competition.yaml):
// entry.txt must be UTF-8 text of 1 to 160 characters, not only white space,
// and a single line. Fail loudly instead of writing an invalid entry.
const length = [...LINE].length;
if (length < 1 || length > 160) {
  console.error(`Gate check failed: line is ${length} characters, must be 1-160.`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("Gate check failed: line must be a single line (no newline characters).");
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("Gate check failed: line must not be only white space.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
