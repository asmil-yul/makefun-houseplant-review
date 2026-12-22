// One line: the annual performance review a houseplant files
// on its owner, in flat corporate appraisal language.
//
// Variants weighed: a Q3 drought in the water department
// (strong, but the quarter joke carries it alone), the cat
// promoted to the sunny spot (specific, slightly crowded),
// a 2/5 rating after a dry Q4 and a radiator incident (good
// verdict, weaker voice), and this one. Apologising to the
// plant by name is a real strength an owner would have, and
// remembering it exists every eleven days, usually mid-wilt,
// is the growth area no template review would invent.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Strengths: apologizes to me by name. Areas for growth: remembers I exist roughly every eleven days, usually mid-wilt.";

// The gate: exactly one line, kept well under 200 characters.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > 200) {
    throw new Error(`entry is ${entry.length} chars; keep it under 200`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars, review filed, plant still wilting, day eleven)`);
