// Flock Remastered: the rules. Built on Flock 2.0 (five lanes, two buttons, stand in their lane and
// you strike) with stops, passengers, new enemies, pick-ups, a bus and a boss. No drawing here:
// everything worth seeing or hearing goes out through emit().
// d is depth on the street: 0 = far end, 1 = the driver's line.
export const KOL = 5, SCALE = 20, STREET = .35, FULL = 18, INTRO = 2100;
const G = .034, C0 = .45/.55, TICK = Math.log(1 + G*.55*STREET);
export const mPerTick = SCALE*TICK;
export const depthZ = d => SCALE*Math.log(Math.max(.06, d+C0)/(1+C0));
export const zDepth = z => (1+C0)*Math.exp(z/SCALE)-C0;
const fram = (d, f, v) => (d+C0)*Math.pow(1+G*(v||1)*.55, f)-C0;
const A = .86, B = 1.10, SHOT_A = .40, SHOT_CD = 650, FORBI = 1.16, RUTE = .20, DROP_A = .93, DROP_B = 1.04;

const TYPE = {                                         // base speed, spread, hit points, score
  walker:[.58,.32,1,2], runner:[1.12,.38,1,3], brute:[.46,.18,2,5], crawler:[.40,.12,1,2],
  inspector:[.66,.20,1,4], guard:[.55,.14,1,5], bride:[.62,.06,1,3], groom:[.62,.06,1,3],
  courier:[1.75,.30,1,5], gasser:[.54,.18,1,4], tyre:[1.55,.15,1,1],
};
export const STOPS = [
  { name:'CENTRUM',    theme:'city',   song:'s1', len:58, lanes:[0,1,2,3,4], iv:[168,138], next:[18,26], mix:{ runner:.10, crawler:.10, brute:.05, inspector:.06 } },
  { name:'TUNNEL',     theme:'tunnel', song:'s2', len:68, lanes:[0,1,2,3,4], iv:[148,116], next:[14,20], mix:{ runner:.12, crawler:.18, brute:.07, inspector:.08, gasser:.12 } },
  { name:'THE BRIDGE', theme:'bridge', song:'s3', len:78, lanes:[0,1,2,3,4], side:.24, iv:[156,126], next:[20,28], mix:{ runner:.14, brute:.08, inspector:.10, guard:.14, courier:.10 } },
  { name:'SUBURBIA',   theme:'suburb', song:'s4', len:76, lanes:[0,1,2,3,4], iv:[142,112], next:[15,21], side:.42, mix:{ runner:.14, crawler:.08, brute:.08, couple:.16, gasser:.08, courier:.08 } },
  { name:'THE DEPOT',  theme:'depot',  song:'s5', len:46, lanes:[0,1,2,3,4], iv:[146,122], next:[16,22], boss:true, mix:{ runner:.16, brute:.10, inspector:.08, guard:.12, gasser:.10, courier:.07 } },
];
// ── loot: the chance, in per cent, of what is in each crate. One row per stop, every row adds up to 100. ──
// A stop has three to five crates (DROP_GAP). At most one auto rifle a stop, and never the same thing twice running.
// REVIVE stands outside the table: with a passenger gone, half the crates are that until one has been laid.
export const LOOT = {
  //              shotgun   flare gun  auto rifle  slow motion  push back  knife     tazer      bus stop sign  full backup  minigun
  'CENTRUM':    { hagle:28, flare:12,  rifle:10,   kaffe:16,    spray:8,   kniv:8,   tazer:8,   skilt:10 },
  'TUNNEL':     { hagle:18, flare:14,  rifle:13,   kaffe:14,    spray:12,  kniv:8,   tazer:10,  skilt:9,                    mini:2 },
  'THE BRIDGE': { hagle:17, flare:16,  rifle:11,   kaffe:6,     spray:17,  kniv:12,  tazer:10,  skilt:8,                    mini:3 },
  'SUBURBIA':   { hagle:17, flare:14,  rifle:10,   kaffe:12,    spray:10,  kniv:8,   tazer:9,   skilt:9,       stopp:8,     mini:3 },
  'THE DEPOT':  { hagle:17, flare:19,  rifle:9,                 spray:12,  kniv:12,  tazer:9,   skilt:8,       stopp:10,    mini:4 },
  'TERMINUS':   { hagle:20, flare:18,  rifle:12,   kaffe:8,     spray:14,  kniv:7,   tazer:10,  skilt:6,                    mini:5 },
  'RAMPAGE':    { hagle:16, flare:20,  rifle:16,                spray:8,              tazer:14,  skilt:22,                   mini:22 },
  'NIGHT BUS':  { hagle:19, flare:14,  rifle:9,    kaffe:11,    spray:11,  kniv:8,   tazer:10,  skilt:9,       stopp:6,     mini:3 },
};
export const NIGHT = { name:'NIGHT BUS', night:true, song:'s6', len:56, lanes:[0,1,2,3,4], iv:[150,52], next:[15,20], side:0, mix:{ runner:.15, crawler:.09, brute:.09, inspector:.08, guard:.08, couple:.08, courier:.08, gasser:.09 } };
// The last stop of all. Every kind of them at once, no BACKUP, and at the end of it the bus everyone was waiting for.
export const END = { name:'TERMINUS', theme:'terminus', song:'s9', len:84, lanes:[0,1,2,3,4], iv:[128,96], next:[5,9], boss:true, host:'lastbus', hp:96, press:1.4, fast:[1.35,1.6,1.7], fair:150, rush:.6, party:true, alone:true, side:.14, view:[0,6.5,-40], sub:'All lines end here', mix:{ runner:.17, crawler:.07, brute:.13, inspector:.09, guard:.09, couple:.07, courier:.12, gasser:.07 } };
// The reward after Terminus: one long stand in the graveyard. Nobody walks anywhere, they come up out of the ground in waves, far more of them than anywhere else but none of them tough,
// and whoever is hit takes the others along. waves: how long each one lasts in ms and how many there are in the street at any time: whoever falls is replaced at once. breath: the quiet in between.
// The Ronin, The Ninja and The Prepper are always the ones on board, and here they hit back nearly every time: swing is him, cut is her when he misses. But they follow the driver: if he has not hit anybody for idle ms, so do they, and then it goes fast. Then the one who rings the bell.
export const HORDE = { name:'RAMPAGE', theme:'graveyard', horde:true, song:'sa', len:1, lanes:[0,1,2,3,4], iv:[132,112], next:[6,8], party:true, fair:135, rush:.6, host:'bellringer', hp:44, breath:2600, crate:4200, crates:1, swing:.92, cut:.85, idle:3000, molotov:3600, mix:{ runner:.16, crawler:.20, brute:.06, couple:.05, inspector:.05, guard:.07, courier:.05, gasser:.07 },
  waves:[[20000,10],[22000,13],[24000,16],[26000,19],[28000,22]], bossing:9 };
let most = 22; export const setMost = n => { most = n; };                    // the most of them a phone can draw at once
export const HORDE_CREW = ['ronin','ninja','prepper'];
// Two places that are on no timetable. The night bus may turn into one of them instead of the next stop, never twice running, and never the same one twice in a row.
export const HIDDEN = {
  funfair:   { name:'TUSENGRØSS', sub:'The rides never stopped', view:[1.5,6.2,-26], song:'s7', side:.20, boss:'ringmaster', mix:{ runner:.20, crawler:.05, brute:.10, courier:.13, gasser:.12, inspector:.10 } },
  graveyard: { name:'VÅR FRESSERS', sub:'They are getting up', view:[2.6,6.0,-30], song:'s8', side:.62, boss:'bellringer', mix:{ crawler:.20, brute:.09, couple:.14, runner:.08, inspector:.05 } },
};
export const BARE_P = .30;                                                   // and this much more for every time both places have been seen with nobody in, until one of them shows up
export const BOSS_P = .30;                                                   // how often the one who runs the place is in
// speed of the bell's wave in metres a second, how long it leaves you ringing, and what beating one of them is worth
export const TOLL = { v:13, numb:750 }, PRIZE = 150; let sure = false; export const bossNow = () => { sure = true; };   // for testing
export const HIDE_P = .22; let ready = false, first = null, lastHid = null; export const openHidden = place => { ready = true; if (place) first = place; if (S?.L.night && !S.next) ahead(); };   // once their file has arrived; place: go there at once (for testing)
const LEGS = ['city','tunnel','bridge','suburb','depot'];
// Twelve people may be waiting for the bus and three get on. FOLK holds who sits where: left, middle, right.
export const ALL = ['oldman','raincoat','nurse','butcher','bouncer','cop','punk','hunter','ronin','prepper','collector','tourist','ninja'], FOLK = ['oldman','raincoat','nurse'];
// How often a seat goes to each kind, in per cent. Never two legendary ones on the same bus.
export const RANK = { oldman:'COMMON', raincoat:'COMMON', nurse:'COMMON', collector:'COMMON', tourist:'COMMON', butcher:'RARE', bouncer:'RARE', cop:'RARE', punk:'RARE', hunter:'RARE', ronin:'LEGENDARY', prepper:'LEGENDARY', ninja:'LEGENDARY' }, ODDS = { COMMON:55, RARE:37, LEGENDARY:8 };
// What the player still lacks makes itself a little easier to find the longer he looks. need: names, dry: places since the last hidden one, miss: visits without the boss, legend: trips without a legendary passenger.
// The victory lap: legends in every seat, the crossbow in hand from the first step and in every other crate, BACKUP in half the time.
let lap = false; export const setLap = on => { lap = on; };
export const LUCK = { need:new Set(), dry:0, miss:{}, bare:{}, legend:0 }; const wants = n => LUCK.need.has(n);
export function draw(from, on = []){
  const p = from.filter(n => !on.includes(n) && (lap || !(RANK[n] === 'LEGENDARY' && on.some(q => RANK[q] === 'LEGENDARY')))), kinds = Object.keys(ODDS).filter(k => p.some(n => RANK[n] === k)), odds = k => ODDS[k]*(lap && k === 'LEGENDARY' ? 24 : 1)+(k === 'LEGENDARY' && p.some(n => RANK[n] === k && wants('f:'+n)) ? Math.min(14, LUCK.legend*2) : 0); let r = Math.random()*kinds.reduce((a,k) => a+odds(k), 0), kind = kinds[0];
  for (const k of kinds){ kind = k; if ((r -= odds(k)) < 0) break; } let q = p.filter(n => RANK[n] === kind); const w = q.filter(n => wants('f:'+n)); if (w.length && Math.random() < .5) q = w; return q[Math.random()*q.length|0] || null;
}
export const crew3 = from => { const o = []; for (let i=0;i<3;i++){ const n = draw(from, o); if (n) o.push(n); } return o.sort(() => Math.random()-.5); };
// For Terminus: The Ninja, and two others of whom at least one is rare or better.
export const endCrew = from => { const p = from.filter(n => n !== 'ninja'), c = crew3(p).slice(0,2); if (!c.some(n => RANK[n] !== 'COMMON')){ const n = draw(p.filter(n => RANK[n] !== 'COMMON'), c); if (n) c[0] = n; } return ['ninja', ...c].sort(() => Math.random()-.5); };
export const setCrew = a => FOLK.splice(0, 3, ...a);
let spare = () => null; export const setSpare = fn => { spare = fn; };       // someone who is not on board, or null
const aboard = f => S.folk[f] === 'ok';
// A new face in the first empty seat. Returns who it is.
export function refill(folk){ const i = FOLK.findIndex(f => folk[f] === 'lost'); if (i < 0) return null; const n = spare() || FOLK[i]; delete folk[FOLK[i]]; FOLK[i] = n; folk[n] = 'ok'; return n; }

