// Flock Remastered: 3D presentation. The rules live in logic.js, sound in audio.js.
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import * as L from './logic.js';
import * as A from './audio.js';

const $ = id => document.getElementById(id), rnd = (a=1, b) => b === undefined ? Math.random()*a : a+Math.random()*(b-a), clamp = (x,a,b) => Math.min(b, Math.max(a, x)), damp = (a,b,k,dt) => b+(a-b)*Math.exp(-k*dt);
const LANE = 1.25, laneX = k => (k-2)*LANE, SCALE = 20, C0 = .45/.55;
const depthZ = d => SCALE*Math.log(Math.max(.06, d+C0)/(1+C0));         // constant walking speed in metres
const STREET = .35, HOUSE_X = 5.2, NEAR = 30;
const low = matchMedia('(pointer: coarse)').matches;

// ── renderer ───────────────────────────────────────────────────────────────
const canvas = $('view'), R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.42; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, .3, 170), FOG = new T.Color('#141d2a');
scene.fog = new T.Fog(FOG, 12, 58); scene.background = FOG;
const hemi = new T.HemisphereLight('#8fb0d8', '#2a2420', 1.15), moon = new T.DirectionalLight('#a9c6f2', 2.3);
moon.position.set(-6, 12, 8); moon.target.position.set(0, 0, -4); moon.castShadow = true; moon.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048);
Object.assign(moon.shadow.camera, { left:-7, right:7, top:13, bottom:-11, near:1, far:32 }); moon.shadow.bias = -.0012; moon.shadow.normalBias = .03;
const back = new T.DirectionalLight('#ffb070', 1.0); back.position.set(3, 5, -12);                 // warm rim from the lit street
const flash = new T.PointLight('#ffcf86', 0, 13, 1.6); const lampL = [0,1].map(() => { const p = new T.PointLight('#ffb866', 16, 11, 1.7); scene.add(p); return p; });
scene.add(hemi, moon, moon.target, back, flash);

function canvasTex(w, h, draw, srgb = true){ const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; return t; }
const soft = canvasTex(128, 128, (g, w) => { const q = g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2); q.addColorStop(0,'#fff'); q.addColorStop(.35,'rgba(255,255,255,.42)'); q.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0,0,w,w); });
const streak = canvasTex(64, 256, (g, w, h) => { const im = g.createImageData(w,h); for (let y=0;y<h;y++) for (let x=0;x<w;x++){ const u = Math.abs(x/w-.5)*2, v = y/h, a = Math.pow(1-u,1.7)*Math.sin(Math.PI*Math.pow(v,.6))*(.65+.35*Math.sin(y*.55+Math.sin(y*.13)*3)); im.data.set([255,255,255,clamp(a,0,1)*255],(y*w+x)*4); } g.putImageData(im,0,0); });
const splat = canvasTex(256, 256, (g, w) => { g.fillStyle = '#fff'; const b = (x,y,r) => { g.beginPath(); g.ellipse(x,y,r,r*rnd(.75,1.2),rnd(3),0,7); g.fill(); }; for (let i=0;i<13;i++){ const a = rnd(6.3), d = rnd(34); b(w/2+Math.cos(a)*d, w/2+Math.sin(a)*d, rnd(12,34)); } for (let i=0;i<46;i++){ const a = rnd(6.3), d = rnd(45,118); b(w/2+Math.cos(a)*d, w/2+Math.sin(a)*d, rnd(1.5,8)*(1.25-d/150)); } }, false);
const smoke = canvasTex(256, 256, (g, w) => { for (let i=0;i<46;i++){ const a = rnd(6.3), d = rnd(70), r = rnd(22,54), x = w/2+Math.cos(a)*d, y = w/2+Math.sin(a)*d, q = g.createRadialGradient(x,y,0,x,y,r); q.addColorStop(0,'rgba(255,255,255,.12)'); q.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0,0,w,w); } });

// night sky and a far skyline with the tower at the end of the street
const skyTex = canvasTex(1024, 1024, (g, w, h) => {
  const q = g.createLinearGradient(0,0,0,h); q.addColorStop(0,'#070a14'); q.addColorStop(.55,'#141c2b'); q.addColorStop(.86,'#2b3546'); q.addColorStop(1,'#3a3b45'); g.fillStyle = q; g.fillRect(0,0,w,h);
  const m = g.createRadialGradient(715,250,0,715,250,240); m.addColorStop(0,'rgba(214,226,240,.95)'); m.addColorStop(.12,'rgba(200,216,236,.85)'); m.addColorStop(.135,'rgba(150,176,210,.28)'); m.addColorStop(1,'rgba(90,120,160,0)'); g.fillStyle = m; g.fillRect(0,0,w,h);
  for (let i=0;i<150;i++){ const x = rnd(w), y = rnd(60,620), r = rnd(50,170), c = g.createRadialGradient(x,y,0,x,y,r); const k = rnd() < .5; c.addColorStop(0, k ? 'rgba(12,16,27,.22)' : 'rgba(66,82,108,.09)'); c.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle = c; g.setTransform(1,0,0,.38,0,y*.62); g.fillRect(0,-200,w,1600); } g.setTransform(1,0,0,1,0,0);
  const block = (x, ww, top, col, lit) => { g.fillStyle = col; g.fillRect(x, top, ww, h-top); for (let yy=top+14; yy<h; yy+=17) for (let xx=x+7; xx<x+ww-9; xx+=13) if (Math.random() < lit){ g.fillStyle = Math.random() < .8 ? `rgba(255,${180+rnd(40)|0},110,${rnd(.25,.8)})` : 'rgba(150,200,255,.5)'; g.fillRect(xx,yy,6,8); } };
  for (let i=0;i<20;i++) block(i*54-20, rnd(40,72), rnd(600,760), '#141b28', .07); for (let i=0;i<16;i++) block(i*68-20, rnd(48,80), rnd(690,820), '#0f1520', .11);
  block(405, 214, 452, '#111724', .3); g.fillStyle = '#0d121d'; g.fillRect(440,424,144,30); g.fillRect(508,330,6,96); g.fillStyle = '#ff4a3a'; g.beginPath(); g.arc(511,330,5,0,7); g.fill();
});
const sky = new T.Mesh(new T.PlaneGeometry(150, 110), new T.MeshBasicMaterial({ map: skyTex, fog: false, depthWrite: false })); sky.position.set(0, 27, -108); sky.renderOrder = -10; scene.add(sky);
const skyBack = sky.clone(); skyBack.material = sky.material.clone(); skyBack.material.color.set('#46505f'); skyBack.position.set(0, 27, 90); skyBack.rotation.y = Math.PI; scene.add(skyBack);

