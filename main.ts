// Last Slice, One Line — make.fun entry.
// Writes one line, in the voice of the last slice of pizza left in the box
// that nobody took, to /output/entry.txt (gate: 1-140 characters).
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "They fought over the crusts and left me under the fridge light — the last slice, six hours old and still the best thing in this box.";

// Gates from the competition: 1-140 characters, one line, in the voice of
// the last slice nobody took. Guard keeps a safety margin under the cap.
const MAX_CHARS = 135;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The line must read as one complete sentence spoken by the slice, so a
  // truncated or malformed copy fails loudly instead of reaching the judge.
  if (!line.endsWith(".")) {
    throw new Error("line must end on a complete sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
