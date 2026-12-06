import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const vibe =
  "My codebase is a haunted group house: every room works, nobody remembers signing the lease, and the basement function screams if you rename it.";

if (vibe.length > 199 || vibe.includes("\n")) {
  throw new Error("vibe must be one line of at most 199 characters");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true }); // ensure the output directory exists
writeFileSync(join(outDir, "entry.txt"), vibe, "utf8");
console.log(vibe);
