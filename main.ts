// Late Again: Funniest One-Line Excuse — make.fun entry.
// Writes a single one-line excuse to /output/entry.txt.
// Deterministic: same bytes on every run. No network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry I\u2019m late \u2014 a goose claimed the zebra crossing and refused to negotiate.";

// Contract guard: 1-159 chars, no CR/LF, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry must be 1-159 chars, got ${ENTRY.length}`);
}
// Byte guard: the gate counts characters, but the tie-break counts bytes
// (smaller wins), so the entry must also stay within 159 UTF-8 bytes.
const entryBytes = Buffer.from(ENTRY, "utf8");
if (entryBytes.length > 159) {
  throw new Error(`entry must be at most 159 UTF-8 bytes, got ${entryBytes.length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line (no CR/LF)");
}
if (!/\S/.test(ENTRY)) {
  throw new Error("entry must not be only whitespace");
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entryBytes);

// Deterministic self-check: re-read what was written and verify the bytes
// on disk match the entry exactly, so a partial or corrupted write fails
// loudly instead of silently scoring 0.
const written = readFileSync(outPath);
if (!written.equals(entryBytes)) {
  throw new Error("self-check failed: written bytes do not match entry");
}
