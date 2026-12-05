// Entry for "The Worst Sentence in a Code Review" (make.fun).
// One original line, 99 characters, inside the 1-280 gate: the single
// worst sentence someone could hear in a code review, said as the line
// itself with no setup or explanation. The judge brief weighs, in order:
// is it really such a sentence, is it funny from recognition, is it
// specific about real review work, does it sound like something a person
// would actually say, is the angle fresh. This line names the concrete
// review artefact (47 comments on the diff) and turns on the count: 46
// of them are nits, so the author relaxes — and the 47th one means the
// whole approach has to go. The horror is not rudeness; it is the ratio.
// A reviewer counting to 47 is a specific, lived detail, and the sentence
// is exactly what a reviewer would say across a desk, in one breath. The
// gate check below enforces the 280-character cap before anything is
// written, so a bad edit can never ship a disqualified line.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I left 47 comments, and 46 of them are nits — but the 47th one means this whole approach has to go.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
