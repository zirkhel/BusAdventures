// Destination-blind lettering: a 5x7 dot font drawn as amber lamps.
const F = {A:'7C1211127C','Å':'7028252870','Ø':'5E5149453D',B:'7F49494936',C:'3E41414122',D:'7F4141413E',E:'7F49494941',F:'7F09090901',G:'3E41415173',H:'7F0808087F',I:'00417F4100',J:'2040413F01',K:'7F08142241',L:'7F40404040',M:'7F021C027F',N:'7F0408107F',O:'3E4141413E',P:'7F09090906',Q:'3E4151215E',R:'7F09192946',S:'2649494932',T:'03017F0103',U:'3F4040403F',V:'1F2040201F',W:'3F4038403F',X:'6314081463',Y:'0304780403',Z:'6159494D43',0:'3E5149453E',1:'00427F4000',2:'7249494946',3:'2141494D33',4:'1814127F10',5:'2745454539',6:'3C4A494931',7:'4121110907',8:'3649494936',9:'464949291E','!':'00005F0000','.':'0060600000',':':'0000140000','-':'0808080808','+':'08083E0808','/':'2010080402',"'":'0008070300','?':'0201590906','&':'3649562050','%':'2313086462','·':'0000080000','>':'0041221408',',':'0080703000'};
export const width = t => t.length*6-1;
export function text(set, t, x, y, col){ t = String(t).toUpperCase(); for (const ch of t){ const g = F[ch]; if (g) for (let c=0;c<5;c++){ const b = parseInt(g.substr(c*2,2),16); for (let r=0;r<8;r++) if (b>>r&1) set(x+c, y+r, col); } x += 6; } }
/** paint(canvas, cols, rows, fn): fn receives set(x, y, colour). */
export function paint(cv, cols, rows, fn, off = 'rgba(255,190,90,.07)'){
  const dpr = Math.min(3, window.devicePixelRatio || 1), w = cv.clientWidth; if (!w) return;                       // hidden: measuring itself made it grow by the pixel ratio every frame
  const p = Math.max(1, Math.floor(w*dpr/cols)); if (cv.width !== p*cols || cv.height !== p*rows){ cv.width = p*cols; cv.height = p*rows; }
  const g = cv.getContext('2d'); g.clearRect(0,0,cv.width,cv.height); const s = Math.max(1, p*.80), o = (p-s)/2; g.fillStyle = off; for (let y=0;y<rows;y++) for (let x=0;x<cols;x++) g.fillRect(x*p+o, y*p+o, s, s);
  fn((x, y, c) => { if (x >= 0 && x < cols && y >= 0 && y < rows){ g.fillStyle = c || '#ffb52e'; g.fillRect(x*p+o, y*p+o, s, s); } });
}