// image-based light: dark street, bright windows and neon, so wet surfaces have something to mirror
{ const e = new T.Scene(); e.background = new T.Color('#0c1220'); const add = (c,i,x,y,z,w,h) => { const m = new T.Mesh(new T.PlaneGeometry(w,h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x,y,z); m.lookAt(0,0,0); e.add(m); };
  add('#a8c4f0',7,-4,14,6,9,5); add('#ffb060',9,-9,4,-6,2,3); add('#ffb060',9,9,3,-9,2,3); add('#ff5a4a',7,8,5,-3,2.5,1.4); add('#6fe0c8',7,-8,6,-12,2.5,1.4); add('#34445e',2.2,0,3,-16,26,9); add('#ffc98a',2,0,5,16,14,3); add('#1a1512',1,0,-8,0,40,40);
  const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(e, .03).texture; scene.environmentIntensity = .62; }

// ── assets ─────────────────────────────────────────────────────────────────
const NATURAL = { walker:.60, runner:3.3, brute:.70, crawler:1.0 };              // walking speed of each clip, m/s
const NAMES = ['world','hero','walker','runner','brute','crawler','raincoat','oldman','nurse'], G = {}, P = {};
async function loadAll(){
  const loader = new GLTFLoader(); let done = 0;
  await Promise.all(NAMES.map(async n => { G[n] = await loader.loadAsync(`assets/${n}.glb`); done++; $('bar').style.width = (100*done/NAMES.length)+'%'; }));
  for (const o of [...G.world.scene.children]) P[o.name] = o;
  const an = Math.min(8, R.capabilities.getMaxAnisotropy()), seen = new Set();
  for (const n of NAMES) G[n].scene.traverse(o => { if (!o.isMesh) return; const m = o.material; o.frustumCulled = false; o.castShadow = n !== 'world'; o.receiveShadow = true; if (seen.has(m)) return; seen.add(m);
    for (const k of ['map','normalMap','roughnessMap','emissiveMap']) if (m[k]) m[k].anisotropy = an;
    if (n !== 'world'){ m.envMapIntensity = NATURAL[n] ? 1.7 : 1.1; if (NATURAL[n]) m.color.setScalar(1.35); if (m.emissiveMap) m.emissiveIntensity = 2.6; }
    if (m.name === 'windows') m.emissiveIntensity = .85; if (m.name === 'signs') m.emissiveIntensity = 2.1; if (m.name === 'asphalt'){ m.normalScale.set(.8,.8); m.color.set('#c8d2de'); } if (m.name === 'paving') m.color.set('#b9c2cc'); if (m.name === 'glassd'){ m.envMapIntensity = 1.6; } });
}

// ── street: everything that scrolls is instanced ───────────────────────────
const M4 = new T.Matrix4(), Q = new T.Quaternion(), UP = new T.Vector3(0,1,0), V1 = new T.Vector3(), V2 = new T.Vector3(1,1,1);
class Inst {                                                              // one prototype, many copies
  constructor(name, max, shadow){ this.items = []; this.meshes = []; P[name].updateMatrixWorld(true); const inv = new T.Matrix4().copy(P[name].matrixWorld).invert();
    P[name].traverse(o => { if (!o.isMesh) return; const g = o.geometry.clone(); g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld)); const m = new T.InstancedMesh(g, o.material, max); m.frustumCulled = false; m.receiveShadow = true; m.castShadow = !!shadow; m.count = 0; scene.add(m); this.meshes.push(m); }); }
  add(x, y, z, ry, s = 1){ const it = { x, y, z, ry, s }; this.items.push(it); return it; }
  flush(){ let n = 0; for (const it of this.items){ if (it.off) continue; Q.setFromAxisAngle(UP, it.ry); M4.compose(V1.set(it.x,it.y,it.z), Q, V2.setScalar(it.s)); for (const m of this.meshes) m.setMatrixAt(n, M4); n++; } V2.set(1,1,1); for (const m of this.meshes){ m.count = n; m.instanceMatrix.needsUpdate = true; } }
}
const inst = {}, scroll = [];                                             // scroll: {z, span, move(z)}
const glowMat = (map, color, o = 1) => new T.MeshBasicMaterial({ map, color, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, fog: true });
const flat = new T.PlaneGeometry(1,1); flat.rotateX(-Math.PI/2);
const SIGNC = { h_hotel:'#ff4a3a', h_bar:'#55e0c0', h_cafe:'#ffa040', h_apotek:'#50d870', h_kino:'#ff5aa0' };
const lamps = [];
function buildStreet(){
  inst.street = new Inst('street', 9); for (let i=0;i<8;i++){ const it = inst.street.add(0,0,NEAR-6-12*i,0); scroll.push({ it, span:96 }); }
  const H = ['h_hotel','h_bar','h_cafe','h_apotek','h_flats','h_kino']; H.forEach(h => inst[h] = new Inst(h, 6));
  const pitch = 9.35, rows = 9, order = [[0,2,4,1,3,5,0,2,1],[3,5,1,0,2,4,3,1,5]];
  [-1,1].forEach((s, si) => { for (let i=0;i<rows;i++){ const h = H[order[si][i]], z = NEAR-2-i*pitch-(si ? 3.5 : 0), it = inst[h].add(s*HOUSE_X, .13, z, s < 0 ? Math.PI/2 : -Math.PI/2), parts = []; 
    if (SIGNC[h]){ const m = new T.Mesh(flat, glowMat(streak, SIGNC[h], .34)); m.scale.set(1.5,1,8); m.renderOrder = 3; scene.add(m); const g = new T.Sprite(glowMat(soft, SIGNC[h], .33)); g.scale.set(5,4,1); scene.add(g); const dz = s < 0 ? -3.5 : 3.5; parts.push([m, s*3.0, .15, dz+1.4], [g, s*4.0, 5.5, dz]); }
    scroll.push({ it, span: pitch*rows, parts }); } });
  inst.lamp = new Inst('lamp', 10, false); for (let i=0;i<8;i++){ const s = i%2 ? 1 : -1, z = 20-i*10.5, it = inst.lamp.add(s*3.75,.13,z, s < 0 ? Math.PI/2 : -Math.PI/2), hx = s*2.6;
    const pool = new T.Mesh(flat, glowMat(soft,'#ffb45e',.30)); pool.scale.set(5.2,1,5.2); const st = new T.Mesh(flat, glowMat(streak,'#ffc070',.42)); st.scale.set(1.0,1,7.5); const hal = new T.Sprite(glowMat(soft,'#ffc67c',.75)); hal.scale.set(2.3,2.3,1); const cone = new T.Mesh(new T.ConeGeometry(1.9,4.1,20,1,true), coneMat); [pool,st,hal,cone].forEach(m => { m.renderOrder = 3; scene.add(m); });
    lamps.push(it); it.hx = hx; scroll.push({ it, span:84, parts: [[pool,hx,.16,0],[st,hx*.8,.17,2.2],[hal,hx,4.2,0],[cone,hx,2.15,0]] }); }
  const put = (n, list, span, sh) => { inst[n] = new Inst(n, list.length+2, sh); for (const [x,z,ry,s] of list) scroll.push({ it: inst[n].add(x, Math.abs(x) > 1.9 ? .13 : .002, z, ry, s||1), span }); };
  put('car_red', [[4.05,-27,.12],[-4.0,-61,3.3]], 92); put('car_blue', [[-4.05,-12,3.02],[4.0,-49,.2]], 92); put('bus', [[-3.95,-37,-.1]], 92); put('bin', [[4.3,-7,-1.57],[-4.35,-24,1.57],[4.3,-58,-1.57]], 92); put('hydrant', [[-3.45,-3,0],[3.45,-36,0],[-3.45,-53,2]], 92);
  put('bike', [[4.25,-17,.35],[-4.3,-47,2.8]], 92); put('barrier', [[-4.2,-68,1.2],[4.1,-40,-1.1],[-4.1,4,1.4]], 92); put('stop', [[4.35,-66,-1.57]], 92); put('manhole', [[-.9,-6,0],[1.1,-31,1],[-1.2,-55,2]], 92);
}
const coneMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying float h; varying vec3 n; varying vec3 e; void main(){ h = uv.y; vec4 p = modelViewMatrix*vec4(position,1.); n = normalMatrix*normal; e = -p.xyz; gl_Position = projectionMatrix*p; }', fragmentShader: 'varying float h; varying vec3 n; varying vec3 e; void main(){ float f = pow(abs(dot(normalize(n),normalize(e))),2.2); float d = smoothstep(55.,14.,length(e)); gl_FragColor = vec4(1.,.72,.4,.17*f*h*h*d); }' });
function moveStreet(dz){
  for (const s of scroll){ s.it.z += dz; if (s.it.z > NEAR) s.it.z -= s.span; if (s.parts) for (const [m,x,y,z] of s.parts) m.position.set(x, y, s.it.z+z); }
  for (const k in inst) inst[k].flush();
  const near = lamps.slice().sort((a,b) => Math.abs(a.z+4)-Math.abs(b.z+4)); lampL.forEach((p,i) => { p.position.set(near[i].hx, 3.9, near[i].z); p.intensity = 17*clamp(1.5-Math.abs(near[i].z+4)/14, 0, 1); });
  for (const o of ground) o.position.z += dz;
}
const ground = new Set();                                                 // loose things lying on the street

