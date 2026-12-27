// The quiet moments: a resting pose, a look around and one habit for everybody. Packed by src/blender/idles.py.
import * as T from 'three';
export async function loadIdles(url){
  const b = await (await fetch(url)).arrayBuffer(), n = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), out = {}; let o = 4+n;
  for (const [name, dur, k] of h.clips){ const B = h.bones.length, q = new Int16Array(b.slice(o, o += k*B*8)), p = new Int16Array(b.slice(o, o += k*6)), t = Float32Array.from({ length:k }, (_,i) => dur*i/(k-1)), tr = h.bones.map((bn,j) => { const v = new Float32Array(k*4); for (let i=0;i<k;i++) for (let c=0;c<4;c++) v[i*4+c] = q[(i*B+j)*4+c]/32767; return new T.QuaternionKeyframeTrack(bn+'.quaternion', t, v); }); tr.push(new T.VectorKeyframeTrack('hips.position', t, Float32Array.from(p, v => v/16384))); const [who, clip] = name.split('|'); (out[who] ||= []).push(new T.AnimationClip(clip, dur, tr)); }
  return out;
}
