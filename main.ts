// Describe Your Cat in One Line — make.fun entry
// Writes ONE line (max 200 chars) describing the entrant's cat to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mochi, my one-eyed orange tabby, headbutts the door at 4 a.m. sharp, steals my chair the second I stand, and once shoved a cactus off the shelf while holding eye contact.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
