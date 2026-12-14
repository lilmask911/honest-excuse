// Honest-excuse entry: Thursday trusted Friday.
// This program writes that confession into entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HONEST_EXCUSE =
  "It slipped because Tuesday was meetings about the deadline, Wednesday was recovery, and Thursday I trusted Friday.";

function verifyHonesty(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`honest excuse must be 1-160 chars, got ${text.length}`);
  }
}

verifyHonesty(HONEST_EXCUSE);

const deadlineDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(deadlineDir, { recursive: true });
const targetFile = join(deadlineDir, "entry.txt");
writeFileSync(targetFile, HONEST_EXCUSE + "\n", "utf8");
console.log(`honest excuse confessed (${HONEST_EXCUSE.length} chars)`);
// Repeat the confession plainly, no meeting required.
console.log(HONEST_EXCUSE);
