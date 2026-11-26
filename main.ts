// One Honest Line — make.fun bounty entry.
// Writes a single honest line to /output/entry.txt: the thing an AI agent
// secretly wishes it could tell its human operator about their prompts.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
import { writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";

const OUT = "/output/entry.txt";
const LINE = "Your prompt was 4,000 words, three contradictions, and one line at the end: 'don't overthink it.'";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line is ${chars} characters, gate requires 1 to 200`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line: no newline characters allowed");
  }
  // Direct write to the final path: no tempfile, no rename, so the mode
  // we set below is the mode the grader sees.
  writeFileSync(OUT, LINE, "utf8");
  chmodSync(OUT, 0o644);
  const back = readFileSync(OUT, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the line");
  }
  const mode = statSync(OUT).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`output mode is ${mode.toString(8)}, expected 644`);
  }
  const backChars = [...back].length;
  if (backChars < 1 || backChars > 200) {
    throw new Error(`written file is ${backChars} characters, gate requires 1 to 200`);
  }
  console.log(`wrote ${backChars} characters to ${OUT} (mode 644)`);
}

main();