// ── actors ─────────────────────────────────────────────────────────────────
class Actor {
  constructor(name){ this.name = name; this.o = cloneSkinned(G[name].scene); this.o.traverse(m => { if (m.isMesh){ m.frustumCulled = false; m.castShadow = true; } if (m.isBone) (this.b ||= {})[m.name] = m; }); this.mx = new T.AnimationMixer(this.o); this.c = {}; for (const a of G[name].animations) this.c[a.name] = this.mx.clipAction(a); scene.add(this.o); }
  go(n, { fade = .12, once = false, rate = 1, from = 0 } = {}){ const a = this.c[n]; if (!a) return; if (this.cur === a && !once){ a.timeScale = rate; return a; } a.reset(); a.time = from; a.timeScale = rate; a.setLoop(once ? T.LoopOnce : T.LoopRepeat); a.clampWhenFinished = once; if (this.cur && this.cur !== a){ a.crossFadeFrom(this.cur, fade, false); } a.play(); this.cur = a; return a; }
  reset(){ this.mx.stopAllAction(); this.cur = null; this.o.visible = true; this.o.scale.setScalar(1); this.o.rotation.set(0,0,0); if (this.b?.head) this.b.head.scale.setScalar(1); }
}
const pool = {}, take = n => { const a = (pool[n] ||= []).pop() || new Actor(n); a.reset(); return a; }, give = a => { a.o.visible = false; a.mx.stopAllAction(); (pool[a.name] ||= []).push(a); };
let hero, bat, shotgun, rifle, flock = [], zs = new Map(), drops = new Map(), dying = [];
function buildCast(){
  hero = new Actor('hero'); hero.o.rotation.y = Math.PI; const hand = hero.b.handR;
  const arm = (n, roll) => { const g = new T.Group(), m = P[n].clone(); m.position.set(0,0,0); m.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.add(m); g.position.set(0,.075,0); g.rotation.y = roll; hand.add(g); return g; };
  bat = arm('bat', 0); shotgun = arm('shotgun', GUNROLL); rifle = arm('rifle', GUNROLL); bat.scale.setScalar(1.12); shotgun.scale.setScalar(1.12); rifle.scale.setScalar(1.12);
  flock = ['oldman','raincoat','nurse'].map((n,i) => { const a = new Actor(n); a.o.rotation.y = Math.PI; a.slot = [-1.05,.05,1.1][i]; a.z0 = [2.75,3.3,2.6][i]; a.state = 'ok'; return a; });
}
const GUNROLL = Math.PI;
function resetCast(){
  for (const v of zs.values()) give(v); zs.clear(); for (const d of dying) give(d); dying = []; for (const d of drops.values()) scene.remove(d.o); drops.clear(); for (const p of parts) p.life = 0; clearDecals();
  hero.reset(); hero.o.rotation.y = Math.PI; hero.o.position.set(0,0,.1); hero.go('walk'); hero.busy = 0; heroX = 0;
  flock.forEach((a,i) => { a.reset(); a.o.rotation.y = Math.PI; a.state = 'ok'; a.o.position.set(a.slot, 0, a.z0); a.go('walk', { from: i*.31 }); a.lag = 0; });
}
let heroX = 0, heroV = 0, swingAt = -9;

