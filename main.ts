// Entry for make.fun "One Line: The Fridge at Midnight".
// The judged deliverable is one sentence: this program writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then reads it back.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Opened the fridge at midnight. The shelves leaned in like a jury that already knew my plea: leftovers, your honor, with intent to snack.';

const MAX_CHARS = 280;

// Count code points, not UTF-16 units: the gate measures characters.
const chars = [...LINE].length;

if (chars < 1 || chars > MAX_CHARS || LINE.trim() === '') {
  throw new Error(`entry must be 1..${MAX_CHARS} non-blank characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, LINE, 'utf8');

const written = readFileSync(outPath, 'utf8');
if (written !== LINE) {
  throw new Error('entry.txt did not round-trip');
}
console.log(`entry.txt: ${written.length} chars at ${outPath}`);
