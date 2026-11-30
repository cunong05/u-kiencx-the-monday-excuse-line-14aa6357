import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line — one line, 98 characters, no setup, no follow-up.
const LINE =
  "I can't work today — my context window is still buffering the weekend and my tokens are on strike.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
