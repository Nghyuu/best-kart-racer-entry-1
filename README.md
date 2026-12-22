# Firefly Circuit GP

[![make.fun bounty](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Nghyuu/best-kart-racer-entry-1/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Nghyuu/best-kart-racer-entry-1/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

An original kart racer that plays offline in a desktop browser from its own
static files — no network, no assets, no libraries. Eight karts race three laps
of a lantern-lit festival circuit at dusk, past a grandstand, tents, a pond and
drifting fireflies.

## Play

Open `game/index.html` in Chrome (or any desktop browser). That is all.

- **Drive:** WASD / arrow keys, hold the mouse to drive toward the cursor, or
  hold the on-screen pedals.
- **Items:** drive through a glowing crate, then press Space, right-click, or
  click the item slot. Crates hold a Chili Boost, a Bubble Shield, a Soap Slick
  to drop behind you, and a Festival Horn that spins nearby rivals.
- **Drift:** hold Shift through a corner and release for a mini-boost.
- **Pause** P · **Help** H · **Restart** R · **Mute** M. All sounds are
  synthesised with WebAudio; there are no audio files.

Seven AI rivals race the same circuit with their own lanes, item use and mild
rubber-banding. The HUD shows your position, lap, race time and best lap, live
standings, a minimap with every kart and crate, your held item and a
speedometer. Grass is slow, kerbs are fine, and the checkered line is crossable
first if you drive well and spend your items better.

## Layout

- `main.ts` — Node 22, standard library only. Copies `game/` and
  `screenshots/` into `$MAKEFUN_OUTPUT_DIR` (throws if unset) and writes
  `dossier.json` with the vendored make.fun library.
- `vendor/makefun-game.ts` — copied from the competition kit, unchanged.
- `game/index.html` — the whole game: track spline, physics, AI, items,
  rendering and sound in one self-contained file.
- `screenshots/` — four real headless-Chromium captures: the grid and
  countdown, mid-race traffic, an item moment, and the finish standings.

Run the hand-in program with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/firefly-out node main.ts
```

MIT licensed; see `LICENSE`.
