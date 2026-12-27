// Loose bodies. When one dies the clip stops and fourteen points take over: hips, shoulders, neck, head, elbows, wrists, knees, ankles.
// Each keeps its distance to its neighbours, gravity and the blow do the rest, and the bones follow the points. Everything is measured from
// the actor's own spot, so the street can roll on underneath without anyone noticing.
import * as T from 'three';
const N = { hpL:0, hpR:1, shL:2, shR:3, nk:4, hd:5, elL:6, elR:7, wrL:8, wrR:9, knL:10, knR:11, anL:12, anR:13 }, FROM = ['thighL','thighR','uarmL','uarmR','neck','head','farmL','farmR','handL','handR','shinL','shinR','footL','footR'];
const RAD = [.12,.12,.11,.11,.10,.11,.055,.055,.045,.045,.075,.075,.06,.06], MASS = [.5,.5,.6,.6,.7,.9,1.3,1.3,1.6,1.6,1,1,1.3,1.3];   // inverse mass: hands and feet are light
const TORSO = [[0,1],[2,3],[0,2],[1,3],[0,3],[1,2],[4,2],[4,3],[4,0],[4,1]], LIMB = [[2,6],[6,8],[3,7],[7,9],[0,10],[10,12],[1,11],[11,13],[4,5]];
const V = T.Vector3, a1 = new V(), a2 = new V(), a3 = new V(), a4 = new V(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), M = new T.Matrix4();
const basis = (side, up, out) => { a1.copy(side).normalize(); a3.crossVectors(a1, up).normalize(); a2.crossVectors(a3, a1); return out.setFromRotationMatrix(M.makeBasis(a1, a2, a3)); };
export function makeRag(a, push){                                                 // push(point index, rest position) -> velocity
  const o = a.o, b = a.b; o.updateMatrixWorld(true); const O = o.position, s = o.scale.y, P = FROM.map(n => new V().setFromMatrixPosition(b[n].matrixWorld).sub(O)), up = new V(0, .17*s, 0).applyQuaternion(b.head.getWorldQuaternion(q1)); P[5].add(up);
  const r = { P, S:s, t:0, still:0, acc:0, off:0, C:[], W0:{}, d0:{}, f:new V(Math.sin(o.rotation.y), 0, Math.cos(o.rotation.y)) };
  const con = (i, j, k, min) => r.C.push([i, j, P[i].distanceTo(P[j])*(min || 1), k, !!min]); for (const [i,j] of TORSO) con(i, j, .95); for (const [i,j] of LIMB) con(i, j, 1); con(5, 2, .35, .86); con(5, 3, .35, .86); con(0, 12, .4, .42); con(1, 13, .4, .42); con(2, 8, .3, .35); con(3, 9, .3, .35); con(10, 11, .3, .5);
  r.bones = ['hips','spine','chest','neck','head','uarmL','farmL','handL','uarmR','farmR','handR','thighL','shinL','footL','thighR','shinR','footR'].filter(n => b[n]); for (const n of r.bones) r.W0[n] = b[n].getWorldQuaternion(new T.Quaternion());
  r.root = b.hips.parent; r.rq = r.root.getWorldQuaternion(new T.Quaternion()).invert(); r.inv = new T.Matrix4(); const C0 = P[0].clone().add(P[1]).multiplyScalar(.5), S0 = P[2].clone().add(P[3]).multiplyScalar(.5); r.h0 = new V().setFromMatrixPosition(b.hips.matrixWorld).sub(O).sub(C0);
  r.H0 = basis(new V().subVectors(P[0], P[1]), new V().subVectors(S0, C0), new T.Quaternion()).invert(); r.K0 = basis(new V().subVectors(P[2], P[3]), new V().subVectors(S0, C0), new T.Quaternion()).invert(); r.fl = r.f.clone().applyQuaternion(q1.copy(r.H0));
  const dir = (n, i, j) => { r.d0[n] = new V().subVectors(P[j], P[i]).normalize(); }; dir('uarmL',2,6); dir('farmL',6,8); dir('uarmR',3,7); dir('farmR',7,9); dir('thighL',0,10); dir('shinL',10,12); dir('thighR',1,11); dir('shinR',11,13); dir('neck',4,5);
  r.O = P.map((p, i) => p.clone().addScaledVector(push(i, p), -1/90)); a.rag = r; return r;
}
const STEP = 1/90;
function solve(r, ground, ox, oy, g){
  const { P, O, C, S } = r; for (let i=0;i<14;i++){ const p = P[i], q = O[i], k = .996; const x = p.x+(p.x-q.x)*k, y = p.y+(p.y-q.y)*k-g*STEP*STEP, z = p.z+(p.z-q.z)*k; q.copy(p); p.set(x,y,z); }
  const f = a4.copy(r.fl).applyQuaternion(basis(a1.clone().subVectors(P[0], P[1]), a2.clone().addVectors(P[2], P[3]).sub(P[0]).sub(P[1]), q1));
  for (let n=0;n<7;n++){
    for (const [i,j,l,k,min] of C){ const p = P[i], q = P[j], dx = q.x-p.x, dy = q.y-p.y, dz = q.z-p.z, d = Math.sqrt(dx*dx+dy*dy+dz*dz) || 1e-5; if (min && d > l) continue; const w = MASS[i]+MASS[j], m = (d-l)/d*k/w, u = m*MASS[i], v = m*MASS[j]; p.x += dx*u; p.y += dy*u; p.z += dz*u; q.x -= dx*v; q.y -= dy*v; q.z -= dz*v; }
    for (const [h,k,e,sg] of [[0,10,12,1],[1,11,13,1],[2,6,8,-1],[3,7,9,-1]]){ const p = P[k], m = ((p.x-(P[h].x+P[e].x)*.5)*f.x+(p.y-(P[h].y+P[e].y)*.5)*f.y+(p.z-(P[h].z+P[e].z)*.5)*f.z)*sg; if (m < 0){ const c = -m*sg*.35; p.x += f.x*c; p.y += f.y*c; p.z += f.z*c; } }   // knees bend one way, elbows the other
    for (let i=0;i<14;i++){ const p = P[i], y = ground(p.x+ox)-oy+RAD[i]*S; if (p.y < y){ p.y = y; const q = O[i]; q.x += (p.x-q.x)*.34; q.z += (p.z-q.z)*.34; if (q.y > y) q.y = Math.min(q.y, y+(q.y-y)*.25); } }
  }
}
export function stepRag(a, dt, ground, g = 13){
  const r = a.rag; if (r.off) return 0; r.t += dt; r.acc = Math.min(r.acc+dt, .07); let hit = 0; const v0 = r.P[4].y-r.O[4].y;
  while (r.acc >= STEP){ r.acc -= STEP; solve(r, ground, a.o.position.x, a.o.position.y, g); } const v1 = r.P[4].y-r.O[4].y; if (v0 < -.018 && v1 > v0*.4) hit = -v0/STEP;
  let m = 0; for (let i=0;i<14;i++) m = Math.max(m, r.P[i].distanceToSquared(r.O[i])); r.still = m < 4e-6 ? r.still+dt : 0; if (r.still > .35 || r.t > 4.5) r.off = 1; pose(a); return hit;
}
const W = {}; const wq = n => W[n] ||= new T.Quaternion(), dH = new T.Quaternion(), dK = new T.Quaternion(), dM = new T.Quaternion(), D = { uL:new T.Quaternion(), uR:new T.Quaternion(), tL:new T.Quaternion(), tR:new T.Quaternion(), l:new T.Quaternion() }, c = new V(), s = new V(), e = new V(), u = new V();
function pose(a){
  const r = a.rag, b = a.b, P = r.P; c.addVectors(P[0], P[1]).multiplyScalar(.5); s.addVectors(P[2], P[3]).multiplyScalar(.5); e.subVectors(s, c); basis(u.subVectors(P[0], P[1]), e, dH).multiply(r.H0); basis(u.subVectors(P[2], P[3]), e, dK).multiply(r.K0); dM.slerpQuaternions(dH, dK, .5);
  wq('hips').multiplyQuaternions(dH, r.W0.hips); wq('spine').multiplyQuaternions(dM, r.W0.spine); wq('chest').multiplyQuaternions(dK, r.W0.chest);
  const aim = (n, base, i, j, out) => { u.copy(r.d0[n]).applyQuaternion(base); e.subVectors(P[j], P[i]).normalize(); out.setFromUnitVectors(u, e).multiply(base); };
  aim('neck', dK, 4, 5, D.l); wq('neck').multiplyQuaternions(q2.slerpQuaternions(dK, D.l, .5), r.W0.neck); wq('head').multiplyQuaternions(D.l, r.W0.head);
  for (const x of ['L','R']){ const k = x === 'L' ? 0 : 1, U = D['u'+x], Th = D['t'+x]; aim('uarm'+x, dK, 2+k, 6+k, U); wq('uarm'+x).multiplyQuaternions(U, r.W0['uarm'+x]); aim('farm'+x, U, 6+k, 8+k, D.l); wq('farm'+x).multiplyQuaternions(D.l, r.W0['farm'+x]); wq('hand'+x).multiplyQuaternions(D.l, r.W0['hand'+x]);
    aim('thigh'+x, dH, k, 10+k, Th); wq('thigh'+x).multiplyQuaternions(Th, r.W0['thigh'+x]); aim('shin'+x, Th, 10+k, 12+k, D.l); wq('shin'+x).multiplyQuaternions(D.l, r.W0['shin'+x]); wq('foot'+x).multiplyQuaternions(D.l, r.W0['foot'+x]); }
  for (const n of r.bones){ const q = b[n], p = q.parent; if (n === 'hips') q.quaternion.multiplyQuaternions(r.rq, W.hips); else q.quaternion.copy(W[p.name] || W.chest).invert().multiply(W[n]); }
  a.o.updateMatrixWorld(); e.copy(r.h0).applyQuaternion(dH).add(c).add(a.o.position); b.hips.position.copy(r.root.worldToLocal(e)); 
}
