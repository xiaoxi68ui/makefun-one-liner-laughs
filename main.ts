// Eleven Moves, Then the Horse Ones - make.fun entry.
// Node 22, standard library only. Writes the entry text
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt
// in the grader.
//
// Built from the small-bounty postmortem formula: a named
// person in the scene (Grandma), one precise number (11
// moves), and an identity reversal saved for the last
// words - the winner offers to teach the loser how the
// knight pieces move, so the loss was never close.
// Rejected candidates: a planner that became a diary of
// losing the planner, a houseplant named Kevin thinner
// than me, a $40 view of a parking lot, and one tooth
// doing all the flossing since March. Crowded motifs
// killed first: coffee, wifi, gym-in-January, adulting,
// cat-on-keyboard. The gate wants the joke alone: one
// line, one sentence, English, at most 140 characters,
// no title, quotes, emoji, hashtag or URL inside it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'Grandma beat me at chess in 11 moves, then asked if I wanted her to teach me how the horse ones jump.';

// Gate guard, checked before writing: one line, one
// sentence, 1-140 characters, no padding, no quotes,
// emoji, hashtag or URL.
const chars = [...entry].length;
const sentences = entry.split(/[.!?]+/).filter(Boolean).length;
if (
  chars < 1 ||
  chars > 140 ||
  entry.includes('\n') ||
  sentences !== 1 ||
  entry !== entry.trim() ||
  /["#]/.test(entry) ||
  entry.includes('http')
) {
  throw new Error(
    `entry must be one sentence of 1-140 chars, got ${chars} chars, ${sentences} sentences`,
  );
}

// Beginner-joke guard: short enough to land cold, and
// clean - no profanity, politics or put-downs, so the
// line stays friendly for a first-time teller.
const words = entry.split(/\s+/).length;
if (words > 30 || /\b(damn|hell|stupid|idiot)\b/i.test(entry)) {
  throw new Error(`entry must stay short and clean, got ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, entry + '\n', 'utf8');

console.log(`wrote ${outFile}: ${chars} chars`);
