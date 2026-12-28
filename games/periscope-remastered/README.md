# Periscope Remastered

Periscope (`games/periscope`) again, in 3D and with a sound of its own. The original is left alone. Meant to stay small: turn, lead, fire. Five torpedoes, then reload. A clock instead of lives, a best score per sea. No campaign, no unlocks.

- `src/logic.js`: the rules, in metres and seconds. Three lanes (freighter 20, destroyer 40, patrol boat 80 points), mines that eat torpedoes, time bonuses at score marks that lie further and further apart, so a round lasts about as long as a bus stop or two. New here: the tanker, which takes with it what is close, and `SPREAD`, a bonus when all five of a load hit. `lead()` says where to aim; only Calm sea shows it.
- `src/main.js`: the ships, what happens to them, the scope's movements, the panel, the menu. A ship is one mesh until it is hit; then it is drawn twice with the other half cut away (`skin`).
- `src/ocean.js`: sky, coast, waves (the same four in the shader and in `waveAt`, so ships sit in the water), foam, the three weathers (`SKIES`), and `makePost`, which draws the scope, its graticule, drops on the glass and the clock round the rim.
- `src/fx.js`: fire, smoke, water, sparks and wreckage in two draws.
- `src/audio.js`: a song per sea in two layers. `src/music/compose.py` makes the sound.
- `src/build.sh` bundles to `game.js`. `src/blender/models.py` and `pack.cjs` make `assets/fleet.glb`. Models borrow tools from `games/flock-remastered/src` and `games/kraken-remastered/src`.
- Flashes stay under three a second; `prefers-reduced-motion` turns off shake and slow motion and softens the lightning.
- Typeface: Big Shoulders Stencil (SIL Open Font License). Instruments: FluidR3 GM (MIT).
