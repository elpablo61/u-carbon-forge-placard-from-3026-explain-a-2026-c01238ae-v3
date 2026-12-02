// Placard from 3026 — museum label for a 2026 rice cooker, written as if
// displayed in the year 3026. One sentence, 231 characters, no trailing
// newline: the placard text itself is the entry, copied verbatim to
// entry.txt by this script.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You pressed this rice cooker's single start button in 2026, and its fuzzy-logic chip, tuned by Keiko Tanaka over eleven years, measured the steam for 47 minutes before beeping once to announce rice its owner had already eaten cold.";

if (!ENTRY) throw new Error("entry must not be empty");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
