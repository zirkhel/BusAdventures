# Flock Remastered

Line 13, last departure. Grew out of `games/flock` (untouched); replaces Flock Remastered, whose old address redirects here.

Five stops of about 90 seconds (Centrum, Tunnel, The Bridge, Suburbia, The Depot), then the endless Night Bus.
Progress and best scores are stored under `nis-*` in localStorage.

- `src/logic.js` — all rules: `STOPS` holds length, tempo, enemies and pick-ups per stop. No drawing; reports through events.
- `src/main.js` — presentation, intro film, menus. `src/worlds.js` — the five places. `src/led.js` — destination-sign lettering. `src/audio.js` — sound.
- `src/build.sh` — bundles to `game.js` (`npm i three esbuild`, then `NODE_MODULES=/path/node_modules src/build.sh`).
- `src/blender/` — models, textures, skeletons and animation, built in Blender 5.3 (`pip install bpy numba scikit-image pillow scipy`): `python3 characters.py [name ...]`, `python3 world.py`. `BLEND=1` also saves `.blend` files to `$FLOCK_WORK`.
- `src/music/compose.py` — six songs in two layers each, stings and effects. Needs `fluidsynth`, `ffmpeg`, `fluid-soundfont-gm`.

Enemies: walker, runner, brute, crawler, inspector (changes lane), guard (shield), newlyweds (kill one and the other runs), courier (bike), petrol carrier (explodes), the Dispatcher (boss, rolls tyres).
Pick-ups: shotgun, auto rifle, first aid, coffee (slow motion), extinguisher (pushes everyone back), monthly pass (stops one), stop button (fills the bus meter).
Passengers: eight, three on board (`ALL`, `FOLK`, `refill()` in logic.js), drawn at random for every trip; a lost one is replaced by a new face at the next stop. Old man: warns of fast ones. Raincoat: throws a shotgun. Nurse: revives turn up. Butcher: a knife at every stop. Bouncer: hits back one time in five. Officer: shoots at a random zombie. Punk: BACKUP fills 1.5 times faster. Hunter: more ammo. Names and texts: `LOST`, `CAN`, `FACE` in main.js. The first three load before the menu, the other five after (`theOthers`).

Credits: three.js (MIT). Instruments: FluidR3 GM by Frank Wen (MIT). Models, textures, animation and music are original.
BACKUP: every kill fills the button between the arrows. When it turns red, a bus runs over the whole street. It has nothing to do with finishing a stop.
Warnings are a `!` over the enemy it concerns. Nothing is marked on the ground. Results are shown on an LED board (`drawBoard`).
Tyres: stand in front of them. A tyre hit with the bat flies back and hurts the Dispatcher.
Cars and buses are solid (`World.hit`, `setSolid` in logic.js): the driver is pushed to the next lane, enemies and passengers walk round.
Weapon pictures `assets/w_*.webp` are side views of the game's own models. `burst()` and `onLens()` in main.js make the GOREFEAST splatter. `compose.py fx` renders the wet hits (`splat*`, `gore*`).
While the driver has ammo, the gun answers every zombie. The bat only comes out for tyres and the Dispatcher. The girl in the raincoat throws a shotgun into the street; nothing is given without a pick-up. `PICK` in main.js holds the plate and text of each pick-up.
Difficulty: `DIFF` in logic.js (speed and gaps). Best scores are kept per difficulty. Pick-ups are rare (three to five a stop, `DROP_GAP`). What is in a crate comes from the table `LOOT` in logic.js, per cent per stop; change the numbers there.
The intro has its own score and ambience (`compose.py intro`), cut to `ST` in main.js. `slam()` is the big moment for streaks, multi-kills and perfect runs.
Lose all three passengers and the same stop starts over with a new crew and no points (`goFrom()`). The menu can start from any stop that has been reached: `nis-far` is the furthest per difficulty, `nis-from` the one that is picked, and a harder grade opens the easier ones. A trip that is left alive is kept in `nis-carry` (stop, points, crew, who was lost, BACKUP, row) and `goOn()` picks it up; left in the middle of a stop, that stop starts over. Dying or starting another trip clears it. The best trip is kept per difficulty (`nis-run`).
`src/grip.js` lays the driver's arms on top of the clips every frame: both hands on the bat and the bus stop sign, and every gun straight along the way he looks. `CLUB` and `GUN` say where the hands go; `NIS.pose(gun, clip, t)` holds him still for a picture. Flashes and bullets start at `grip.mouth()`.

