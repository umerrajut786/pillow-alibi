// The Pillow's Alibi: one funny line, at most 160 characters, spoken by
// the pillow defending itself for making its owner late.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "I released him at seven; he rolled back, whispered 'five more minutes,' and made me an accomplice — check his drool for fingerprints.";
const cap = 160;

if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
// Echo the line so the run log shows exactly what was entered.
console.log(entry);
