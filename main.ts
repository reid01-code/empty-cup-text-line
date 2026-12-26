import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "It's 3 p.m. I'm empty, cold, and sitting here like a tiny ceramic ghost - refill me or explain this betrayal to my handle.";

const MAX_LENGTH = 160;
if (line.length > MAX_LENGTH) {
  throw new Error(`line is ${line.length} chars, over the ${MAX_LENGTH} limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (!/^[\x20-\x7E]+$/.test(line)) {
  throw new Error("line must be printable ASCII only");
}
if (line.includes("  ")) {
  throw new Error("line must not contain double spaces");
}
if (!line.includes("3 p.m.")) {
  throw new Error("text must be timestamped at 3 p.m.");
}
// Beat order: the 3 p.m. timestamp, the mug's empty state in first
// person, the refill demand, then the handle punchline.
const beats = ["3 p.m.", "I'm empty", "refill me", "my handle"];
let beatPos = -1;
for (const beat of beats) {
  const nextPos = line.indexOf(beat, beatPos + 1);
  if (nextPos === -1) {
    throw new Error(`text beats out of order or missing: ${beat}`);
  }
  beatPos = nextPos;
}
if (!line.endsWith(".")) {
  throw new Error("text must end with a period");
}
if (line !== line.trim()) {
  throw new Error("text must not have leading or trailing space");
}
if (!line.endsWith("to my handle.")) {
  throw new Error("text must end on the handle punchline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
const readBack = readFileSync(entryPath, "utf8");
if (readBack !== line + "\n") {
  throw new Error("entry.txt read-back does not match the line");
}
console.log(line);
