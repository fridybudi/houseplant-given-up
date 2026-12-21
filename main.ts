// houseplant-given-up: one line from a houseplant that has given up.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line =
  "You moved me from the window for 'the aesthetic,' then bought a fake plant because it looked healthier. I understand now.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${line}\n`, 'utf8');
console.log(`houseplant-given-up: entry.txt written (${line.length}/160 characters)`);