// ── blood, gore, sparks ────────────────────────────────────────────────────
const MAXB = low ? 260 : 420, bloodM = new T.InstancedMesh(new T.IcosahedronGeometry(1,0), new T.MeshStandardMaterial({ color: '#8c1016', roughness: .25, envMapIntensity: 1.4 }), MAXB), drops_ = []; bloodM.frustumCulled = false; scene.add(bloodM);
const DEC = low ? 48 : 80, decal = new T.InstancedMesh(flat, new T.MeshStandardMaterial({ color: '#5c070c', alphaMap: splat, transparent: true, roughness: .4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, envMapIntensity: 1.3 }), DEC), decs = []; decal.frustumCulled = false; decal.receiveShadow = true; decal.renderOrder = 2; scene.add(decal);
const ZERO = new T.Matrix4().makeScale(0,0,0);
function clearDecals(){ decs.length = 0; drops_.length = 0; for (let i=0;i<DEC;i++) decal.setMatrixAt(i, ZERO); decal.instanceMatrix.needsUpdate = true; }
const floorY = x => Math.abs(x) > 1.96 ? .135 : .008;
function stain(x, z, s){ decs.push({ x, z, s: s*rnd(.8,1.3), r: rnd(6.3), g: 0 }); if (decs.length > DEC) decs.shift(); }
function blood(x, y, z, n, pow, dir = [0,.5,-1], size = 1){ for (let i=0;i<n;i++){ const a = rnd(6.3), e = rnd(-.4,1), sp = pow*rnd(.25,1); drops_.push({ x: x+rnd(-.1,.1), y: y+rnd(-.12,.12), z: z+rnd(-.1,.1), vx: (Math.cos(a)*.8+dir[0]*1.2)*sp, vy: (e*.9+dir[1])*sp+.8, vz: (Math.sin(a)*.8+dir[2]*1.2)*sp, s: rnd(.012,.042)*size, l: 1.4 }); if (drops_.length > MAXB) drops_.shift(); } }
const parts = [];
function gib(name, x, y, z, vx, vy, vz){ let p = parts.find(q => q.life <= 0 && q.n === name); if (!p){ if (parts.length > 44) return; const o = P[name].clone(); o.traverse(m => { if (m.isMesh) m.castShadow = true; }); scene.add(o); p = { o, n: name }; parts.push(p); } p.o.visible = true; p.o.position.set(x,y,z); p.o.rotation.set(rnd(6),rnd(6),rnd(6)); Object.assign(p, { v: new T.Vector3(vx,vy,vz), w: new T.Vector3(rnd(-11,11),rnd(-8,8),rnd(-11,11)), life: 5, rest: false, hits: 0 }); }
const casings = []; function casing(){ let c = casings.find(q => q.life <= 0); if (!c){ if (casings.length > 14) return; c = { o: P.casing.clone() }; scene.add(c.o); casings.push(c); } c.o.visible = true; c.o.position.set(heroX+.22,1.3,-.35); c.v = new T.Vector3(rnd(1.2,2.2),rnd(1.6,2.6),rnd(.1,.8)); c.life = 1.6; }
const muzzle = new T.Sprite(glowMat(soft, '#ffd68a', 0)); muzzle.scale.set(1.7,1.7,1); scene.add(muzzle);
const tracer = new T.Mesh(new T.CylinderGeometry(.012,.012,1,5).rotateX(Math.PI/2), new T.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); scene.add(tracer);
const puffs = Array.from({ length: 10 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: smoke, color: '#9aa6b4', transparent: true, opacity: 0, depthWrite: false })); s.life = 0; scene.add(s); return s; });
function puff(x,y,z,s,l,o){ const p = puffs.reduce((a,b) => a.life < b.life ? a : b); p.position.set(x,y,z); p.s = s; p.life = p.max = l; p.o = o; p.material.rotation = rnd(6); }
function updateFX(dt){
  drops_.forEach((b,i) => { b.vy -= 13*dt; b.x += b.vx*dt; b.y += b.vy*dt; b.z += b.vz*dt; b.l -= dt; if (b.y < floorY(b.x)){ b.l = 0; if (Math.random() < .10) stain(b.x, b.z, .22+b.s*7); } });
  for (let i=drops_.length-1;i>=0;i--) if (drops_[i].l <= 0) drops_.splice(i,1);
  drops_.forEach((b,i) => { V1.set(b.vx,b.vy,b.vz); const sp = V1.length(); Q.setFromUnitVectors(UP, V1.normalize()); M4.compose(V1.set(b.x,b.y,b.z), Q, new T.Vector3(b.s, b.s*(1+sp*.28), b.s)); bloodM.setMatrixAt(i, M4); }); bloodM.count = drops_.length; bloodM.instanceMatrix.needsUpdate = true;
  decs.forEach((d,i) => { d.g = Math.min(1, d.g+dt*7); Q.setFromAxisAngle(UP, d.r); const s = d.s*(.5+.5*d.g); M4.compose(V1.set(d.x, floorY(d.x)+.004+i*.00025, d.z), Q, new T.Vector3(s,1,s)); decal.setMatrixAt(i, M4); }); decal.count = decs.length; decal.instanceMatrix.needsUpdate = true;
  for (const p of parts){ if (p.life <= 0){ p.o.visible = false; continue; } p.life -= dt; if (!p.rest){ p.v.y -= 12*dt; p.o.position.addScaledVector(p.v, dt); p.o.rotation.x += p.w.x*dt; p.o.rotation.y += p.w.y*dt; p.o.rotation.z += p.w.z*dt; const f = floorY(p.o.position.x)+.08; if (Math.random() < dt*20) blood(p.o.position.x,p.o.position.y,p.o.position.z,1,.6,[0,0,0]); if (p.o.position.y < f){ p.o.position.y = f; if (p.hits++ === 0){ stain(p.o.position.x,p.o.position.z,.7); A.play('thud', { vol:.18, rate:1.5 }); } p.v.multiplyScalar(.42); p.v.y = Math.abs(p.v.y)*.6; p.w.multiplyScalar(.45); if (p.v.length() < .5) p.rest = true; } } }
  for (const c of casings){ if (c.life <= 0){ c.o.visible = false; continue; } c.life -= dt; c.v.y -= 11*dt; c.o.position.addScaledVector(c.v, dt); c.o.rotation.x += 18*dt; c.o.rotation.z += 11*dt; if (c.o.position.y < .03){ c.o.position.y = .03; c.v.y = Math.abs(c.v.y)*.4; c.v.multiplyScalar(.6); } }
  if (mode === 'menu'){ flash.position.set(eye.x-.9, 2.3, eye.z+1.1); flash.intensity = 25; } else flash.intensity = damp(flash.intensity, 0, 17, dt); muzzle.material.opacity = damp(muzzle.material.opacity, 0, 20, dt); tracer.material.opacity = damp(tracer.material.opacity, 0, 22, dt);
  for (const p of puffs){ if (p.life > 0) p.life -= dt; const k = clamp(p.life/(p.max||1), 0, 1); p.material.opacity = p.o ? p.o*Math.sin(Math.PI*Math.sqrt(k)) : 0; p.position.y += dt*.5; p.scale.setScalar((p.s||1)*(1.9-k)); }
}

// ── rain and drifting mist (animated on the GPU) ───────────────────────────
const time = { value: 0 }, rainMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: time, o: { value: 1 } }, vertexShader: 'attribute vec4 s; uniform float t; varying float a; void main(){ float f = fract(s.y - t*s.w); vec3 p = vec3((s.x-.5)*17., f*11., -s.z*27.+8.); p += vec3(.035,.34,0.)*position.y*(.8+s.w); p.x += f*.9; vec4 m = viewMatrix*vec4(p,1.); m.x += position.x*.010*(1.+ -m.z*.055); a = (.12+.26*position.y)*smoothstep(30.,8.,-m.z)*smoothstep(1.2,3.,-m.z); gl_Position = projectionMatrix*m; }', fragmentShader: 'varying float a; uniform float o; void main(){ gl_FragColor = vec4(.72,.82,.95,a*o); }' });
{ const g = new T.InstancedBufferGeometry(), q = new T.PlaneGeometry(1,1); g.index = q.index; g.setAttribute('position', q.attributes.position); const n = low ? 520 : 900, s = new Float32Array(n*4); for (let i=0;i<n;i++) s.set([Math.random(),Math.random(),Math.random(),rnd(.9,1.35)], i*4); g.setAttribute('s', new T.InstancedBufferAttribute(s,4)); g.instanceCount = n; const m = new T.Mesh(g, rainMat); m.frustumCulled = false; m.renderOrder = 8; scene.add(m); }
const ringMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: time }, vertexShader: 'attribute vec4 s; uniform float t; varying vec2 u; varying float k; void main(){ float c = t*s.w + s.y*9.; k = fract(c); float j = floor(c); vec2 r = fract(sin(vec2(j*12.9+s.x*78.2, j*39.3+s.z*41.7))*43758.5); u = uv*2.-1.; vec3 p = vec3((r.x-.5)*9., 0., -r.y*17.+4.); p.y = abs(p.x) > 1.96 ? .15 : .02; p.xz += position.xy*(.05+.20*k); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: 'varying vec2 u; varying float k; void main(){ float r = length(u); float a = smoothstep(.6,.86,r)*smoothstep(1.,.88,r)*(1.-k)*.34; gl_FragColor = vec4(.62,.76,.92,a); }' });
{ const g = new T.InstancedBufferGeometry(), q = new T.PlaneGeometry(1,1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); const n = low ? 110 : 190, s = new Float32Array(n*4); for (let i=0;i<n;i++) s.set([Math.random(),Math.random(),Math.random(),rnd(1.6,2.8)], i*4); g.setAttribute('s', new T.InstancedBufferAttribute(s,4)); g.instanceCount = n; const m = new T.Mesh(g, ringMat); m.material.side = T.DoubleSide; m.frustumCulled = false; m.renderOrder = 4; scene.add(m); }
const mist = Array.from({ length: 7 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: smoke, color: '#8fa6c0', transparent: true, opacity: .20, depthWrite: false, fog: false })); s.scale.set(17,5.5,1); s.position.set(rnd(-6,6), 1.4, -15-i*5); s.renderOrder = 5; scene.add(s); return s; });

