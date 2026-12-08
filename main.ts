// One Line, Anyone: Advice for a Fresh Start — make.fun entry.
//
// The program writes one line of advice for someone starting over to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). The judge weighs,
// in order: advice a person can act on that day, warmth, a real specific
// insight about beginning again, freshness (no worn journey / chapter /
// silver-lining phrases), and craft. The line is 114 characters, one
// sentence: be gentle, finish one small thing today, and treat a fresh
// start as a kept promise rather than a grand plan.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Be gentle with yourself today and finish just one small thing — a fresh start is a kept promise, not a grand plan.";

// The gate only accepts 1 to 120 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 120) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-120`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
