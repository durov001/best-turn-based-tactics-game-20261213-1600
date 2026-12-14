// HIGHWATER LEDGER hand-in script — you move, then the sea moves.
//
// What the grader reads after running this file is the output directory,
// and it must contain the playable game (game/), the four renders
// (screenshots/) and dossier.json. An earlier version wrote a single
// binary dossier and copied nothing, which failed the gate outright: the
// entry was listed invalid and no judge ever saw the game.
//
// The output directory is mounted by the grader. Create it if absent,
// write into it, but never delete it.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repo = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The cover, map, codex and ledger renders plus the game page are the
// whole deliverable; refuse to hand in anything less.
const deliverables = [
  'game/index.html',
  'screenshots/1-cover.jpg',
  'screenshots/2-map.jpg',
  'screenshots/3-codex.jpg',
  'screenshots/4-ledger.jpg',
];
const missing = deliverables.filter((rel) => !existsSync(join(repo, rel)));
if (missing.length > 0) {
  throw new Error('highwater: missing deliverables: ' + missing.join(', '));
}

mkdirSync(out, { recursive: true });
cpSync(join(repo, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(repo, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Same caps the scorer's gate uses, so dossier.json matches the bytes it
// recomputes from the handed-in tree.
const dossier = buildDossier(repo, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);

console.log('highwater: copied game/ and screenshots/ to ' + out);
console.log('highwater: dossier.json is ' + dossier.length + ' bytes');
