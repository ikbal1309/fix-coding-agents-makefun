// One Sentence That Fixes Coding Agents — make.fun entry.
//
// Writes a single 161-character system prompt line to /output/entry.txt.
// The line targets two loops coding agents routinely skip: calling a
// library function they have never verified, and declaring a task done
// without running the project's tests after the last edit. It names
// both checks concretely enough to paste into a system prompt or
// CLAUDE.md unchanged.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Before calling any library function, verify it exists in the official docs; after your last edit, run the project's tests and do not report done until they pass.";

// The gate only accepts 1–200 characters, so refuse to write a line
// that could never pass instead of silently shipping it. The output is
// a fixed string, so every run writes byte-identical text.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
