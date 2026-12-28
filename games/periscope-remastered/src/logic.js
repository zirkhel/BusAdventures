// The rules of Periscope: turn, lead, fire. Five torpedoes, then reload. A clock instead of lives. No drawing and no sound in here.
// Metres and seconds. The scope stands at (0,0); a heading of 0 looks out along the far axis, positive is to the right. Ships keep to three lanes.
export const TURN = .46, VIEW = .200, SPEED = 165, TUBES = 5, COOL = .8, RELOAD = 1.9, BONUS = 8, SPREAD = 100;   // how far it turns, half the width of the picture (radians), metres a second for a torpedo
export const LANES = [ { r:560, kind:'ptboat', v:32, half:20, pts:80 }, { r:400, kind:'destroyer', v:21, half:25, pts:40 }, { r:260, kind:'freighter', v:13, half:23, pts:20 } ];
export const TANKER = { half:23, pts:60, blast:75 };                            // turns up in the near lane; takes with it what is close
// time: seconds on the clock. aim: radians a second. mines: how many drift about. mark: points to the first time bonus; every gap after it is a little longer. pace: how fast they all go. lead: whether the mark is shown.
export const MODES = {
  A:{ name:'Calm sea', time:75, aim:.25, mines:1, mark:200, pace:.75, lead:true },
  B:{ name:'Convoy', time:65, aim:.29, mines:2, mark:240, pace:1, lead:false },
  C:{ name:'Storm', time:65, aim:.35, mines:3, mark:240, pace:1.4, lead:false },
};
export let S = null; let emit = () => {}, R = Math.random; export const listen = f => { emit = f; }, dice = f => { R = f; };
const rnd = (a, b) => a+R()*(b-a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)); let id = 0;
export function reset(mode){
  S = { mode, n:MODES[mode], score:0, time:MODES[mode].time, full:MODES[mode].time, yaw:0, turn:0, ships:[], mines:[], fish:[], tubes:TUBES, reload:0, cool:0, nextS:.6, nextM:4, mark:MODES[mode].mark, gap:MODES[mode].mark, sunk:0, shots:0, row:0, load:0, t:0, seen:0, over:false, paused:false, dirs:[1,-1,1] };
  ship(2, .5); ship(1, .8); ship(0, 1.15); for (let i=0;i<S.n.mines;i++) mine(true); return S;
}
/** at: where in the picture it starts, in half widths from the middle, on the side it comes from. */
function ship(l, at = 1.35){
  const L = LANES[l], mates = S.ships.filter(s => s.lane === l && !s.dead); if (mates.length > 1) return false; if (!mates.length && R() < .4) S.dirs[l] *= -1; const d = S.dirs[l], x = L.r*Math.tan(clamp(S.yaw-d*VIEW*at, -TURN-VIEW*1.3, TURN+VIEW*1.3));
  if (mates.some(s => Math.abs(s.x-x) < 95)) return false; const tank = l === 2 && S.t > 12 && !S.ships.some(s => s.kind === 'tanker') && R() < .30, q = tank ? TANKER : L;
  S.ships.push({ id:++id, lane:l, kind:tank ? 'tanker' : L.kind, x, r:L.r, d, v:L.v*S.n.pace*rnd(.92,1.10), half:q.half, pts:q.pts, dead:0, seen:false }); emit('ship', S.ships[S.ships.length-1]); return true;
}
function mine(any){ const d = R() < .5 ? 1 : -1, r = rnd(95,205); S.mines.push({ id:++id, r, x:any ? r*Math.tan(rnd(.10,.42)*(R() < .5 ? 1 : -1)) : -d*r*Math.tan(TURN+VIEW+.05), d, v:rnd(2.2,4.2), dead:0 }); }
export const bearing = o => Math.atan2(o.x, o.r);
/** Where to point so that a torpedo fired now meets it. */
export function lead(s){ let t = s.r/SPEED, x = s.x; for (let i=0;i<5;i++){ x = s.x+s.d*s.v*t; t = Math.hypot(x, s.r)/SPEED; } return Math.atan2(x, s.r); }
export const ready = () => S && !S.over && !S.paused && S.reload <= 0 && S.cool <= 0 && S.tubes > 0;
export function fire(){
  if (!ready()) return false; S.tubes--; S.shots++; S.cool = COOL; const q = { id:++id, yaw:S.yaw, s:12, load:S.load }; S.fish.push(q); emit('fire', q); if (!S.tubes){ S.reload = RELOAD; emit('empty'); } return true;
}
function sink(s, by, q){ if (s.dead) return; s.dead = .0001; S.sunk++; S.score += s.pts; emit('hit', s, by, q); if (s.kind === 'tanker') for (const o of S.ships) if (!o.dead && Math.abs(o.x*s.r/o.r-s.x) < TANKER.blast*.8 && Math.abs(o.r-s.r) < 170) S.later.push({ o, t:.55+R()*.5 }); }
export function run(dt){
  if (!S || S.paused) return; S.t += dt; S.later ||= [];
  if (!S.over){
    S.time -= dt; if (S.time <= 0){ S.time = 0; S.over = true; emit('over'); }
    const want = S.dirWant || 0; S.turn += clamp(want*S.n.aim-S.turn, -dt*(want ? 1.3 : 3.2), dt*(want ? 1.3 : 3.2)); S.yaw = clamp(S.yaw+S.turn*dt, -TURN, TURN); if (Math.abs(S.yaw) >= TURN) S.turn = 0;
    if (S.cool > 0) S.cool -= dt; if (S.reload > 0 && (S.reload -= dt) <= 0){ S.reload = 0; S.tubes = TUBES; S.load++; S.row = 0; emit('loaded'); }
    if ((S.nextS -= dt) <= 0){ const free = [0,1,2].filter(l => !S.ships.some(s => s.lane === l && !s.dead && Math.abs(bearing(s)-S.yaw) < VIEW*1.5)); ship(free.length && R() < .8 ? free[Math.floor(R()*free.length)] : Math.floor(R()*3)); S.nextS = rnd(.9,1.8)/Math.sqrt(S.n.pace); }
    if ((S.nextM -= dt) <= 0){ if (S.mines.filter(m => !m.dead).length < S.n.mines) mine(); S.nextM = rnd(2.5,4.5); }
  }
  for (const s of S.ships){ if (s.dead){ s.dead += dt; s.v *= Math.exp(-dt*1.1); } s.x += s.d*s.v*dt; const b = bearing(s); if (Math.abs(b-S.yaw) < VIEW) s.seen = true; if (!s.dead && b*s.d > (s.seen ? Math.max(S.yaw*s.d+VIEW*1.9, 0) : TURN+VIEW*1.5)) s.gone = true; if (s.dead > 9) s.gone = true; }
  for (const m of S.mines){ if (m.dead) m.dead += dt; else m.x += m.d*m.v*dt; if (Math.abs(Math.atan2(m.x, m.r)) > TURN+VIEW+.12) m.gone = true; if (m.dead) m.gone = true; }
  for (const l of S.later) if ((l.t -= dt) <= 0) sink(l.o, 'blast'); S.later = S.later.filter(l => l.t > 0);
  for (const f of S.fish){
    const a = f.s; f.s += SPEED*dt; const sn = Math.sin(f.yaw), cs = Math.cos(f.yaw);
    for (const m of S.mines) if (!f.dead && !m.dead && f.s*cs >= m.r-3 && a*cs <= m.r+3 && Math.abs(m.r*Math.tan(f.yaw)-m.x) < 4.2){ f.dead = m.dead = .001; S.row = -9; emit('mine', m, f); }
    for (const s of S.ships) if (!f.dead && !s.dead && a*cs < s.r && f.s*cs >= s.r){ const off = s.r*sn/cs-s.x; if (Math.abs(off) < s.half){ f.dead = 1; const part = off*s.d/s.half; sink(s, 'torpedo', part); S.row++;
        if (S.row === TUBES){ S.score += SPREAD; S.time += BONUS; S.row = 0; emit('spread'); } if (S.score >= S.mark && !S.over){ while (S.score >= S.mark){ S.gap *= 1.16; S.mark += Math.round(S.gap/20)*20; } S.time += BONUS; emit('time', BONUS); } } else if (Math.abs(off) < s.half*3.2 && !f.near) f.near = off*s.d < 0 ? 'behind' : 'ahead'; }
    if (!f.dead && f.s > 640){ f.dead = 1; S.row = -9; emit('miss', f, f.near || null); }
  }
  S.fish = S.fish.filter(f => !f.dead); S.ships = S.ships.filter(s => !s.gone); S.mines = S.mines.filter(m => !m.gone);
}
