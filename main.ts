// Emberfall Duel — make.fun entry program (Node 22, standard library only).
//
// The game itself is the static, offline page in game/index.html (all CSS, JS and
// card art inline, no network requests). This program hands the entry in: it copies
// game/ and screenshots/ next to this file into the output directory (/output in the
// grader, or MAKEFUN_OUTPUT_DIR locally) and writes dossier.json with the vendored
// make.fun library, under the scorer's caps.
//
// Play locally:  node serve.ts   then open http://localhost:8080
// Dry-run here:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots of 256 KiB each, and the dossier text
// (game source listing) capped at 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`Emberfall Duel handed in: game/ + screenshots/ + dossier.json -> ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused (${err.message}) — fix the entry and run again locally.`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
