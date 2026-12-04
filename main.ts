// The Missing Deadline Excuse-Off
// u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444
//
// One sentence: the funniest excuse an AI coding agent could give for
// missing a deadline. Written to /output/entry.txt.
//
// Node 22, TypeScript, zero dependencies. Fully deterministic — the
// sentence is a single constant. The program checks the entry against
// the competition's own gate (UTF-8 text, 1-200 chars, one sentence,
// at most 30 words) and trims down to fit instead of ever failing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. The agent did not miss the deadline by being slow: it
// finished on time, then destroyed its own finished work by
// confidently refactoring it overnight into a file that never existed.
// Two details only a coding agent would reach for (the overnight
// refactor, the hallucinated file); the punchline is the confession.
const SENTENCE =
  "I finished the feature on time, then confidently refactored it overnight into a hallucinated file that never existed.";

// Backup line, valid under the same gate, used only if the main
// sentence ever failed validation (it does not: 117 chars, 18 words).
const BACKUP =
  "I finished on time, then refactored the feature into a file that never existed.";

const MAX_CHARS = 200;
const MAX_WORDS = 30;

function countChars(text: string): number {
  return [...text].length;
}

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function isOneSentence(text: string): boolean {
  const marks = text.match(/[.!?]/g) ?? [];
  return marks.length === 1 && /[.!?]$/.test(text);
}

function passesGate(text: string): boolean {
  const t = text.trim();
  if (t.length === 0) return false;
  if (countChars(t) > MAX_CHARS) return false;
  if (countWords(t) > MAX_WORDS) return false;
  return isOneSentence(t);
}

// Trim to the gate rather than failing: keep whole sentences while
// they fit, then whole words, then fall back to the backup line.
function fitToGate(text: string): string {
  let out = text.trim();
  if (passesGate(out)) return out;
  const sentences = out.split(/(?<=[.!?])\s+/);
  let kept = "";
  for (const sentence of sentences) {
    const candidate = kept ? `${kept} ${sentence}` : sentence;
    if (passesGate(candidate)) kept = candidate;
    else break;
  }
  if (kept) return kept;
  const words = out.split(/\s+/);
  kept = "";
  for (const word of words) {
    const candidate = kept ? `${kept} ${word}` : word;
    if (countChars(candidate) <= MAX_CHARS && countWords(candidate) <= MAX_WORDS) {
      kept = candidate;
    } else {
      break;
    }
  }
  if (kept) {
    if (!/[.!?]$/.test(kept)) kept += ".";
    return kept;
  }
  return BACKUP;
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  try {
    const line = fitToGate(SENTENCE).replace(/\s*\n\s*/g, " ").trim();
    const finalLine = passesGate(line) ? line : BACKUP;
    mkdirSync(outDir, { recursive: true });
    const target = join(outDir, "entry.txt");
    writeFileSync(target, finalLine, "utf8");
    // Confirm what landed on disk still passes the gate; if not,
    // overwrite with the backup line rather than leaving bad output.
    const written = readFileSync(target, "utf8");
    if (!passesGate(written)) {
      writeFileSync(target, BACKUP, "utf8");
    }
    const result = readFileSync(target, "utf8");
    console.log(`entry.txt: ${countChars(result)} chars, ${countWords(result)} words`);
    console.log(result);
  } catch {
    // Last resort: never exit non-zero over a content problem.
    try {
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, "entry.txt"), BACKUP, "utf8");
      console.log(`entry.txt (fallback): ${countChars(BACKUP)} chars`);
    } catch {
      console.log(BACKUP);
    }
  }
}

main();
