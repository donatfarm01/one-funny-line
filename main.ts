// One Funny Line — make.fun bounty entry (program/v1, node22).
// Writes a single original one-liner to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I asked my AI for a pep talk. It replied, \"Have you tried turning yourself off and on again?\"";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate: entry is ${text.length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
  for (const ch of text) {
    if (ch.codePointAt(0)! > 0x10ffff) {
      throw new Error("gate: entry must be valid UTF-8 text");
    }
  }
}

function verifyWritten(): void {
  const onDisk = readFileSync(OUTPUT_FILE, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error(
      `verifyWritten: file content differs from ENTRY (disk ${onDisk.length} chars, entry ${ENTRY.length} chars)`,
    );
  }
  gateCheck(onDisk);
  console.log("verifyWritten: OK, file matches ENTRY exactly");
}

function main(): void {
  gateCheck(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
  verifyWritten();
}

main();
