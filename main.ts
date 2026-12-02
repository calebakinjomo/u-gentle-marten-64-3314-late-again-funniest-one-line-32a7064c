// Late Again: Funniest One-Line Excuse — make.fun entry.
// Writes a single one-line excuse to /output/entry.txt.
// Deterministic: same bytes on every run. No network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry I\u2019m late \u2014 a goose claimed the zebra crossing and refused to negotiate.";

// Contract guard: 1-159 chars, no CR/LF, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry must be 1-159 chars, got ${ENTRY.length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line (no CR/LF)");
}
if (!/\S/.test(ENTRY)) {
  throw new Error("entry must not be only whitespace");
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
