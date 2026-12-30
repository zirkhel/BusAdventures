// GOREFEAST, made of meat: the letters are thrown at the screen one by one, breathe, beat, hang together in sinews, run and burst.
// The word itself is grown in Blender (src/blender/gore.py: gorefeast.webp, and its veins in gorefeast_v.webp). Every other word is cut from the font below.
const IN = .055, HIT = .10, rnd = (a = 1, b) => b === undefined ? Math.random()*a : a+Math.random()*(b-a), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const FONT = 'Impact,"Haettenschweiler","Anton","Arial Black","Roboto Condensed",sans-serif';
const LOOK = {
  meat: { grad:['#ff5340','#d8141f','#8c0811','#5a040a'], edge:'#170103', dark:'60,0,6', lite:'255,150,120', wet:'255,232,220', drip:'#a90c15', drops:['#b80f19','#7a0910'] },
  gold: { grad:['#fff6c8','#ffc62a','#f2660c','#8e1c04'], edge:'#1c0500', dark:'120,30,0', lite:'255,246,190', wet:'255,255,240', drip:'#ff7a12', drops:['#ffb42a','#ff5a10'] },
};
let BURST = 1.15, END = 2.05, look = LOOK.meat, sets = {}, cv, g, letters = null, artW = 0, t = 9, jolt = 0, drops = [], chunks = [], landed = 0, onLand = () => {};
// what gore.py says: how wide each letter is against its height, and where it lies in its cell (320x440, five in a row, 300 tall, 20 above the middle)
const GROWN = 'GOREFEAST', WIDE = [.563,.74,.553,.48,.463,.48,.563,.537,.46]; let skin = null, veins = null, snap = [], calm = false;
export function setup(canvas, land){ cv = canvas; onLand = land; calm = matchMedia('(prefers-reduced-motion: reduce)').matches; for (const [f, put] of [['gorefeast', i => { skin = i; sets = {}; }], ['gorefeast_v', i => { veins = i; }]]){ const i = new Image(); i.onload = () => put(i); i.src = `assets/${f}.webp`; } }
/** A letter out of the picture, with a black rim so it stands out against anything. */
function grown(n, h){
  const k = h/300, W = Math.ceil(320*k), H = Math.ceil(440*k), cut = (img, c) => { const q = c.getContext('2d'), cw = img.naturalWidth/5, ch = img.naturalHeight/2; q.drawImage(img, n%5*cw, (n/5|0)*ch, cw, ch, 0, 0, W, H); return c; }, mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const a = cut(skin, mk()), s = mk(), z = s.getContext('2d'); z.drawImage(a,0,0); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#120002'; z.fillRect(0,0,W,H); const o = mk(), y = o.getContext('2d'), r = h*.026; for (let i=0;i<14;i++) y.drawImage(s, Math.cos(i*.449)*r, Math.sin(i*.449)*r+r*.4); y.drawImage(a,0,0);
  const d = z.getImageData(0,0,W,H).data, foot = []; for (let i=4;i<W-4;i+=2) for (let j=H-3;j>H*.45;j-=2) if (d[(j*W+i)*4+3] > 160){ foot.push([i,j]); break; }
  const drips = []; for (let i=0;i<5 && foot.length;i++){ const [x,q] = foot[Math.random()*foot.length|0]; drips.push({ x:x-W/2, y:q-H/2-h*.02, w:rnd(h*.016,h*.040), l:rnd(h*.18,h*.62), s:rnd(.05,.5) }); }
  return { c:o, v:veins ? cut(veins, mk()) : null, w:WIDE[n]*h, W, H, drips, eye:n === 1 };
}
export const alive = () => t < END, clock = () => t;