`src/feast.js` draws the word GOREFEAST as flesh: letters land, run and burst. The letters are grown in Blender (`FLOCK_WORK=<scratch> python3 src/blender/gore.py`, with the OFL font Anton as `$FLOCK_WORK/anton.ttf`) into `assets/gorefeast.webp`, and their veins into `gorefeast_v.webp`; feast.js makes them breathe, beat (under three blinks a second), hang together in sinews and look at you out of the O. The widths it prints go into `WIDE`. Until the pictures are in, and for every other word, the letters are cut from the font. Street signs are drawn in `neon()` in worlds.js; the names are twisted versions of Oslo bars, cinemas, cafes and hotels.
The ending (`playOutro` in main.js, times in `EN`) plays when the Dispatcher is beaten: `base.glb` (base.py), `soldier.glb` (characters.py soldier) and `compose.py outro`. The base is only fetched once the player is past the bridge.
The row (`S.combo`) counts kills until a zombie gets past and follows the player from stop to stop; a KNIFE keeps it. At 100 and every 50 after that `rage()` runs and `S.berserk` lets the bat take the neighbouring lanes. The flare gun (`explode()` in logic.js, extra.py) fires by itself at a crowd.
The bridge has five lanes: wrecks close an outer lane now and then, and some climb in over the railing.
The knife (`kniv`): whoever is about to be eaten uses it. One clip per passenger in `stab_*.glb` (src/blender/knife.py), plus a low one against crawlers and tyres; `CUTS` in main.js holds the moments the blade goes in.
A hit picks one of eight kinds of spray (`SPLASH`, `KINDS` in main.js) and an amount.
Before a trip `deal()` shows a card for each passenger (`CARD`, `card_*.webp`) and waits for a press; a new face at a stop gets a card too. In the intro they get off the bus and gather round the driver (`OFF`, `getOff()`).
Every card shows its rarity (`RARE`): grey common, green uncommon, blue rare, gold legendary.

Monster library (`MON`, `openLib()` in main.js, `mon_*.webp`): a card per enemy with rarity and stats, a shadow until the player has met it (`nis-met` counts kills). Everything that can be found has a shadow, on every shelf, with a hint about where: the player should know there is more. Nothing is left out of the library. Rarity follows the mixes in logic.js; change both together. The films have no buttons in the menu: the intro runs before a new game, the ending after stop 5.
The result board compares a stop with earlier runs of the same stop on the same difficulty (`nis-lvl`: best, count, sum; only cleared stops count, every night run does), then the trip with the best trip (`nis-run`).
After `characters.py`, run `slim.py` on the finished files: it shrinks the normal and occlusion textures. Wounds are made with `bite()`.
The extinguisher (`spray`) pushes everyone back, then flies off and bursts where they stand closest (`launch()`, `CAN`, `CAN_R` in logic.js; `moveCan()` in main.js).
Everything that explodes goes through `boomAt()`: a noise fireball, flash, sparks, rocks, a smoke plume and soot. Sounds: `blast()` in compose.py.
Lanes: a zombie that goes round a car remembers its lane (`home`) and goes back to it. At every stop on foot four of five lanes must be free (the bus takes the left one): no props inside |x| < 3.3.
Passengers have a rank (`RANK`, `ODDS` in logic.js): 55 / 37 / 8 per cent per seat, at most one legendary on a bus. The ronin cuts back six times in ten, the prepper throws a molotov (`MOL`). `?crew=ronin,prepper,cop` puts chosen passengers on the bus for testing.
Guns queue up (`guns()`): the one in hand is emptied before the next is used.
Two more weapons, both in `GUN` and used in the order they are picked up. The tazer (`VOLT`, `volts()`) hits the nearest one in the lane and jumps to three more at most; what it does not kill it freezes. The bus stop sign (`SIGN`) runs on time (`S.signT`, which only counts while it is in his hands) and hits his lane and both neighbours from one square further off than the bat. When the time is up he throws it (`fling()`), and it takes everyone in his lane. `?boost=tazer` and `?boost=skilt` test them.

