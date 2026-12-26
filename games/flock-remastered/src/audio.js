// Recorded score in two synchronised layers (base + heat) plus a sprite of effects.
// Follows the shared Bus Adventures setting: music + effects → effects only → off.
const PAD = .15, LOOPS = { music_base: 99.3103448275862, music_heat: 99.3103448275862, music_menu: 58.18181818181818, rain: 7.5 };
let ac, master, mus, fx, idx = null, buf = {}, want = null, now = null, heat = 0;
const nodes = {};
const mode = () => window.BASound ? BASound.mode() : 'all';
const ramp = (g, v, t) => g.gain.setTargetAtTime(v, ac.currentTime, t);

export function load(){
  const get = n => fetch('assets/'+n+'.mp3').then(r => r.arrayBuffer());
  load.raw = Object.fromEntries(['sfx','music_menu','music_base','music_heat','music_over','rain'].map(n => [n, get(n)]));
  fetch('assets/sfx.json').then(r => r.json()).then(j => { idx = j; });
}
function decode(name){
  if (buf[name]) return; buf[name] = 'loading';
  load.raw[name].then(b => new Promise((ok, no) => ac.decodeAudioData(b.slice(0), ok, no))).then(b => { buf[name] = b; if (want) scene(want, true); }).catch(() => { delete buf[name]; });
}
export function unlock(){
  if (!ac){
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -9; comp.ratio.value = 5; comp.release.value = .18; comp.connect(ac.destination);
    master = ac.createGain(); master.connect(comp); mus = ac.createGain(); mus.connect(master); fx = ac.createGain(); fx.gain.value = .85; fx.connect(master);
    apply(); if (window.BASound) BASound.onChange(apply);
    ['sfx','music_menu','rain','music_base','music_heat','music_over'].forEach(decode);
  }
  if (ac.state !== 'running' && !document.hidden) ac.resume();
}
function apply(){ if (ac){ ramp(master, mode() === 'off' ? 0 : 1, .04); ramp(mus, mode() === 'all' ? .8 : 0, .06); } }
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

function startLoop(name, vol, at, bus){
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[name]; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD + LOOPS[name];
  g.gain.value = 0; s.connect(g).connect(bus || mus); s.start(at || ac.currentTime, PAD); ramp(g, vol, .25); return nodes[name] = { s, g };
}
function stopLoop(name, t){ const n = nodes[name]; if (n){ ramp(n.g, 0, t); n.s.stop(ac.currentTime + t*6); delete nodes[name]; } }
const ok = n => buf[n] && buf[n] !== 'loading';
/** 'menu' | 'game' | 'pause' | 'over' */
export function scene(s, retry){
  want = s; if (!ac) return; if (s === now && !retry) return;
  if (ok('rain') && !nodes.rain) startLoop('rain', .30, 0, fx);
  const fresh = s !== now; now = s;
  if (s === 'menu'){ stopLoop('music_base', .3); stopLoop('music_heat', .3); if (ok('music_menu') && !nodes.music_menu) startLoop('music_menu', .9); }
  if (s === 'game'){
    stopLoop('music_menu', .25); if (stopOver){ stopOver(); stopOver = null; }
    if (ok('music_base') && ok('music_heat') && !nodes.music_base){ const at = ac.currentTime + .06; startLoop('music_base', .85, at); startLoop('music_heat', 0, at); }
    if (nodes.music_base) ramp(nodes.music_base.g, .85, .15);
  }
  if (s === 'pause' && nodes.music_base){ ramp(nodes.music_base.g, .28, .15); ramp(nodes.music_heat.g, 0, .15); }
  if (s === 'over'){ stopLoop('music_base', .06); stopLoop('music_heat', .06); if (fresh && ok('music_over')) stopOver = once('music_over', .9); }
}
let stopOver = null;
function once(name, vol){ const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[name]; g.gain.value = vol; s.connect(g).connect(mus); s.start(); return () => { try { ramp(g, 0, .15); s.stop(ac.currentTime+1); } catch (e) {} }; }
/** 0..1: how much of the heavy layer is heard. */
export function setHeat(v){ if (!ac || now !== 'game' || !nodes.music_heat || Math.abs(v-heat) < .02 && nodes.music_heat.v !== undefined) return; heat = v; nodes.music_heat.v = v; ramp(nodes.music_heat.g, v*.85, v > heat ? .5 : 1.1); }
export function play(name, o = {}){
  if (!ac || !ok('sfx') || !idx || !idx[name] || mode() === 'off') return;
  const [at, len] = idx[name], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf.sfx; s.playbackRate.value = o.rate || (.94 + Math.random()*.12); g.gain.value = o.vol ?? 1; let out = g;
  if (o.pan && ac.createStereoPanner){ const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, o.pan)); g.connect(p); out = p; }
  s.connect(g); out.connect(fx); s.start(ac.currentTime + (o.delay || 0), at, len + .05);
}
