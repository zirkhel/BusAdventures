// Folk metal in two layers, a hall that is always there, and everything people shout.
// Follows the shared Bus Adventures setting: music + effects → effects only → off.
const V_ = '?v=1', PAD = .15, LEN = { fight_base:55.6521739, fight_heat:55.6521739, menu:41.7391304, hall:16 };
let ac = null, master, mus, fx, idx = null, want = null, now = null; const raw = {}, buf = {}, nodes = {}, once = {};
const mode = () => window.BASound ? BASound.mode() : 'all', ramp = (g, v, t) => g.gain.setTargetAtTime(v, ac.currentTime, t), ok = n => buf[n] && buf[n] !== 'loading';
const grab = n => raw[n] ||= fetch('assets/'+n+'.mp3'+V_).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); });
export function load(){ ['sfx','menu','hall'].forEach(n => grab(n).catch(() => {})); fetch('assets/sfx.json'+V_).then(r => r.json()).then(j => { idx = j; }).catch(() => {}); }
export function fetchRest(){ ['fight_base','fight_heat','eclipse','belt'].forEach(n => grab(n).catch(() => {})); }
function decode(n){ if (buf[n] || !ac) return; buf[n] = 'loading'; grab(n).then(b => new Promise((y, x) => ac.decodeAudioData(b.slice(0), y, x))).then(b => { buf[n] = b; if (want) scene(want, true); }).catch(() => { delete buf[n]; delete raw[n]; }); }
export function unlock(){
  if (!ac){ const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); const c = ac.createDynamicsCompressor(); c.threshold.value = -9; c.ratio.value = 5; c.release.value = .18; c.connect(ac.destination); master = ac.createGain(); master.connect(c); mus = ac.createGain(); mus.connect(master); fx = ac.createGain(); fx.gain.value = .95; fx.connect(master); apply(); if (window.BASound) BASound.onChange(apply); ['sfx','menu','hall','fight_base','fight_heat','eclipse','belt'].forEach(decode); }
  if (ac.state !== 'running' && !document.hidden) ac.resume();
}
function apply(){ if (!ac) return; ramp(master, mode() === 'off' ? 0 : 1, .04); ramp(mus, mode() === 'all' ? .80 : 0, .06); }
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function loop(n, vol, at, bus = mus){ const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD+LEN[n]; g.gain.value = 0; s.connect(g).connect(bus); const t0 = at || ac.currentTime+.02; s.start(t0, PAD); g.gain.setTargetAtTime(vol, t0, .22); nodes[n] = { s, g }; }
function stop(n, t = .3){ const o = nodes[n]; if (o){ ramp(o.g, 0, t); o.s.stop(ac.currentTime+t*6); delete nodes[n]; } }
let heat = 0, hallV = .35;
/** 'menu' | 'fight' | 'quiet' (only the hall) */
export function scene(s, retry){ want = s; if (!ac || (s === now && !retry)) return; now = s; if (ok('hall') && !nodes.hall) loop('hall', hallV, 0, fx);
  if (s === 'menu'){ stop('fight_base', .5); stop('fight_heat', .5); if (ok('menu') && !nodes.menu) loop('menu', .9); } else if (s === 'quiet'){ for (const n of ['menu','fight_base','fight_heat']) stop(n, .25); }
  else { stop('menu', .3); if (ok('fight_base') && ok('fight_heat') && !nodes.fight_base){ const at = ac.currentTime+.05; loop('fight_base', .85, at); loop('fight_heat', 0, at); heat = 0; } } }
/** h: how warm the hall is, 0..1. duck: 0..1, room for the flute. */
export function mood(h, duck = 0){ if (!ac) return; if (nodes.fight_heat){ const v = Math.max(0, (h-.30)/.6); if (Math.abs(v-heat) > .02){ heat = v; ramp(nodes.fight_heat.g, Math.min(1, v), .5); } ramp(mus, mode() === 'all' ? .80*(1-.6*duck) : 0, .10); } if (nodes.hall){ const v = .25+.75*h; if (Math.abs(v-hallV) > .03){ hallV = v; ramp(nodes.hall.g, v, .4); } } }
export function pause(v){ if (ac) ramp(master, v || mode() === 'off' ? 0 : 1, .06); }
/** A piece of music that plays once, over everything. */
export function piece(n, vol = 1){ if (!ac || !ok(n) || mode() !== 'all' || ac.state !== 'running') return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; g.gain.value = vol; s.connect(g).connect(master); s.start(); once[n] = { s, g }; }
export function hush(n, t = .15){ const o = once[n]; if (o){ ramp(o.g, 0, t); try { o.s.stop(ac.currentTime+t*6); } catch (e) {} delete once[n]; } }
export function play(name, o = {}){ if (!ac || !ok('sfx') || !idx || !idx[name] || mode() === 'off' || ac.state !== 'running') return; const [at, l] = idx[name], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf.sfx; s.playbackRate.value = o.rate || .97+Math.random()*.06; g.gain.value = o.vol ?? 1; let out = g; if (o.pan && ac.createStereoPanner){ const p = ac.createStereoPanner(); p.pan.value = o.pan; g.connect(p); out = p; } s.connect(g); out.connect(fx); s.start(ac.currentTime+(o.wait || 0), at, l+.05); }
export const state = () => ({ now, nodes:Object.keys(nodes), heat, running:ac?.state });
