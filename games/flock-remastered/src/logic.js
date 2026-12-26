// The rules of Flock 2.0, unchanged: same lanes, distances, speeds, spawns, weapons and score.
// Taken from games/flock/index.html with the drawing removed; anything worth seeing or hearing
// is reported through emit(). d is depth: 0 = far end of the street, 1 = the hero's line.
export const KOL = 5;
const GRUNNFART = 0.034;
export const fram = (d, andel, fart) => (d + .45/.55) * Math.pow(1 + GRUNNFART * (fart || 1) * .55, andel) - .45/.55;
export const SLASH_A = .86, SLASH_B = 1.10, SHOT_A = .40, SHOT_B = SLASH_B, SHOT_COOLDOWN = 650, FORBI = 1.16, INTRO = 2100;
const RUTE = 0.20;
// Pick-ups lie still on the street, so they approach at walking pace (Flock 2.0 let them glide at .9).
// They are laid out earlier instead, which keeps them reaching the hero as often as before.
export const STREET = .35;
const DROP_A = .93, DROP_B = 1.04, C0 = .45/.55, perTick = Math.log(1 + GRUNNFART*.55*STREET);
export const NIVA = {
  A: {interval:215, neste:[28, 40], runner:.06, brute:.04, crawler:.10, jakt:.22},
  B: {interval:160, neste:[16, 24], runner:.16, brute:.10, crawler:.12, jakt:.40},
  C: {interval:130, neste:[13, 19], runner:.26, brute:.16, crawler:.14, jakt:.58}
};
const FLOOR = {A:120, B:85, C:70};

export let S = null;
let emit = () => {};
export const onEvent = fn => { emit = fn; };
let serial = 0;

export function reset(mode){
  const n = NIVA[mode];
  S = { mode, n, kol:2, paused:false, z:[], drop:[], elapsed:0, combo:0, bestCombo:0, kills:0, perfects:0,
        movedAt:-9999, moveSerial:0, usedMove:-1, hitStop:0, killTimes:[], goreUntil:0, nextLightning:32000+Math.random()*24000,
        score:0, meter:0, liv:3, maxLiv:3, tick:0, nesteZ:4, nesteDrop:20+Math.floor(Math.random()*40), hugg:0, rifleAmmo:0, rifleCd:0, shells:0, shotCd:0,
        intro:4, storm:0, pressure:0, interval:n.interval, over:false, acc:0 };
  // the first box already lies there when the walk begins, 88 ticks away
  const f = {id:++serial, type:Math.random() < .38 ? 'rifle' : 'hagle', kol:Math.floor(Math.random()*KOL), d:(1+C0)*Math.exp(-88*perTick)-C0};
  S.drop.push(f); emit('drop', f);
  return S;
}
function zType(){
  const n = S.n, r = Math.random(), sniva = Math.min(2, S.elapsed/60000);
  const run = n.runner + sniva*.08, bru = n.brute + sniva*.05, cra = n.crawler;
  if (r < cra) return 'crawler';
  if (r < cra + bru) return 'brute';
  if (r < cra + bru + run) return 'runner';
  return 'walker';
}
function fartFor(type){
  const spred = Math.random();
  if (type === 'runner') return 1.12 + spred * .38;
  if (type === 'brute')  return .46 + spred * .18;
  if (type === 'crawler') return .52 + spred * .28;
  return .58 + spred * .32;
}
function nyZombie(kol, type, d0){
  const hp = type === 'brute' ? 2 : 1, z = {id:++serial, kol, d:d0, type, hp, maks:hp, fart:fartFor(type), slått:0, død:false};
  S.z.push(z); emit('spawn', z);
}
function stutTilbake(z){ z.d = Math.max(-0.06, z.d - RUTE); z.slått = 7; emit('push', z); }

