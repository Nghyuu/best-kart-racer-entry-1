// Firefly Circuit GP — make.fun kart racer entry (Node 22, standard library only).
// The playable game is the static, offline game/ folder beside this file. This program
// hands it in: it copies game/ and screenshots/ into $MAKEFUN_OUTPUT_DIR and writes
// dossier.json there with the vendored make.fun library, so the judge reads exactly the
// files a player opens in a desktop browser. No network, no dependencies.
//
// Run locally with:  MAKEFUN_OUTPUT_DIR=/tmp/firefly-out node main.ts
// The output directory must be named by the environment; there is deliberately no
// ./output fallback, because a stray write into the build folder can bar the entry.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR;
if (!out) {
  throw new Error('MAKEFUN_OUTPUT_DIR is not set; refusing to guess an output directory');
}

// The grader's output directory may be owned by another user, so every chmod of the
// directory itself is best-effort. Folders we create are made readable (0755) the
// moment they exist and files are 0644 before exit, so the grader can read them all
// while the program is still running. The output directory is never removed.
mkdirSync(out, { recursive: true });
try { chmodSync(out, 0o755); } catch { /* root-owned /output: fine, it is already readable */ }

function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  try { chmodSync(to, 0o755); } catch { /* best effort, see above */ }
  for (const name of readdirSync(from).sort()) {
    const src = join(from, name);
    const dst = join(to, name);
    if (statSync(src).isDirectory()) {
      copyTree(src, dst);
    } else {
      cpSync(src, dst);
      chmodSync(dst, 0o644);
    }
  }
}

copyTree(join(here, 'game'), join(out, 'game'));
if (existsSync(join(here, 'screenshots'))) {
  copyTree(join(here, 'screenshots'), join(out, 'screenshots'));
} else {
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  try { chmodSync(join(out, 'screenshots'), 0o755); } catch { /* best effort */ }
}

// The scorer's caps: at most 4 screenshots of 256 KiB each, a bounded game/ tree, and
// a dossier text budget. buildDossier refuses anything over a cap, so a local run of
// this file is the pre-submit check for every one of those limits at once.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossierPath = join(out, 'dossier.json');
  writeFileSync(dossierPath, buildDossier(out, caps));
  chmodSync(dossierPath, 0o644);
  console.log('Firefly Circuit GP: game/, screenshots/ and dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('dossier refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
