# Grizzly – Tid for Deng! Remastered

Grizzly (`games/grizzly`) again, as the show he deserves. The original is left alone. The player-facing text is Norwegian, as in the original.

**Tone:** the game is a tribute to a friend of the author, a wrestler and sumo wrestler. He is the hero, never the joke, and never because of his size. He bows to the ones he beats and helps them up, and they are all there when he gets the belt. The hall is always on his side: it gasps when he is hit and chants his name when he goes down. The booing is for the others.

- `src/logic.js`: the rules. The marker runs from left to right and back, once; press while it is on the gold. The flute between attacks: crowd, health and a wider gold. A full house gives Solformørkelsen (the Eclipse). Speed and how hard the hall is to win over grow per opponent. Five on the card, then the belt, then title defences for as long as he stands.
- `src/main.js`: the show. `Man` is a fighter with clips; `cue()` runs things on the show's own clock; `direct()` and `look()` are the camera (`look` says how many metres must fit, so it works in any shape of screen); `entrance`, `intro`, `eclipse`, `after` are the set pieces, all skippable by tap except the eclipse the first time.
- `src/arena.js`: ring, ropes, crowd (one instanced body, arms raised in the shader by `heat`), signs, beams, screen, the eclipse, the picture afterwards and particles. `ring.clear()` hides ropes and posts between camera and fighters.
- `src/audio.js`: fight music in two layers, the hall, single pieces and effects. `src/music/compose.py` makes the sound, `src/music/voices.py` the crowd (many eSpeak NG voices, not quite together; needs `pip install espeakng-loader`).
- `src/blender/cast.py` sculpts and animates everybody (Grizzly's moves are sumo: open hands, salt, the raised foot), `pack.cjs` packs them. Tools come from `games/flock-remastered/src`.
- `src/build.sh` bundles to `game.js`. Local storage: `bus-adventures.grizzly-rm.*`; the original's record is its own.
- Flashes are single and `prefers-reduced-motion` removes shake, slow motion and most of the light.
- Typeface: Anton (SIL Open Font License). Instruments: FluidR3 GM (MIT).