// lane markers and warnings
const ringG = new T.RingGeometry(.36,.45,28).rotateX(-Math.PI/2), warn = Array.from({ length: 5 }, (_, k) => { const m = new T.Mesh(ringG, new T.MeshBasicMaterial({ color: '#ff5a48', transparent: true, opacity: 0, depthWrite: false, fog: false })); m.position.set(laneX(k), floorY(laneX(k))+.02, .1); m.renderOrder = 6; scene.add(m); return m; });

// ── camera ─────────────────────────────────────────────────────────────────
let shake = 0, camX = 0, mode = 'menu', deadT = 0, menuT = 0; const look = new T.Vector3(0,1,0), eye = new T.Vector3(0,3,-5), look2 = new T.Vector3(), eye2 = new T.Vector3();
let fitD = 9, fitFov = 50;
function resize(){ const w = innerWidth, h = innerHeight, a = w/h; R.setPixelRatio(Math.min(devicePixelRatio||1, low ? 1.75 : 2)*quality); R.setSize(w, h, false); cam.aspect = a; fitFov = a < .8 ? 58 : 46; const half = 3.25, t = Math.tan(fitFov*Math.PI/360)*a; fitD = Math.max(half/t, 8.6); cam.updateProjectionMatrix(); }
let quality = 1; addEventListener('resize', resize);
function camera(dt){
  if (mode === 'menu'){ menuT += dt; const a = Math.sin(menuT*.16)*.42-.18, por = cam.aspect < .8, d = por ? 4.7 : 4.1; eye2.set(Math.sin(a)*d+(por ? 0 : -.9), 1.25+.12*Math.sin(menuT*.3), .1-Math.cos(a)*d); look2.set(por ? 0 : 1.15, por ? .52 : 1.12, .1); cam.fov = damp(cam.fov, por ? 44 : 36, 4, dt); }
  else { camX = damp(camX, heroX*.16, 5, dt); const wide = cam.aspect > 1, k = mode === 'over' ? clamp(deadT/2.2, 0, 1) : 0, e = k*k*(3-2*k); eye2.set(camX+heroX*.6*e, fitD*((wide ? .55 : .60)-.18*e), fitD*(.80-.22*e)); look2.set(camX*.7+heroX*.6*e, .3+.3*e, -(wide ? 4.6 : fitD*.17)*(1-e)); cam.fov = damp(cam.fov, fitFov, 6, dt); }
  const k = mode === 'menu' ? 3 : 4.5; if (snap){ eye.copy(eye2); look.copy(look2); cam.fov = mode === 'menu' ? cam.fov : fitFov; snap = false; } eye.x = damp(eye.x,eye2.x,k,dt); eye.y = damp(eye.y,eye2.y,k,dt); eye.z = damp(eye.z,eye2.z,k,dt); look.x = damp(look.x,look2.x,k,dt); look.y = damp(look.y,look2.y,k,dt); look.z = damp(look.z,look2.z,k,dt);
  shake = damp(shake, 0, 9, dt); cam.position.set(eye.x+rnd(-1,1)*shake*.05, eye.y+rnd(-1,1)*shake*.05, eye.z); cam.lookAt(look.x+rnd(-1,1)*shake*.02, look.y, look.z); cam.updateProjectionMatrix();
}
let snap = true;

