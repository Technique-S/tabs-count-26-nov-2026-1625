import { mkdirSync, writeFileSync } from 'node:fs';
import { tabCount, tabCountLength } from './tabs.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants exactly one short run of digits, 1 to 5 characters, in a clean
// UTF-8 file: fail loudly rather than write a line the scorer would mark invalid.
const n = tabCountLength();
if (n < 1 || n > 5) {
  throw new Error(`tab count is ${n} characters, outside the 1-5 gate`);
}
if (!/^[0-9]{1,5}$/.test(tabCount)) {
  throw new Error('tab count must be digits only, with no words or punctuation');
}
if (tabCount !== tabCount.trim() || /[\u0000-\u0020\u007f]/.test(tabCount)) {
  throw new Error('tab count must carry no surrounding or control characters');
}

writeFileSync(`${outDir}/entry.txt`, tabCount, 'utf8');
