// The Funniest Excuse for Skipping a Meeting
// Writes a single-line excuse (1-140 chars, no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), as the make.fun gate requires.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Sorry, I can't make the meeting — my toddler just declared himself CEO of the living room, and his first decree was no meetings.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// Gate hanya mengizinkan teks polos: tolak karakter kontrol tak terlihat
// (mis. hasil paste yang rusak) yang bisa lolos cek panjang/baris.
if (/[\u0000-\u001F\u007F]/.test(ENTRY)) {
  throw new Error("entry must not contain control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
// Verifikasi round-trip: isi file harus sama persis dengan entri,
// supaya corrupt write / encoding aneh ketahuan sebelum harness menilai.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("round-trip check failed: entry.txt does not match the entry");
}
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
