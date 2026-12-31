# Chemtrails Remastered

Chemtrails (`games/chemtrails`) again, in 3D and with a sound of its own. The original is left alone. Meant to stay small: one street, three buttons, a best score per difficulty. No campaign, no unlocks.

**Tone:** a joke, told entirely from inside the conspiracy theory. The player is the plane; the sheep are the people who do not believe in it. The town is called Normal, everything is freshly painted, and the plane insists that it is only water. No real people, groups, diseases or vaccines: the joke is on the theory, not on anybody.

- `src/logic.js`: the rules, in metres and seconds; emits events, draws nothing. As in the original: walkers take one cloud, the one in red shouts and wakes a sheep near him, foil hats take two, free thinkers who leave drain the flock, sheep that wander home feed it, five pumps that refill, wind. New: a ring shows where a cloud will land (not on Hard, `aid`), several in one cloud are worth more, a sheep that is about to wake can be sprayed again (`hold`), a cloud that hits nobody costs flock (`waste`), and only the first time somebody becomes a sheep feeds it. Those last two are there because spraying blindly once beat aiming by a quarter of an hour: if the numbers are changed, check that it does not again. On Hard more than three awake at once wears the flock down (`crowd`, `erode`).
- `src/main.js`: the plane and its banner, the people, the speech bubbles, hands, menu, and The Daily Bleat (`NEWS`, `LEAD`), which is the result screen.
- `src/town.js`: sky, street, signs. The number of lines in the sky is the flock (`trails`); `doubt` turns the sky sour, `late` brings the evening.
- `src/audio.js`: a song per difficulty in two layers, muzak and theremin; the second comes when the flock falls. `src/music/compose.py` makes the sound; the voices are eSpeak NG (needs `pip install espeakng-loader`). The radio lines are in both `compose.py` and `HQ` in `main.js`: change both.
- `src/build.sh` bundles to `game.js`. `src/blender/models.py` and `pack.cjs` make `assets/*.glb`. Hats are models of their own, so that they can end up on the sheep. Effects and the picture afterwards are borrowed from `games/heli-rescue-remastered/src`; models and music borrow tools from Flock, Kraken and Grizzly Remastered.
- `prefers-reduced-motion` turns off shake and the spinning newspaper. Local storage: `chem-rm-*`; the original's record is its own.
- Typeface: Lilita One (SIL Open Font License). Instruments: FluidR3 GM (MIT).
