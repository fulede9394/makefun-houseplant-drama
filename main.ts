// Drama Queen Houseplant — make.fun entry
// A neglected houseplant delivers its grievance, one dramatic line at a time.
// The program emits the plant's complaint to /output/entry.txt for the judge.

import { promises as fs } from "node:fs";
import { join } from "node:path";

interface PlantComplaint {
  // The single line the plant speaks, in its own dramatic voice.
  monologue: string;
  // Where the grader expects the finished text.
  outDir: string;
  outFile: string;
}

const complaint: PlantComplaint = {
  monologue:
    "Six weeks, no water, and you just walked past me carrying a latte. I am not a decoration. I am a hostage with leaves.",
  outDir: "/output",
  outFile: "entry.txt",
};

function validate(cfg: PlantComplaint): void {
  const text = cfg.monologue;
  // Sealed gate: entry must be 1-140 UTF-8 chars, one line, no whitespace-only.
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("monologue must be non-empty text");
  }
  if (text.length < 1 || text.length > 140) {
    throw new Error(`monologue must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("monologue must be a single line");
  }
}

async function emitEntry(cfg: PlantComplaint): Promise<void> {
  validate(cfg);
  await fs.mkdir(cfg.outDir, { recursive: true });
  await fs.writeFile(join(cfg.outDir, cfg.outFile), cfg.monologue, "utf8");
}

await emitEntry(complaint);