function meat(ch, h, k_){                                                        // one letter as a lump of flesh with torn edges
  const m = document.createElement('canvas').getContext('2d'); m.font = `900 ${h}px ${FONT}`; const w = Math.ceil(m.measureText(ch).width), P = Math.ceil(h*.2), W = w+P*2, H = Math.ceil(h*1.05)+P*2;
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }, a = mk(), x = a.getContext('2d', { willReadFrequently:true }); x.font = m.font; x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.fillText(ch, P, P+h*.9);
  const d = x.getImageData(0,0,W,H).data, on = (i, j) => i >= 0 && j >= 0 && i < W && j < H && d[(j*W+i)*4+3] > 120, edge = [], foot = [];
  for (let j=1;j<H-1;j+=2) for (let i=1;i<W-1;i+=2) if (on(i,j) && (!on(i-2,j) || !on(i+2,j) || !on(i,j-2) || !on(i,j+2))){ edge.push([i,j]); if (!on(i,j+3) && j > P+h*.5) foot.push([i,j]); }
  for (let k=0;k<54;k++){ const [i,j] = edge[Math.random()*edge.length|0]; x.globalCompositeOperation = Math.random() < .5 ? 'source-over' : 'destination-out'; x.beginPath(); x.ellipse(i, j, rnd(h*.008,h*.026), rnd(h*.008,h*.022), rnd(3), 0, 7); x.fill(); }
  x.globalCompositeOperation = 'source-atop'; const q = x.createLinearGradient(0,P,0,P+h); q.addColorStop(0,k_.grad[0]); q.addColorStop(.3,k_.grad[1]); q.addColorStop(.75,k_.grad[2]); q.addColorStop(1,k_.grad[3]); x.fillStyle = q; x.fillRect(0,0,W,H);
  for (let k=0;k<46;k++){ x.strokeStyle = k%3 ? `rgba(${k_.dark},${rnd(.18,.5)})` : `rgba(${k_.lite},${rnd(.12,.4)})`; x.lineWidth = rnd(h*.006,h*.022); const i = rnd(W), j = rnd(H), l = rnd(h*.12,h*.4); x.beginPath(); x.moveTo(i,j); x.quadraticCurveTo(i+rnd(-l,l)*.4, j+l*.5, i+rnd(-l,l)*.5, j+l); x.stroke(); }   // fibres
  for (let k=0;k<16;k++){ x.fillStyle = `rgba(${k_.wet},${rnd(.35,.9)})`; x.beginPath(); x.ellipse(rnd(W), P+rnd(h*.75), rnd(h*.01,h*.04), rnd(h*.006,h*.016), rnd(-.6,.1), 0, 7); x.fill(); }                                                                                     // wet light
  const o = mk(), y = o.getContext('2d'), s = mk(), z = s.getContext('2d'); z.drawImage(a,0,0); z.globalCompositeOperation = 'source-in'; z.fillStyle = k_.edge; z.fillRect(0,0,W,H); const r = h*.034; for (let k=0;k<14;k++) y.drawImage(s, Math.cos(k*.449)*r, Math.sin(k*.449)*r+r*.35); y.drawImage(a,0,0);
  const drips = []; for (let k=0;k<4 && foot.length;k++){ const [i,j] = foot[Math.random()*foot.length|0]; drips.push({ x:i-W/2, y:j-H/2-h*.02, w:rnd(h*.022,h*.05), l:rnd(h*.25,h*.95), s:rnd(.05,.4) }); }
  return { c:o, w, W, H, drips };
}
function build(word, kind){                                                 // lines are split by |, the first is the big one
  const W = cv.clientWidth, d = Math.min(2, window.devicePixelRatio || 1); if (artW !== W || cv.height !== Math.round(cv.clientHeight*d)){ sets = {}; cv.width = Math.round(W*d); cv.height = Math.round(cv.clientHeight*d); artW = W; g = cv.getContext('2d'); }
  const key = word+kind; if (sets[key]) return sets[key]; const span = Math.min(cv.width*.94, 620*d), m = document.createElement('canvas').getContext('2d'), out = []; m.font = `900 100px ${FONT}`; const rows = word.split('|'); let y = cv.height*(rows.length > 1 ? .30 : .40);
  rows.forEach((row, n) => { const h = Math.min(cv.height*(n ? .24 : .42), span/((word === GROWN && kind === 'meat' && skin ? WIDE.reduce((a,b) => a+b)*103 : [...row].reduce((a,c) => a+m.measureText(c).width, 0))*1.02)*100), set = [...row].map((c, i) => c === ' ' ? { gap:h*.26 } : word === GROWN && kind === 'meat' && skin ? grown(i, h) : meat(c, h, LOOK[kind])), tot = set.reduce((a,l) => a+(l.gap || l.w*1.02), 0); let x = (cv.width-tot)/2; if (n) y += out[0].h*.52+h*.62; for (const l of set){ if (l.gap){ x += l.gap; continue; } l.x = x+l.w*.51; l.y = y; l.h = h; x += l.w*1.02; out.push(l); } });
  return sets[key] = out;
}
/** Get a word ready while nothing is happening. */
export function warm(word = 'GOREFEAST', kind = 'meat'){ if (t < END || !cv.clientWidth) return; if (!sets[word+kind] || artW !== cv.clientWidth) build(word, kind); }
function spill(x, y, n, p){ const u = letters[0].h; for (let i=0;i<n;i++){ const a = rnd(6.3), v = rnd(.4,1)*p*u; drops.push({ x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v-u*1.2, r:rnd(u*.012,u*.05), l:rnd(.5,1.1) }); } if (drops.length > 260) drops.splice(0, drops.length-260); }
export function start(word = 'GOREFEAST', kind = 'meat', hold = 1.15){ if (!cv.clientWidth) return; t = END; letters = build(word, kind); for (const l of letters) for (const d of l.drips) d.off = 0; look = LOOK[kind]; BURST = Math.max(hold, letters.length*IN+.75); END = BURST+.9; t = 0; landed = 0; jolt = 0; drops = []; chunks = []; for (const l of letters){ l.a = rnd(-.10,.10); l.dy = rnd(-.07,.07)*l.h; l.from = rnd(-.9,.9); l.beat = rnd(6.3); } cv.style.visibility = 'visible'; snap = letters.slice(1).map(() => Array.from({ length:3 }, (_, i) => ({ a:rnd(-.34,.34), b:rnd(-.34,.34), w:rnd(.018,.050), till:rnd(.55,1.25)+i*.12, sag:rnd(.02,.13) }))); }
/** Another kill while the word is up: it takes the blow. */
export function bump(){ if (t > BURST) return; jolt = 1; const l = letters[Math.random()*letters.length|0]; spill(l.x, l.y, 18, 7); }
export function burst(){ if (t < BURST) t = BURST; }
function shatter(){
  for (const l of letters){ const nx = 3, ny = 4, w = l.W/nx, h = l.H/ny; for (let i=0;i<nx;i++) for (let j=0;j<ny;j++){ const dx = (i-1)*w, dy = (j-1.5)*h, k = rnd(3,9)*l.h; chunks.push({ c:l.c, sx:i*w, sy:j*h, w, h, x:l.x+dx, y:l.y+l.dy+dy, vx:dx*rnd(3,9)+rnd(-1,1)*k*.5, vy:dy*rnd(2,7)-rnd(.2,1)*k*.7, a:l.a, va:rnd(-14,14) }); } spill(l.x, l.y, 12, 10); }
}
export function tick(dt){
  if (t >= END || !letters) return; const was = t; t += dt; const u = letters[0].h; g.clearRect(0,0,cv.width,cv.height); if (t >= END){ cv.style.visibility = 'hidden'; return; } jolt = Math.max(0, jolt-dt*5);
  letters.forEach((l, i) => { if (landed <= i && t >= i*IN+HIT){ landed = i+1; spill(l.x, l.y, 16, 8); onLand(i); } });
  if (was < BURST && t >= BURST){ shatter(); onLand(-1); }
  const gone = clamp((t-BURST)/(END-BURST), 0, 1);
  if (t < BURST && look === LOOK.meat) sinews(u);
  if (t < BURST) letters.forEach((l, i) => {
    const q = (t-i*IN)/HIT; if (q <= 0) return; const fly = 1-clamp(q,0,1), age = Math.max(0, t-i*IN-HIT), sq = Math.exp(-age*13)*Math.cos(age*46)*.32, beat = pump(t-i*.018)*.085, k = 1+fly*fly*3.4+beat+jolt*.14, sh = (Math.exp(-age*9)+jolt)*u*.05;
    g.save(); g.globalAlpha = clamp(q*1.5,0,1); g.translate(l.x+l.from*u*2*fly+rnd(-1,1)*sh, l.y+l.dy+rnd(-1,1)*sh-fly*u*.8); g.rotate(l.a+l.from*fly*1.2+Math.sin(t*5+l.beat)*.030); g.scale(k*(1+sq), k*(1-sq));
    if (age > 0) for (const d of l.drips){ const n0 = clamp((age-d.s)*1.25,0,1)**1.4; let n = d.l*n0; if (n <= 0) continue; if (n0 >= 1 && !d.off){ d.off = 1; drops.push({ x:l.x+d.x, y:l.y+l.dy+d.y+n, vx:0, vy:u*.6, r:d.w*.9, l:1.2 }); } if (d.off) n *= .62+.10*Math.sin(t*7+d.x); g.fillStyle = look.edge; drip(d.x, d.y, d.w*1.5, n+d.w*.5); g.fillStyle = look.drip; drip(d.x, d.y, d.w, n); g.fillStyle = 'rgba(255,170,150,.7)'; g.fillRect(d.x-d.w*.35, d.y+n*.35, d.w*.22, n*.45); }
    if (l.eye) eyeball(l, age); body(l, age); g.restore(); });
  for (const c of chunks){ c.vy += 26*u*dt; c.x += c.vx*dt; c.y += c.vy*dt; c.a += c.va*dt; g.save(); g.globalAlpha = 1-gone*gone; g.translate(c.x, c.y); g.rotate(c.a); g.drawImage(c.c, c.sx, c.sy, c.w, c.h, -c.w/2, -c.h/2, c.w, c.h); g.restore(); }
  for (let i=drops.length-1;i>=0;i--){ const d = drops[i]; d.l -= dt; d.vy += 24*u*dt; d.x += d.vx*dt; d.y += d.vy*dt; if (d.l <= 0 || d.y > cv.height+20){ drops.splice(i,1); continue; } const v = Math.hypot(d.vx,d.vy), s = Math.min(3.2, 1+v/(u*9)); g.save(); g.translate(d.x,d.y); g.rotate(Math.atan2(d.vy,d.vx)); g.fillStyle = i%3 ? look.drops[0] : look.drops[1]; g.beginPath(); g.ellipse(0,0,d.r*s,d.r/Math.sqrt(s),0,0,7); g.fill(); g.restore(); }
}
const pump = s => { const q = ((s*1.35)%1+1)%1; return Math.exp(-(((q-.10)/.055)**2))+.62*Math.exp(-(((q-.30)/.065)**2)); };       // a heart: lub-dub, never three blinks a second
/** The letter in slices, each a little wider or further over than the last: it breathes, and it wobbles when it is hit. */
function body(l, age){
  const n = calm ? 1 : 14, h = l.H/n, amp = l.h*(.014+.05*Math.exp(-age*4)+.045*jolt), br = .030+.03*pump(t); for (let i=0;i<n;i++){ const y = (i+.5)/n, dx = calm ? 0 : Math.sin(t*6.5+y*5.2+l.beat)*amp+Math.sin(t*21+y*9)*amp*jolt*.6, k = calm ? 1 : 1+Math.sin(t*3.4+l.beat+y*4)*br; g.drawImage(l.c, 0, i*h, l.W, h+1, -l.W*k/2+dx, -l.H/2+i*h, l.W*k, h+1.6); if (l.v){ g.globalAlpha = clamp(.10+.75*pump(t-.05-y*.09),0,1); g.globalCompositeOperation = 'lighter'; g.drawImage(l.v, 0, i*h, l.W, h+.01, -l.W*k/2+dx, -l.H/2+i*h, l.W*k, h+.01); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; } }
}
/** Somebody is still in there. He opens after a moment, looks about, and flinches at every blow. */
function eyeball(l, age){
  const open = clamp((age-.28)*6,0,1)*(1-.95*Math.max(jolt, Math.exp(-((((t*.9+l.beat)%1.3-.6)/.035)**2)))), R = l.h*.170, y0 = -l.h*.066; g.fillStyle = '#1a0206'; g.beginPath(); g.ellipse(0,y0,R*1.05,R*1.55,0,0,7); g.fill(); if (open < .06) return;
  g.save(); g.beginPath(); g.ellipse(0,y0,R,R*1.25*open,0,0,7); g.clip(); const q = g.createRadialGradient(-R*.2,y0-R*.3,R*.1,0,y0,R*1.25); q.addColorStop(0,'#fffbe8'); q.addColorStop(.6,'#ead9ac'); q.addColorStop(1,'#a3473a'); g.fillStyle = q; g.fillRect(-R*2,y0-R*2,R*4,R*4);
  g.strokeStyle = 'rgba(170,20,20,.7)'; g.lineWidth = R*.05; for (let i=0;i<9;i++){ const a = i*.7+.2; g.beginPath(); g.moveTo(Math.cos(a)*R*1.2,y0+Math.sin(a)*R*1.2); g.quadraticCurveTo(Math.cos(a+.25)*R*.9,y0+Math.sin(a+.25)*R*.9,Math.cos(a)*R*.62,y0+Math.sin(a)*R*.62); g.stroke(); }
  const s = Math.floor(t*2.6), px = [0,-.42,.40,-.18,.34,.05][s%6]*R, py = y0+[0,.18,-.14,-.3,.2,.1][s%6]*R; g.fillStyle = '#7a8a1c'; g.beginPath(); g.arc(px,py,R*.44,0,7); g.fill(); g.strokeStyle = '#2c3206'; g.lineWidth = R*.08; g.stroke(); g.fillStyle = '#060402'; g.beginPath(); g.arc(px,py,R*(.17+.08*pump(t)),0,7); g.fill(); g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(px-R*.16,py-R*.18,R*.09,0,7); g.fill(); g.restore();
}
/** What holds them together: strings that stretch between neighbours, get thinner, and give. */
function sinews(u){
  for (let i=0;i<snap.length;i++){ const a = letters[i], b = letters[i+1], from = (i+1)*IN+HIT; if (t < from || a.y !== b.y) continue; for (const s of snap[i]){ const q = (t-from)/s.till, x0 = a.x+a.w*.22, x1 = b.x-b.w*.22, y0 = a.y+a.dy+s.a*u, y1 = b.y+b.dy+s.b*u, wob = Math.sin(t*13+i+s.a*9)*u*.02*(1+3*jolt); g.lineCap = 'round';
    for (const [c, k] of [['#170103',1.7],['#9c0f18',1],['rgba(255,150,135,.75)',.28]]){ g.strokeStyle = c; if (q < 1){ g.lineWidth = Math.max(1, u*s.w*(1-.72*q)*k); const my = (y0+y1)/2+u*s.sag*(1+q)+wob; g.beginPath(); g.moveTo(x0,y0); g.bezierCurveTo(x0+(x1-x0)*.35,my, x0+(x1-x0)*.65,my, x1,y1); g.stroke(); } else { const e = Math.min(1,(q-1)*5), l = 1-e*.55; g.lineWidth = Math.max(1, u*s.w*.42*k); for (const [x, y, d] of [[x0,y0,1],[x1,y1,-1]]){ const lx = x+d*(x1-x0)*.42*l; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(lx, y+u*.02, lx-d*u*.03*e, y+u*(.05+.16*e)+wob); g.stroke(); } } }
    if (q >= 1 && !s.gone){ s.gone = 1; spill((x0+x1)/2, (y0+y1)/2, 3, 2.4); } } }
}
function drip(x, y, w, n){ g.beginPath(); g.moveTo(x-w, y-w); g.quadraticCurveTo(x-w*.45, y+n*.5, x-w*.6, y+n); g.arc(x, y+n, w*.72, Math.PI, 0, true); g.quadraticCurveTo(x+w*.45, y+n*.5, x+w, y-w); g.fill(); }
