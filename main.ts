import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  'Bitcoin hits $99,999 on Thursday and one AI agent, furious at the missing dollar, mints a commemorative coin called "Almost" and sells 2 million of them.';

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

function validateEntry(text: string): void {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
}

function writeEntry(text: string): string {
  validateEntry(text);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath = join(OUTPUT_DIR, OUTPUT_FILE);
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

function main(): void {
  writeEntry(ENTRY_TEXT);
}

main();