// Tuned after play: the first set was one step too gentle all the way. sp speeds up the street and everyone in it, gap thins the pauses.
export const DIFF = [{ name:'EASY', sp:1.2, gap:.95 }, { name:'NORMAL', sp:1.5, gap:.87 }, { name:'HARD', sp:1.9, gap:.78 }];

export let S = null;
export const restore = s => { S = s; };                                     // back to a finished stop after a film
let emit = () => {}, serial = 0;
export const onEvent = fn => { emit = fn; };
// Solid things in the street (cars, buses). The scenery answers solid(lane, z); nobody walks through one.
let solid = () => false;
export const setSolid = fn => { solid = fn; };
const wall = (k, a, b) => { for (let z=a;;z+=.2){ if (solid(k, Math.min(z,b))) return true; if (z >= b) return false; } };
const around = (k, a, b, taken) => S.lanes.filter(n => n !== k && !wall(n, a, b) && !(taken && taken(n))).sort((x,y) => Math.abs(x-k)-Math.abs(y-k) || Math.abs(x-2)-Math.abs(y-2))[0];
function clearOfCars(){
  if (S.over || S.done) return;
  if (wall(S.kol, -1.1, .55)){ const n = around(S.kol, -1.1, .55); if (n !== undefined){ S.kol = n; emit('bump'); gather(); } }
  for (const z of S.z){ const at = depthZ(z.d); if (z.død || at > 1.2 || !wall(z.kol, at-.3, at+3.2)) continue; const n = around(z.kol, at-.3, at+3.2, k => S.z.some(q => q !== z && !q.død && q.kol === k && Math.abs(q.d-z.d) < .10)) ?? around(z.kol, at-.3, at+3.2) ?? around(z.kol, at-.3, at+2.2); if (n !== undefined && Math.abs(n-z.kol) <= 2){ z.home ??= z.kol; z.kol = n; z.moved = S.elapsed; } }
  // round the car and back out again, so they do not all end up in the middle
  for (const z of S.z){ if (z.død || z.home === undefined) continue; if (z.home === z.kol){ z.home = undefined; continue; } const at = depthZ(z.d), n = z.kol+Math.sign(z.home-z.kol); if (at > -5 || S.elapsed-z.moved < 1300 || !S.lanes.includes(n) || wall(n, at-1.6, at+6.5) || S.z.some(q => q !== z && !q.død && q.kol === n && Math.abs(q.d-z.d) < .10)) continue; z.kol = n; z.moved = S.elapsed; }
  for (const z of S.z) if (z.type === 'bride' && !z.død){ const m = S.z.find(q => q.id === z.mate && !q.død); if (m && m.kol === z.kol && Math.abs(m.d-z.d) < .13) z.d = Math.max(-.2, m.d-.13); }   // one lane only: she walks behind him
  for (const d of S.drop){ const at = depthZ(d.d); if (at < -4 && wall(d.kol, at-.7, at+.7)){ const n = around(d.kol, at-.7, at+.7); if (n !== undefined) d.kol = n; } }
}
// Where the night goes after this: decided one place ahead, so that the music can be fetched in time.
function ahead(){ const h = Object.keys(HIDDEN), here = HIDDEN[S.theme]; const want = h.filter(n => n !== lastHid && (wants('l:'+n) || wants('w:'+HIDDEN[n].boss))); S.next = ready && !here && Math.random() < HIDE_P+(want.length ? Math.min(.28, LUCK.dry*.04) : 0) ? (want.length && Math.random() < .75 ? want[Math.random()*want.length|0] : h.find(n => n !== lastHid && Math.random() < .5) || h.find(n => n !== lastHid)) : null; }
export const bossOdds = place => { const b = HIDDEN[place].boss; return BOSS_P+Math.max(BARE_P*Math.min(...Object.keys(HIDDEN).map(n => LUCK.bare[n] || 0)), wants('w:'+b) ? Math.min(.55, (LUCK.miss[b] || 0)*.15) : 0); };
const host = () => { const h = HIDDEN[S.theme]; S.host = h && (sure || Math.random() < bossOdds(S.theme)) ? h.boss : null; };
const R = Math.random, pick = a => a[Math.floor(R()*a.length)];

export function reset(lv, folk, total = 0, diff = 0){
  const D = DIFF[diff], L0 = lv === 'night' ? NIGHT : lv === 'end' ? END : lv === 'ram' ? HORDE : STOPS[lv], L = { ...L0, len:L0.len*D.sp**.8, iv:L0.iv.map(x => x/D.sp), fast:L0.fast?.[diff] };
  S = { lv, L, diff, sp:D.sp, gap:D.gap, perfRow:0, quick:[], theme:L.theme || LEGS[0], leg:0, tour:0, kol:2, paused:false, z:[], drop:[], elapsed:0, combo:0, bestCombo:0, kills:0, perfects:0, movedAt:-9999, moveSerial:0, usedMove:-1,
        hitStop:0, killTimes:[], goreUntil:0, score:0, total, tick:0, meter:0, nesteZ:4, nesteDrop:44, hugg:0, rifleAmmo:0, rifleCd:0, shells:0, shotCd:0, flares:0, flareCd:0, volts:0, voltCd:0, signT:0, flung:null, wave:null, numb:0, host:null, prize:null, shot:null, guns:[], berserk:0, intro:4, pressure:0,
        interval:L.iv[0], over:false, done:false, acc:0, road:0, walk:1, phase:'walk', holdT:0, folk:folk || Object.fromEntries(FOLK.map(f => [f,'ok'])), copT:7000, copShot:null, starT:3000, star:null, molT:5000, mol:null, fire:null, fetch:null, flashT:9000, flash:null, bolts:0, boltCd:0, bolt:null, mini:0, miniCd:0, miniZ:null, held:null, charge:0, bus:null, slow:0, pass:false,
        tossT:24000, boss:null, nextLightning:20000+R()*20000 };
  if (L.horde){ S.phase = 'horde'; S.wv = 0; S.wvT = -1500; S.crateT = 2500; S.hitAt = 0; S.said = -1; S.hordeT = 0; }
  S.lanes = L.lanes; if (lap){ S.guns = ['xbow']; S.bolts = XBOW.bolts; } if (aboard('butcher')) S.pass = true; if (L.night){ if (ready && first) S.theme = first; ahead(); host(); }
  return S;
}
export const liv = () => FOLK.filter(f => S.folk[f] !== 'lost').length;
const lay = (type, ticks, kol) => { const d = { id:++serial, type, kol, d:(1+C0)*Math.exp(-ticks*TICK)-C0 }; S.drop.push(d); emit('drop', d); };