// ── events from the rules ──────────────────────────────────────────────────
const say = (t, c = '') => { const n = document.createElement('div'); n.className = 'note '+c; n.textContent = t; $('notes').append(n); while ($('notes').children.length > 3) $('notes').firstChild.remove(); setTimeout(() => n.remove(), 1500); };
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const panOf = k => (k-2)*.35;
const on = {
  spawn(z){ const a = take(z.type); a.z = z; a.off = rnd(-.10,.10); a.fast = 1; a.o.position.set(laneX(z.kol)+a.off, 0, depthZ(z.d)); a.o.rotation.y = 0; a.go('walk', { from: rnd(.8) }); a.wz = a.o.position.z; zs.set(z.id, a); const v = { runner:'runner', brute:'brute' }[z.type] || 'moan'+(Math.random()*4|0); if (z.type === 'runner' || Math.random() < .55) A.play(v, { vol: z.type === 'walker' ? .22 : .38, pan: panOf(z.kol), delay: rnd(.4) }); },
  push(z){ const a = zs.get(z.id); if (a){ a.push = .26; a.go('hit', { once: true, fade: .04 }); a.stun = .42; } },
  hurt(z){ const a = zs.get(z.id); if (a){ a.go('hit', { once: true, fade: .04, rate: 1.6 }); a.stun = .22; const p = a.o.position; blood(p.x,1.3,p.z+.2,14,3,[0,.3,-.8]); A.play('hit1', { vol:.4 }); } },
  swing(z, perfect){ hero.go('swing', { once: true, fade: .03, from: .055 }); hero.busy = .37; swingAt = 0; const p = zs.get(z.id).o.position; A.play('swing', { vol:.5 }); A.play('hit'+(Math.random()*3|0), { vol: perfect ? 1 : .8, rate: z.type === 'brute' ? .8 : undefined, pan: panOf(z.kol) }); if (z.type === 'brute') A.play('thud', { vol:.6 }); shake = Math.max(shake, perfect ? 3.4 : 1.7); blood(p.x, z.type === 'crawler' ? .45 : 1.5, p.z+.2, perfect ? 34 : 18, 4, [-.9,.35,-.35]); if (perfect){ A.play('perfect', { vol:.55, rate:1 }); say('PERFECT STRIKE +2','gold'); buzz(25); } else buzz(14); },
  shotgun(z){ hero.go('fire', { once: true, fade: .03 }); hero.busy = .3; shoot(z, 1); A.play('shotgun', { vol:1 }); A.play('pump', { vol:.55, delay:.26 }); setTimeout(casing, 330); shake = 4.6; buzz([20,20,35]); if (z.type === 'brute' && z.hp > 1){ const p = zs.get(z.id).o.position; blood(p.x,1.3,p.z,30,4,[0,.3,-1]); } },
  rifle(z){ hero.go('fire', { once: true, fade: .02, rate: 2.2 }); hero.busy = .14; shoot(z, .55); A.play('rifle', { vol:.62 }); casing(); shake = Math.max(shake, 1.3); buzz(8); },
  kill(z, how, feast){ const a = zs.get(z.id); if (!a) return; zs.delete(z.id); const p = a.o.position, cr = z.type === 'crawler', y = cr ? .4 : z.type === 'brute' ? 1.5 : 1.25, side = how === 'bat' || how === 'perfect' ? -1 : 0; stain(p.x, p.z-.3, feast ? 2.2 : 1.5); if (how === 'shotgun') A.play('hit0', { vol:.7, rate:.8 });
    if (how === 'shotgun' || feast){                                      // blown apart
      const pw = how === 'shotgun' ? 1.35 : 1; ['g_head','g_arm','g_arm','g_leg','g_leg','g_chest'].forEach((n,i) => { if (cr && n === 'g_leg') return; gib(n, p.x+rnd(-.2,.2), y+[.45,.15,.1,-.6,-.6,0][i]*(cr ? .2 : 1), p.z, (rnd(-2.6,2.6)+side*2)*pw, rnd(2,5.2)*pw, rnd(-5.5,-1)*pw); }); blood(p.x,y,p.z,feast ? 95 : 70,6,[side*.6,.6,-.7],1.35); stain(p.x+rnd(-.5,.5),p.z-1,1.7); stain(p.x+rnd(-.5,.5),p.z-1.9,1.1); puffBlood(p.x,y,p.z); give(a); return; }
    a.go('die', { once: true, fade: .05, rate: how === 'rifle' ? 1.2 : 1.05 }); a.dead = 0; a.vx = side*rnd(1.2,2.2)*(z.type === 'brute' ? .4 : 1); a.vz = -rnd(1.4,2.4); a.spin = side*rnd(.6,1.5); dying.push(a);
    if (how === 'perfect' || (how === 'bat' && Math.random() < .3)){ a.b.head.scale.setScalar(.001); gib('g_head', p.x, cr ? .5 : y+.4, p.z, side*rnd(3,5), rnd(3,5), rnd(-3.5,-1)); a.spray = .7; }
    blood(p.x,y+.2,p.z,44,5,[side*.9,.5,-.5]); },
  gorefeast(){ const f = $('feast'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); A.play('thunder', { vol:.35, rate:1.5 }); },
  combo(n){ say(n+' KILLS · '+(n >= 20 ? 'FLOCK STANDS' : n >= 10 ? 'NO WAY THROUGH' : 'HOLDING'),'gold'); },
  lost(z){ const a = zs.get(z.id); zs.delete(z.id); const v = flock.filter(f => f.state === 'ok').sort((p,q) => Math.abs(p.o.position.x-laneX(z.kol))-Math.abs(q.o.position.x-laneX(z.kol)))[0];
    if (v){ v.state = 'taken'; v.t = 0; v.go('taken', { once: true, fade: .1 }); } if (a){ a.grab = v; a.dead = 0; dying.push(a); a.go(a.c.grab ? 'grab' : 'walk', { fade: .1 }); }
    A.play(Math.random() < .5 ? 'scream' : 'scream2', { vol:.95 }); A.play('hit2', { vol:.7, delay:.25 }); shake = 6; $('hurt').classList.remove('on'); void $('hurt').offsetWidth; $('hurt').classList.add('on'); buzz([80,40,120,40,80]);
    const s = $('scream'); s.innerHTML = L.S.liv === 0 ? '<b>THEY TOOK THE LAST</b><i>THE BUS IS QUIET</i>' : '<b>THEY TOOK ONE</b><i>A SCREAM FROM THE BACK</i>'; s.classList.remove('on'); void s.offsetWidth; s.classList.add('on');
    if (L.S.over) gameOver(); },
  drop(d){ const o = new T.Group(), m = P['p_'+d.type].clone(); m.position.set(0,0,0); m.traverse(x => { if (x.isMesh) x.castShadow = true; }); o.add(m); const c = { liv:'#ff5a5a', hagle:'#ffb45a', rifle:'#7af0dc' }[d.type], g = new T.Mesh(flat, glowMat(soft, c, .75)); g.scale.set(1.7,1,1.7); g.position.y = .02; g.renderOrder = 3; const b = new T.Sprite(glowMat(soft, c, .42)); b.scale.set(.7,3.4,1); b.position.y = 1.3; o.add(g, b); o.scale.setScalar(1.12); o.position.set(laneX(d.kol), floorY(laneX(d.kol)), depthZ(d.d)); scene.add(o); drops.set(d.id, { o, m, d }); },
  pickup(d, used){ const q = drops.get(d.id); if (q){ scene.remove(q.o); drops.delete(d.id); } if (!used) return;
    if (d.type === 'liv'){ A.play('heal', { rate:1 }); say('ONE CAME BACK','red'); const f = flock.find(f => f.state !== 'ok'); if (f){ f.reset(); f.o.rotation.y = Math.PI; f.state = 'ok'; f.o.position.set(f.slot*2.2, 0, 7.5); f.go('walk', { rate:2 }); } }
    else { A.play('pickup', { rate:1 }); A.play('pump', { vol:.7, delay:.1 }); say(d.type === 'rifle' ? 'AUTO RIFLE · '+L.S.rifleAmmo+' ROUNDS' : 'SHOTGUN · '+L.S.shells+' SHELLS', d.type === 'rifle' ? 'teal' : 'gold'); } buzz([10,15,10]); },
  dropgone(d){ const q = drops.get(d.id); if (q){ q.gone = 1; } },
  move(){ A.play('step'+(Math.random()*2|0), { vol:.6 }); },
  lightning(){ bolt = 1; A.play('thunder', { vol:.8, delay:.35, rate:1 }); }
};
let bolt = 0;
const puffBlood = (x,y,z) => { puff(x,y,z,1.3,.5,.5); puffs.find(p => p.life === .5).material.color.set('#a01820'); };
function shoot(z, k){ const p = zs.get(z.id).o.position, x = laneX(L.S.kol); heroX = x; flash.position.set(x+.1,1.6,-1.2); flash.intensity = 95*k; muzzle.position.set(x-.0,1.42,-1.15); muzzle.material.opacity = 1; muzzle.scale.setScalar(k > .8 ? 2.1 : 1.2); muzzle.material.rotation = rnd(6); if (k > .8){ const s = puffs.reduce((a,b) => a.life < b.life ? a : b); s.material.color.set('#9aa6b4'); puff(x,1.5,-1.4,.9,.9,.4); } const len = Math.max(.5, -1.1-p.z); tracer.position.set(x,1.38,-1.1-len/2); tracer.scale.set(1,1,len); tracer.material.opacity = k > .8 ? .5 : .95; }
L.onEvent((e, ...a) => on[e] && on[e](...a));

