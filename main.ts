// Entry for make.fun: "Indonesia in One Line"
// Writes one line of at most 280 characters that promotes Indonesia
// to the world, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Watch the sun rise over Mount Bromo, then eat soto ayam from a street cart while the whole market wakes up around you \u2014 Indonesia in one morning.";

// Gate: the line must be 1-280 characters, not whitespace-only.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-280 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
