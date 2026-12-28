// Three songs, one per tide, each in two layers and written at the speed of the arms: a tick of the game is an eighth note, so what strikes, strikes on the beat.
// Follows the shared Bus Adventures setting: music + effects → effects only → off.
const V_ = '?v=1', PAD = .15, LEN = { A:57.6, B:48, C:40.32, menu:48 };
let ac = null, master, mus, fx, low, idx = null, want = null, now = null; const raw = {}, buf = {}, nodes = {};
const mode = () => window.BASound ? BASound.mode() : 'all', ramp = (g, v, t) => g.gain.setTargetAtTime(v, ac.currentTime, t), ok = n => buf[n] && buf[n] !== 'loading', len = n => LEN[n.split('_')[0]];
const grab = n => raw[n] ||= fetch('assets/'+n+'.mp3'+V_).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); });
export function load(){ ['sfx','menu'].forEach(n => grab(n).catch(() => {})); fetch('assets/sfx.json'+V_).then(r => r.json()).then(j => { idx = j; }).catch(() => {}); }
function decode(n){ if (buf[n] || !ac) return; buf[n] = 'loading'; grab(n).then(b => new Promise((y, x) => ac.decodeAudioData(b.slice(0), y, x))).then(b => { buf[n] = b; if (want) scene(want.s, want.song, true); }).catch(() => { delete buf[n]; delete raw[n]; }); }
export function unlock(){
  if (!ac){ const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); const c = ac.createDynamicsCompressor(); c.threshold.value = -9; c.ratio.value = 5; c.release.value = .18; c.connect(ac.destination); master = ac.createGain(); master.connect(c); low = ac.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 18000; mus = ac.createGain(); mus.connect(low).connect(master); fx = ac.createGain(); fx.gain.value = .9; fx.connect(master); apply(); if (window.BASound) BASound.onChange(apply); ['sfx','menu'].forEach(decode); }
  if (ac.state !== 'running' && !document.hidden) ac.resume();
}
function apply(){ if (!ac) return; ramp(master, mode() === 'off' ? 0 : 1, .04); ramp(mus, mode() === 'all' ? .85 : 0, .06); }
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function loop(n, vol, at){ const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD+len(n); g.gain.value = 0; s.connect(g).connect(mus); const t0 = at || ac.currentTime+.02; s.start(t0, PAD); g.gain.setTargetAtTime(vol, t0, .25); nodes[n] = { s, g, t0 }; }
function stop(n, t = .3){ const o = nodes[n]; if (o){ ramp(o.g, 0, t); o.s.stop(ac.currentTime+t*6); delete nodes[n]; } }
let heat = 0;
/** 'menu' | 'play' (with A, B or C) | 'over' */
export function scene(s, song, retry){
  want = { s, song }; if (!ac) return; const key = s+(song || ''); if (key === now && !retry) return; now = key;
  if (s === 'menu'){ for (const n in nodes) if (n !== 'menu') stop(n, .5); decode('menu'); if (ok('menu') && !nodes.menu) loop('menu', .85); }
  else if (s === 'over'){ for (const n in nodes) stop(n, .35); }
  else { stop('menu', .35); const a = song+'_base', b = song+'_heat'; for (const n in nodes) if (n !== a && n !== b) stop(n); decode(a); decode(b); if (ok(a) && ok(b) && !nodes[a]){ const at = ac.currentTime+.06; loop(a, .9, at); loop(b, 0, at); heat = 0; } }
}
export function pause(v){ if (!ac) return; for (const n in nodes) if (n !== 'menu') ramp(nodes[n].g, v ? 0 : n.endsWith('base') ? .9 : heat, .12); }
/** m: how much of the second layer. dull: 0..1, the sound of too little air. */
export function mood(m, dull){ if (!ac) return; const k = Object.keys(nodes).find(n => n.endsWith('_heat')); if (k && Math.abs(m-heat) > .02){ heat = m; ramp(nodes[k].g, m, .5); } low.frequency.setTargetAtTime(18000*Math.pow(.045, dull), ac.currentTime, .15); }
/** The game leans a few per cent on its own clock until its ticks fall on the eighths of the song. */
let lag = 0;
export function keep(S){ if (!ac || ac.state !== 'running' || mode() !== 'all') return 1; const o = nodes[S.mode+'_base']; if (!o) return 1; const q = S.n.ms/1000, p = ac.currentTime-o.t0-(ac.outputLatency || ac.baseLatency || 0); if (p < 0) return 1; let e = (p-S.acc/1000)%q; if (e > q/2) e -= q; if (e < -q/2) e += q; lag = e; return 1+Math.max(-.06, Math.min(.06, e*1.2)); }
export function play(name, o = {}){ if (!ac || !ok('sfx') || !idx || !idx[name] || mode() === 'off' || ac.state !== 'running') return; const [at, l] = idx[name], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf.sfx; s.playbackRate.value = o.rate || .96+Math.random()*.08; g.gain.value = o.vol ?? 1; let out = g; if (o.pan && ac.createStereoPanner){ const p = ac.createStereoPanner(); p.pan.value = o.pan; g.connect(p); out = p; } s.connect(g); out.connect(fx); s.start(0, at, l+.05); }
export const state = () => ({ now, nodes:Object.keys(nodes), heat, lag, running:ac?.state });
