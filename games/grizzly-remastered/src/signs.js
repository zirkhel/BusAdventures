// What was drawn? A finger on a bus is not a ruler: a crooked line is a line and an egg is a circle. Knows nothing about wrestling.
const PI = Math.PI;
/** pts: [[x,y],...] in pixels, y downwards. unit: a comfortable stroke on this screen. → right | left | up | down | circle | wave | tap | '' */
export function read(pts, unit = 120){
  if (pts.length < 2) return 'tap'; let len = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i=0;i<pts.length;i++){ const [x,y] = pts[i]; if (i) len += Math.hypot(x-pts[i-1][0], y-pts[i-1][1]); x0 = Math.min(x0,x); x1 = Math.max(x1,x); y0 = Math.min(y0,y); y1 = Math.max(y1,y); }
  if (len < unit*.16) return 'tap'; const N = 28, p = [pts[0]]; { let step = len/N, left = step; for (let i=1;i<pts.length;i++){ let [ax,ay] = pts[i-1]; const [bx,by] = pts[i]; let d = Math.hypot(bx-ax, by-ay); while (d >= left && d > 0){ ax += (bx-ax)*left/d; ay += (by-ay)*left/d; p.push([ax,ay]); d = Math.hypot(bx-ax, by-ay); left = step; } left -= d; } }
  const q = p.map((_, i) => { const a = p[Math.max(0,i-1)], b = p[i], c = p[Math.min(p.length-1,i+1)]; return [(a[0]+b[0]*2+c[0])/4, (a[1]+b[1]*2+c[1])/4]; }), n = q.length; let turn = 0, all = 0; for (let i=2;i<n;i++){ let a = Math.atan2(q[i][1]-q[i-1][1], q[i][0]-q[i-1][0])-Math.atan2(q[i-1][1]-q[i-2][1], q[i-1][0]-q[i-2][0]); a = Math.atan2(Math.sin(a), Math.cos(a)); turn += a; all += Math.abs(a); }
  const w = x1-x0, h = y1-y0, dx = q[n-1][0]-q[0][0], dy = q[n-1][1]-q[0][1], net = Math.hypot(dx,dy), size = Math.max(w,h), thin = Math.min(w,h)/size;
  if (Math.abs(turn) > 1.36*PI && thin > .34 && Math.abs(turn) > all*.62) return 'circle'; if (net < .40*size && thin > .42 && Math.abs(turn) > PI && len > 2.0*size) return 'circle';
  // a wave: it goes one way, and changes its mind at least twice on the way
  { const flat = w >= h*.8, k = flat ? 1 : 0, amp = (flat ? h : w)*.24; let dir = 0, last = q[0][k], turns = 0; for (const s of q){ const d = s[k]-last; if (dir === 0){ if (Math.abs(d) > amp) { dir = Math.sign(d); last = s[k]; } } else if (d*dir > 0) last = s[k]; else if (Math.abs(d) > amp){ turns++; dir = -dir; last = s[k]; } } if (turns >= 2 && (flat ? h : w) > unit*.07 && thin > .09 && flat) return 'wave'; let back = 0, dd = 0, lx = q[0][0]; for (const s of q){ const d = s[0]-lx; if (!dd){ if (Math.abs(d) > w*.25){ dd = Math.sign(d); lx = s[0]; } } else if (d*dd > 0) lx = s[0]; else if (Math.abs(d) > w*.35){ back++; dd = -dd; lx = s[0]; } } if (back >= 2 && w > unit*.25) return 'wave'; }
  if (net < .55*len || net < unit*.16) return ''; const a = Math.atan2(-dy, dx)*180/PI, b = Math.abs(a); if (b <= 42) return 'right'; if (b >= 138) return 'left'; return a > 0 ? 'up' : 'down';
}
/** Is this already a line, before the finger has left the screen? */
export function early(pts, unit = 120){ const a = pts[0], b = pts[pts.length-1], net = Math.hypot(b[0]-a[0], b[1]-a[1]); if (net < unit*.62) return ''; let len = 0; for (let i=1;i<pts.length;i++) len += Math.hypot(pts[i][0]-pts[i-1][0], pts[i][1]-pts[i-1][1]); return net > len*.965 ? read(pts, unit) : ''; }
export const MOVE = { right:'deng', left:'deng', up:'toss', down:'block', wave:'flute', circle:'eclipse' };
