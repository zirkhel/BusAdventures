// The rules, in metres and seconds. x runs along the pavement, -HALF..HALF. Emits events, draws nothing.
export const HALF = 12, TANK = 5, SOAK = 1.35;
export let ALT = 16.5, FALL = 10.5;
/** How high she flies. The mist takes equally long to come down whatever the height, so the game is the same on every screen. */
export function setAlt(a){ const k = (a-2.3)/(ALT-2.3); if (S) for (const c of S.mist) if (!(c.land > 0)) c.y = .9+(c.y-.9)*k; ALT = a; FALL = 10.5*(a-2.3)/14.2; if (S) S.p.y = a; }
// walk: m/s. waste: what a cloud on an empty pavement costs. spawn: seconds between people. foil, talk: how likely. leave: what one free thinker costs. gain, exit: what a sheep gives back. crowd, erode: on Hard, awake people beyond "crowd" wear the flock down.
export const MODES = { A:{ name:'Easy', v:8.4, walk:1.12, spawn:1.75, foil:.05, talk:.05, leave:11, gain:2.5, exit:3, crowd:99, erode:0, hold:9.5, fill:.60, waste:4, aid:1 }, B:{ name:'Normal', v:9.6, walk:1.4, spawn:1.35, foil:.12, talk:.09, leave:11, gain:1.5, exit:2.5, crowd:99, erode:0, hold:8.5, fill:.63, waste:6, aid:1 }, C:{ name:'Hard', v:10.8, walk:1.68, spawn:1.08, foil:.20, talk:.13, leave:12, gain:1.5, exit:2.5, crowd:3, erode:1.3, hold:7.5, fill:.88, waste:6, aid:0 } };
export let S = null; let cb = () => {}, id = 0, R = Math.random; export const listen = f => { cb = f; }, seed = f => { R = f; }; const cl = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a+R()*(b-a);
export function reset(m){ S = { m, n:MODES[m], t:0, score:0, flock:100, wave:1, sheep:0, gone:0, home:0, best:0, p:{ x:-6, d:1, v:0, y:ALT }, tank:TANK, dry:0, folk:[], mist:[], wind:0, next:.4, over:false, dying:0, paused:false, streak:0, ph:rnd(0,9) }; return S; }
export const awake = () => S.folk.filter(p => !p.sheep && Math.abs(p.x) < HALF).length;
/** Where mist let go now would come down, wind included. */
export function drop(){ const h = 1/30; let x = S.p.x+S.p.d*.4, vx = S.p.d*S.p.v*.55, y = ALT-1.4, t = S.t; while (y > .9){ t += h; vx += (windAt(t)-vx)*Math.min(1, h*2.2); x += vx*h; y -= FALL*h; } return x; }
const windAt = t => 1.7*Math.sin(t/2.6+S.ph)+.5*Math.sin(t/.9);
function spawn(){ const n = S.n, s = R() < .5 ? -1 : 1, r = R(), foil = Math.min(.45, n.foil+S.wave*.022), talk = Math.min(.26, n.talk+S.wave*.014); const kind = S.t < 6 ? 'norm' : r < foil ? 'foil' : r < foil+talk ? 'talk' : 'norm'; const p = { id:++id, x:s*(HALF+1.5), d:-s, v:Math.min(3.1, n.walk*rnd(.85,1.25)+S.wave*.085), kind, who:kind === 'norm' ? ['suit','lady','jogger','granny'][Math.floor(R()*4)] : kind, need:kind === 'talk' ? 1.35 : 1, dose:0, sheep:false, hold:0, hat:kind === 'foil', ifr:0, shout:rnd(1,2.2), z:rnd(-1.3,1.1), run:0, baa:rnd(1,4), puff:null }; S.folk.push(p); cb('person', p); }
export function spray(){ if (!S || S.over || S.paused || S.dying) return false; if (S.tank < 1){ if (!(S.dry > 0)) cb('dry'); S.dry = .8; return false; } S.tank--; const c = { id:++id, x:S.p.x+S.p.d*.4, y:ALT-1.4, vx:S.p.d*S.p.v*.55, t:0, r:.9, n:0, land:0 }; S.mist.push(c); cb('spray', c); return true; }
function fold(p, c){ p.sheep = true; p.hold = hold(); p.dose = 0; p.run = 0; p.v = 1.25+.25*R(); c.n++; const again = p.was; p.was = true; const pts = again ? 5 : 10+S.wave*2+(c.n > 1 ? Math.min(6,c.n)*6 : 0); S.score += pts; if (!again){ S.sheep++; S.flock = Math.min(100, S.flock+S.n.gain); } S.streak++; cb('fold', p, pts, c.n); }
const hold = () => Math.max(3.4, S.n.hold-S.wave*.32);
function wake(p, why){ p.sheep = false; p.dose = 0; p.ifr = .5; p.v = Math.min(3.8, (S.n.walk+S.wave*.085)*1.7); p.run = 1; p.d = p.x < 0 ? 1 : -1; if (p.kind === 'foil') p.hat = false; S.streak = 0; cb('wake', p, why); }
function fall(){ if (S.dying) return; S.dying = 3.4; cb('broke'); }
/** turn: -1, 0 or 1. She never stops flying. */
export function run(dt, turn){ if (!S || S.paused || S.over) return; const n = S.n, p = S.p; S.t += dt; S.wind = windAt(S.t);
  if (S.dying){ S.dying -= dt; if (S.dying <= 0){ S.over = true; cb('over'); } return; }
  if (turn && turn !== p.d){ p.d = turn; cb('turn', turn); } p.v += (p.d*n.v-p.v*1)*0; const want = p.d*n.v; p.vel = (p.vel || 0)+(want-(p.vel || 0))*Math.min(1, dt*5.5); p.x += p.vel*dt; p.v = Math.abs(p.vel); if (p.x > HALF-1){ p.x = HALF-1; if (p.d > 0){ p.d = -1; cb('turn', -1); } } if (p.x < 1-HALF){ p.x = 1-HALF; if (p.d < 0){ p.d = 1; cb('turn', 1); } }
  S.tank = Math.min(TANK, S.tank+dt*n.fill); if (S.dry > 0) S.dry -= dt;
  S.next -= dt; if (S.next <= 0 && S.folk.filter(q => !q.sheep).length < 4+Math.min(7, S.wave)){ spawn(); S.next = Math.max(.55, n.spawn-S.wave*.045+rnd(-.2,.35)); }
  const w = Math.max(1+Math.floor(S.t/18), 1+Math.floor(S.sheep/16)); if (w > S.wave){ S.wave = w; cb('wave', w); }
  for (const c of S.mist){ c.t += dt; if (!c.land){ c.vx += (S.wind-c.vx)*Math.min(1, dt*2.2); c.x += c.vx*dt; c.y -= FALL*dt; c.r = Math.min(1.3, c.r+dt*.5); if (c.y <= .9){ c.y = .9; c.land = SOAK; cb('land', c); } } else { c.land -= dt; c.x += S.wind*.22*dt; c.r = Math.min(1.6, c.r+dt*.35); if (c.land <= 0) c.gone = true; } }
  // Fog with nobody in it makes people wonder.
  for (const c of S.mist) if (c.gone && !c.n){ S.flock -= n.waste; cb('miss', c, n.waste); if (S.flock <= 0){ S.flock = 0; fall(); } } S.mist = S.mist.filter(c => !c.gone);
  for (const q of S.folk){ if (q.ifr > 0) q.ifr -= dt; const c = S.mist.find(c => c.y < 2.6 && Math.abs(c.x-q.x) < c.r); q.in = !!c; if (c && !(q.ifr > 0)){ if (q.sheep){ if (q.hold < 2.4){ cb('top', q); c.n ||= 1; q.hold = hold(); } } else { q.dose += dt*4.2; if (q.hat && q.dose >= 1){ q.hat = false; q.dose = 0; q.ifr = .45; c.n ||= 1; S.score += 5; cb('hat', q); } else if (q.dose >= q.need && !q.hat) fold(q, c); } } else if (!q.sheep) q.dose = Math.max(0, q.dose-dt*.25); }
  for (const q of S.folk){ q.x += q.d*q.v*dt*(q.in && !q.sheep ? .45 : 1); if (q.sheep){ q.hold -= dt; if (q.hold <= 0) wake(q, 'huh'); q.baa -= dt; if (q.baa <= 0){ q.baa = rnd(3,7); cb('baa', q); } }
    else if (q.kind === 'talk' && Math.abs(q.x) < HALF){ q.shout -= dt; if (q.shout <= 0){ q.shout = Math.max(1.5, 2.7-S.wave*.08); cb('shout', q); const o = S.folk.filter(o => o.sheep && Math.abs(o.x-q.x) < 3.4).sort((a, b) => Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0]; if (o) wake(o, 'wake'); } }
    if (Math.abs(q.x) > HALF+1.7 && q.d*q.x > 0){ q.gone = true; if (q.sheep){ S.home++; S.flock = Math.min(100, S.flock+n.exit); S.score += 5; cb('home', q); } else { S.gone++; S.streak = 0; S.flock -= n.leave+Math.max(0,S.wave-6)*.8; cb('left', q); if (S.flock <= 0){ S.flock = 0; fall(); } } } }
  S.folk = S.folk.filter(q => !q.gone); if (n.erode){ const a = awake(); S.crowd = a > n.crowd; if (S.crowd){ S.flock -= n.erode*(a-n.crowd)*dt; if (S.flock <= 0){ S.flock = 0; fall(); } } } }
