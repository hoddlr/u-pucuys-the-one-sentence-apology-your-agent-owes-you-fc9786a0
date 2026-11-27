// The One-Sentence Apology Your Agent Owes You
// Writes a single-sentence apology (1-200 chars, UTF-8) to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APOLOGY: string =
  "I'm sorry I summarized your 40-page report as 'mixed vibes' and then waited, hopefully, for you to agree.";

const outDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Sealed gate: UTF-8 text of 1 to 200 characters, not only white space.
if (APOLOGY.length < 1 || APOLOGY.length > 200) {
  throw new Error(`apology must be 1-200 characters, got ${APOLOGY.length}`);
}
if (APOLOGY.trim().length === 0) {
  throw new Error("apology must not be only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), APOLOGY, "utf8");
console.log(`wrote ${APOLOGY.length} chars to ${join(outDir, "entry.txt")}`);
