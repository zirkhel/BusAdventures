# Heli Rescue Remastered

Heli Rescue (`games/heli-rescue`) again, in 3D and with a sound of its own. The original is left alone. Meant to stay small: one valley, four seats, three helicopters, a best score per difficulty. No campaign, no unlocks.

- `src/logic.js`: the rules, in metres and seconds; emits events, draws nothing. As in the original: sixteen people by four houses, four seats, a safe pad, jets that mark a spot before they fire, tanks. Changed: a stick instead of a climb button, let go and she hovers; landing is never a crash (`fly`, the air under her catches her); a tank cannot shoot straight up; the gun points itself at what is in front (`target`); a full load is worth 60 extra. If she is shot down with people on board, they jump and wait again. Every second valley has a goat.
- `src/main.js`: the scene, the helicopter, the people, the camera (`view`: wide in the air, close on the ground), hands, menu.
- `src/world.js`: sky, valley, trees, grass that bends under the rotor, snow, and `makePost`. `TIMES` is dusk, night, snow, morning; a new one for every valley. `height()` is the ground.
- `src/fx.js`: fire, smoke, dust and wreckage in two draws. `src/audio.js`: a song per difficulty in two layers, and the rotor as a loop whose speed follows the helicopter. `src/music/compose.py` makes the sound.
- `src/build.sh` bundles to `game.js`. `src/blender/models.py` and `pack.cjs` make `assets/*.glb`. Models and music borrow tools from `games/flock-remastered/src` and `games/kraken-remastered/src`.
- `prefers-reduced-motion` turns off shake and slow motion. Local storage: `heli-rm-*`; the original's record is its own.
- Typeface: Barlow Condensed (SIL Open Font License). Instruments: FluidR3 GM (MIT).