Twelve passengers now. The collector throws crates you missed to the driver (`collect()`), the tourist's flash stops everyone near (`photo()`). The minigun (`MINI`) aims by itself in every lane; it is in the loot table from stop 2 at 2 to 4 per cent. `?boost=mini` makes it the first crate of every stop. Each passenger is worth `SAVED` points at a stop and `HOME` at the end.
The crowd at the end of the prologue (`CROWD`) is the crowd at the start of stop 1, same places, same clothes.
Light: `src/light.js` draws the picture in high range, adds glow, film curve and a grade per place, mirrors the ten nearest signs and lamps in the wet road (Centrum, the tunnel and the bridge) and darkens the ground under feet and bodies. A slow phone loses resolution first, then the glow.
Falling: `src/rag.js` takes over the skeleton when someone dies (fourteen points, distances, gravity, ground); `fall()` in main.js gives the blow. Club moves: `src/blender/moves.py` makes `hero_moves.glb` (smash, back).
Night bus: `nightSong()` gives each place its own tune. The dead speak through `choir()`, `growl` when close, `death` when they fall.

## Stars, luck and the copy

Five stars on the front page (`STARS` in main.js): home, the three bosses, all the cards, Terminus and Rampage. The Ninja and the crossbow, once won on a grade, are also there from the start on the next one up (`NINJA()`, `setXbow()`), but Terminus and Rampage only open on the grade that was beaten. Everything counts per grade, and a harder grade covers the easier ones: beating both night bosses unlocks The Ninja (`ninjaOn()`) and opens Terminus, Terminus can be retried until cleared and gives the crossbow, and Rampage is the reward afterwards, all of them at once in the graveyard.

The Ninja (`?crew=ninja` for testing): `STAR`, `SAVE` and `picker()` in logic.js. He is only downloaded when he can be on board, and his card is a shadow in the library until then, but not part of the cards star. `hue` (`nis-hue`) holds the hardest grade each card, boss and finished trip has been done on: 0 easy, 1 normal, 2 hard. A star takes the lowest of what is in it, so changing the grade never spoils anything. `KEEP` (`nis-star`) is the best each star has been and never goes down. Saves from before the stars count for the hardest grade that was played.

`LUCK` in logic.js raises the chance of what the player still lacks: hidden places, their bosses, passengers and pick-ups. With everything found the odds are the plain ones, except for the night bosses (`bossOdds()`): every time both hidden places have been visited with nobody in, the chance goes up by `BARE_P`, found or not, until one of them turns up.

"Keep a copy" makes a link with the progress after `#save=`. Opening it asks first, then `merge()` keeps the better of the two. Nothing is sent to a server.

The crossbow (`XBOW`, `bolt()` in logic.js; `?boost=xbow` for testing) is only among the crates where Terminus is cleared (`hue['w:terminus']`), and one grade up. It is one of many there: `odds` like the auto rifle, never more than one a stop (`horde` is the odds in Rampage). One bolt runs down one lane, takes everyone in it along on the shaft and has a small charge at the tip. Its card is not part of the cards star.

## The stand

From the moment the bus is in sight (`STAND.near` metres before the stop) until it pulls out, the music is `s0` (`stand()` in compose.py), a little faster for every stop. Not at Terminus and not on the night shift, which have their own. On the stops where `STAND.cam(lv)` says so (all five) the camera also comes down behind the passengers (`standCam()`), and goes back to normal when the driver gets on. It leans towards whoever is closest to getting past, and `edges()` lights the side of the screen and the button when somebody close is outside the picture. The rules are the same as before. The three bosses that are not on the ordinary trip get the same camera (`bossView()`), but keep their own music.

## Straight to a stop

`?place=depot` (or `city`, `tunnel`, `bridge`, `suburb`) turns the first button into PLAY and starts on that stop. `?place=ringmaster`, `bellringer` or `lastbus` goes straight to that boss. It is for trying things out: no records and no stars (`trial`).

## Records

