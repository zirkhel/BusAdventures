# Kraken Remastered

Guardian Kraken (`games/kraken`) again, in 3D and with a sound of its own. The original is left alone. Meant to stay small: one room, two buttons, a best score per tide. No campaign, no unlocks.

- `src/logic.js`: the rules, the original's (eight places, arms with a beat, three coins, air), with two changes: warnings are two ticks longer, and after a strike there are 160 ms (`MERCY`) in which moving away still counts. `threat()` and `open()` say what is coming for the diver and which way is free; `alarm()` in `main.js` turns that into the sign, the green button and the red arrow. Emits events, draws nothing. If the numbers in `MODES` are changed, check that every place about to be struck still has a way out.
- `src/main.js`: the scene, the diver, the camera, the dial, the menu. `phase()` turns a tick into how far an arm has reared and struck, so what is seen is what will happen. No rings on the target: the arm itself glows from amber to red, and the glass float on the line does the same.
- `drop()` in `main.js`: before a game the anchor is fired from the boat and pulls the line down (3.3 s, any button skips, left out with reduced motion).
- `src/arms.js`: the arms. One skin over thirty joints, laid along a curve every frame (`lay`).
- `src/sea.js`: replaces three's fog with water (colour by depth, caustics), the cut surface with the night above, light shafts, bubbles, and the picture afterwards. `scene.fog.near` is the clock and `far` how dark it is.
- `src/audio.js`: a song per tide in two layers. A tick is an eighth note (300, 250, 210 ms), and `keep()` leans on the game's clock until they agree, so strikes land on the beat.
- `src/build.sh` bundles to `game.js`. `src/blender/models.py`, `textures.py`, `pack.cjs` make `assets/*.glb` and textures; `src/music/compose.py` makes the sound. Models and music borrow tools from `games/flock-remastered/src`.
- The more is carried, the darker it gets, and the more its eyes open. It wakes at 120 and 300 points (`WAKE`), as in the original, and then the warnings grow shorter.
- Typeface: Stardos Stencil (SIL Open Font License). Instruments: FluidR3 GM (MIT).
