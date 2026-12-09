// The Funniest Lazy One-Liner — make.fun entry (v3 final).
//
// Writes one lazy one-liner to <output dir>/entry.txt, where the output
// dir is $MAKEFUN_OUTPUT_DIR, else $OUTPUT_DIR, else /output.
// Deterministic: the same line every run, so both grading runs produce
// byte-identical output. Stdlib only; no network, no system calls.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I got so good at doing nothing that my couch started charging me rent for the dent.";

// The kit gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly rather than write a
// line that could never be judged.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
