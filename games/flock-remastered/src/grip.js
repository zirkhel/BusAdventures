// Both hands on what the driver carries. The clips from Blender move his body and his right hand; this lays the arms on top, every frame:
// the club and the sign are held with two hands, and anything that shoots lies straight along the way he is looking.
import * as T from 'three';
const V = () => new T.Vector3(), A = V(), B = V(), C = V(), K = V(), E = V(), D = V(), P = V(), U = V(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), q3 = new T.Quaternion(), M = new T.Matrix4(), root = new T.Quaternion(), at = V();
const ARMS = ['hips','spine','chest','neck','head','uarmL','farmL','handL','uarmR','farmR','handR'], damp = (a, b, k, dt) => b+(a-b)*Math.exp(-k*dt), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
/** Turns a bone so that the direction `a` (in the world) becomes `b`. */
function turn(bone, a, b){ q1.setFromUnitVectors(U.copy(a).normalize(), P.copy(b).normalize()); bone.getWorldQuaternion(q2).premultiply(q1); face(bone, q2); }
function face(bone, q){ bone.parent.getWorldQuaternion(q3).invert(); bone.quaternion.copy(q3.multiply(q)); bone.updateWorldMatrix(false, true); }
function arm(b, S, to, pole){ const u = b['uarm'+S], f = b['farm'+S], h = b['hand'+S]; A.setFromMatrixPosition(u.matrixWorld); B.setFromMatrixPosition(f.matrixWorld); C.setFromMatrixPosition(h.matrixWorld);
  const l1 = A.distanceTo(B), l2 = B.distanceTo(C), L = clamp(D.copy(to).sub(A).length(), Math.abs(l1-l2)+.01, (l1+l2)*.998), x = (l1*l1-l2*l2+L*L)/(2*L), y = Math.sqrt(Math.max(l1*l1-x*x, 0)); D.normalize(); E.copy(A).addScaledVector(D, L); K.copy(pole).addScaledVector(D, -pole.dot(D)).normalize().multiplyScalar(y).add(A).addScaledVector(D, x);
  turn(u, B.sub(A), C.copy(K).sub(A)); C.setFromMatrixPosition(h.matrixWorld); turn(f, C.sub(K), B.copy(E).sub(K)); }
