// The arms. Each is one skin over thirty joints, and the joints are laid along a curve that is worked out anew every frame.
import * as T from 'three';
const N = 30, SEG = 66, RAD = 14;
const thick = u => .40*Math.pow(1-u, .85)+.045;                                  // root to tip
function shape(){
  const P = [], No = [], U = [], I = [], SI = [], SW = [], K = [], skin = (z) => { const b = Math.min(N-2, Math.max(0, Math.floor(z))), f = Math.min(1, z-b); SI.push(b, b+1, 0, 0); SW.push(1-f, f, 0, 0); };
  for (let i=0;i<=SEG;i++){ const u = i/SEG, z = u*(N-1), r = thick(u)*(i === SEG ? .25 : 1); for (let j=0;j<=RAD;j++){ const a = j/RAD*Math.PI*2, c = Math.cos(a), s = Math.sin(a), flat = s < -.35 ? .80 : 1; P.push(c*r, s*r*flat, z); No.push(c, s, .05); U.push(j/RAD*1.5, u*9); K.push(0); skin(z); } }
  for (let i=0;i<SEG;i++) for (let j=0;j<RAD;j++){ const a = i*(RAD+1)+j, b = a+RAD+1; I.push(a, a+1, b, b, a+1, b+1); }
  const cups = 23, prof = [[1.05,.0,.6,.6],[1.12,.42,1,.2],[.98,.62,.3,1],[.62,.50,-.8,.6],[.30,.18,-.6,.8],[0,.10,0,1]], q = 9;   // two rows of cups along the underside, each with a rim and a hollow
  for (let n=0;n<cups;n++) for (const side of [-1,1]){ const u = .10+.86*Math.pow((n+(side > 0 ? .5 : 0))/cups, .92), z0 = u*(N-1), R = thick(u), r = R*.40, a = -Math.PI/2+side*.50, nx = Math.cos(a), ny = Math.sin(a), tx = -ny, ty = nx, ox = nx*R*.80, oy = ny*R*.72, base = P.length/3, zs = (N-1)/5.2;
    for (const [pr, h, sn, cn] of prof) for (let j=0;j<=q;j++){ const t = j/q*Math.PI*2, c = Math.cos(t), s = Math.sin(t); P.push(ox+tx*c*pr*r+nx*h*r, oy+ty*c*pr*r+ny*h*r, z0+s*pr*r*zs*.92); const l = Math.hypot(sn, cn); No.push((tx*c*sn+nx*cn)/l, (ty*c*sn+ny*cn)/l, s*sn/l); U.push(.25+c*.04, u*9+s*.04); K.push(pr < .7 ? u : -u); skin(z0+s*pr*r*zs*.92); }
    for (let k=0;k<prof.length-1;k++) for (let j=0;j<q;j++){ const a0 = base+k*(q+1)+j, b0 = a0+q+1; I.push(a0, b0, a0+1, b0, b0+1, a0+1); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P,3)); g.setAttribute('normal', new T.Float32BufferAttribute(No,3)); g.setAttribute('uv', new T.Float32BufferAttribute(U,2)); g.setAttribute('cup', new T.Float32BufferAttribute(K,1)); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(SI,4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(SW,4)); g.setIndex(I); return g;
}
const A = new T.Vector3(), B = new T.Vector3(), Cc = new T.Vector3(), D = new T.Vector3(), M = new T.Matrix4(), up0 = new T.Vector3();
let geo = null; const inv = Array.from({ length:N }, (_, i) => new T.Matrix4().makeTranslation(0,0,-i));
export class Arm {
  constructor(map, nrm, k){
    geo ||= shape(); this.k = k; this.u = { lvl:{ value:.1 }, front:{ value:0 }, hue:{ value:new T.Color('#ffae2e') }, beatA:{ value:0 } };
    const m = this.m = new T.MeshStandardMaterial({ map, normalMap:nrm, roughness:.40, metalness:0, normalScale:new T.Vector2(1.1,1.1) }); m.onBeforeCompile = s => { Object.assign(s.uniforms, this.u);
      s.vertexShader = 'attribute float cup; varying float vC;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vC = cup;');
      s.fragmentShader = 'varying float vC; uniform float lvl, front, beatA; uniform vec3 hue;\n'+s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n float rim = step(.001, -vC); float in_ = step(.001, vC); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.36,.27), rim*.85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20,.07,.07), in_*.8);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n float uu = abs(vC); float nr = 1.-min(1., abs(uu-front)/.30); totalEmissiveRadiance += hue*(in_*1.0+rim*.16)*lvl*(.22+1.6*nr)*(1.+beatA*.8);'); }; m.customProgramCacheKey = () => 'arm';
    this.bones = Array.from({ length:N }, () => new T.Bone()); const sk = this.sk = new T.Skeleton(this.bones, inv.map(x => x.clone())); const o = this.o = new T.SkinnedMesh(geo, m); o.bind(sk, new T.Matrix4()); o.frustumCulled = false; for (const b of this.bones) b.matrixWorldAutoUpdate = b.matrixAutoUpdate = false;
    this.p = Array.from({ length:N }, () => new T.Vector3()); this.tip = new T.Vector3(); this.big = 1; this.squash = 0;
  }
  /** c: control points root to tip (Vector3s). face: where the cups should point. */
  lay(c, t, wig, face){
    const n = c.length-1, p = this.p; for (let i=0;i<N;i++){ const s = i/(N-1)*n, k = Math.min(n-1, Math.floor(s)), f = s-k; const a = c[Math.max(0,k-1)], b = c[k], d = c[k+1], e = c[Math.min(n,k+2)], f2 = f*f, f3 = f2*f; const w = (q, r, x, y) => .5*(2*r+(x-q)*f+(2*q-5*r+4*x-y)*f2+(3*r-q-3*x+y)*f3); p[i].set(w(a.x,b.x,d.x,e.x), w(a.y,b.y,d.y,e.y), w(a.z,b.z,d.z,e.z)); const u = i/(N-1), am = wig*u*(1-.35*u); p[i].x += Math.sin(u*7-t*2.1+this.k*2.1)*am; p[i].y += Math.sin(u*6.1-t*1.7+this.k*3.7)*am*.8; p[i].z += Math.cos(u*5.3-t*1.9+this.k)*am*.7; }
    up0.set(0,1,0); A.subVectors(p[1], p[0]).normalize(); if (Math.abs(A.y) > .9) up0.set(1,0,0); B.crossVectors(up0, A).normalize(); up0.crossVectors(A, B);                 // a frame carried along the curve, so the skin never twists
    for (let i=0;i<N;i++){ const a = p[Math.max(0,i-1)], b = p[Math.min(N-1,i+1)]; A.subVectors(b, a); const len = A.length()/((i === 0 || i === N-1) ? 1 : 2); A.normalize(); up0.addScaledVector(A, -up0.dot(A)).normalize(); D.subVectors(p[i], face).addScaledVector(A, 0); D.addScaledVector(A, -D.dot(A)); const near = D.length(); if (near > .02) up0.lerp(D.multiplyScalar(1/near), .22*(i/(N-1))+.03).addScaledVector(A, -up0.dot(A)).normalize(); B.crossVectors(up0, A);
      const q = this.big*(1+this.squash*.10*Math.sin(i*.9-t*9)); M.makeBasis(Cc.copy(B).multiplyScalar(q), D.copy(up0).multiplyScalar(q), A.clone().multiplyScalar(len)).setPosition(p[i]); this.bones[i].matrixWorld.copy(M); }
    this.tip.copy(p[N-1]);
  }
}
