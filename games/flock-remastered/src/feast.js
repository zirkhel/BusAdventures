// GOREFEAST, made of meat: the letters are thrown at the screen one by one, throb, run and burst.
const IN = .055, HIT = .10, rnd = (a = 1, b) => b === undefined ? Math.random()*a : a+Math.random()*(b-a), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const FONT = 'Impact,"Haettenschweiler","Anton","Arial Black","Roboto Condensed",sans-serif';
const LOOK = {
  meat: { grad:['#ff5340','#d8141f','#8c0811','#5a040a'], edge:'#170103', dark:'60,0,6', lite:'255,150,120', wet:'255,232,220', drip:'#a90c15', drops:['#b80f19','#7a0910'] },
  gold: { grad:['#fff6c8','#ffc62a','#f2660c','#8e1c04'], edge:'#1c0500', dark:'120,30,0', lite:'255,246,190', wet:'255,255,240', drip:'#ff7a12', drops:['#ffb42a','#ff5a10'] },
};
let BURST = 1.15, END = 2.05, look = LOOK.meat, sets = {}, cv, g, letters = null, artW = 0, t = 9, jolt = 0, drops = [], chunks = [], landed = 0, onLand = () => {};
export function setup(canvas, land){ cv = canvas; onLand = land; }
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
  rows.forEach((row, n) => { const h = Math.min(cv.height*(n ? .24 : .42), span/([...row].reduce((a,c) => a+m.measureText(c).width, 0)*1.02)*100), set = [...row].map(c => c === ' ' ? { gap:h*.26 } : meat(c, h, LOOK[kind])), tot = set.reduce((a,l) => a+(l.gap || l.w*1.02), 0); let x = (cv.width-tot)/2; if (n) y += out[0].h*.52+h*.62; for (const l of set){ if (l.gap){ x += l.gap; continue; } l.x = x+l.w*.51; l.y = y; l.h = h; x += l.w*1.02; out.push(l); } });
  return sets[key] = out;
}
/** Get a word ready while nothing is happening. */
export function warm(word = 'GOREFEAST', kind = 'meat'){ if (t < END || !cv.clientWidth) return; if (!sets[word+kind] || artW !== cv.clientWidth) build(word, kind); }
function spill(x, y, n, p){ const u = letters[0].h; for (let i=0;i<n;i++){ const a = rnd(6.3), v = rnd(.4,1)*p*u; drops.push({ x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v-u*1.2, r:rnd(u*.012,u*.05), l:rnd(.5,1.1) }); } if (drops.length > 260) drops.splice(0, drops.length-260); }
export function start(word = 'GOREFEAST', kind = 'meat', hold = 1.15){ if (!cv.clientWidth) return; t = END; letters = build(word, kind); look = LOOK[kind]; BURST = Math.max(hold, letters.length*IN+.75); END = BURST+.9; t = 0; landed = 0; jolt = 0; drops = []; chunks = []; for (const l of letters){ l.a = rnd(-.10,.10); l.dy = rnd(-.07,.07)*l.h; l.from = rnd(-.9,.9); l.beat = rnd(6.3); } cv.style.visibility = 'visible'; }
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
  if (t < BURST) letters.forEach((l, i) => {
    const q = (t-i*IN)/HIT; if (q <= 0) return; const fly = 1-clamp(q,0,1), age = Math.max(0, t-i*IN-HIT), sq = Math.exp(-age*13)*Math.cos(age*46)*.32, beat = Math.max(0, Math.sin(t*15+i*.35))**6*.10, k = 1+fly*fly*3.4+beat+jolt*.14, sh = (Math.exp(-age*9)+jolt)*u*.05;
    g.save(); g.globalAlpha = clamp(q*1.5,0,1); g.translate(l.x+l.from*u*2*fly+rnd(-1,1)*sh, l.y+l.dy+rnd(-1,1)*sh-fly*u*.8); g.rotate(l.a+l.from*fly*1.2+Math.sin(t*9+l.beat)*.018); g.scale(k*(1+sq), k*(1-sq));
    if (age > 0) for (const d of l.drips){ const n = d.l*clamp((age-d.s)*1.25,0,1)**1.4; if (n <= 0) continue; g.fillStyle = look.edge; drip(d.x, d.y, d.w*1.5, n+d.w*.5); g.fillStyle = look.drip; drip(d.x, d.y, d.w, n); g.fillStyle = 'rgba(255,170,150,.7)'; g.fillRect(d.x-d.w*.35, d.y+n*.35, d.w*.22, n*.45); }
    g.drawImage(l.c, -l.W/2, -l.H/2); g.restore(); });
  for (const c of chunks){ c.vy += 26*u*dt; c.x += c.vx*dt; c.y += c.vy*dt; c.a += c.va*dt; g.save(); g.globalAlpha = 1-gone*gone; g.translate(c.x, c.y); g.rotate(c.a); g.drawImage(c.c, c.sx, c.sy, c.w, c.h, -c.w/2, -c.h/2, c.w, c.h); g.restore(); }
  for (let i=drops.length-1;i>=0;i--){ const d = drops[i]; d.l -= dt; d.vy += 24*u*dt; d.x += d.vx*dt; d.y += d.vy*dt; if (d.l <= 0 || d.y > cv.height+20){ drops.splice(i,1); continue; } const v = Math.hypot(d.vx,d.vy), s = Math.min(3.2, 1+v/(u*9)); g.save(); g.translate(d.x,d.y); g.rotate(Math.atan2(d.vy,d.vx)); g.fillStyle = i%3 ? look.drops[0] : look.drops[1]; g.beginPath(); g.ellipse(0,0,d.r*s,d.r/Math.sqrt(s),0,0,7); g.fill(); g.restore(); }
}
function drip(x, y, w, n){ g.beginPath(); g.moveTo(x-w, y-w); g.quadraticCurveTo(x-w*.45, y+n*.5, x-w*.6, y+n); g.arc(x, y+n, w*.72, Math.PI, 0, true); g.quadraticCurveTo(x+w*.45, y+n*.5, x+w, y-w); g.fill(); }
