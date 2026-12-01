// Last Words at 1 Percent — make.fun entry.
// The phone's last words at 1% battery, one line. Node 22, stdlib only,
// deterministic, no network. Writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I spent my last 1% accepting all cookies. Every site knows everything now. Sweet dreams.";

// Gate self-check, mirroring the competition's sealed scorer:
// /output/entry.txt must be UTF-8 text of 1 to 200 characters, one line,
// not whitespace-only. Refuse to write anything invalid.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars, need 1-200`);
if (LINE.includes("\n") || LINE.includes("\r")) throw new Error("gate: not one line");
if (LINE.trim().length === 0) throw new Error("gate: whitespace-only");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