`aimHigh()` notes what there is to beat when a run starts, `records()` watches the score. Passing the best on a stop gives gold letters, fireworks and a gold score. Passing the best whole run (trip, night, Terminus or Rampage) gives slow motion, more fireworks and 2.6 seconds where nothing gets past (`S.safe`). Nothing happens the first time, when there is nothing to beat.

## Terminus

`END` in logic.js, level `'end'`, theme `terminus`, song s9. Opens on a grade when the trip home and both night bosses are done on it (`endOn()`) and stays open once it has been cleared, or with `?place=terminus` for testing. The Ninja is always along, he never misses two saves running there (`missed`) and starts at 80 per cent. Every loss adds 3 points until it is cleared (`fails`, `nis-fails`), so after six he misses a tenth as often, and every zombie the driver kills adds 0.04 (`nerve()`, `NERVE`), and the player is never told, at least one of the other two is rare or better (`endCrew()`), the last crate before the boss is always a weapon (`armed`), there is no BACKUP (`alone`), and a lost run starts Terminus again, not stop 1. `fast`, `press`, `next` and `iv` set how hard it is; a test player who reacts in an eighth of a second should win about half on Normal and Hard.

Terminus is the reward, not the exam: the player should feel like the hero of an action film. `pace()` slows whoever could not be reached in time, so nobody is lost to bad luck. `blow()` makes the driver's hits go off and take the neighbours along; `RAGE()` adds a rage at 25 and 60 in a row, and nothing gets past while it lasts. `film()` in main.js drops the camera behind the driver in slow motion when a rage starts and when The Last Bus goes up. `SHOW` is the fireworks (one draw), `rave()` the strobes, moving lights and red rain. The strobes follow the song (126 bpm, `A.place('s9')`): one white flash a beat, 2.1 a second. **Keep it under three a second and never flashing red** (photosensitive epilepsy); reduced motion turns strobes and film camera off. Without help the human-like test player wins roughly nine times in ten.

In every boss fight `order()` says what to do right now, with an arrow and a lit button: a green lane is where to stand, a red lane is where not to.

The Last Bus (`KINDS.lastbus`): it spits out curled-up passengers (`lb_curl`, a tyre in the rules) to be batted back, then from two thirds the horn that sets everyone running, and from one third the fists. It has no skeleton: `LastBus` in main.js moves a body and two arms of two parts by hand and answers to the same calls as an Actor. Sculpted in `lastbus.py`, the rest of the place in `terminus.py`; both end up in `end.glb`, which is only fetched when Terminus is open. Winning writes `hue['w:terminus']`, which puts the crossbow in the crates.

## Rampage

The reward (`goLap()`, level `'ram'`, `HORDE` in logic.js, `?place=rampage` for testing; the link counts). Opens on a grade when Terminus is cleared on it. One long stand in the graveyard with the low camera all the way, about three minutes: nobody walks, they come up out of the ground in five waves (`waves`: how long, and how many in the street at any time, whoever falls is replaced at once), and then The Bell Ringer. The Ronin, The Ninja and The Prepper are always the ones on board (`HORDE_CREW`), the crossbow is in hand from the start, and weapon crates are thrown in every four seconds. The three hit back nearly every time, but only while the driver fights himself (`idle`): the test player who plays wins every time, the one who stands still never does. `setMost()` caps how many there are at once, lower on phones. The next crate is only thrown in some seconds after the hands are empty (`crate`) so there is time for the club in between. The bus stop sign is among the rest, at random. Its own song is `sa` (`rampage()` in compose.py), mixed on top of the effects like at Terminus. `lap` still marks that the run is on. Scores are kept as `horde0` to `horde2` (the old lap of the five stops was `ram0` to `ram2`), and winning writes `hue['w:rampage']` for the last star. Won on HARD it ends with a film of its own (`playRide`, times in `RD`, riders in `RIDERS`): the bus runs over whoever is still standing, with the crew on the roof, and drives into the `sunset` place, YOU WIN. `?place=ending` shows it without playing for it, and counts for nothing. Bumps are two springs, one per axle (`axle`). Music and engine: `compose.py ride`, cut to the same times.

## Places only the night bus finds

