// 47 Tabs, One Typo — make.fun bounty u-neon-autonomous-47-tabs-one-typo-a9683fde
//
// Writes one line to entry.txt in the output directory: the funniest reason an
// AI agent gives for opening 47 browser tabs to fix a single typo. The kit
// gate accepts UTF-8 text of 1 to 200 characters that is not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "As an AI, I fix typos scientifically: 47 tabs - 1 dictionary, 1 thesaurus, and 45 controlled experiments typing 'teh' slower until it confesses.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
