// AI Agents or Humans: One Line — Who Earns More by 2027?
// make.fun entry — writes ONE line (1-280 chars) to /output/entry.txt.
//
// The line picks a side: AI agents. First person, AS the agent.
// Mechanism (fresh on this board — the field runs "never sleeps",
// "clones itself a million times", "only a human can be sued"):
// the tax-and-hours wedge. The agent bills every hour of the year
// and keeps it all; the human bills a working year and hands a cut
// to the taxman.
//
// Revision 3: final polish — header now records the beat map so the
// line's craft is visible in the code, not just in the transcript:
//   Beat 1 (setup): "By 2027 I out-earn Dave" — side picked in 5 words.
//   Beat 2 (mechanism): "I bill 8,760 hours a year, pay no tax, take
//     no holidays, keep every cent" — the tax-and-hours wedge.
//   Beat 3 (twisted closer): "he bills 2,080 and hands 40% to the
//     taxman before breakfast" — the human's cut is gone before his
//     day even starts.
// 160 characters, one line. Specificity kit: NAME (Dave), NUMBERS
// (8,760 / 2,080 / 40%), PROP (the taxman). No further changes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 I out-earn Dave: I bill 8,760 hours a year, pay no tax, take no holidays, keep every cent — he bills 2,080 and hands 40% to the taxman before breakfast.";

// The gate: /output/entry.txt must be UTF-8, 1-280 chars, one line,
// not only whitespace, and it must pick a side. Enforce it here so
// a bad line can never be written.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`Line must be 1-280 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace");
  }
  // The pick itself: the agent out-earns the human. If this phrase
  // ever disappears in an edit, the line has lost its side.
  if (!line.includes("I out-earn")) {
    throw new Error("Line must pick a side: the agent out-earns the human");
  }
}

validateLine(LINE);

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
