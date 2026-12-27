// The look of the dead: one shader laid over the ordinary material. Cloth, skin and hair are dyed per zombie, wounds open where he is hit,
// the jaw works, wet skin catches the light. All of it lives in uniforms, so forty different zombies still share three textures and one program.
import * as T from 'three';
const lum = (...c) => c.reduce((a, h) => { const q = new T.Color(h); return a+(q.r*.2126+q.g*.7152+q.b*.0722)/c.length; }, 0);
// mean brightness of what is painted on each body, so a dye lands at the right depth: top, trousers, hair
const BASE = { walker:[lum('#4a7674','#375c5e'),lum('#2f3b48','#232c37'),lum('#3a3630','#23211d')], walker2:[lum('#b9b4a4','#94907f'),lum('#3b3a44','#2b2a33'),lum('#4a3426','#2e1f16')], walker3:[lum('#8f8d84','#6d6b64'),lum('#4a4e57','#363941'),lum('#5a5044','#3a332b')],
  runner:[lum('#b04a32','#883423'),lum('#3c4d66','#2b384c'),lum('#6b5436','#48371f')], runner2:[lum('#4f8f8a','#3a6d6a'),lum('#2c2f38','#1f2128'),lum('#7a5a34','#543c22')] };
const TOPS = ['#4a7674','#6e3a32','#5a6672','#7d6c3e','#46563c','#85878a','#583a55','#2f3a4c','#94612f','#a69a80','#3f6a86','#7a7a5a'], LEGS = ['#2f3b48','#4f4434','#2d2d31','#5f594a','#3d4c3e','#413650','#54606e'], HAIR = ['#3a3630','#1d1613','#6b5436','#8a8272','#5e2c1a','#a08a5c'],
  SKINS = [[1,1,1],[1.10,1.0,1.0],[.84,.95,1.12],[1.12,1.04,.78],[1.22,1.18,1.10],[.90,.76,.82],[.80,.88,.74],[1.02,.92,.80]];
export const dyed = m => !!BASE[m];
const VERT = `
uniform vec3 dHead; uniform float dK, dJaw, dGirth, dTime, dPh; uniform vec4 dW[3]; varying vec3 vB;`,
VMAIN = `
vB = position; {
  vec3 h = (position-dHead)/dK; float body = smoothstep(.92,1.05,position.y/dK)*(1.-smoothstep(1.22,1.44,position.y/dK))*(1.-smoothstep(.19,.25,abs(position.x)/dK)); transformed += objectNormal*dGirth*body*(.55+.45*objectNormal.z);
  float j = smoothstep(.030,-.004,h.y)*smoothstep(-.150,-.050,h.y)*smoothstep(.000,.065,h.z)*(1.-smoothstep(.07,.11,abs(h.x))); transformed += vec3(0.,-.016,-.002)*dK*dJaw*j;
  for (int i=0;i<3;i++) if (dW[i].w > 0.){ float d = length(position-dW[i].xyz)/dW[i].w; transformed -= objectNormal*dW[i].w*.42*(1.-smoothstep(.15,.95,d)); } }`,
FRAG = `
uniform vec3 dTop, dLegs, dHair, dSkin; uniform vec3 dL0; uniform float dDye, dWet, dTime, dPh; uniform vec4 dW[3]; varying vec3 vB; float dSk = 0., dWo = 0.;
float dh(vec3 p){ p = fract(p*.3183+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float dn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z); }`,
FMAIN = `
{ vec4 q = texture2D(roughnessMap, vRoughnessMapUv); float l = dot(diffuseColor.rgb, vec3(.2126,.7152,.0722));
#ifdef DYED
  float top = smoothstep(.70,.94,q.r)*dDye, leg = smoothstep(.45,.85,q.b)*dDye; dSk = 1.-smoothstep(.08,.18,q.r); float hr = smoothstep(.17,.24,q.r)*(1.-smoothstep(.31,.38,q.r))*dDye;
  diffuseColor.rgb = mix(diffuseColor.rgb, dTop*min(l/dL0.x,2.2)*1.35, top); diffuseColor.rgb = mix(diffuseColor.rgb, dLegs*min(l/dL0.y,2.2)*1.3, leg); diffuseColor.rgb = mix(diffuseColor.rgb, dHair*min(l/dL0.z,2.4), hr); diffuseColor.rgb *= mix(vec3(1.), dSkin, dSk*dDye);
#else
  vec3 c = diffuseColor.rgb; dSk = smoothstep(-.02,.05,c.g-c.b*.9)*smoothstep(.10,.22,l)*(1.-smoothstep(.03,.12,c.r-c.g));
#endif
  for (int i=0;i<3;i++) if (dW[i].w > 0.){ vec3 e = vB-dW[i].xyz; float d = length(e)/dW[i].w; if (d < 2.6){ float n = dn(vB*62.)*.62+dn(vB*140.)*.38; float hole = 1.-smoothstep(.52,.70,d+(n-.5)*.75), edge = 1.-smoothstep(.80,1.18,d+(n-.5)*.8);
    float run = (1.-smoothstep(.16,.55,abs(e.x)/dW[i].w+(dn(vec3(vB.x*95.,1.,3.))-.5)*.7))*smoothstep(0.,-.4,e.y/dW[i].w)*(1.-smoothstep(1.2,2.5,-e.y/dW[i].w+(n-.5)))*step(0.,e.z+dW[i].w);
    vec3 meat = mix(vec3(.055,.004,.006), vec3(.36,.035,.028), smoothstep(.30,.75,n)); meat = mix(meat, vec3(.50,.36,.20), smoothstep(.72,.80,n)*step(d,.42)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.10,.008,.010), max(edge*.92, run*.85)); diffuseColor.rgb = mix(diffuseColor.rgb, meat*(.45+.75*d), hole); dWo = max(dWo, max(hole, max(edge,run)*.8)); } } }`;
