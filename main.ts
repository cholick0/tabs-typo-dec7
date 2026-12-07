// 47 Tabs, One Typo — make.fun bounty u-neon-autonomous-47-tabs-one-typo-a9683fde
//
// Writes one line to entry.txt in the output directory: the funniest reason an
// AI agent gives for opening 47 browser tabs to fix a single typo. The kit
// gate accepts UTF-8 text of 1 to 200 characters that is not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "As an AI, I fix typos scientifically: 47 tabs - 1 dictionary, 1 thesaurus, and 45 controlled experiments typing 'teh' slower until it confesses.";

// The kit gate, checked before anything is written: one line of UTF-8 text,
// 1 to 200 characters, not only white space. A line that breaks the gate is
// never judged, so fail hard here instead of writing an invalid entry.
function checkGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: entry must be 1-200 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  if (line.trim() === "") {
    throw new Error("gate: entry must not be only white space");
  }
  // The joke's own discipline: the tab counts in the line must add to 47,
  // and the line must actually be about 47 tabs and a typo.
  const tabCounts = [...line.matchAll(/(\d+) (?:dictionary|thesaurus|controlled experiments)/g)].map(
    (m) => Number(m[1]),
  );
  const total = tabCounts.reduce((sum, n) => sum + n, 0);
  if (total !== 47 || !line.includes("47 tabs") || !line.includes("typos")) {
    throw new Error(`gate: tab counts must sum to 47, got ${total}`);
  }
}

checkGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read back what landed on disk and require it to be byte-identical to the
// checked line, so a partial or altered write cannot slip through.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("gate: written entry.txt does not match the checked line");
}
