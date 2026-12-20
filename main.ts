// One Line From a Houseplant That Has Given Up — make.fun entry (Node 22).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Quiet surrender, final form: the cactus has been promoted to management.
const entry = "Don't water me now; I've made peace with the dust and told the cactus he's in charge.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);
