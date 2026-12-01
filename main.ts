// Last Words at 1 Percent — make.fun entry.
// The program's only job: emit the phone's last words to entry.txt
// so the sealed scorer can read them. Nothing here depends on the
// clock, on randomness, or on the environment beyond the output
// directory, so repeated runs produce byte-identical files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself. One string, exactly as it will be scored.
// The phone confesses on its way out: an opinion, a sabotage, then
// the disaster — each beat more incriminating than the last.
const LAST_WORDS =
  "One percent left: I never liked your ringtone, I snoozed your 7 a.m. alarm twice, and your photos are not backed up.";

// Refuse loudly instead of shipping text the scorer would score 0.
// The gate is checked inside writeEntry so no path can skip it.
function writeEntry(text: string, dir: string): void {
  const n = text.length;
  if (n < 1 || n > 200) {
    throw new Error(`last words fail the 1-200 character gate: ${n} chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("last words are only white space");
  }
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

// Where the harness wants the file: $MAKEFUN_OUTPUT_DIR when set,
// otherwise /output (the sandbox default).
function targetDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  writeEntry(LAST_WORDS, targetDir());
}

main();
