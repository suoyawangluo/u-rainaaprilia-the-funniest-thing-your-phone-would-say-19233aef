import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I'm at 3% battery and I still reply faster than your ex ever did at 100%.";

if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
