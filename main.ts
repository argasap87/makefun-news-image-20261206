// news-image-20261206 entry (Node 22, standard library only).
// The entry image is the entry.png beside this file: a one-image summary of
// Sunday 6 December 2026 world news (AI-generated Hormuz rescue hero art
// composed with a PIL layout: day banner + six headline strips).
// This program only copies it to the output directory, so the grader sandbox
// needs no Pillow, no fonts, no network.
//
// Local test:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('./entry.png', import.meta.url));
if (!existsSync(src) || statSync(src).size === 0) {
  console.error('main.ts: entry.png is missing or empty, refusing to copy');
  process.exit(1);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));

const { size } = statSync(src);
if (size > 1048576) {
  console.error(`main.ts: entry.png is ${size} bytes, over the 1 MiB gate cap`);
  process.exitCode = 1;
}
