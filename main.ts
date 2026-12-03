// Sell Sunscreen to a Vampire — make.fun entry.
// Writes one line that sells sunscreen to a vampire to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no clock.
// Stdlib only, Node 22.
//
// The angle: skip the coffin, mirror and garlic jokes the whole field will
// reach for. A vampire's real loss is not the sunlight itself — it is every
// ordinary daytime moment it has cost him. Give him one he cannot refuse:
// his daughter's noon soccer game, four centuries missed. The sunscreen is
// not sun protection, it is a ticket back into his own family. The punchline
// lands on the vampire's own stakes — "the dad in the stands, not the ash
// in the parking lot" — funny because it is true, convincing because the
// buyer is not buying lotion, he is buying back a seat he lost 400 years ago.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your daughter's soccer game is at noon, and you've missed 400 years of them — SPF 100: be the dad in the stands, not the ash in the parking lot.";

// Gate self-check: the entry must be 1-199 characters, not only whitespace.
// Counted by code points ([...ENTRY].length), not UTF-16 units: the line is
// 144 characters / 146 bytes, comfortably inside the gate.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
