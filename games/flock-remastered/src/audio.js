// Music per stop in two synchronised layers (base + heat) and one sprite of effects.
// Follows the shared Bus Adventures setting: music + effects → effects only → off.
const SFXV = '?v=21';                       // raise when the sprite is rendered again: sound and index must be from the same run
const PAD = .15, LEN = { s0:34.285714285714285, s1:99.3103448275862, s2:68.57142857142857, s3:55.65217391304348, s4:55.38461538461539, s5:63.1578947368421, s6:65.08474576271186, s7:55.81395348837209, s8:62.608695652173914, s9:68.57142857142857, sa:65.75342465753425, music_menu:58.18181818181818, rain:7.5, wind:7.5 };
let ac, master, mus, fx, idx = null, want = null, now = null, heat = -1, stopSting = null;
const raw = {}, buf = {}, nodes = {}, tries = {};
const mode = () => window.BASound ? BASound.mode() : 'all', ramp = (g, v, t) => g.gain.setTargetAtTime(v, ac.currentTime, t);
const len = n => LEN[n] || LEN[n.slice(0,2)], ok = n => !!buf[n] && buf[n] !== 'loading', gone = n => !ok(n) && tries[n] >= 4;
const grab = n => raw[n] ||= fetch('assets/'+n+'.mp3'+(n === 'sfx' ? SFXV : /^sa_/.test(n) ? '?v=3' : '')).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); });
let early = null;                              // unpacks sound before the first touch, so the intro is never silent
export function load(){ try { early = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 44100, 44100); ['sfx','music_intro','intro_amb','music_menu'].forEach(decode); } catch (e) { early = null; } ['sfx','music_menu','music_intro','intro_amb','s1_base','s1_heat','rain'].forEach(grab); fetch('assets/sfx.json'+SFXV).then(r => r.json()).then(j => { idx = j; }); }
/** Only bring it home, without unpacking. */
export const fetchSong = song => { grab(song+'_base').catch(() => {}); grab(song+'_heat').catch(() => {}); };
/** Fetch a song early, e.g. while the result is on screen. */
export function prepare(song){ [song+'_base', song+'_heat'].forEach(n => { grab(n); if (ac) decode(n); }); }
// Unpacked music is big, and a phone may say no. Then it is tried again a little later, a few times, after letting go of what is not in use.
// One at a time, what is wanted now first: unpacking eight songs at once is more than some phones have room for.
const line = []; let busy = false, trouble = '';
function decode(n){ if (buf[n]) return; buf[n] = 'loading'; line.push(n); next(); }
function next(){ if (busy || !line.length) return; const s = want?.s, now_ = n => s === 'game' ? n.slice(0,3) === want.song+'_' : s === 'menu' ? n === 'music_menu' : false, i = Math.max(0, [line.findIndex(n => n === 'sfx'), line.findIndex(n => now_(n) && n.endsWith('base')), line.findIndex(now_)].find(q => q >= 0) ?? 0), n = line.splice(i, 1)[0]; busy = true;
  const over = () => { busy = false; next(); };
  grab(n).then(b => new Promise((y, x) => (ac || early).decodeAudioData(b.slice(0), y, x))).then(b => { buf[n] = b; tries[n] = 0; over(); if (want && ac) scene(want.s, want.song, true); })
  .catch(e => { console.warn('sound', n, e?.message || e); if (n.startsWith('s') || n.startsWith('music')) trouble = n+': '+(e?.message || e?.name || 'no answer'); if (e?.name !== 'EncodingError') delete raw[n]; tries[n] = (tries[n] || 0)+1; spare(); setTimeout(() => { delete buf[n]; if (wanted(n)) decode(n); }, Math.min(6000, 700*tries[n])); over(); if (want && ac && gone(n)) scene(want.s, want.song, true); }); }
