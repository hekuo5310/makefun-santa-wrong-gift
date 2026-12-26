// The List Was In Cursive — entry for u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec.
// Santa's alibi rests on cursive handwriting, the small hours, and eggnog.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "In my defense, your list was written in cursive at 3 AM, and 'a pony' and 'a phone-y' look identical to an elf on his ninth eggnog.";

// Check the one-line limit first, so a bad edit fails loudly.
const cap = 200;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