const size = (b, S) => { A.setFromMatrixPosition(b['uarm'+S].matrixWorld); B.setFromMatrixPosition(b['farm'+S].matrixWorld); C.setFromMatrixPosition(b['hand'+S].matrixWorld); return (A.distanceTo(B)+B.distanceTo(C))*.985; };
// In his own frame, written as in Blender: x to his left, y behind him, z up.
const own = (v, x, y, z) => v.set(x, z, -y).applyQuaternion(root), spot = (v, x, y, z) => own(v, x, y, z).add(at);
// where the right hand is and which way the club points, when he walks with it and when he stands easy; low is how far down the shaft the left hand sits
const CLUB = { bat:{ up:[-.15,-.37,1.19], d:[-.46,-.20,.86], rest:[-.13,-.36,1.02], dr:[-.66,-.34,.66], low:.118 }, sign:{ up:[-.17,-.36,1.14], d:[-.40,-.16,.90], rest:[-.15,-.36,1.02], dr:[-.46,-.22,.86], low:.20 } };
// r: right hand. l: how far up the barrel the left one takes hold, and how far under it. yaw: how much the chest is turned away behind the gun. tip: the muzzle.
const GUN = { shotgun:{ r:[-.35,-.30,1.25], l:.20, u:.05, yaw:-.80, tip:1.43, kick:1 }, rifle:{ r:[-.35,-.30,1.25], l:.20, u:.05, yaw:-.80, tip:1.38, kick:.45 }, xbow:{ r:[-.33,-.30,1.25], l:.20, u:.05, yaw:-.78, tip:.95, kick:.8 }, mini:{ r:[-.40,-.26,1.10], l:.16, u:-.07, yaw:-.85, tip:1.03, kick:0 }, flare:{ r:[-.25,-.44,1.36], l:-.02, u:.05, yaw:-.36, tip:.60, kick:1 }, tazer:{ r:[-.25,-.44,1.36], l:-.02, u:.05, yaw:-.36, tip:.60, kick:.5 } };
const SWING = new Set(['swing','back','smash']), EASY = new Set(['rest','look','habit','gunrest']), OFF = new Set(['kneel']);
export class Grip {
  constructor(a){ this.a = a; this.k = 1; this.easy = 0; this.sw = 0; this.yaw = 0; this.aim = 0; this.g = null; this.h = V(); this.d = V(); this.l = V(); this.q = new T.Quaternion(); this.pole = V(); a.pose = ARMS.map(n => [a.b[n], new T.Quaternion()]); }
  /** After the clips, before the picture. aim: how far to the side he is shooting. */
  lay(dt, gun, aim = 0){
    const a = this.a, b = a.b, n = a.cur?.getClip().name || '', club = CLUB[gun], G = GUN[gun], fast = this.g !== gun; this.g = gun; if (!club && !G) return;
    this.k = damp(this.k, OFF.has(n) ? 0 : 1, 12, dt); this.easy = damp(this.easy, EASY.has(n) ? 1 : 0, 7, dt); this.sw = SWING.has(n) ? 1 : damp(this.sw, 0, 13, dt); this.yaw = damp(this.yaw, G ? G.yaw*this.k : 0, fast ? 26 : 12, dt); this.aim = damp(this.aim, G ? aim : 0, 22, dt);
    if (Math.abs(this.yaw) > .01){ b.chest.rotateY(this.yaw); b.head.rotateY(-this.yaw); } if (Math.abs(this.aim) > .01){ b.hips.rotateY(-this.aim*.35); b.chest.rotateY(-this.aim*.65); }
    a.o.updateMatrixWorld(true); a.o.getWorldQuaternion(root); at.setFromMatrixPosition(a.o.matrixWorld); const k = this.k, { h, d, l, q, pole } = this, lift = (C.setFromMatrixPosition(b.chest.matrixWorld).y-at.y-this.tall(b))*.8; if (k < .01) return;
    C.setFromMatrixPosition(b.handR.matrixWorld); b.handR.getWorldQuaternion(q);
    if (club){
      const e = this.easy, s = (1-this.sw)*k, L = (u, v) => [0,1,2].map(i => u[i]+(v[i]-u[i])*e); spot(h, ...L(club.up, club.rest)); h.y += lift; h.lerpVectors(C.clone(), h, s); D.set(0,1,0).applyQuaternion(q); own(d, ...L(club.d, club.dr)).normalize(); d.lerpVectors(D.clone(), d, s).normalize(); q1.setFromUnitVectors(D.set(0,1,0).applyQuaternion(q), d); q.premultiply(q1);
      // what the left hand cannot reach, both hands come in to meet
      const far = size(b, 'L'); for (let i=0;i<2;i++){ l.copy(h).addScaledVector(d, -club.low); D.copy(l).sub(A); const m = D.length()-far; if (m > 0) h.addScaledVector(D.normalize(), -m*k); } l.copy(h).addScaledVector(d, -club.low);
      arm(b, 'R', h, own(pole, -1, .5, -1)); face(b.handR, q); this.left(l, d, k); return;
    }
    const t = a.cur?.time || 0, r = n === 'fire' ? G.kick*(t < .04 ? t/.04 : Math.max(0, 1-(t-.04)/.24)) : 0, e = this.easy; own(d, Math.sin(-this.aim), -Math.cos(this.aim), .16*r-.34*e).normalize(); spot(h, G.r[0]+.04*e, G.r[1]+.12*r, G.r[2]+.03*r-.08*e); h.y += lift;
    // hand: Y along the barrel, the sight on top
    own(U, 0, 0, 1); D.copy(U).addScaledVector(d, -U.dot(d)).normalize().negate(); E.crossVectors(d, D); M.makeBasis(E.clone(), d, D.clone()); q.slerp(q2.setFromRotationMatrix(M), k); h.lerpVectors(C.clone(), h, k); arm(b, 'R', h, own(pole, -1, .5, -.8)); face(b.handR, q); h.setFromMatrixPosition(b.handR.matrixWorld);
    l.copy(h).addScaledVector(d, G.l).addScaledVector(own(pole, .05, 0, -1), G.u); this.left(l, own(pole, -.75, -.9, .25).normalize().clone(), k);
  }
  /** Where the muzzle is, or will be as soon as he has it up. */
  mouth(gun, x, out){ const G = GUN[gun]; return G ? out.set(x-G.r[0], this.a.o.position.y+G.r[2]-.02, this.a.o.position.z+G.r[1]-G.tip) : out.set(x+.3, 1.5, -1); }
  left(l, d, k){ const b = this.a.b; C.setFromMatrixPosition(b.handL.matrixWorld); l.lerpVectors(C.clone(), l, k); arm(b, 'L', l, own(this.pole, 1, .3, -1)); D.set(0,1,0).applyQuaternion(b.handL.getWorldQuaternion(q2)); turn(b.handL, D, D.clone().lerp(d, k)); }
  tall(b){ return this.rest ??= (() => { const s = this.a.mesh.skeleton; return new T.Vector3().setFromMatrixPosition(s.boneInverses[s.bones.indexOf(b.chest)].clone().invert()).y; })(); }
}