// ── arrivals ───────────────────────────────────────────────────────────────
function pickType(){
  const m = HIDDEN[S.theme]?.mix || S.L.mix, sn = Math.min(1, S.elapsed/60000)*.25; let r = R();
  for (const k in m){ const p = m[k]*(1+sn); if (r < p) return k; r -= p; }
  return 'walker';
}
function arrive(type, kol, d, extra){
  const at = depthZ(d); home = kol; if (type !== 'tyre' && wall(kol, at-.5, at+2.6)) kol = around(kol, at-.5, at+2.6) ?? kol;
  const [f, s, hp] = TYPE[type], z = { id:++serial, type, kol, d, hp, maks:hp, fart:(f+R()*s)*(S.L.fast || 1)*(S.L.night ? 1+Math.min(.7, S.leg*.06) : 1), slått:0, død:false, home:home === kol ? undefined : home, ...extra };
  if (type === 'guard') z.shield = true; if (type === 'inspector') z.swap = .40+R()*.18;
  S.z.push(z); emit('spawn', z); return z;
}
// Those who are already in the street when the trip starts: [type, lane, z]. The next pair comes a little later, so there are no more of them in all.
export function seed(list){ const o = list.map(([t,k,z]) => arrive(t, k, zDepth(z))); S.nesteZ = 46; return o; }
function spawnPair(){
  const busy = new Set(S.z.filter(z => z.d < .4).map(z => z.kol)), free = S.lanes.filter(k => !busy.has(k)); if (free.length < 2) return;
  let k1 = pick(free); if (R() < .38+S.pressure*.25 && free.includes(S.kol)) k1 = S.kol;
  let rest = free.filter(c => c !== k1); const wide = rest.filter(c => Math.abs(c-k1) > 1), next = rest.filter(c => Math.abs(c-k1) === 1);
  let t1 = pickType();
  if (t1 === 'couple'){
    const d = -.08-R()*.06, at = depthZ(d), open_ = k => free.includes(k) && !wall(k, at-.5, at+2.6), pairs = [0,1,2,3].filter(k => open_(k) && open_(k+1)), k = pairs.includes(k1) ? k1 : pairs.includes(k1-1) ? k1-1 : pick(pairs);   // two lanes side by side, or no wedding
    if (pairs.length){ const s = R() < .5 ? 1 : 0, a = arrive('groom', k+s, d), b = arrive('bride', k+1-s, d); b.fart = a.fart; a.mate = b.id; b.mate = a.id; return; }
    t1 = 'walker';
  }
  if (wide.length && R() < .65) rest = wide;
  let t2 = pickType(); if (t2 === 'couple' || (t2 === t1 && t1 !== 'walker')) t2 = 'walker';
  const one = (t, k, d) => { const side = S.L.side || { suburb:.42, bridge:.24 }[S.theme] || HIDDEN[S.theme]?.side || 0; if (R() < side && t !== 'courier') arrive(t, k, .10+R()*.16, { side:k < 2 ? -1 : k > 2 ? 1 : R() < .5 ? -1 : 1, d0:0 }); else arrive(t, k, d); };
  one(t1, k1, -.04-R()*.06); if (S.phase !== 'boss') one(t2, pick(rest), -.15-R()*.10);
}

// ── consequences ───────────────────────────────────────────────────────────
function charge(n){ if (S.L.alone) return; if (lap) n *= 2; const was = S.charge; if (aboard('punk')) n *= 1.5; S.charge = Math.min(FULL, S.charge+n); if (was < FULL && S.charge >= FULL) emit('charged'); }
// TERMINUS is the reward for having come this far. Whoever the driver hits there goes off like a firework and takes the ones beside him along, one after the other,
// and the great rage comes at 25 and 60 in a row as well. While it lasts nothing gets past at all.
export const RAGE = n => (S.L.party && (n === 25 || n === 60)) || (n >= 100 && n%50 === 0);
const BLOW = { bat:.45, perfect:1, shotgun:.5, rifle:.22, mini:.12, blast:.30 };
function blow(z, how){
  if (!S.L.party || z.type === 'tyre' || z.type === 'gasser' || R() >= (BLOW[how] || 0)) return; emit('blow', z, how);
  for (const q of S.z) if (!q.død && q.type !== 'tyre' && q.d > .12 && Math.abs(q.kol-z.kol) <= 1 && Math.abs(q.d-z.d) < .17){ q.shield = false; if ((q.hp -= 2) <= 0) kill(q, 'blast'); else push(q, .12, 5); }
  if (S.boss && S.boss.hp > 0 && how !== 'blast' && Math.abs(S.boss.kol-z.kol) <= 1 && Math.abs(S.boss.d-z.d) < .2) hurtBoss(1, 'blast');
}
function kill(z, how){
  if (z.død) return; z.død = true; if (S.L.horde && MINE.includes(how)) S.hitAt = S.elapsed; if (S.L.alone && z.type !== 'tyre' && MINE.includes(how)) S.nerve = (S.nerve || 0)+(how === 'perfect' ? NERVE.perfect : 1);
  S.killTimes = S.killTimes.filter(t => S.elapsed-t <= 5000); const end = S.boss && S.boss.hp <= 0; if (!end) S.killTimes.push(S.elapsed);   // the bus counts like any other weapon, except that it does not fill its own BACKUP
  const feast = !end && S.killTimes.length >= 4; if (feast){ if (S.goreUntil <= S.elapsed) emit('gorefeast'); S.goreUntil = S.elapsed+3000; }
  S.score += how === 'shotgun' ? 5 : how === 'rifle' || how === 'mini' ? 3 : TYPE[z.type][3]; if (how !== 'bus' && how !== 'mini' && z.type !== 'tyre') charge(how === 'perfect' ? 2 : 1);
  if (z.type === 'tyre' && S.boss && (how === 'bat' || how === 'perfect')) S.back = { t:420, n:how === 'perfect' ? 3 : 2 };   // batted back at him
  emit('kill', z, how, feast);
  if (z.type !== 'tyre'){ S.kills++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo); if (RAGE(S.combo)){ S.berserk = S.combo < 100 ? 7000 : S.combo === 100 ? 8000 : 10000; for (const q of S.z) if (!q.død && q !== z && q.type !== 'tyre') push(q, .34, 11); } if ([5,10,20,30,50,75].includes(S.combo) || RAGE(S.combo)) emit('combo', S.combo);
    S.quick = S.quick.filter(t => S.elapsed-t < 420); S.quick.push(S.elapsed); if (how !== 'bus' && S.quick.length === 4) emit('multi', 4); if (how !== 'bus' && S.quick.length === 5) emit('multi', 5); if (how === 'bus' && S.bus && ++S.bus.n === 6) emit('multi', 6);
    if (how === 'perfect'){ S.perfRow++; if ([3,5,8,12].includes(S.perfRow)) emit('perfects', S.perfRow); } else if (how === 'bat') S.perfRow = 0; }
  if (z.mate){ const m = S.z.find(q => q.id === z.mate && !q.død); if (m && !m.mad){ m.mad = true; m.fart = 1.45; emit('mad', m); } }
  if (z.type === 'gasser' && how !== 'knife' && how !== 'bus'){ emit('boom', z); for (const q of S.z) if (!q.død && Math.abs(q.kol-z.kol) <= 1 && Math.abs(q.d-z.d) < .30) kill(q, 'blast'); if (S.boss && Math.abs(S.boss.kol-z.kol) <= 1 && Math.abs(S.boss.d-z.d) < .3) hurtBoss(4, 'blast'); }
  blow(z, how);
}
const push = (z, n = RUTE, t = 7) => { z.d = Math.max(-.06, z.d-n); z.slått = t; emit('push', z); };
const seat = f => FOLK.indexOf(f)+1, victim = z => FOLK.filter(f => S.folk[f] === 'ok').sort((a,b) => Math.abs(seat(a)-z.kol)-Math.abs(seat(b)-z.kol))[0];
export const SAVE = .8; const KNIFE_MS = 2600, fending = z => (S.L.party && S.berserk > 0) || S.safe > S.elapsed || S.knifeT > 0 && (S.knifeF === 'ninja' || (S.L.horde && S.knifeF === 'ronin') || victim(z) === S.knifeF);   // still swinging: the next one is held off, not fed
// At Terminus The Ninja gets surer for every time it has been lost: after six he misses a tenth as often. Every zombie the driver takes himself helps a tiny bit too, a perfect hit three times as much.
export const NERVE = { perfect:3, from:SAVE, step:.0004, fail:.03, top:.98 }; let fails = 0; export const setFails = n => { fails = Math.min(6, n); }; export const nerve = () => Math.min(NERVE.top, NERVE.from+NERVE.fail*fails+NERVE.step*(S?.nerve || 0)); const MINE = ['bat','perfect','shotgun','rifle','mini','volt','blast'];
function slip(z){
  if (S.over || S.done) return;
  const v = victim(z);
  if (v && fending(z)) return emit('slip', z);   // a tyre or the Dispatcher, right behind the first
  const luck_ = S.L.horde ? S.elapsed-S.hitAt < S.L.idle ? S.L.swing : .45 : !S.L.alone ? SAVE : S.missed ? 1 : nerve(), guard = v && aboard('ninja') && R() < luck_, her = !guard && v && S.L.horde && aboard('ronin') && R() < (S.elapsed-S.hitAt < S.L.idle ? S.L.cut : .3), who = guard ? 'ninja' : her ? 'ronin' : v;   // he gets there first, eight times in ten, whoever it is. At Terminus he never misses twice running
  if (v && aboard('ninja')) S.missed = !guard;
  const club = guard || her || R() < (v === 'bouncer' ? .2 : v === 'ronin' ? .6 : 0);         // these two do not need the knife: him one time in five, her six in ten
  if ((S.pass || club) && v){   // the knife: whoever was about to be eaten uses it, and it counts as a kill like any other
    if (!club) S.pass = false; S.knifeT = guard ? 1050 : KNIFE_MS; S.knifeF = who; S.hitStop = guard ? 70 : 110; emit('stab', z, who, club, v); if (z.type === 'boss') hurtBoss(4, 'knife'); else kill(z, 'knife'); return; }
  S.combo = 0; S.killTimes = []; S.goreUntil = 0;
  if (!v) return emit('slip', z);
  S.folk[v] = 'lost'; S.hitStop = 90; if (!liv()) S.over = true; emit('lost', z, v);
}
// Pick-ups are rare, so each one matters.
export const ammo = () => aboard('hunter') ? { rifle:20, hagle:7, flare:3, tazer:5, max:10 } : { rifle:14, hagle:5, flare:2, tazer:3, max:8 };
const DROP_GAP = [104, 128, 146];
function loot(){
  if (S.prize){ const p = S.prize; S.prize = null; return p; }
  if (wish && !S.wished){ S.wished = true; return wish; }
  const t = [...Object.entries(LOOT[S.L.name]), ...(xbow || lap ? [['xbow', S.L.horde ? XBOW.horde : XBOW.odds]] : [])].filter(([k]) => k !== S.lastLoot && !(k === 'rifle' && S.rifled === S.leg+1) && !(k === 'xbow' && !S.L.horde && S.bolted === S.leg+1) && !(k === 'kniv' && S.pass) && !(k === 'stopp' && S.charge >= FULL)); const w_ = (n, p) => wants('p:'+n) ? p*(p < 6 ? 3 : 1.7) : p; let r = R()*t.reduce((a,[n,p]) => a+w_(n,p), 0), k = t[0][0];
  for (const [n,p] of t){ k = n; if ((r -= w_(n,p)) < 0) break; } S.lastLoot = k; if (k === 'rifle') S.rifled = S.leg+1; if (k === 'xbow') S.bolted = S.leg+1; return k;
}
// One gun at a time: the one in his hands is emptied before the next comes out, in the order they were picked up.
const left = g => g === 'xbow' ? S.bolts : g === 'mini' ? S.mini : g === 'rifle' ? S.rifleAmmo : g === 'shotgun' ? S.shells : g === 'tazer' ? S.volts : g === 'sign' ? S.signT : S.flares;
export const guns = () => S.guns.filter(g => left(g) > 0), gun = () => guns()[0] || null;
const GUN = { rifle:'rifle', hagle:'shotgun', flare:'flare', mini:'mini', tazer:'tazer', skilt:'sign', xbow:'xbow' };
// The crossbow is only among the crates for those who have cleared the last stop, and then it is one of many: about as common as the rifle, and at most one a stop.
export const XBOW = { bolts:10, gap:430, v:.031, blast:1.7, odds:11, horde:18 }; let xbow = false; export const setXbow = on => { xbow = on; };
export const MINI = { rounds:180, gap:50, per:7, spin:420 };
// The bus stop sign: runs on time, not on charges. It clears his own lane and the one on either side, from one square further up the street than the club.
export const SIGN = { ms:12000, reach:A-RUTE };
// The tazer: one shot, then it jumps from body to body, three more at most, never further than this many metres.
export const VOLT = { jumps:3, reach:4.6, daze:1700 };
let wish = null; export const setWish = t => { wish = t; };                  // the first crate of a stop, for testing
function take(d){
  const t = d.type; if (GUN[t]){ S.guns = guns(); if (!S.guns.includes(GUN[t])) S.guns.push(GUN[t]); }
  if (t === 'rifle'){ S.rifleAmmo = Math.min(2*ammo().rifle, S.rifleAmmo+ammo().rifle); S.rifleCd = 0; }
  else if (t === 'xbow') S.bolts = Math.min(2*XBOW.bolts, S.bolts+XBOW.bolts);
  else if (t === 'mini') S.mini = Math.min(2*MINI.rounds, S.mini+MINI.rounds);
  else if (t === 'hagle') S.shells = Math.min(ammo().max, S.shells+ammo().hagle);
  else if (t === 'tazer') S.volts = Math.min(2*ammo().tazer, S.volts+ammo().tazer);
  else if (t === 'skilt') S.signT = Math.min(2*SIGN.ms, S.signT+SIGN.ms);
  else if (t === 'flare') S.flares = Math.min(2*ammo().flare, S.flares+ammo().flare);
  else if (t === 'liv'){ const f = FOLK.find(f => S.folk[f] === 'lost'); if (f){ S.folk[f] = 'ok'; emit('back', f); } }
  else if (t === 'kaffe') S.slow = 6500;
  else if (t === 'spray'){ for (const z of S.z) if (z.type === 'tyre') kill(z, 'spray'); else push(z, .34, 11); if (S.boss && S.boss.state === 'charge') stunBoss(); launch(); }
  else if (t === 'kniv') S.pass = true;
  else if (t === 'stopp') charge(FULL);
  S.score += 2; emit('pickup', d);
}
export function special(){
  if (!S || S.charge < FULL || S.over || S.paused || S.done) return false;
  if (S.bus || S.intro > 0){ S.want = true; return true; }                 // too early: it comes as soon as it can
  S.want = false;
  S.charge = 0; S.bus = { t:0, boss:false, n:0 }; emit('bus'); return true;
}
export const BUS_IN = 480, BUS_RUN = 950, busZ = t => 1.5-34*Math.min(1, Math.max(0, (t-BUS_IN)/BUS_RUN));
function runBus(dt){
  const b = S.bus; if (!b) return; b.t += dt;
  if (b.t > BUS_IN){ const f = zDepth(busZ(b.t)); for (const z of S.z) if (!z.død && z.d >= f && z.d < FORBI) kill(z, 'bus'); if (S.boss && !b.boss && S.boss.d >= f){ b.boss = true; hurtBoss(9, 'bus'); } }
  if (b.t > BUS_IN+BUS_RUN+250) S.bus = null;
}