// ── frame ──────────────────────────────────────────────────────────────────
function actors(dt, S, playing){
  const target = S && mode !== 'menu' ? laneX(S.kol) : 0, px = heroX; heroX = damp(heroX, target, 26, dt); heroV = damp(heroV, (heroX-px)/Math.max(dt,.001), 14, dt); hero.o.position.x = heroX; hero.o.position.y = damp(hero.o.position.y, floorY(heroX)-.008, 22, dt);
  hero.o.rotation.set(0, Math.PI-clamp(heroV*.05,-.5,.5), 0); hero.o.rotation.z = clamp(heroV*.022,-.22,.22)*-1;
  const gun = S && mode !== 'menu' ? S.rifleAmmo > 0 ? 'rifle' : S.shells > 0 ? 'shotgun' : 'bat' : 'bat'; if (hero.busy > 0) hero.busy -= dt; else { hero.gun = gun; if (mode !== 'over') hero.go(gun === 'bat' ? 'walk' : 'gunwalk', { fade: .13, rate: mode === 'menu' ? .8 : S && S.intro > 0 ? 1 : 1.1 }); }
  bat.visible = hero.gun === 'bat' || !hero.gun; shotgun.visible = hero.gun === 'shotgun'; rifle.visible = hero.gun === 'rifle'; hero.mx.update(dt);
  const danger = S && S.z.some(z => z.d > .82 && z.kol !== S.kol);
  for (const f of flock){ if (f.state === 'ok'){ const w = mode === 'menu' ? f.slot*1.25 : f.slot+heroX*.22, wz = mode === 'menu' ? 1.35+(f.z0-2.6)*1.2 : f.z0; f.o.position.x = damp(f.o.position.x, w, 2.4, dt); f.o.position.z = damp(f.o.position.z, wz, 2.2, dt); f.go(danger ? 'scared' : 'walk', { fade: .22, rate: f.o.position.z > wz+.5 ? 2 : 1 }); } else f.t += dt; f.o.position.y = floorY(f.o.position.x)-.008; if (f.o.position.z > 11) f.o.visible = false; f.mx.update(dt); }
  for (const a of zs.values()){ const z = a.z; let tz = depthZ(z.d); if (a.push > 0){ a.push -= dt; a.o.position.z = damp(a.o.position.z, tz, 15, dt); } else a.o.position.z = tz; const x = laneX(z.kol)+a.off; a.o.position.x = x; a.o.position.y = floorY(x)-.008;
    if (a.stun > 0) a.stun -= dt; else if (playing){ const v = Math.max(.15, (tz-a.wz)/Math.max(dt,.001)-street); a.v = damp(a.v ?? v, v, 6, dt); a.go('walk', { rate: clamp(a.v/NATURAL[z.type]*.92, .55, 2.0) }); } a.wz = tz; a.o.rotation.y = clamp((heroX-x)*.10,-.35,.35)*clamp(z.d,0,1); if (playing) a.mx.update(dt); }
  for (let i=dying.length-1;i>=0;i--){ const a = dying[i]; a.dead += dt; const p = a.o.position; if (a.grab !== undefined){ const g = a.grab; if (g){ p.x = damp(p.x, g.o.position.x+.1, 7, dt); p.z = damp(p.z, g.o.position.z-.55, 7, dt); if (a.dead > .3 && a.dead < 2.4 && Math.random() < dt*26) blood(g.o.position.x,.6,g.o.position.z,3,2.6,[0,.6,0]); if (Math.random() < dt*2.5) stain(g.o.position.x+rnd(-.4,.4), g.o.position.z+rnd(-.4,.4), 1.2); } a.o.rotation.y = damp(a.o.rotation.y, 0, 5, dt); }
    else { const k = Math.exp(-a.dead*4.2); p.x += a.vx*k*dt; p.z += a.vz*k*dt; a.o.rotation.y += a.spin*k*dt; if (a.spray > 0){ a.spray -= dt; if (Math.random() < .8) blood(p.x,a.z.type === 'crawler' ? .4 : clamp(1.5-a.dead*2.2,.2,1.5),p.z-a.dead*.8,2,2.6,[0,1,0]); } }
    p.y = floorY(p.x)-.008; a.mx.update(dt); if (p.z > 11 || a.dead > 14){ a.grab = undefined; delete a.grab; a.stun = a.push = 0; a.v = undefined; dying.splice(i,1); give(a); } }
  for (const [id,q] of drops){ q.o.position.z = q.gone ? q.o.position.z+dt*2 : depthZ(q.d.d); q.m.rotation.y += dt*1.5; q.m.position.y = .12+.07*Math.sin(time.value*3+id); if (q.o.position.z > 9){ scene.remove(q.o); drops.delete(id); } }
}
let street = .8;
function moveLoose(dz){ for (const d of decs) d.z += dz; for (let i=decs.length-1;i>=0;i--) if (decs[i].z > 12) decs.splice(i,1); for (const a of dying) a.o.position.z += dz; for (const f of flock) if (f.state === 'taken') f.o.position.z += dz; for (const p of parts) if (p.life > 0) p.o.position.z += dz; for (const c of casings) if (c.life > 0) c.o.position.z += dz; }
let last = 0, dzAcc = 0, slow = 0, frames = 0, heatV = 0, rate = 1;
function frame(t){
  requestAnimationFrame(frame); if (document.hidden) return; const ms = Math.min(250, Math.max(0, t-(last||t))); last = t; tickAll(ms); R.render(scene, cam);
  frames++; if (frames > 40 && ms > 0){ slow = slow*.96+ms*.04; if (frames % 90 === 0 && slow > 27 && quality > .55){ quality *= .84; resize(); if (quality < .75 && R.shadowMap.autoUpdate) moon.shadow.mapSize.set(512,512), moon.shadow.map?.dispose(), moon.shadow.map = null; } }
}
function tickAll(ms){
  const S = L.S, playing = mode === 'play' && !S.paused && !S.over; let dt = Math.min(ms,100)/1000; dzAcc = 0;
  if (mode === 'pause') return;
  time.value += dt;
  if (playing){ L.tick(ms, f => { dzAcc += SCALE*Math.log(1+.034*.55*STREET)*f; }); if (S.hitStop > 0) dt *= .12; street = damp(street, SCALE*Math.log(1+.034*.55*STREET)/(S.interval/1000), 5, dt); }
  else if (mode === 'menu'){ dzAcc = .62*dt; } else if (mode === 'over'){ deadT += ms/1000; if (deadT > OVER_T && !shown) showMenu(true); }
  moveStreet(dzAcc); moveLoose(dzAcc); actors(dt, S, playing); updateFX(dt);
  bolt = damp(bolt, 0, 7, dt); const b = bolt*(.6+.4*Math.sin(time.value*70)); hemi.intensity = 1.15+b*5; moon.intensity = 2.3+b*5; sky.material.color.setScalar(1+b*1.6);
  mist.forEach((m,i) => { m.position.x += dt*(.18+.05*i)*(i%2 ? 1 : -1); if (Math.abs(m.position.x) > 9) m.position.x *= -.98; });
  warn.forEach((m,k) => { const z = playing && S.z.find(z => z.kol === k && !z.død && ((z.type === 'runner' && z.d > .05 && z.d < .86) || z.d > .99)); const u = z && z.d > .85; m.material.color.set(u ? '#ff4a40' : '#ffb35c'); m.material.opacity = damp(m.material.opacity, z ? (u ? .85 : .42)+.15*Math.sin(time.value*11) : 0, 12, dt); m.scale.setScalar(1+.08*Math.sin(time.value*9)); });
  camera(Math.min(ms,100)/1000); if (playing || mode === 'over') hud(S);
  if (playing){ const h = clamp(S.pressure*.75+S.storm*.16+Math.min(S.combo,25)/60+(S.goreUntil > S.elapsed ? .4 : 0)+(S.mode === 'C' ? .22 : S.mode === 'B' ? .08 : 0)-.12, 0, 1); heatV = damp(heatV, h, .9, dt); A.setHeat(heatV < .05 ? 0 : heatV); }
}

