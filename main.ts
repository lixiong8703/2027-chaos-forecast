import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line forecasting how chaotic the 2027 economic crisis
// will be, picked from 18 candidates by a pairwise knockout scored on the
// bounty's judge brief, in the brief's own order: a concrete scene, a real
// number, a thing a person would say out loud. The school run turned into
// a walking bus is the scene, $130 a barrel is the IMF's adverse-scenario
// oil price (WEO October 2026: oil at $130 through Q1 2027 cuts 2027
// growth by 0.5 points), and the mother's headcount is the spoken line.
// It dodges the crowded angles (eggs at $18, milk on the shelf, rent in
// rice, rent in dollars) and the number is a cause, not a label: the oil
// price is why the tank runs dry. No decimal-point numbers, so the line
// reads as one sentence under any naive split. R4 (2026-12-07): the line
// now opens with "2027: " to pin the year in the line itself (R3 M-1 fix);
// the year prefix is part of the entry, not a label.
// Runner-up, beaten in the final on the brief's third criterion (its
// image is vivid but its spoken line is a cabbie's shrug, less quotable
// and less repeatable than a mother's headcount):
// "Oil hits $130 and the pump reads like a ransom note, so the cabbie
// just laughs: \"Same fare, half the tank, welcome to 2027.\""
const LINE =
  "2027: $130 oil, the school run becomes a walking bus, and a mother counts heads: \"Eight kids, one tank, no excuses.\"";

// Gate self-check, mirroring the house gate (competition.yaml -> Gate):
// the file must be UTF-8 text of 1-140 characters, a single line, not only
// white space. The description also asks for one sentence, so a single
// sentence is checked too.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  const sentences = line
    .replace(/["')\]]+$/, "")
    .split(/[.!?]+/)
    .filter((s) => /[A-Za-z0-9]/.test(s));
  if (sentences.length !== 1) {
    throw new Error(`entry must be a single sentence, got ${sentences.length}`);
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