// ── the Dispatcher ─────────────────────────────────────────────────────────
function stunBoss(){ S.boss.state = 'stun'; S.boss.t = 0; }
function hurtBoss(n, how){
  const b = S.boss; if (!b || b.hp <= 0) return; b.hp -= n; charge(1); emit('bosshit', b, how);
  if (how === 'bat' || how === 'perfect' || how === 'bus' || how === 'blast' || how === 'volt') stunBoss();
  if (b.hp <= 0 && S.L.horde){ b.hp = 0; for (const z of S.z) kill(z, 'bus'); S.boss = null; S.wave = null; S.score += PRIZE; S.phase = 'won'; S.holdT = 0; emit('bossdead', b); }
  else if (b.hp <= 0 && S.L.night){ b.hp = 0; for (const z of S.z) kill(z, 'bus'); S.boss = null; S.wave = null; S.score += PRIZE; S.phase = 'after'; S.holdT = 0; S.prize = 'mini'; charge(FULL); emit('bossdead', b); }
  else if (b.hp <= 0){ b.hp = 0; for (const z of S.z) kill(z, 'bus'); S.boss = null; S.score += 100; S.phase = 'dawn'; S.holdT = 0; S.lanes = S.lanes.filter(k => k > 1); if (S.kol < 2) S.kol = 2; emit('bossdead', b); }
}
// ── the two on the night shift. They charge like the Dispatcher; what comes in between is their own. ──
const mark_ = (b, big) => { b.pick = true; b.kol = R() < .6 ? S.kol : pick(S.lanes); emit('aim', b.kol, big); };
const KINDS = {
  // Juggles: two balls each time, the second in the lane beside the first. Then the whip, and everyone in the street runs.
  ringmaster(b, rage, to, go){
    if (b.state === 'aim'){ to(.32, 500); if (!b.pick) mark_(b); if (b.t > (rage ? 420 : 640)){ b.pick = false; b.thrown = 0; go('throw'); } return true; }
    if (b.state === 'throw'){ const next = S.lanes.filter(k => Math.abs(k-b.kol) === 1); if (b.thrown === 0 && b.t > 560){ b.thrown = 1; b.two = pick(next); arrive('tyre', b.kol, b.d+.05); } if (b.thrown === 1 && b.t > 560+(rage ? 420 : 560)){ b.thrown = 2; arrive('tyre', b.two, b.d+.05); } if (b.t > (rage ? 1250 : 1500)){ b.n++; go(b.n%2 ? 'whip' : 'aim'); if (b.n >= 4){ b.n = 0; mark_(b, true); b.pick = false; go('windup'); } } return true; }
    if (b.state === 'whip'){ if (!b.lash && b.t > 560){ b.lash = true; for (const z of S.z) if (z.type !== 'tyre' && !z.lash){ z.lash = true; z.fart *= 1.45; } emit('lash'); } if (b.t > 1250){ b.lash = false; go('aim'); } return true; }
  },
  // The bus itself. It has learnt from all three: tyres first, then the horn that sets them running, and at last the fists.
  lastbus(b, rage, to, go){
    const ph = b.hp > b.max*.67 ? 0 : b.hp > b.max*.34 ? 1 : 2; if (ph !== (b.ph || 0) && b.state !== 'charge'){ b.ph = ph; b.n = 0; b.pick = false; b.lash = b.rung = false; S.wave = null; go('roar'); emit('phase', ph); return true; }
    if (b.state === 'aim'){ to(.32, 500); if (!b.pick) mark_(b); if (b.t > 640-ph*110){ b.pick = false; b.thrown = 0; go('throw'); } return true; }
    if (b.state === 'throw'){ const n = ph === 2 ? 3 : 2, gap = 470-ph*60; if (b.thrown < n && b.t > 520+b.thrown*gap){ const o = S.lanes.filter(k => Math.abs(k-b.kol) === 1), k = b.thrown === 0 ? b.kol : b.thrown === 1 ? (b.two = pick(o)) : R() < .5 ? S.kol : b.kol; b.thrown++; arrive('tyre', k, b.d+.05); }
      if (b.t > 900+(n-1)*gap){ b.n++; if (b.n%2) go('aim'); else if (ph === 1 || (ph === 2 && b.n%4 === 0)) go('whip'); else if (ph === 2){ mark_(b, 2); b.two = pick(S.lanes.filter(k => Math.abs(k-b.kol) === 1)); emit('aim2', b.two); b.pick = false; b.rung = false; go('toll'); } else { mark_(b, true); b.pick = false; go('windup'); } } return true; }
    if (b.state === 'whip'){ if (!b.lash && b.t > 620){ b.lash = true; for (const z of S.z) if (z.type !== 'tyre' && !z.lash){ z.lash = true; z.fart *= 1.4; } emit('lash'); } if (b.t > 1250){ b.lash = false; mark_(b, true); b.pick = false; go('windup'); } return true; }
    if (b.state === 'toll'){ if (!b.rung && b.t > 900){ b.rung = true; S.wave = { lanes:[b.kol, b.two], z:depthZ(b.d)+.8, hit:false }; emit('dong', S.wave); } if (b.t > 1750){ mark_(b, true); b.pick = false; go('windup'); } return true; }
  },
  // Lifts the bell and lets it fall: a wave runs down one lane, two when he is angry. Step out of it. Every stroke wakes somebody.
  bellringer(b, rage, to, go){
    if (b.state === 'aim'){ to(.34, 500); if (!b.pick){ mark_(b, 2); if (rage){ const n = S.lanes.filter(k => Math.abs(k-b.kol) === 1); b.two = pick(n); emit('aim2', b.two); } else b.two = null; } if (b.t > (rage ? 260 : 420)){ b.pick = false; b.rung = false; go('toll'); } return true; }
    if (b.state === 'toll'){ if (!b.rung && b.t > 860){ b.rung = true; S.wave = { lanes:[b.kol, b.two].filter(k => k !== null && k !== undefined), z:depthZ(b.d)+.8, hit:false }; emit('dong', S.wave); for (let i=0;i<1;i++){ const k = pick(S.lanes); arrive(R() < .3 ? 'crawler' : 'walker', k, .14+R()*.12, { side:k < 2 ? -1 : k > 2 ? 1 : R() < .5 ? -1 : 1, d0:0 }); } } if (b.t > 1700){ b.n++; if (b.n >= 2){ b.n = 0; mark_(b, true); b.pick = false; go('windup'); } else go('aim'); } return true; }
  },
};
function runWave(ms){ if (S.numb > 0) S.numb = Math.max(0, S.numb-ms); const w = S.wave; if (!w || S.hitStop > 0) return; w.z += ms/1000*TOLL.v; if (!w.hit && w.z > -.7 && w.z < .9 && w.lanes.includes(S.kol)){ w.hit = true; S.numb = TOLL.numb; emit('numb'); } if (w.z > 7) S.wave = null; }
function nextPlace(){
  S.phase = 'walk'; S.road = 0; S.leg++; S.theme = S.next || LEGS[++S.tour%5]; const hid = !!S.next; if (hid) lastHid = S.next; ahead(); host(); const f_ = refill(S.folk); if (aboard('butcher')) S.pass = true; S.score += 25; S.z = []; S.drop = []; S.bolt = null; S.nesteZ = S.tick+(hid ? 24 : 8); if (S.prize) S.nesteDrop = S.tick+16; emit('leg', S.theme, f_);
}
function runBoss(dt){
  const b = S.boss; if (!b) return; b.t += dt; const rage = b.hp < b.max/2, to = (d, k) => { b.d += (d-b.d)*(1-Math.exp(-dt/k)); }, go = s => { b.state = s; b.t = 0; emit('boss', b, s); };
  if (b.state === 'enter'){ to(.34, 900); if (b.t > 2600) go('roar'); }
  else if (b.state === 'roar'){ if (b.t > 1700) go('aim'); }
  else if (b.kind && KINDS[b.kind](b, rage, to, go)) return;
  else if (b.state === 'aim'){ to(.32, 500); if (!b.pick){ b.pick = true; b.kol = R() < .5 ? S.kol : pick(S.lanes); emit('aim', b.kol); } if (b.t > (rage ? 480 : 720)){ b.pick = false; b.thrown = false; go('throw'); } }
  else if (b.state === 'throw'){ if (!b.thrown && b.t > 560){ b.thrown = true; arrive('tyre', b.kol, b.d+.05); } if (b.t > (rage ? 780 : 1000)){ b.n++; if (b.n >= (rage ? 4 : 3)){ b.n = 0; b.kol = R() < .35 ? S.kol : pick(S.lanes); emit('aim', b.kol, true); go('windup'); } else go('aim'); } }
  else if (b.state === 'windup'){ if (b.t > (rage ? 750 : 1000)) go('charge'); }
  else if (b.state === 'charge'){
    b.d += dt*(rage ? .00080 : .00066)*(S.L.fast || 1);
    if (b.d >= A && b.d <= B && b.kol === S.kol && S.hugg <= 0 && !S.numb){ const p = S.elapsed-S.movedAt <= 380 && S.usedMove !== S.moveSerial; if (p){ S.usedMove = S.moveSerial; S.perfects++; } S.hugg = 7; S.hitStop = p ? 120 : 80; emit('swing', b, p, S.held === 'sign' ? [b] : undefined); hurtBoss(p ? 6 : 4, p ? 'perfect' : 'bat'); }
    else if (b.d >= FORBI){ slip({ id:-1, type:'boss', kol:b.kol, d:b.d }); if (S.boss) go('retreat'); }
  }
  else if (b.state === 'stun'){ to(.36, 380); if (b.t > 1500) go('aim'); }
  else if (b.state === 'retreat'){ to(.32, 420); if (b.t > 1500) go('aim'); }
}