function drept(z, how){
  S.killTimes = S.killTimes.filter(t => S.elapsed - t <= 5000); S.killTimes.push(S.elapsed);
  const feast = S.killTimes.length >= 3;
  if (feast){ if (S.goreUntil <= S.elapsed) emit('gorefeast'); S.goreUntil = S.elapsed + 3000; }
  z.død = true; emit('kill', z, how, feast);
  S.kills++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo);
  if ([5,10,20,30,50].includes(S.combo)) emit('combo', S.combo);
}
function mistLiv(z){
  if (S.liv <= 0 || S.over) return;
  S.combo = 0; S.killTimes = []; S.goreUntil = 0; S.liv--; S.hitStop = 90;
  if (S.liv <= 0){ S.over = true; S.score = Math.min(999, S.score); }
  emit('lost', z);
}
function plukk(d){
  if (d.type === 'rifle'){ S.rifleAmmo = Math.min(18, S.rifleAmmo+9); S.rifleCd = 0; }
  else if (d.type === 'liv'){ if (S.liv < S.maxLiv) S.liv++; else return emit('pickup', d, false); }
  else S.shells = Math.min(6, S.shells+3);
  emit('pickup', d, true);
}
function step(){
  S.tick++; S.meter++;
  S.pressure = S.elapsed / (S.elapsed + 90000);
  S.storm = Math.min(2, Math.floor(S.elapsed/30000));
  S.interval = S.n.interval - (S.n.interval - FLOOR[S.mode]) * S.pressure;
  if (S.meter % 6 === 0) S.score++;
  collectDrops();
  if (S.tick >= S.nesteDrop && S.intro === 0){
    const r = Math.random();
    const type = (r < .55 && S.liv < S.maxLiv) ? 'liv' : (Math.random() < .38 ? 'rifle' : 'hagle');
    const tatt = new Set(S.z.filter(z => z.d < .3).map(z => z.kol)), ledige = [];
    for (let i=0; i<KOL; i++) if (!tatt.has(i)) ledige.push(i);
    if (ledige.length){ const d = {id:++serial, type, kol:ledige[Math.floor(Math.random()*ledige.length)], d:0}; S.drop.push(d); emit('drop', d); }
    S.nesteDrop = S.tick + 55 + Math.floor(Math.random()*40) - S.storm*8;
  }
  if (S.intro === 0 && S.tick >= S.nesteZ){
    const opptatt = new Set(S.z.filter(z => z.d < .4).map(z => z.kol)), ledige = [];
    for (let i=0; i<KOL; i++) if (!opptatt.has(i)) ledige.push(i);
    if (ledige.length >= 2){
      let k1 = ledige[Math.floor(Math.random()*ledige.length)];
      if (Math.random() < S.n.jakt + S.storm*.1 && ledige.indexOf(S.kol) !== -1) k1 = S.kol;
      let rest = ledige.filter(c => c !== k1);
      const spredt = rest.filter(c => Math.abs(c-k1) > 1);
      if (spredt.length && Math.random() < .65) rest = spredt;
      const k2 = rest[Math.floor(Math.random()*rest.length)], t1 = zType();
      let t2 = zType();
      if (t2 === t1 && Math.random() < .7) t2 = zType();
      nyZombie(k1, t1, -0.04 - Math.random()*.06);
      nyZombie(k2, t2, -.15 - Math.random()*.10);
    }
    const [a,b] = S.n.neste, kutt = Math.floor(S.pressure * 6);
    S.nesteZ = S.tick + Math.max(10, a-kutt + Math.floor(Math.random()*Math.max(1, b-a)));
  }
  if (S.score > 999) S.score = 999;
}
function advanceWorld(dt, scroll){
  if (S.paused || S.over || S.hitStop > 0) return;
  let remaining = Math.min(dt, 250);
  while (remaining > 0 && !S.over && S.hitStop === 0){
    const slice = Math.min(remaining, 1000/120), fraction = slice/S.interval; remaining -= slice;
    scroll(fraction);
    for (const d of S.drop) d.d = fram(d.d, fraction, STREET);
    collectDrops();
    for (const z of S.z){ if (z.slått > 0){ z.slått = Math.max(0, z.slått-fraction); continue; } z.d = fram(z.d, fraction, z.fart); }
    combat();
    S.z = S.z.filter(z => { if (z.død) return false; if (z.d >= FORBI){ mistLiv(z); return false; } return true; });
  }
}
function collectDrops(){
  if (S.paused || S.over) return;
  S.drop = S.drop.filter(d => {
    if (d.d >= DROP_A && d.d <= DROP_B && d.kol === S.kol){ plukk(d); return false; }
    if (d.d < FORBI) return true;
    emit('dropgone', d); return false;
  });
}
const near = (a, b) => S.z.filter(z => !z.død && z.kol === S.kol && z.d >= a && z.d <= b).sort((x,y) => y.d-x.d)[0];
function combat(){
  if (S.paused || S.over || S.intro > 0 || S.hitStop > 0) return;
  if (S.rifleAmmo > 0){
    if (S.rifleCd === 0){
      const t = near(0, SLASH_B);
      if (t){
        S.rifleAmmo--; S.rifleCd = 160; emit('rifle', t); t.hp--;
        if (t.hp <= 0){ S.score = Math.min(999, S.score+3); drept(t, 'rifle'); } else { t.slått = 1; emit('hurt', t); }
        S.z = S.z.filter(z => !z.død); S.hitStop = 0; return;
      }
    }
  } else if (S.shells > 0 && S.shotCd === 0){
    const t = near(SHOT_A, SHOT_B);
    if (t){
      S.shells--; S.shotCd = SHOT_COOLDOWN; S.hitStop = 45; emit('shotgun', t); t.hp--;
      if (t.hp <= 0){ S.score += 5; drept(t, 'shotgun'); } else stutTilbake(t);
      S.z = S.z.filter(z => !z.død); S.score = Math.min(999, S.score); return;
    }
  }
  if (S.hugg > 0) return;
  const z = S.z.filter(z => !z.død && z.slått <= 0 && z.kol === S.kol && z.d >= SLASH_A && z.d <= SLASH_B).sort((a,b) => b.d-a.d)[0];
  if (!z) return;
  const perfect = S.elapsed-S.movedAt <= 320 && S.usedMove !== S.moveSerial && z.d <= .99;
  if (perfect){ S.usedMove = S.moveSerial; S.perfects++; S.score += 2; }
  z.hp -= perfect ? 2 : 1; S.hugg = 7; S.hitStop = perfect ? 60 : 32; emit('swing', z, perfect);
  if (z.hp <= 0){ S.score += z.type === 'brute' ? 4 : z.type === 'runner' ? 3 : 2; drept(z, perfect ? 'perfect' : 'bat'); }
  else stutTilbake(z);
  S.z = S.z.filter(z => !z.død); S.score = Math.min(999, S.score);
}
export function flytt(d){
  if (!S || S.over || S.paused) return;
  const next = Math.max(0, Math.min(KOL-1, S.kol+d));
  if (next !== S.kol){ S.kol = next; S.movedAt = S.elapsed; S.moveSerial++; emit('move', d); collectDrops(); combat(); }
}
/** One frame. dt in ms; scroll(fraction) moves the scenery. */
export function tick(dt, scroll){
  if (S.over || S.paused) return;
  S.elapsed += dt;
  const frozen = Math.min(dt, S.hitStop); S.hitStop = Math.max(0, S.hitStop-dt);
  S.acc += Math.min(1000, dt-frozen);
  while (S.acc >= S.interval && !S.over && S.hitStop === 0){ S.acc -= S.interval; step(); }
  advanceWorld(dt-frozen, scroll);
  const f = Math.min(dt, 100);
  S.rifleCd = Math.max(0, S.rifleCd-f); S.shotCd = Math.max(0, S.shotCd-f); S.hugg = Math.max(0, S.hugg-f/23);
  if (S.intro > 0 && S.elapsed >= INTRO) S.intro = 0;
  if (S.elapsed > S.nextLightning){ S.nextLightning = S.elapsed+32000+Math.random()*24000; emit('lightning'); }
  combat();
}