// ── HUD and menus ──────────────────────────────────────────────────────────
const KEY = 'flock-remastered-best-', mem = {}, best = m => { if (mem[m] === undefined){ let v = 0; try { v = parseInt(localStorage.getItem(KEY+m),10)||0; } catch (e) {} mem[m] = Math.max(0,v); } return mem[m]; }, setBest = (m,v) => { if (v <= best(m)) return false; mem[m] = v; try { localStorage.setItem(KEY+m,String(v)); } catch (e) {} return true; };
const shownH = {}; const put = (id, v) => { if (shownH[id] !== v){ shownH[id] = v; $(id).innerHTML = v; } };
function hud(S){
  put('score', String(S.score).padStart(3,'0')); put('meta', `GAME ${S.mode} · BEST ${best(S.mode)}`); put('clock', (S.elapsed/1000).toFixed(1)+'s');
  put('combo', S.combo ? `<b>${S.combo}</b> COMBO` : 'HOLD'); put('comboSub', S.combo >= 20 ? 'FLOCK STANDS' : S.combo >= 10 ? 'NO WAY THROUGH' : S.combo >= 5 ? 'HOLDING' : 'THE STREET'); $('comboBox').classList.toggle('hot', S.combo >= 5);
  put('lives', [0,1,2].map(i => `<svg viewBox="0 0 20 30" class="${i < S.liv ? '' : 'gone'}"><circle cx="10" cy="6.5" r="5"/><path d="M2 29V19a7 7 0 0 1 7-6h2a7 7 0 0 1 7 6v10z"/></svg>`).join(''));
  put('ammo', S.rifleAmmo > 0 ? `<span class="teal">AUTO ${S.rifleAmmo}</span>` : S.shells > 0 ? [0,1,2,3,4,5].map(i => `<i class="${i < S.shells ? 'on' : ''}"></i>`).join('') : '<span class="dim">BAT</span>');
  $('intro').classList.toggle('on', S.intro > 0 && mode === 'play'); const fare = S.z.some(z => z.kol === S.kol && z.d > .35 && !z.død); $('alarm').classList.toggle('lit', fare);
}
const OVER_T = 2.6; let shown = false, begun = 0;
const TXT = { A:'Distant moans.', B:'On the street.', C:'They reached the square.' };
function showMenu(result){
  const S = L.S; release.forEach(f => f()); shown = true;
  $('result').hidden = !result; if (result) $('result').innerHTML = `<h2>THE STREET BROKE</h2><p class="big">${S.score}<small>SCORE</small></p><p>HELD ${(S.elapsed/1000).toFixed(1)}s · BEST COMBO ${S.bestCombo} · PERFECT ${S.perfects}</p><p class="${S.rec ? 'rec' : 'dim'}">${S.rec ? 'NEW BEST' : 'BEST '+best(S.mode)}</p>`;
  $('title').hidden = !!result; $('resume').hidden = mode !== 'pause'; $('hint').hidden = mode === 'pause' || !!result;
  for (const b of document.querySelectorAll('[data-mode]')) b.querySelector('span').textContent = TXT[b.dataset.mode]+(best(b.dataset.mode) ? '  ·  BEST '+best(b.dataset.mode) : '');
  $('menu').classList.add('on'); $('menu').classList.toggle('dimmed', mode !== 'menu'); document.body.classList.remove('playing');
}
function hideMenu(){ $('menu').classList.remove('on'); document.body.classList.add('playing'); shown = false; if (document.activeElement) document.activeElement.blur(); }
function start(m){ A.unlock(); L.reset(m); resetCast(); mode = 'play'; begun = Date.now(); deadT = 0; heatV = 0; shake = 0; snap = true; for (const k in shownH) delete shownH[k]; $('notes').textContent = ''; ['scream','hurt','feast'].forEach(i => $(i).classList.remove('on')); hideMenu(); A.scene('game'); A.setHeat(0); last = 0; }
function pause(){ if (mode !== 'play' || L.S.over) return; mode = 'pause'; L.S.paused = true; showMenu(false); A.scene('pause'); }
function resume(){ if (mode !== 'pause') return; mode = 'play'; L.S.paused = false; hideMenu(); A.scene('game'); heatV = Math.min(heatV,.3); last = 0; }
function gameOver(){ mode = 'over'; deadT = 0; L.S.rec = setBest(L.S.mode, L.S.score); hero.busy = 9; hero.go('kneel', { once: true, fade: .25 }); A.scene('over'); }

const release = [];
function bindDir(id, d){ const el = $(id); let delay, rep; const stop = () => { el.classList.remove('ned'); clearTimeout(delay); clearInterval(rep); }; release.push(stop);
  el.addEventListener('pointerdown', e => { e.preventDefault(); stop(); try { el.setPointerCapture(e.pointerId); } catch (x) {} el.classList.add('ned'); A.unlock(); if (mode !== 'play') return; L.flytt(d); delay = setTimeout(() => rep = setInterval(() => L.flytt(d), 110), 260); }); for (const v of ['pointerup','pointercancel','lostpointercapture']) el.addEventListener(v, stop); }
bindDir('left',-1); bindDir('rightBtn',1);
canvas.addEventListener('pointerdown', e => { e.preventDefault(); if (mode === 'play') L.flytt(e.clientX < innerWidth/2 ? -1 : 1); });
const press = (el, fn) => { let at = -1e9; const go = e => { if (e.type === 'pointerup' && e.button) return; const n = performance.now(); if (n-at < 400) return; at = n; e.preventDefault(); A.unlock(); A.play('click', { vol:.6 }); fn(); }; el.addEventListener('click', go); };
for (const b of document.querySelectorAll('[data-mode]')) press(b, () => start(b.dataset.mode));
press($('resume'), resume); press($('btnMeny'), () => mode === 'play' ? pause() : mode === 'pause' ? resume() : 0); $('btnHjem').addEventListener('click', () => { location.href = '../../index.html'; });
addEventListener('pointerdown', () => { A.unlock(); if (mode === 'menu') A.scene('menu'); }, { capture: true });
addEventListener('keydown', e => { A.unlock(); if (mode === 'menu') A.scene('menu'); const k = e.key; if (k === 'Enter' && !e.repeat && shown && !(document.activeElement instanceof HTMLButtonElement)){ e.preventDefault(); return mode === 'pause' ? resume() : start(L.S?.mode || 'B'); } if (k === 'Escape' && !e.repeat){ e.preventDefault(); return mode === 'play' ? pause() : resume(); } if (mode === 'play' && ['ArrowLeft','ArrowRight','a','A','d','D'].includes(k)){ e.preventDefault(); L.flytt(['ArrowLeft','a','A'].includes(k) ? -1 : 1); } });
const suspend = () => { release.forEach(f => f()); pause(); }; addEventListener('blur', suspend); document.addEventListener('visibilitychange', () => { if (document.hidden) suspend(); last = 0; });

(async () => {
  try {
    resize(); A.load(); await loadAll(); buildStreet(); buildCast(); L.reset('B'); resetCast(); hero.gun = 'bat';
    for (const t of ['walker','walker','walker','runner','runner','brute','crawler','crawler']) (pool._ ||= []).push(take(t)); for (const a of pool._) give(a); delete pool._;      // warm the pools
    for (const n of ['g_head','g_arm','g_leg','g_chest']) gib(n,0,-9,30,0,0,0);
    moveStreet(0); mode = 'menu'; tickAll(16); for (const k in pool) for (const a of pool[k]) a.o.visible = true; R.compile(scene, cam); R.render(scene, cam); for (const k in pool) for (const a of pool[k]) a.o.visible = false; for (const p of parts) p.life = 0;
    $('loading').remove(); showMenu(false); requestAnimationFrame(frame);
    window.FLOCK = { L, start, pause, resume, get mode(){ return mode; }, step: tickAll, render: () => R.render(scene, cam), R, scene, cam, hero, flock, zs, A, arms: () => [bat, shotgun, rifle] };
  } catch (err){ console.error(err); $('loading').innerHTML = '<b>Could not start the game.</b><br><small>'+String(err && err.message || err)+'</small><br><a href="../flock/index.html">Play Flock 2.0 instead</a>'; }
})();
