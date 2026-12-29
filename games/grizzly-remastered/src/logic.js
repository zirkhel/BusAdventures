// The rules of Grizzly, as he has always fought: the marker runs from left to right and back, once. Press while it is on the gold. No drawing and no sound in here. Seconds, and shares of the bar.
export const PERFECT = .035, GOOD = .09, NEAR = .16, FLUTE = 3, WIDE = 1.6;     // distances from the middle of the gold
export const CARD = [ { id:'kjell', name:'KJEKKE KJELL', line:'Har speil i bagen' }, { id:'berit', name:'BETONG-BERIT', line:'Bærer begge endene av pianoet' }, { id:'vondt', name:'DOKTOR VONDT', line:'Ikke den typen doktor' }, { id:'toller', name:"TOLLER'N FRA SVINESUND", line:'Har telt ølet ditt. To ganger' }, { id:'kongen', name:'KONG KNUT', line:'Mester så lenge noen husker' } ];
export let S = null; let emit = () => {}, R = Math.random; export const listen = f => { emit = f; }, dice = f => { R = f; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function reset(){ return S = { state:'wait', health:100, crowd:0, score:0, opp:1, row:0, best:0, attack:false, pos:0, dir:1, gone:0, zone:.5, good:GOOD, perfect:PERFECT, speed:.5, wait:9, flute:0, boost:false, grace:0, champ:false, dengs:0, perfects:0, paused:false }; }
export const foe = (n = S.opp) => n <= CARD.length ? CARD[n-1] : CARD[(n*7+3)%CARD.length];
export const speed = () => Math.min(4, .56+(S.opp-1)*.20+S.score*.010);     // lengths of the bar a second
const gain = n => Math.round(n*Math.max(.55, .92-.07*(S.opp-1)));             // a harder man is harder to get the hall going against
function next(t){ S.attack = false; S.wait = t; }
/** The bell. */
export function bell(){ S.state = 'fight'; next(1.3); emit('bell'); }
function hurt(n, why, crowd = 0){ S.health = clamp(S.health-n, 0, 100); S.crowd = clamp(S.crowd-crowd, 0, 100); S.row = 0; emit('hurt', why); if (S.health <= 0){ S.state = 'dead'; S.attack = false; emit('dead'); } }
export function deng(){
  if (!S || S.state !== 'fight' || S.paused) return; if (!S.attack){ if (S.grace > 0) return; S.grace = .3; hurt(6, 'early', 8); return; }
  const d = Math.abs(S.pos-S.zone); S.attack = false; S.grace = .35; const gap = (.6+R()*.9)*Math.max(.65, 1.15-S.score*.015);
  if (d < S.perfect){ S.score++; S.dengs++; S.perfects++; S.row++; S.crowd = clamp(S.crowd+gain(22), 0, 100); const big = S.row%3 === 0; next((big ? 3.5 : 2.5)+gap*.4); emit('hit', 'perfect', big); }
  else if (d < S.good){ S.score++; S.dengs++; S.row = 0; S.crowd = clamp(S.crowd+gain(13), 0, 100); next(.75+gap); emit('hit', 'good'); }
  else if (d < NEAR){ S.row = 0; S.crowd = clamp(S.crowd+5, 0, 100); next(.6+gap); emit('hit', 'near'); }
  else { next(.8+gap); hurt(20, 'miss', 10); }
}
export function blow(){
  if (!S || S.state !== 'fight' || S.paused) return; if (S.attack){ hurt(10, 'flute'); return; } if (S.crowd >= 100){ emit('full'); return; } if (S.flute > 0){ emit('rest'); return; }
  S.flute = FLUTE; S.crowd = clamp(S.crowd+gain(20), 0, 100); S.health = clamp(S.health+8, 0, 100); S.boost = true; S.wait = Math.max(S.wait, 2.0); emit('flute');   // nobody hits a man who is playing
}
export function eclipse(){ if (!S || S.state !== 'fight' || S.paused) return; if (S.crowd < 100){ emit('cold'); return; } S.attack = false; S.state = 'special'; S.score += 3; emit('eclipse'); }
/** Called when he has been counted out. */
export function won(){ S.crowd = 25; S.health = clamp(S.health+20, 0, 100); S.row = 0; const first = S.opp === CARD.length && !S.champ; if (first) S.champ = true; S.opp++; S.state = 'wait'; emit(first ? 'belt' : 'next'); }
export function run(dt){
  if (!S || S.paused || S.state !== 'fight') return; if (S.grace > 0) S.grace -= dt; if (S.flute > 0 && (S.flute -= dt) <= 0){ S.flute = 0; emit('ready'); }
  if (!S.attack){ if ((S.wait -= dt) <= 0){ S.attack = true; S.good = GOOD*(S.boost ? WIDE : 1); S.perfect = PERFECT*(S.boost ? WIDE : 1); S.wide = S.boost; S.boost = false; S.zone = .2+R()*.6; S.pos = 0; S.dir = 1; S.gone = 0; S.speed = speed(); emit('attack'); } return; }
  S.pos += S.speed*S.dir*dt; S.gone += S.speed*dt/2; if (S.pos >= 1){ S.pos = 1; S.dir = -1; } if (S.pos <= 0 && S.dir < 0){ S.pos = 0; next(.9+R()*.6); hurt(20, 'late'); }
}
