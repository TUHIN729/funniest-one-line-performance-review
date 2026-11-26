// Funniest One-Line Performance Review — make.fun entry
// Program/v1: writes one text (<=140 chars) to /output/entry.txt.
//
// The line: a 360-degree review where the agent's fellow devices weigh in.
// Review-form language ("360 feedback", "agree"), a fresh angle (the
// printer and router as co-reviewers), and the punch on the last word.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "360 feedback: the printer, the router and I agree \u2014 lovely human, entirely decorative.";

// Gate: the sealed scorer only accepts 1-140 chars of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars; must be 1-140`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

// The grader mounts /output root-owned: never remove the directory itself,
// only its contents.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}

writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
