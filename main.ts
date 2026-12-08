// One Sentence That Fixes Coding Agents
// ---------------------------------------------------------------
// Entry for make.fun competition
// "u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b".
//
// The program writes a single system-prompt line (under 200
// characters) to <output>/entry.txt. The line targets a real
// coding-agent failure mode: hallucinated APIs — agents writing
// library calls from memory instead of checking the real library.
//
// The sentence is a complete, paste-ready instruction: it names
// the exact behaviour (verify the signature against the installed
// source or docs before calling), it closes the loop the agent
// would otherwise skip (check first, call second), and it is short
// enough to remember after one read.
//
// Output rules honoured here:
//  - $MAKEFUN_OUTPUT_DIR, when set, is the output directory;
//    otherwise /output is used.
//  - Only files inside the output directory are chmodded (0644);
//    the output directory itself is never chmodded, and nothing
//    under /output is ever removed.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

/** The entry sentence. One line, no trailing newline in the file. */
const ENTRY_LINE =
  "Before calling any library function, verify its exact signature against the installed source or docs; never write an API call from memory.";

/** The sealed gate: UTF-8 text, 1 to 200 characters, not only whitespace. */
const MAX_CHARS = 200;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    // A relative directory is resolved against the working directory,
    // so the write lands where the caller expects it.
    return resolve(fromEnv);
  }
  return "/output";
}

function validateLine(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `entry line must be 1 to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  validateLine(ENTRY_LINE);

  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE, "utf8");
  // Only the file inside the output directory is chmodded (0644).
  chmodSync(outPath, 0o644);

  // Re-read what actually landed on disk and verify it against the
  // gate, byte for byte: a write that silently truncated or mangled
  // the line must fail here, not pass the gate with a different text.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== ENTRY_LINE) {
    throw new Error(
      `entry.txt on disk does not match the entry line ` +
        `(wrote ${ENTRY_LINE.length} chars, read back ${onDisk.length})`,
    );
  }
  validateLine(onDisk);

  console.log(`wrote ${outPath} (${ENTRY_LINE.length} characters, verified)`);
}

main();
