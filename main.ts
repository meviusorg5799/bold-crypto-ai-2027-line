// One Bold Line: Crypto and AI Predictions for 2027
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22+ stdlib only. The entry text lives in entry.txt next to this
// script; this program copies it verbatim so the output is deterministic.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "entry.txt");
if (!existsSync(source)) {
  throw new Error(`entry.txt missing next to main.ts (looked in ${scriptDir})`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.txt"));
