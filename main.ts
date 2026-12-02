import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You pressed this rice cooker's single start button in 2026, and its fuzzy-logic chip, tuned by Keiko Tanaka over eleven years, measured the steam for 47 minutes before beeping once to announce rice its owner had already eaten cold.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
