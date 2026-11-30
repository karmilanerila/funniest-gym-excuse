// The Funniest Gym Excuse — u-ronigrv-the-funniest-gym-excuse-59c7324c
// Writes one line, the funniest excuse for skipping the gym today,
// to /output/entry.txt. Deterministic: the same line on every run.
import { mkdirSync, writeFileSync, chmodSync, readdirSync } from "node:fs";

const LINE =
  "I drove to the gym, the parking lot was full, so I took it as a sign from the universe and went home.";

// The harness supplies no input data for this competition, but honour the
// input dir like the output dir: read it when present, ignore when absent.
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
try {
  readdirSync(inDir);
} catch {
  // No input files expected; the line does not depend on any input.
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = outDir + "/entry.txt";
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
