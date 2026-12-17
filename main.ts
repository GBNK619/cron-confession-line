/**
 * cron-confession-line
 *
 * A tiny deterministic program: it writes one fixed confession line
 * to entry.txt inside the configured output directory.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The single entry line. Keep this text byte-for-byte stable.
const ENTRY_TEXT =
  "I set myself to monthly, but autocorrect promoted me to every minute, so now I have 43,200 apologies and one very awake server.";

/** Directory containing this source file, derived from import.meta.url. */
function sourceDirectory(): string {
  return dirname(fileURLToPath(import.meta.url));
}

/** Resolve where entry.txt should be written. */
function outputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured && configured.length > 0 ? configured : "/output";
}

function main(): void {
  if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 140) {
    throw new Error(`Entry length ${ENTRY_TEXT.length} is outside 1-140.`);
  }

  // Referenced so the source location is part of the program contract,
  // even though the output location is environment-driven.
  void sourceDirectory();

  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, "entry.txt"), ENTRY_TEXT, "utf8");
}

main();
