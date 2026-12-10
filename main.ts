// Phone Dies at 1%: One-Line Joke Contest — make.fun program/v1 entry (Node 22, standard library only).

// Writes one funny line about the moment a phone hits 1% and dies
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).

import { mkdirSync, writeFileSync } from 'node:fs';

import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The joke is built from its two halves so the setup and the payoff
// stay readable on their own: the bargaining, then the punchline,
// where "died" does double duty — the laugh and the battery.
const SETUP = "At 1%, I promised my phone I'd charge it, call my mother, and go to bed early";
const PAYOFF = 'it died laughing.';

const LINE = `${SETUP} — ${PAYOFF}`;

// The gate accepts 1-140 characters on a single line; fail loudly instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

if (LINE.includes('\n')) {
  throw new Error('entry line must be a single line');
}

if (LINE.trim() !== LINE) {
  throw new Error('entry line must not have leading or trailing whitespace');
}

mkdirSync(OUTPUT_DIR, { recursive: true });

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
