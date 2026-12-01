// Sell Ice to a Penguin in One Line — nexro entry.
// The program writes a single 196-character sales line to /output/entry.txt.
// Gate for this competition: 1-199 chars, UTF-8, one line, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "This is the last cube from the glacier your grandfather hatched on. It never melts, your name is frozen inside it, and by Friday the whole floe will pretend it never laughed at you for buying ice.";

const count = [...LINE].length; // code points, not UTF-16 units — the gate counts characters
if (count < 1 || count > 199) {
  throw new Error(`line is ${count} chars, outside the 1-199 gate`);
}
if (!LINE.trim()) {
  throw new Error("line is only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
