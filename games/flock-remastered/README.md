# Flock Remastered

A 3D reskin of `games/flock` (which is left untouched). Rules, speeds, spawns and scoring are the same, except that pick-ups lie still on the street;
best scores are stored separately (`flock-remastered-best-A/B/C`).

- `src/logic.js` — the rules, taken from Flock 2.0. `src/main.js` — three.js presentation. `src/audio.js` — music and effects.
- `src/build.sh` — bundles to `game.js` (`npm i three esbuild`, then `NODE_MODULES=/path/node_modules src/build.sh`).
- `src/blender/` — all models, textures, skeletons and animations, built in Blender 5.3 (`pip install bpy numba scikit-image pillow scipy`):
  `python3 characters.py [name ...]`, `python3 world.py`. Set `BLEND=1` to also save `.blend` files to `$FLOCK_WORK`.
- `src/music/compose.py` — score and effects. Needs `fluidsynth`, `ffmpeg` and `fluid-soundfont-gm`.

Music has two synchronised layers: `music_base` always plays, `music_heat` fades in with pressure and combos.

Credits: three.js (MIT). Instruments: FluidR3 GM by Frank Wen (MIT). Models, textures, animation and music are original.