/** Why the music is not there, in the browser's own words, or nothing. */
export const why = () => ac && mode() === 'all' && !Object.keys(nodes).some(n => /^(music|s[0-9a]_)/.test(n)) ? trouble || (ac.state !== 'running' ? 'audio '+ac.state : '') : '';
const wanted = n => !want || !/^s[0-9a]_/.test(n) || n.slice(0,2) === want.song || n.startsWith('s0');
/** Let go of the menu's and the films' music while a game is on. The files are still here and are unpacked again when needed. */
function spare(){ if (want?.s !== 'game' || reel) return; for (const n of ['music_menu','music_intro','intro_amb','music_outro','outro_amb','music_ride','ride_amb','music_dawn']) if (ok(n) && !nodes[n]) delete buf[n]; }
/** Called with every touch. A phone can leave the sound engine hanging after a call, a locked screen or another app: it says it runs, or will not start, and its clock stands still.
 * If the clock has not moved since a touch some time ago, the engine is thrown away and a new one made, which has to happen inside a touch. What is unpacked is kept. */
let still = null, heard = false;
export function revive(){
  if (!ac || document.hidden) return; const c = ac.currentTime, n = performance.now(); if (!still || still.c !== c){ still = { c, n }; return; } if (n-still.n < 1500) return;
  const old = ac; still = null; ac = null; now = null; reel = null; stopSting = null; heat = -1; for (const k in nodes) delete nodes[k]; try { old.close().catch(() => {}); } catch (e) {} unlock(); if (want) scene(want.s, want.song, true);
}
export function unlock(){
  if (!ac){
    ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); c.threshold.value = -9; c.ratio.value = 5; c.release.value = .18; c.connect(ac.destination);
    master = ac.createGain(); master.connect(c); mus = ac.createGain(); low = ac.createBiquadFilter(); low.type = 'lowshelf'; low.frequency.value = 160; low.gain.value = 0; mus.connect(low).connect(master); fx = ac.createGain(); fx.gain.value = .85; fx.connect(master); apply(); if (window.BASound && !heard){ heard = true; BASound.onChange(apply); }
    ['sfx','music_menu','music_intro','intro_amb','rain','wind','s1_base','s1_heat','music_over','music_stop'].forEach(decode);
  }
  if (ac.state !== 'running' && !document.hidden) return ac.resume();
}
/** Is the browser letting us play yet? And does the player want music at all? */
export const awake = () => !!ac && ac.state === 'running', wantsMusic = () => mode() === 'all', silent = () => mode() === 'off';
// At TERMINUS and on RAMPAGE the music is the point: it lies on top of the effects, about 10 dB further forward than anywhere else. With the music off the effects are as loud as ever.
let club = false, low = null;
function apply(){ if (ac){ const all = mode() === 'all'; ramp(master, mode() === 'off' ? 0 : 1, .04); ramp(mus, all ? club ? 1.15 : .8 : 0, .06); ramp(fx, club && all ? .38 : .85, .1); low.gain.setTargetAtTime(club ? 4 : 0, ac.currentTime, .1); } }
document.addEventListener('visibilitychange', () => { still = null; if (ac) document.hidden ? ac.suspend() : ac.resume(); });
// The music at the bus stops goes a little faster, and so a little higher, for every stop.
let pace = 1; export const setPace = v => { pace = v; };
function start(n, vol, at, bus, into = 0){ const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; if (n.startsWith('s0')) s.playbackRate.value = pace; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD+len(n); g.gain.value = 0; s.connect(g).connect(bus || mus); const t0 = at || ac.currentTime; s.start(t0, PAD+into); ramp(g, vol, .25); return nodes[n] = { s, g, t0 }; }
/** Where in the song we are, in seconds, as it is heard: for anything that has to land on the beat. null when nothing plays. */
export const place = song => { const o = nodes[song+'_base']; return !o || ac.state !== 'running' || mode() !== 'all' ? null : Math.max(0, ac.currentTime-o.t0-(ac.outputLatency || ac.baseLatency || 0)) % len(song); };
function stop(n, t){ const o = nodes[n]; if (o){ ramp(o.g, 0, t); o.s.stop(ac.currentTime+t*6); delete nodes[n]; } }
const songs = keep => { for (const n of Object.keys(nodes)) if (/^s[0-9a]_/.test(n) && n.slice(0,2) !== keep) stop(n, .25); };
/** 'menu' | 'game' (with song) | 'pause' | 'quiet' | 'over' | 'stop' | 'dawn' */
export function scene(s, song, retry){
  want = { s, song }; if (!ac) return; const key = s+(song||''); if (key === now && !retry) return; const fresh = key !== now; now = key; { const c = song === 's9' || song === 'sa'; if (club !== c){ club = c; apply(); } }
  if (fresh && stopSting && s !== 'quiet'){ stopSting(); stopSting = null; }
  if (s === 'menu'){ songs(); if (ok('music_menu')){ if (!nodes.music_menu) start('music_menu', .9); } else decode('music_menu'); } else stop('music_menu', .3);
  if (s === 'game'){ songs(song); const b = song+'_base', h = song+'_heat'; for (const n of Object.keys(buf)) if (/^s[0-9a]_/.test(n) && n.slice(0,2) !== song && n.slice(0,2) !== 's0' && !nodes[n]) delete buf[n]; if (fresh){ spare(); tries[b] = tries[h] = 0; } decode(b); decode(h);
    if (ok(b) && !nodes[b]){ const at = ac.currentTime+.06; start(b, .85, at); if (ok(h)) start(h, 0, at); heat = -1; } else if (nodes[b] && ok(h) && !nodes[h]){ const at = ac.currentTime+.06, o = start(h, 0, at, null, (at-nodes[b].t0)%len(b)); o.t0 = nodes[b].t0; heat = -1; } if (nodes[b]) ramp(nodes[b].g, .85, .15); }
  if (s === 'pause') for (const n in nodes) if (/^s[0-9a]_/.test(n)) ramp(nodes[n].g, n.endsWith('base') ? .25 : 0, .15);
  if (s === 'quiet' || s === 'over' || s === 'stop' || s === 'dawn') songs();
  const st = { over:'music_over', stop:'music_stop', dawn:'music_dawn' }[s]; if (st){ if (ok(st)){ if (!stopSting) stopSting = once(st, .9); } else decode(st); }
}
function once(n, v){ const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; g.gain.value = v; s.connect(g).connect(mus); s.start(); return () => { try { ramp(g, 0, .2); s.stop(ac.currentTime+1.4); } catch (e) {} }; }
/** The intro film: score and ambience follow the picture. t is the film's own clock, so a late start or a stall falls into place. */
let reel = null;
const REELS = { in:['music_intro','intro_amb'], out:['music_outro','outro_amb'], ride:['music_ride','ride_amb'] };
export const readyReel = act => { REELS[act].forEach(grab); if (ac) REELS[act].forEach(n => decode(n)); };
export function film(t, act = 'in'){
  const [score, amb] = REELS[act];
  if (!ac || ac.state !== 'running') return; if (!ok(score) || !ok(amb)){ decode(score); decode(amb); return; }
  if (reel && Math.abs(ac.currentTime-reel.t0-t) < .3) return; if (reel) cutFilm(.05);
  const src = [score, amb].map((n, i) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; g.gain.value = 0; s.connect(g).connect(i ? fx : mus); s.start(0, Math.min(t, s.buffer.duration-.05)); ramp(g, i ? .62 : .72, .04); return { s, g }; }); reel = { t0:ac.currentTime-t, src };
}
export function cutFilm(sec = .5){ if (!reel) return; for (const { s, g } of reel.src){ ramp(g, 0, sec/3); try { s.stop(ac.currentTime+sec*2); } catch (e) {} } reel = null; }
export function ambience(rain, wind){ if (!ac) return; for (const [n, v] of [['rain', rain], ['wind', wind]]){ if (v > 0 && !nodes[n] && ok(n)) start(n, v, 0, fx); else if (nodes[n]) ramp(nodes[n].g, v, .5); } }
/** 0..1: how much of the heavy layer is heard. */
export function setHeat(v){ const n = Object.keys(nodes).find(k => k.endsWith('_heat')); if (!ac || !n || Math.abs(v-heat) < .02) return; ramp(nodes[n].g, v*.85, v > heat ? .5 : 1.1); heat = v; }
export function play(name, o = {}){
  if (!ac || !ok('sfx') || !idx || !idx[name] || mode() === 'off') return; const [at, l] = idx[name], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf.sfx; s.playbackRate.value = o.rate || (.94+Math.random()*.12); g.gain.value = o.vol ?? 1; let out = g;
  if (o.pan && ac.createStereoPanner){ const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, o.pan)); g.connect(p); out = p; } s.connect(g); out.connect(fx); s.start(ac.currentTime+(o.delay||0), at, l+.05);
}