`HIDDEN` in logic.js: the funfair TUSENGRØSS and the graveyard VÅR FRESSERS. After every place on the night shift there is a chance (`HIDE_P`) that the bus turns into one of them; never two running, never the same one twice in a row, and the ordinary round carries on where it was. Decided one place ahead (`S.next`), so the song can be fetched in time. Models: `src/blender/nightshift.py` → `night_raw.glb` → `pack.cjs` → `assets/night.glb`, fetched by `loadNight()` once the night shift is open; materials shared with world.glb go by name and are swapped there. Music: `compose.py funfair graveyard` (s7, s8). `arrived()` plays the opening view. In the graveyard those who come from the side climb out of the ground. `?place=funfair` or `?place=graveyard` opens the night shift and starts it there.

The library has a fourth shelf, `PLACES`: the five stops, the safe zone and the two hidden ones. Counted in `met` as `l:place` (visits) and `d:place` (passengers lost there), `home` for those brought to the base. Pictures `loc_*.webp` are taken from the game itself.

### The two who run the places

With a chance of `BOSS_P` (30 per cent a visit) somebody stands at the end of the street: THE RINGMASTER (`ringmaster`) at the funfair, THE BELL RINGER (`bellringer`) by the church. Their moves are in `KINDS` in logic.js; charging and being hit are shared with the Dispatcher. The bell's wave is `S.wave`; standing in it leaves the driver numb for `TOLL.numb` ms. Beating one gives `PRIZE` points, a full BACKUP and a minigun in the first crate of the next place (`S.prize`). `?boss=1` together with `?place=` makes them turn up every time. Figures: `characters.py ringmaster bellringer`, then `slim.py`. Their gear (`n_*`) is in `nightshift.py`.

The funfair's big pieces (carousel horse, teddy, bumper cars, coaster car, skull, clown gate) are sculpted and baked in `src/blender/fair.py`; run it first (`python3 fair.py [names]`), then `nightshift.py` (which also draws the `fairart` atlas: screens, posters, mirrors, scrollwork), then `slim.py night_raw.glb` and `pack.cjs`.

## The heads

Everybody's head started as MakeHuman's base head (`src/blender/base_head.npz`, CC0, taken out of the MPFB repository by `base_head.py`) and was bent, painted and given hair here. MakeHuman itself is not needed.
`recipes.py` says who has which face: age, build, shapes by MakeHuman's names, eyes, skin, beard, wounds, and where the hat sits. `heads.py` makes the head, takes the old one off the sculpt in `characters.py`, and writes one mesh with one material and one atlas (1024x1408, hair is alpha-tested). The dead keep the red and blue marks in the roughness picture that `dead.js` dyes by.
`FLOCK_WORK=<scratch> python3 heads.py nurse walker` then `slim.py $FLOCK_WORK/h_nurse.glb` and `pack.cjs $FLOCK_WORK/h_nurse.glb assets/nurse.glb`. **Never skip `slim.py`**: without it everybody together unpacks to 590 MB instead of 230, and phones lose the music and the passengers. Other clothes (`walker_1.webp` and so on) land in the scratch folder. The driver has his own file, `driver.py`. `characters.py` alone still makes the old heads.
Keep a zombie under 9000 triangles; there can be many.
Faces in the game: `mug()` for the driver (shout, grin, blink), `faces()` for the passengers (blink, fear when one of the dead is near, smile when home). Zombies' jaws are still `dead.js`.
Cards: `portrait.py` grows the same hair strand by strand on the same head. `wrap()`, `sling()` and `packstraps()` in `characters.py` lay a strap on whatever is under it, all the way round.
Phones (`low` in main.js): the people's paint is loaded at 80 per cent, and the passengers have no expressions, to save memory. Unpacked music is big: `decode()` in audio.js does one file at a time and tries again when the phone says no, the menu says why if it never works (`why()`), and `spare()` lets go of the menu's and the films' music during a game.
On an Actor, `face` is which way he looks when he stands about, `mien` the passengers' expression. Mixing them up once turned every waiting passenger into NaN, and nobody was behind the driver until they did something.
The Last Bus wears the same heads: `python3 heads.py loose` (six heads in one picture), `lastbus.py` (where they sit, and the flesh they grow out of), `terminus.py`, then `slim.py` and `pack.cjs` to `assets/end.glb`. Its card is `python3 portrait.py lastbus`.
