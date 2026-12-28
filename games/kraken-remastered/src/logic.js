// The rules of Guardian Kraken, with longer warnings and a little mercy: eight places on the line, arms that strike to a beat, gold that costs air. No drawing and no sound in here.
export const PLACES = 8, HOARD = 7, GRIP = 3, MERCY = 160, WAKE = [0, 120, 300], worth = n => n*(n+1);   // 2, 6, 12
// arm: which places the arms guard. beat: ticks between strikes. out: how long the arm stays. warn: ticks of warning, shorter every time it wakes a little more.
// The numbers were searched for: from a place that is about to be struck there is always a way out, for all three lengths of warning.
export const MODES = {
  A:{ name:'Slow tide', ms:300, arm:[2,4,7], beat:[20,24,21], out:[2,3,2], phase:[4,3,8], warn:[6,5,4], air:215 },
  B:{ name:'Restless', ms:250, arm:[1,3,5,7], beat:[20,19,22,19], out:[2,3,3,3], phase:[4,10,8,7], warn:[6,5,4], air:205 },
  C:{ name:'It knows', ms:210, arm:[1,2,4,6,7], beat:[16,20,22,18,18], out:[3,3,2,2,3], phase:[7,2,0,10,15], warn:[6,5,4], air:175 },
};
export let S = null; let emit = () => {}; export const listen = f => { emit = f; };
export function reset(mode){ const n = MODES[mode]; return S = { mode, n, pos:0, dir:1, carry:0, score:0, landed:0, lost:0, lives:3, air:n.air, lock:0, due:0, grip:0, gone:0, goneOf:0, why:null, by:-1, from:0, stage:0, tick:0, warn:n.warn[0], acc:0, over:false, paused:false, dives:0 }; }
const mod = (a, m) => (a % m + m) % m;
/** Where arm i is in its round: { s:'in'|'warn'|'out', left: ticks until it strikes, t: ticks since it struck } */
export function arm(i, tick = S.tick){ const m = S.n.beat[i], t = mod(tick+S.n.phase[i], m); return { s:t < S.n.out[i] ? 'out' : t >= m-S.warn ? 'warn' : 'in', left:m-t, t }; }
const struck = (pos, tick) => { const i = S.n.arm.indexOf(pos); return i >= 0 && arm(i, tick).s === 'out' ? i : -1; };
function lose(why, ticks, by = -1){ S.lives--; S.lost += S.carry; const had = S.carry; S.carry = 0; S.grip = 0; S.why = why; S.by = by; S.from = S.pos; S.gone = S.goneOf = ticks; S.lock = S.due = 0; if (S.lives <= 0) S.over = true; emit(why, by, had); }
export function step(){
  S.tick++; for (let i=0;i<S.n.arm.length;i++){ const a = arm(i); if (a.s === 'warn' && a.left === S.warn) emit('warn', i); if (a.t === 0) emit('strike', i); if (a.t === S.n.out[i]) emit('back', i); }
  if (!S.gone){ const i = struck(S.pos, S.tick); if (i >= 0 && !S.due) S.due = MERCY; }
  if (S.gone){ if (--S.gone === 0 && !S.over){ S.pos = 0; S.air = S.n.air; S.why = null; emit('again'); } return; }
  if (S.lock > 0) S.lock--;
  if (S.pos === 0) S.air = Math.min(S.n.air, S.air+Math.ceil(S.n.air/10));
  else { S.air -= 1+S.carry; if (S.air <= 0){ S.air = 0; lose('drowned', 16); return; } }
  if (S.pos === HOARD && S.carry < 3 && ++S.grip >= GRIP){ S.grip = 0; S.carry++; emit('coin', S.carry); }
  if (S.pos === 0 && S.carry){ const n = S.carry; S.score += worth(n); S.landed += n; S.carry = 0; S.dives++; emit('bank', n); const st = WAKE.filter(w => S.score >= w).length-1; if (st > S.stage){ S.stage = st; S.warn = S.n.warn[st]; emit('wake', st); } }
}
export function move(d){
  if (!S || S.over || S.paused || S.gone) return false; const i = S.n.arm.indexOf(S.pos), out = i >= 0 && arm(i).s !== 'in'; if (S.lock > 0 && !out) return false;
  const p = Math.max(0, Math.min(PLACES-1, S.pos+d)); if (p === S.pos) return false; S.dir = d; S.from = S.pos; S.pos = p; S.grip = 0; S.lock = 1; emit('move', d); return true;
}
/** Is something coming for the place he is at? { i, left: ms until it strikes, up, down: which ways are open } */
export function threat(){ if (!S || !S.pos || S.gone || S.over) return null; const i = S.n.arm.indexOf(S.pos); if (i < 0) return null; const a = arm(i); return a.s === 'in' ? null : { i, left:a.s === 'out' ? 0 : a.left*S.n.ms-S.acc, up:open(-1), down:open(1) }; }
/** Can he go that way without swimming into an arm that is there, or as good as there? */
export function open(d){ const p = S.pos+d; if (p < 0 || p >= PLACES) return false; const i = S.n.arm.indexOf(p); if (i < 0) return true; const a = arm(i); return a.s !== 'out' && !(a.s === 'warn' && a.left <= 2); }
/** dt in ms. Runs the ticks that are due. */
export function run(dt){ if (!S || S.paused) return;
  if (S.due > 0 && (S.due -= dt) <= 0){ S.due = 0; const i = S.gone ? -1 : struck(S.pos, S.tick); if (i >= 0) lose('caught', 10, i); }   // it has him when he has had a moment to pull away, and did not
  S.acc += dt; while (S.acc >= S.n.ms && !(S.over && !S.gone)){ S.acc -= S.n.ms; step(); } }