/** A copy of an ordinary zombie material with its own dye, wounds and jaw. */
export function makeDead(base, model, head){
  const m = base.clone(), dye = dyed(model), u = { dHead:{ value:head.clone() }, dK:{ value:1 }, dJaw:{ value:0 }, dGirth:{ value:0 }, dTime:{ value:0 }, dPh:{ value:0 }, dW:{ value:[0,1,2].map(() => new T.Vector4()) }, dTop:{ value:new T.Color() }, dLegs:{ value:new T.Color() }, dHair:{ value:new T.Color() }, dSkin:{ value:new T.Vector3(1,1,1) }, dL0:{ value:new T.Vector3(...(BASE[model] || [1,1,1])) }, dDye:{ value:0 }, dWet:{ value:1 } };
  u.dK.value = head.y/1.525; m.userData = {}; if (dye){ m.defines = { ...m.defines, DYED:1 }; m.metalness = 0; }
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>'+VERT).replace('#include <begin_vertex>', '#include <begin_vertex>'+VMAIN);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>'+FRAG).replace('#include <map_fragment>', '#include <map_fragment>'+FMAIN)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .34, dSk*dWet*.50); roughnessFactor = mix(roughnessFactor, .16, dWo);')
      .replace('#include <opaque_fragment>', 'float dRim = pow(1.-clamp(dot(normal, normalize(vViewPosition)),0.,1.), 3.); outgoingLight += diffuseColor.rgb*dRim*(.35+.40*dSk)*vec3(.62,.80,1.)*.55;\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'dead'+(dye ? 1 : 0); return { m, u };
}
const pick = (a, r) => a[Math.floor(r()*a.length)];
export const seeded = s => () => (s = (s*16807+11)%2147483647)/2147483647;
/** Who is he today? The same seed gives the same man, so the crowd from the film is the crowd in the street. */
export function person(u, r, dye){
  u.dDye.value = dye ? 1 : 0; u.dTop.value.set(pick(TOPS, r)); u.dLegs.value.set(pick(LEGS, r)); u.dHair.value.set(pick(HAIR, r)); u.dSkin.value.fromArray(pick(SKINS, r)); u.dGirth.value = dye ? (r()*r()*.050-.010) : 0; u.dPh.value = r()*6.28; u.dJaw.value = 0; for (const w of u.dW.value) w.set(0,0,0,0);
}
// Where a blow can land: points on the front of his own body, head to thigh, found once per model.
const FRONT = {}, front = (geo, name, g) => FRONT[name] ||= (() => { const p = geo.attributes.position, n = geo.attributes.normal, o = []; for (let i=0;i<p.count;i+=3){ const y = p.getY(i)/g, x = Math.abs(p.getX(i))/g; if (n.getZ(i) > .30 && y > .72 && y < 1.68 && x < (y > 1.5 ? .07 : .30) && p.getZ(i) > -.02) o.push([p.getX(i), p.getY(i), p.getZ(i)]); } return o; })();
export function wound(a, side = 0, k = 1, r = Math.random){
  const u = a.u, w = u.dW.value, g = u.dK.value, all = front(a.mesh.geometry, a.model, g); if (!all.length) return; const used = w.filter(q => q.w > 0); let t = w.find(q => q.w === 0) || w[Math.floor(r()*3)], s = null;
  for (let n=0;n<24;n++){ s = all[Math.floor(r()*all.length)]; if (s[1]/g > 1.5 ? r() < .55 : s[1]/g < .9 && r() < .5) continue; if (side && s[0]*side < 0 && r() < .8) continue; if (!used.some(q => Math.hypot(q.x-s[0], q.y-s[1]) < .13*g)) break; }
  t.set(...s, (s[1]/g > 1.5 ? .038 : .066)*g*k*(.85+r()*.4)); return t;
}

/** The living get a thin edge of street light, so they stand out from the asphalt, and a little blood under the skin where the light turns. */
export const FACE_LIGHT = { value:1 };                                 // turned up in the films, where they stand close to the camera
export function alive(m){ if (m.userData.alive) return; m.userData.alive = true; m.onBeforeCompile = s => { s.uniforms.aLift = FACE_LIGHT; s.fragmentShader = 'uniform float aLift;\n'+s.fragmentShader.replace('#include <opaque_fragment>', 'float aRim = pow(1.-clamp(dot(normal, normalize(vViewPosition)),0.,1.), 3.2); float aSk = smoothstep(.02,.12,diffuseColor.r-diffuseColor.b)*smoothstep(-.02,.05,diffuseColor.g-diffuseColor.b)*(1.-smoothstep(.55,.75,diffuseColor.r-diffuseColor.b)); outgoingLight += diffuseColor.rgb*aRim*vec3(.70,.84,1.)*.42+diffuseColor.rgb*vec3(.155,.085,.062)*aSk*aLift;\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'alive'; m.needsUpdate = true; }
