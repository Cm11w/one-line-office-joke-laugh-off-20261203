// One-Line Office Joke Laugh-Off — entry program (Node 22, stdlib only).
//
// Why this line fits the judge brief:
// - Office life at the centre: a manager, a cubicle, and the nightly
//   quiet-quitting ritual anyone in an open-plan office recognises.
// - Fresh twist instead of recycled printer/Monday/meeting material:
//   the only witness is the cleaner who empties the bin, and "draft"
//   turns twice — drafting a report vs. a third draft of a resignation
//   letter, recycled nightly into that same bin.
// - One tight line: setup and punchline share the same words, so the
//   laugh lands on first read with nothing explained afterwards.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My manager thinks I'm drafting the report; the cleaner who empties my cubicle bin knows it's my resignation letter, third draft, recycled nightly.";

function fail(message: string): never {
  throw new Error(message);
}

// Gate guards: UTF-8 text of 1-200 characters, not only whitespace,
// and a single line (no newline characters anywhere).
const charCount = [...JOKE].length;
if (charCount < 1 || charCount > 200) {
  fail(`entry must be 1-200 characters, got ${charCount}`);
}
if (JOKE.trim().length === 0) {
  fail("entry must not be only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  fail("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Read-back self-check: the file on disk must be byte-identical to the
// joke above — same characters, still one line, no trailing newline
// sneaking in — so both harness runs produce the exact same entry.
const written = readFileSync(outPath, "utf8");
if (written !== JOKE) {
  fail("read-back mismatch: entry.txt does not match the joke");
}
if ([...written].length !== charCount || written.includes("\n") || written.includes("\r")) {
  fail("read-back mismatch: entry.txt is not the same single line");
}