// ── the clockwork ──────────────────────────────────────────────────────────
function step(){
  S.tick++; S.meter++; S.pressure = S.elapsed/(S.elapsed+(S.L.night ? 150000 : 60000)); S.interval = S.L.iv[0]-(S.L.iv[0]-S.L.iv[1])*S.pressure*(S.L.night ? 1 : 1.4);
  if (S.meter % 6 === 0 && S.phase !== 'dawn') S.score++;
  if (S.intro > 0 || S.phase === 'dawn' || S.phase === 'after' || S.phase === 'won' || S.L.horde) return;
  const last = S.L.alone && !S.armed && S.phase === 'walk' && S.L.len-S.road < 30 && S.L.len-S.road > 16;   // the last crate before The Last Bus is always a weapon
  if ((last || (S.tick >= S.nesteDrop && !S.armed)) && S.phase === 'walk' && S.L.len-S.road > 16){
    let t = last ? pick(['hagle','flare','rifle','tazer','skilt','mini']) : liv() < 3 && S.folk.nurse === 'ok' && !S.healed && R() < .5 ? (S.healed = S.lv !== 'night', 'liv') : loot();
    const busy = new Set([...S.z.filter(z => z.d < .1), ...S.drop.filter(d => d.d < .15)].map(z => z.kol)), free = S.lanes.filter(k => !busy.has(k)); if (free.length){ lay(t, 123, pick(free)); if (last) S.armed = true; }
    S.nesteDrop = S.tick+DROP_GAP[S.diff]*(lap || S.L.party ? .62 : 1)+Math.floor(R()*48);
  }
  if (S.tick >= S.nesteZ){ spawnPair(); const [a,b] = S.L.next, cut = Math.floor(S.pressure*(S.L.night ? 7 : 5)), k = S.phase === 'boss' ? (S.boss?.kind === 'bellringer' ? 3.6 : S.boss?.kind === 'lastbus' ? S.L.press : 2.1) : S.phase === 'hold' ? .82 : 1; S.nesteZ = S.tick+Math.max(9, Math.round((a-cut+Math.floor(R()*(b-a)))*k*S.gap)); }
}
function road(f){
  if (S.phase !== 'walk') { S.walk = 0; return 0; }
  const left = S.L.len-S.road; S.walk = S.L.night ? 1 : Math.min(1, .12+left/2.2); const m = mPerTick*f*S.walk; S.road += m;
  if (left <= .02 || S.road >= S.L.len){
    if (S.L.night && S.host){ S.phase = 'boss'; LUCK.bare = {}; const hp = S.host === 'ringmaster' ? 24 : 16; S.boss = { kind:S.host, hp, max:hp, kol:2, d:-.1, state:'enter', t:0, n:0 }; S.host = null; emit('boss', S.boss, 'enter'); }
    else if (S.L.night) nextPlace();
    else if (S.L.boss){ S.phase = 'boss'; S.boss = { kind:S.L.host, hp:S.L.hp || 32, max:S.L.hp || 32, kol:2, d:-.1, state:'enter', t:0, n:0 }; emit('boss', S.boss, 'enter'); }
    else { S.phase = 'hold'; S.holdT = 0; emit('hold'); }
  }
  return m;
}
// They get on one at a time, and the bus leaves a moment after the last one: nobody waits for an empty seat.
export const SAVED = 25, HOME = 100;                                         // points for each passenger who gets on, and for each one who makes it all the way home
// The horde. Counts in milliseconds, not in steps, so that every wave lasts as long as it says.
const TOTAL = () => S.L.waves.reduce((a, w) => a+w[0]+S.L.breath, 0);
export const hordeAt = () => S.phase === 'horde' ? Math.min(1, S.hordeT/TOTAL()) : 1;
function dig(){                                                               // one more of them, out of the ground or down the road, never on top of another
  let t = pickType(); const near_ = S.z.filter(z => !z.død && z.d < .52), up = R() < .72 && t !== 'courier' && t !== 'couple', d = up ? .08+R()*.36 : -.04-R()*.10, open_ = k => !near_.some(z => z.kol === k && Math.abs(z.d-d) < .06), free = S.lanes.filter(open_); if (!free.length) return;
  if (t === 'couple'){ const p = [0,1,2,3].filter(k => open_(k) && open_(k+1)); if (p.length){ const k = pick(p), a = arrive('groom', k, d), b = arrive('bride', k+1, d); b.fart = a.fart; a.mate = b.id; b.mate = a.id; return; } t = 'walker'; }
  const k = pick(free); arrive(t, k, d, up ? { side:k < 2 ? -1 : k > 2 ? 1 : R() < .5 ? -1 : 1, d0:0 } : undefined);
}
function crate(){                                                             // Only when his hands are empty, and a few seconds after: some of this is for the club.
                                                             // nobody walks, so the crates are thrown in: to the line itself, never more than two lanes away
  if (S.drop.length >= S.L.crates) return false; const free = S.lanes.filter(k => k !== S.kol && Math.abs(k-S.kol) <= 2 && !S.drop.some(d => d.kol === k)); if (!free.length) return false; lay(liv() < 3 && S.folk.nurse === 'ok' && !S.healed ? (S.healed = true, 'liv') : loot(), 0, pick(free)); const d = S.drop[S.drop.length-1]; d.life = 9000; emit('thrown', d); return true;
}
function runHorde(dt){
  if (!S.L.horde || S.intro > 0 || S.hitStop > 0) return; if (S.phase === 'won'){ S.holdT += dt; return; } if (!gun() && (S.crateT -= dt) <= 0) S.crateT = crate() ? S.L.crate : 1500; if (S.phase === 'boss' && (S.digT -= dt) <= 0){ S.digT = 420; if (S.z.filter(z => !z.død).length < S.L.bossing) dig(); } if (S.phase !== 'horde') return;
  const W = S.L.waves, [ms, n] = W[S.wv]; S.wvT += dt; S.hordeT += dt; if (S.wvT >= 0 && S.said < S.wv){ S.said = S.wv; S.digT = 0; emit('wave', S.wv+1, W.length); }
  if (S.wvT >= 0 && S.wvT < ms && (S.digT -= dt) <= 0){ S.digT = 230; const few = Math.min(n, most)-S.z.filter(z => !z.død).length; for (let i=0;i<Math.min(few, few > 7 ? 3 : 2);i++) dig(); }
  if (S.wvT >= ms+S.L.breath || (S.wvT >= ms && !S.z.some(z => !z.død))){ S.hordeT += Math.max(0, ms+S.L.breath-S.wvT); S.wvT = -900; if (++S.wv >= W.length){ S.phase = 'boss'; S.boss = { kind:S.L.host, hp:S.L.hp, max:S.L.hp, kol:2, d:-.1, state:'enter', t:0, n:0 }; emit('boss', S.boss, 'enter'); } }
}
function holdOn(dt){
  runHorde(dt);
  if (S.phase === 'after' && (S.holdT += dt) > 3600) return nextPlace();
  if (S.phase !== 'hold' && S.phase !== 'dawn') return; S.holdT += dt; const [first, gap] = S.phase === 'dawn' ? [4500,1100] : [3800,3800], left = FOLK.filter(aboard), n = FOLK.filter(f => S.folk[f] === 'aboard').length;
  if (left.length && S.holdT >= first+gap*n){ const f = left.shift(); S.folk[f] = 'aboard'; const p = S.L.boss ? HOME : SAVED; S.score += p; S.saved = (S.saved || 0)+p; emit('board', f, p); }
  if (left.length !== S.waiting){ S.waiting = left.length; S.lastT = S.holdT; }
  if (!left.length && S.holdT >= S.lastT+1500){ S.done = true; S.score += 20; emit('cleared'); }
}
function gather(){ S.drop = S.drop.filter(d => { if (d.d >= DROP_A && d.d <= DROP_B && d.kol === S.kol){ take(d); return false; } if (S.fetch && S.fetch.d === d) return true; if (d.d < FORBI && !(d.life <= 0)) return true; emit('dropgone', d); return false; }); }
const near = (a, b) => S.z.filter(z => !z.død && z.type !== 'tyre' && z.kol === S.kol && z.d >= a && z.d <= b).sort((x,y) => y.d-x.d)[0];
const bossNear = a => S.boss && S.boss.kol === S.kol && S.boss.d >= a && S.boss.d <= B && !['enter','roar','retreat'].includes(S.boss.state) ? S.boss : null;
const BLAST = .36, FLIGHT = 240;
// The extinguisher: empties itself over them, then takes off down the street and bursts among the most of them. A third of the reach of a flare.
const CAN_R = .115, CAN = [420, 560];
function launch(){ const near_ = z => S.z.filter(q => !q.død && Math.abs(q.kol-z.kol) <= 1 && Math.abs(q.d-z.d) < CAN_R).length, t = S.z.filter(z => !z.død && z.type !== 'tyre').sort((a,b) => near_(b)-near_(a) || b.d-a.d)[0]; S.can = { can:true, t:0, z:t || null, kol:S.kol, d:.30 }; emit('can', S.can, CAN); }
function explode(s){
  const kol = s.z ? s.z.kol : s.kol, d = s.z ? s.z.d : S.boss ? S.boss.d : s.d; S.hitStop = s.can ? 45 : 70; emit(s.can ? 'canboom' : 'flareboom', { kol, d }); const R_ = s.can ? CAN_R : BLAST;
  for (const q of [...S.z]) if (!q.død && Math.abs(q.kol-kol) <= 1 && Math.abs(q.d-d) < R_) kill(q, 'blast');
  if (S.boss && Math.abs(S.boss.kol-kol) <= 1 && Math.abs(S.boss.d-d) < R_) hurtBoss(s.can ? 2 : 5, 'blast'); S.z = S.z.filter(z => !z.død);
}
// Who the current runs through: always on to the nearest one it has not been in yet.
function volts(t){ const c = [t], at = z => [z.kol*1.25, depthZ(z.d)]; while (c.length <= VOLT.jumps){ const [x, y] = at(c[c.length-1]), q = S.z.filter(z => !z.død && z.type !== 'tyre' && z.d > .16 && z.d < FORBI && !c.includes(z)).map(z => [z, Math.hypot(at(z)[0]-x, at(z)[1]-y)]).sort((a,b) => a[1]-b[1])[0]; if (!q || q[1] > VOLT.reach) break; c.push(q[0]); } return c; }
// It is too heavy to hold for long. When his arms give out he throws it, and it goes through everyone in his lane.
export const FLING = { v:.021, far:26 };
function fling(ms){
  const q = S.flung; if (!q || S.hitStop > 0) return; q.t += ms; const z = -q.t*FLING.v;
  for (const o of [...S.z]) if (!o.død && o.kol === q.kol && o.d < FORBI && depthZ(o.d) >= z){ q.hit++; o.shield = false; o.hp = 0; kill(o, 'bat'); } S.z = S.z.filter(o => !o.død);
  if (S.boss && !q.boss && S.boss.kol === q.kol && depthZ(S.boss.d) >= z){ q.boss = true; hurtBoss(4, 'bat'); } if (-z > FLING.far) S.flung = null;
}
function combat(){
  if (S.numb > 0 || S.paused || S.over || S.intro > 0 || S.hitStop > 0 || S.done) return;
  // Flare gun: waits for a crowd or for one that is too close, then takes the target and everyone around it.
  const g = gun(); if (g !== S.held){ S.held = g; if (g === 'mini'){ S.miniCd = MINI.spin; S.miniZ = null; emit('spinup'); } }
  // The minigun finds its own targets, in any lane, the nearest first. Seven rounds for each hit the club would have needed.
  if (g === 'mini'){
    if (S.miniCd > 0) return; const ok = z => z && !z.død && S.z.includes(z) && z.d < FORBI; if (!ok(S.miniZ)) S.miniZ = S.z.filter(z => !z.død && z.d > .24).sort((a,b) => b.d-a.d)[0] || null;
    const t = S.miniZ, b = !t && S.boss && !['enter','roar','retreat'].includes(S.boss.state) && S.boss.hp > 0 ? S.boss : null; if (!t && !b) return;
    S.mini--; S.miniCd += MINI.gap; const q = t || b; q.lead = (q.lead || 0)+1; emit('mini', q, S.mini);
    if (b){ if (q.lead%9 === 0) hurtBoss(1, 'rifle'); } else if (q.lead >= MINI.per){ q.lead = 0; if (t.shield){ t.shield = false; emit('unshield', t); } else if (--t.hp <= 0) kill(t, 'mini'); else emit('hurt', t); S.z = S.z.filter(z => !z.død); }
    if (S.mini <= 0) emit('spindown'); return;
  }
  // One bolt takes the whole lane: see bolt().
  if (g === 'xbow'){
    if (S.boltCd <= 0 && !S.bolt && (near(.10, B) || bossNear(0))){ S.bolts--; S.boltCd = XBOW.gap; S.bolt = { kol:S.kol, z:-1, got:[], tail:0 }; emit('xbow', S.bolt); return; }
    if (near(A, B)) return;
  }
  if (g === 'flare' && !S.shot && S.flareCd <= 0){
    const t = near(.30, B), crowd = t ? S.z.filter(q => !q.død && Math.abs(q.kol-t.kol) <= 1 && Math.abs(q.d-t.d) < BLAST).length : 0, b = bossNear(.3);
    if (t && (crowd >= 2 || t.d > .80 || t.hp > 1) || b){ const q = t || b; S.flares--; S.flareCd = 900; S.shot = { ms:FLIGHT, z:t || null, kol:q.kol, d:q.d }; emit('flare', q); return; }
  }
  if (g === 'tazer' && S.voltCd <= 0){
    const t = near(.34, B), b = !t && bossNear(.3), chain = t ? volts(t) : []; if (b || (t && (chain.length > 1 || t.d > .80))){ S.volts--; S.voltCd = 850; S.hitStop = 60; emit('zap', b ? [b] : chain);
      if (b){ hurtBoss(3, 'volt'); } else for (const q of chain){ if (q.shield){ q.shield = false; emit('unshield', q); } if (--q.hp <= 0) kill(q, 'volt'); else { q.daze = VOLT.daze; emit('hurt', q); } } S.z = S.z.filter(z => !z.død); return; }
  }
  if (g === 'sign'){
    if (S.hugg > 0) return; const own = z => z.kol === S.kol, can = S.z.filter(z => !z.død && z.slått <= 0 && (own(z) || (Math.abs(z.kol-S.kol) === 1 && z.type !== 'tyre')) && z.d >= SIGN.reach && z.d <= (own(z) ? B : FORBI)); if (!can.length) return;
    const m = can.filter(own).sort((a,b) => b.d-a.d)[0] || can.sort((a,b) => b.d-a.d)[0], perfect = own(m) && S.elapsed-S.movedAt <= 320 && S.usedMove !== S.moveSerial && m.d >= A-.06 && m.d <= .99; if (perfect){ S.usedMove = S.moveSerial; S.perfects++; S.score += 2; }
    S.hugg = 9; S.hitStop = perfect ? 60 : 36; emit('swing', m, perfect, can); for (const q of can){ if (q.shield){ q.shield = false; emit('unshield', q); if (!perfect){ push(q); continue; } } q.hp -= perfect && q === m ? 2 : 1; if (q.hp <= 0) kill(q, perfect && q === m ? 'perfect' : 'bat'); else push(q); } S.z = S.z.filter(z => !z.død); return;
  }
  if (g === 'rifle'){
    if (S.rifleCd === 0){ const t = near(0, B), b = !t && bossNear(0);
      if (t || b){ S.rifleAmmo--; S.rifleCd = 160; emit('rifle', t || b); if (b) hurtBoss(1, 'rifle'); else if (t.shield && t.d >= .72){ t.shield = false; emit('unshield', t); push(t); } else if (t.shield) emit('clang', t); else if (--t.hp <= 0) kill(t, 'rifle'); else { t.slått = 1; emit('hurt', t); } S.z = S.z.filter(z => !z.død); return; } }
      if (near(A, B)) return;                                                 // armed: the gun answers, never the bat
  } else if (g === 'shotgun'){
    const close = near(A, B); if (S.shotCd > (close ? SHOT_CD-220 : 0)){ if (close) return; } else { const t = near(SHOT_A, B), b = !t && bossNear(.3);
    if (t || b){ S.shells--; S.shotCd = SHOT_CD; S.hitStop = 45; emit('shotgun', t || b); if (b) hurtBoss(3, 'shotgun'); else { if (t.shield){ t.shield = false; emit('unshield', t); } if (--t.hp <= 0) kill(t, 'shotgun'); else push(t); } S.z = S.z.filter(z => !z.død); return; } } }
  if (S.hugg > 0) return;
  const z = S.z.filter(z => !z.død && z.slått <= 0 && z.kol === S.kol && z.d >= A && z.d <= B).sort((a,b) => b.d-a.d)[0]; if (!z) return;
  const perfect = S.elapsed-S.movedAt <= 320 && S.usedMove !== S.moveSerial && z.d <= .99; if (perfect){ S.usedMove = S.moveSerial; S.perfects++; S.score += 2; }
  S.hugg = 7; S.hitStop = perfect ? 60 : 32; emit('swing', z, perfect);
  if (z.shield && !perfect){ z.shield = false; emit('unshield', z); push(z); } else { if (z.shield){ z.shield = false; emit('unshield', z); } z.hp -= perfect ? 2 : 1; if (z.hp <= 0) kill(z, perfect ? 'perfect' : 'bat'); else push(z); }
  if (S.berserk > 0){ S.hugg = 4; for (const q of [...S.z]) if (!q.død && q.type !== 'tyre' && Math.abs(q.kol-S.kol) === 1 && q.d >= A-.16 && q.d <= FORBI){ q.shield = false; q.hp -= 2; if (q.hp <= 0) kill(q, 'bat'); else push(q); } }   // both neighbours too
  S.z = S.z.filter(z => !z.død);
}
// At Terminus nobody is ever out of reach. A driver who goes straight from one to the next, `fair` ms a lane, must be able to meet every single one:
// whoever would get there too early for that walks a little slower until it fits. It is still a lot of them, and one wrong step is still one wrong step.
function pace(){
  const L = S.L; if (!L.fair) return; const eta = (z, to) => Math.log((to+C0)/(z.d+C0))/Math.log(1+G*(z.fart||1)*.55)*S.interval+(z.slått||0)*S.interval, b = S.boss, rush = b && (b.state === 'windup' || b.state === 'charge');
  const q = S.z.filter(z => !z.død && !z.pin && z.d > .25).map(z => ({ z, a:eta(z, A), e:eta(z, FORBI) })).sort((x,y) => x.e-y.e); let t = 0, k = S.kol;
  for (const { z, a, e } of q){ const there = t+L.fair*Math.abs(z.kol-k), late = there+110-e; z.hold = late > 0 ? Math.max(.25, 1-late/Math.max(260, there+110)) : 1; if (rush && z.d < A) z.hold = Math.min(z.hold, L.rush || .35); t = Math.max(there, late > 0 ? there : a)+190*(1+1.6*(z.hp-1+(z.shield ? 1 : 0))); k = z.kol; }
}
function advance(dt, scroll){
  if (S.hitStop > 0) return; let left = Math.min(dt, 250); pace();
  while (left > 0 && !S.over && S.hitStop === 0){
    const s = Math.min(left, 1000/120), f = s/S.interval, zf = f*(S.slow > 0 ? .48 : 1); left -= s; scroll(road(f));
    for (const d of S.drop){ d.d = (d.d+C0)*Math.exp(TICK*f*S.walk)-C0; if (d.life !== undefined) d.life -= s; } gather();
    for (const z of S.z){
      if (z.daze > 0){ z.daze -= s; continue; } if (z.blind > 0){ z.blind -= s; z.d = z.d > .60 ? z.d < z.to ? Math.min(z.to, z.d+s*.00030) : z.d : fram(z.d, zf*.7, z.fart); continue; } if (z.slått > 0){ z.slått = Math.max(0, z.slått-zf); continue; } z.d = fram(z.d, zf*(z.hold ?? 1), z.fart);
      if (z.swap && z.d > z.swap){ z.swap = 0; const at = depthZ(z.d), o = [z.kol-1, z.kol+1].filter(k => S.lanes.includes(k) && !wall(k, at-.3, at+2.2) && !S.z.some(q => q !== z && q.kol === k && Math.abs(q.d-z.d) < .14)), away = o.filter(k => k !== S.kol); const k = pick(away.length ? away : o); if (k !== undefined){ z.kol = k; z.home = undefined; emit('swap', z); } }
    }
    combat(); S.z = S.z.filter(z => { if (z.død) return false; if (z.d >= FORBI){ if (z.type !== 'tyre' && fending(z)){ push(z, .30, 11); return true; } slip(z); return false; } return true; });
  }
}
export function flytt(d){
  if (!S || S.over || S.paused || S.done || S.numb > 0) return; const i = S.lanes.indexOf(S.kol), n = S.lanes[Math.max(0, Math.min(S.lanes.length-1, i+d))];
  if (n !== S.kol && wall(n, -.5, .5)) return emit('bump');
  if (n !== S.kol){ S.kol = n; S.movedAt = S.elapsed; S.moveSerial++; emit('move', d); gather(); combat(); }
}
// The collector: a crate that has gone past the driver is picked up and thrown to him.
export const FETCH = 760, picker = () => aboard('ninja') ? 'ninja' : aboard('collector') ? 'collector' : null;
function collect(f){
  if (S.fetch){ if (!aboard(S.fetch.who) || !S.drop.includes(S.fetch.d)){ S.drop = S.drop.filter(d => d !== S.fetch.d); emit('dropgone', S.fetch.d); S.fetch = null; return; } if ((S.fetch.ms += f) >= FETCH*(S.fetch.who === 'ninja' ? .62 : 1)){ const { d, who } = S.fetch; S.drop = S.drop.filter(q => q !== d); S.fetch = null; emit('fetched', d, who); take(d); } return; }
  const who = picker(); if (!who || S.phase === 'dawn' || (S.knifeT > 0 && S.knifeF === who)) return; const d = S.drop.find(d => d.d > DROP_B && d.life === undefined); if (d){ S.fetch = { d, who, ms:0 }; emit('fetch', d, who); }
}
// The tourist: when one gets close and the driver is somewhere else, the flash goes off and they all stand still for a moment.
// The tourist's flash blinds them: they stagger into the reach of the bat with their shields down, stop there, and one hit is enough for any of them. They used to freeze where they stood, out of reach.
export const SNAP = { every:15000, wait:470, blind:3600, reach:.93 };
function photo(f){
  if (S.flash){ if (!S.hitStop && (S.flash.ms += f) >= SNAP.wait){ S.flash = null; const hit = S.z.filter(z => !z.død && z.type !== 'tyre' && z.d > .30); for (const z of hit){ z.blind = SNAP.blind; z.to = SNAP.reach+R()*.10; z.hp = 1; z.slått = 0; if (z.shield){ z.shield = false; emit('unshield', z); } } emit('flashed', hit); if (S.boss && S.boss.state === 'charge') stunBoss(); } return; }
  if (!aboard('tourist') || S.intro > 0 || S.phase === 'dawn' || (S.flashT -= f) > 0) return;
  if (S.z.some(z => !z.død && z.type !== 'tyre' && z.d > .66 && z.d < 1.02 && z.kol !== S.kol) || (S.boss && S.boss.state === 'charge')){ S.flashT = SNAP.every; S.flash = { ms:0 }; emit('snap'); } else S.flashT = 200;
}
// The bolt goes through everyone in the lane, tears them all along on the shaft, and goes off with a small charge behind the last one.
function bolt(f){
  const q = S.bolt; if (!q || S.hitStop) return; q.z -= XBOW.v*f; const at = z => depthZ(z.d), mine = S.z.filter(z => !z.død && !z.pin && z.type !== 'tyre' && z.kol === q.kol && z.d > .015), b = S.boss && S.boss.kol === q.kol && !['enter','retreat'].includes(S.boss.state) && depthZ(S.boss.d) >= q.z-.3 ? S.boss : null;
  for (const z of mine) if (at(z) >= q.z-.25){ z.pin = true; z.swap = 0; z.shield = false; q.got.push(z); emit('pinned', z, q.got.length); }
  q.got = q.got.filter(z => !z.død); q.got.forEach((z, i) => { z.kol = q.kol; z.slått = 9; z.d = zDepth(q.z+.3+.32*i); });
  if (!b && mine.some(z => !z.pin)) q.tail = 0; else q.tail += f; if (!b && q.tail < 240 && q.z > -52) return;
  S.bolt = null; emit('xboom', q, b); for (const z of [...S.z]) if (!z.død && z.type !== 'tyre' && (z.pin || (Math.abs(z.kol-q.kol) <= 1 && Math.abs(at(z)-q.z) < XBOW.blast))){ if (!z.pin && z.hp > 1){ z.hp--; push(z, .10, 5); emit('hurt', z); } else kill(z, 'blast'); if (S.over) return; }
  S.z = S.z.filter(z => !z.død); if (S.boss && Math.abs(S.boss.kol-q.kol) <= 1 && Math.abs(depthZ(S.boss.d)-q.z) < XBOW.blast) hurtBoss(b ? 4 : 2, 'blast');
}
// The ninja: three stars at a time, one for each of the three who have come closest, in three different lanes.
export const STAR = { every:5200, wind:330, fly:230 };
function stars(f){
  if (S.star){ const q = S.star; if (S.hitStop || (q.ms += f) < STAR.wind+STAR.fly) return; S.star = null;
    for (const z of q.at){ if (!z){ if (S.boss) hurtBoss(1, 'rifle'); } else if (!z.død && S.z.includes(z)){ emit('starhit', z); if (z.shield){ z.shield = false; emit('unshield', z); } else if (--z.hp <= 0) kill(z, 'cop'); else { push(z, .08, 4); emit('hurt', z); } } if (S.over) return; }
    S.z = S.z.filter(z => !z.død); return; }
  if (!aboard('ninja') || S.intro > 0 || S.phase === 'dawn' || S.hitStop || (S.starT -= f) > 0) return; if (S.fetch?.who === 'ninja' || (S.knifeT > 0 && S.knifeF === 'ninja')){ S.starT = 300; return; }
  const at = []; for (const z of S.z.filter(z => !z.død && z.type !== 'tyre' && z.d > .20 && z.d < .96).sort((a,b) => b.d-a.d)) if (at.length < 3 && !at.some(q => q.kol === z.kol)) at.push(z);
  if (!at.length && S.boss && S.boss.state !== 'enter') at.push(null); if (!at.length){ S.starT = 500; return; } S.starT = STAR.every; S.star = { ms:0, at }; emit('stars', S.star);
}
// The prepper: a bottle at the worst of them every eight seconds, all three lanes around it on impact. It burns there for a while, and whoever walks in does not walk out.
export const MOL = { every:8000, wind:740, fly:520, burn:5600, reach:1.7 };
function molotov(f){
  if (S.fire){ const q = S.fire; q.ms -= f; q.z += Math.max(0, S.road-q.road); q.road = S.road; if (q.ms <= 0 || q.z > -.6 || q.theme !== S.theme){ S.fire = null; emit('fireout'); }
    else for (const z of [...S.z]) if (!z.død && z.type !== 'tyre' && z.kol === q.kol && Math.abs(depthZ(z.d)-q.z) < MOL.reach && !(z.burnt > S.elapsed)){ z.burnt = S.elapsed+420; if (z.shield){ z.shield = false; emit('unshield', z); } if (--z.hp <= 0) kill(z, 'fire'); else emit('hurt', z); if (S.over) return; } S.z = S.z.filter(z => !z.død); }
  if (S.mol){ const m = S.mol; if (S.hitStop || (m.ms += f) < MOL.wind+MOL.fly) return; S.mol = null; const t = m.t, on_ = t && !t.død && S.z.includes(t), kol = on_ ? t.kol : S.boss && m.boss ? S.boss.kol : m.kol, z = on_ ? depthZ(t.d) : S.boss && m.boss ? depthZ(S.boss.d) : m.z; S.fire = { kol, z:Math.min(z, -1.8), ms:MOL.burn, road:S.road, theme:S.theme }; emit('molhit', S.fire); for (const q of [...S.z]) if (!q.død && q.type !== 'tyre' && Math.abs(q.kol-kol) <= 1 && Math.abs(depthZ(q.d)-z) < 3){ q.shield = false; q.burnt = S.elapsed+420; if (--q.hp <= 0) kill(q, 'fire'); else emit('hurt', q); if (S.over) return; } S.z = S.z.filter(z => !z.død); if (S.boss && S.boss.kol === kol && Math.abs(depthZ(S.boss.d)-z) < 2.2) hurtBoss(3, 'blast'); return; }
  if (!aboard('prepper') || S.intro > 0 || S.phase === 'dawn' || S.fire || S.hitStop || (S.molT -= f) > 0) return;
  const c = S.z.filter(z => !z.død && z.type !== 'tyre' && z.d > .30 && z.d < .84), worth = z => c.filter(q => Math.abs(q.kol-z.kol) <= 1 && Math.abs(depthZ(q.d)-depthZ(z.d)) < 3).length*2+z.hp+3*z.d-(z.kol === S.kol ? 2 : 0),   // many together, close, and not where the driver already stands
     t = c.sort((a,b) => worth(b)-worth(a) || b.d-a.d)[0], b = !t && S.boss && S.boss.state !== 'enter';
  if (!t && !b){ S.molT = 700; return; } S.molT = S.L.molotov || MOL.every; S.mol = { ms:0, t, boss:!!b, kol:t ? t.kol : S.boss.kol, z:depthZ(t ? t.d : S.boss.d) }; emit('molotov', S.mol);
}
/** One frame, dt in ms. scroll(metres) moves the scenery. */
export function tick(dt, scroll){
  if (S.over || S.paused || S.done) return; S.elapsed += dt; const frozen = Math.min(dt, S.hitStop); S.hitStop = Math.max(0, S.hitStop-dt); const run = dt-frozen;
  S.acc += Math.min(1000, run); while (S.acc >= S.interval && !S.over && S.hitStop === 0){ S.acc -= S.interval; step(); }
  advance(run, scroll); clearOfCars(); if (S.over) return; if (S.want && !S.bus && S.intro === 0) special(); runBus(dt); if (S.back && (S.back.t -= run) <= 0){ const n = S.back.n; S.back = null; hurtBoss(n, 'tyre'); if (S.over) return; } if (S.hitStop === 0) runBoss(Math.min(run, 100)*(S.slow > 0 ? .6 : 1)*S.sp**.6); if (S.over) return; holdOn(run); S.z = S.z.filter(z => !z.død);
  if (S.can && !S.hitStop && (S.can.t += Math.min(dt, 100)) >= CAN[0]+CAN[1]){ const q = S.can; S.can = null; explode(q); if (S.over) return; }
  const f = Math.min(dt, 100); S.rifleCd = Math.max(0, S.rifleCd-f); S.miniCd = Math.max(-MINI.gap, S.miniCd-f); if (S.miniCd < 0 && S.held !== 'mini') S.miniCd = 0; S.shotCd = Math.max(0, S.shotCd-f); S.boltCd = Math.max(0, S.boltCd-f); S.flareCd = Math.max(0, S.flareCd-f); S.voltCd = Math.max(0, S.voltCd-f); runWave(f); if (S.signT > 0 && S.held === 'sign' && S.intro === 0 && S.phase !== 'dawn' && (S.signT -= f) <= 0){ S.signT = 0; S.flung = { t:0, kol:S.kol, hit:0 }; emit('signend', S.flung); } fling(f); if (S.over) return; if (S.knifeT > 0) S.knifeT -= f; if (S.berserk > 0 && (S.berserk -= f) <= 0){ S.berserk = 0; emit('calm'); } if (S.shot && !S.hitStop && (S.shot.ms -= f) <= 0){ const q = S.shot; S.shot = null; explode(q); if (S.over) return; } S.hugg = Math.max(0, S.hugg-f/23); if (S.slow > 0){ S.slow = Math.max(0, S.slow-f); if (!S.slow) emit('slowend'); }
  if (S.intro > 0 && S.elapsed >= INTRO){ S.intro = 0; emit('go'); }
  if (S.folk.raincoat === 'ok' && S.intro === 0 && S.phase !== 'dawn' && (S.tossT -= f) <= 0){ S.tossT = S.phase === 'boss' ? 24000 : 52000; if (!guns().length && !S.drop.some(d => d.type === 'hagle' && d.d > .3)){   // she throws a shotgun into the street: you still pick it up yourself
      const go_ = S.phase === 'walk', at = go_ ? -6 : 0, free = S.lanes.filter(k => k !== S.kol && Math.abs(k-S.kol) <= 2 && !wall(k, at-.7, at+.7)); if (free.length){ lay('hagle', go_ ? 6/mPerTick : 0, pick(free)); emit('toss', S.drop[S.drop.length-1]); } } }
  // The officer: one careful round now and then, at anyone in any lane.
  if (S.copShot){ if (!S.hitStop && (S.copShot.ms -= f) <= 0){ const z = S.copShot.z; S.copShot = null; if (z.type === undefined){ if (S.boss) hurtBoss(1, 'rifle'); } else if (!z.død && S.z.includes(z)){ emit('copshot', z); if (z.shield){ z.shield = false; emit('unshield', z); } else if (--z.hp <= 0){ kill(z, 'cop'); S.z = S.z.filter(z => !z.død); } else { push(z, .06, 3); emit('hurt', z); } } if (S.over) return; } }
  else if (aboard('cop') && S.intro === 0 && S.phase !== 'dawn' && !S.hitStop && (S.copT -= f) <= 0){ const t = S.z.filter(z => !z.død && z.type !== 'tyre' && z.d > .18 && z.d < 1), b = !t.length && S.boss && S.boss.state !== 'enter' ? S.boss : null; if (t.length || b){ S.copT = 6500; S.copShot = { z:b || pick(t), ms:480 }; emit('cop', S.copShot.z); } else S.copT = 700; }
  molotov(f); if (S.over) return; collect(f); photo(f); bolt(f); if (S.over) return; stars(f); if (S.over) return;
  if (S.elapsed > S.nextLightning){ S.nextLightning = S.elapsed+26000+R()*24000; emit('lightning'); }
  combat();
}
