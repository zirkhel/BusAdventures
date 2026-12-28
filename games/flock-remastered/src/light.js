// Light after the fact: the picture is drawn in high range first, then glow, film curve and colour per place go on top.
// Also the wet road with signs and lamps mirrored in it, and the dark under everyone's feet.
import * as T from 'three';

// ── glow and colour ────────────────────────────────────────────────────────
// lift: colour in the dark, gain: colour in the light, sat, con(trast), glow
const GRADE = {
  terminus: { lift:[.012,-.006,.004], gain:[1.07,.98,.96], sat:1.10, con:1.12, glow:.66 },
  city:   { lift:[-.012,.000,.020], gain:[1.05,1.00,.95], sat:1.12, con:1.10, glow:.62 },
  tunnel: { lift:[.006,-.004,-.008], gain:[1.04,.99,.92], sat:1.06, con:1.08, glow:.55 },
  bridge: { lift:[-.012,.002,.016], gain:[.98,1.01,1.03], sat:1.00, con:1.08, glow:.45 },
  suburb: { lift:[.006,-.006,.014], gain:[1.04,.98,1.00], sat:1.08, con:1.08, glow:.45 },
  depot:  { lift:[.004,-.002,.004], gain:[1.05,1.00,.93], sat:1.06, con:1.06, glow:.45 },
  funfair:   { lift:[.010,-.008,.014], gain:[1.02,1.00,1.01], sat:1.10, con:1.10, glow:.62 },
  graveyard: { lift:[-.010,.004,.012], gain:[.97,1.03,1.00], sat:.96, con:1.10, glow:.55 },
  sunset: { lift:[.010,-.002,.006], gain:[1.08,.98,.90], sat:1.14, con:1.08, glow:.55 },
  base:   { lift:[.004,.000,-.004], gain:[1.03,1.00,.95], sat:1.04, con:1.04, glow:.35 },
};
const VS = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const pass = (fs, u) => new T.ShaderMaterial({ vertexShader:VS, fragmentShader:'varying vec2 v; '+fs, uniforms:u, depthTest:false, depthWrite:false });
export function makePost(R){
  const gl = R.getContext(), ok = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); if (!ok) return null;
  const O = { type:T.HalfFloatType, depthBuffer:false, magFilter:T.LinearFilter, minFilter:T.LinearFilter }, main = new T.WebGLRenderTarget(4, 4, { type:T.HalfFloatType, samples:4 }), N = 5, mips = Array.from({ length:N }, () => new T.WebGLRenderTarget(4, 4, O)), ups = Array.from({ length:N-1 }, () => new T.WebGLRenderTarget(4, 4, O));
  const tex = () => ({ value:null }), px = () => ({ value:new T.Vector2() });
  // only what is brighter than white, and nothing so bright that one spark fills the screen
  const bright = pass('uniform sampler2D a; uniform vec2 p; vec3 s(vec2 o){ return min(texture2D(a, v+o*p).rgb, vec3(7.)); } void main(){ vec3 c = (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c*smoothstep(.75, 1.9, l), 1.); }', { a:tex(), p:px() });
  const down = pass('uniform sampler2D a; uniform vec2 p; void main(){ vec3 c = texture2D(a, v).rgb*4.; c += texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb; gl_FragColor = vec4(c/8., 1.); }', { a:tex(), p:px() });
  const up = pass('uniform sampler2D a, b; uniform vec2 p; void main(){ vec3 c = texture2D(a, v+vec2(p.x*2.,0.)).rgb+texture2D(a, v-vec2(p.x*2.,0.)).rgb+texture2D(a, v+vec2(0.,p.y*2.)).rgb+texture2D(a, v-vec2(0.,p.y*2.)).rgb; c += 2.*(texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb); gl_FragColor = vec4(c/12.+texture2D(b, v).rgb, 1.); }', { a:tex(), b:tex(), p:px() });
  const last = pass(`uniform sampler2D a, b; uniform vec3 lift, gain; uniform float sat, con, glow, t; float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
    void main(){ gl_FragColor = vec4(texture2D(a, v).rgb+texture2D(b, v).rgb*glow*.22, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
    vec3 c = gl_FragColor.rgb; float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat); c = c*mix(vec3(1.), gain, smoothstep(.15,.8,l))+lift*(1.-smoothstep(0.,.55,l)); c = mix(c, c*c*(3.-2.*c), con-1.); c += (h(v*913.+fract(t)*7.)-.5)*.022*(1.-l*.6); gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }`, { a:tex(), b:tex(), lift:{ value:new T.Vector3() }, gain:{ value:new T.Vector3(1,1,1) }, sat:{ value:1 }, con:{ value:1 }, glow:{ value:.5 }, t:{ value:0 } });
  const quad = new T.Mesh(new T.PlaneGeometry(2,2), bright), S = new T.Scene(), C = new T.OrthographicCamera(-1,1,1,-1,0,1); quad.frustumCulled = false; S.add(quad); const draw = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(S, C); };
  let W = 0, H = 0; const V = new T.Vector2();
  return { place(n){ const g = GRADE[n] || GRADE.city, u = last.uniforms; u.lift.value.set(...g.lift); u.gain.value.set(...g.gain); u.sat.value = g.sat; u.con.value = g.con; u.glow.value = g.glow; },
    render(scene, cam, time){
      R.getDrawingBufferSize(V); if (V.x !== W || V.y !== H){ W = V.x; H = V.y; main.setSize(W, H); mips.forEach((m,i) => m.setSize(Math.max(2, W>>(i+1)), Math.max(2, H>>(i+1)))); ups.forEach((m,i) => m.setSize(Math.max(2, W>>(i+1)), Math.max(2, H>>(i+1)))); }
      R.setRenderTarget(main); R.render(scene, cam); const auto = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false;
      bright.uniforms.a.value = main.texture; bright.uniforms.p.value.set(1/W, 1/H); draw(bright, mips[0]);
      for (let i=1;i<N;i++){ down.uniforms.a.value = mips[i-1].texture; down.uniforms.p.value.set(1/mips[i-1].width, 1/mips[i-1].height); draw(down, mips[i]); }
      let from = mips[N-1]; for (let i=N-2;i>=0;i--){ up.uniforms.a.value = from.texture; up.uniforms.b.value = mips[i].texture; up.uniforms.p.value.set(.5/from.width, .5/from.height); draw(up, ups[i]); from = ups[i]; }
      last.uniforms.a.value = main.texture; last.uniforms.b.value = from.texture; last.uniforms.t.value = time; draw(last, null); R.shadowMap.autoUpdate = auto;
    } };
}

// ── the wet road ───────────────────────────────────────────────────────────
export const ROAD = { wet:{ value:0 }, rain:{ value:1 }, scroll:{ value:0 }, time:{ value:0 }, lp:{ value:Array.from({ length:10 }, () => new T.Vector4(0,-99,0,1)) }, lc:{ value:Array.from({ length:10 }, () => new T.Color(0,0,0)) } };
const NOISE = 'float rh(vec2 p){ p = fract(p*vec2(233.34, 851.73)); p += dot(p, p+23.45); return fract(p.x*p.y); } float rn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(rh(i), rh(i+vec2(1,0)), f.x), mix(rh(i+vec2(0,1)), rh(i+vec2(1,1)), f.x), f.y); }';
export function wetRoad(m, k = 1){                                             // k: how much of the water stays on it
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { rWet:ROAD.wet, rRain:ROAD.rain, rScroll:ROAD.scroll, rTime:ROAD.time, rLP:ROAD.lp, rLC:ROAD.lc });
    s.vertexShader = 'varying vec3 rW;\n'+s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec4 rw_ = vec4(transformed, 1.);\n #ifdef USE_INSTANCING\n rw_ = instanceMatrix*rw_;\n #endif\n rW = (modelMatrix*rw_).xyz;');
    s.fragmentShader = 'varying vec3 rW; uniform float rWet, rRain, rScroll, rTime; uniform vec4 rLP[10]; uniform vec3 rLC[10]; float rP, rF;\n'+NOISE+'\n'+s.fragmentShader
      .replace('#include <map_fragment>', `#include <map_fragment>
        vec2 rq = vec2(rW.x, rW.z-rScroll); float rb = rn(rq*.30+3.)*.52+rn(rq*.85)*.30+rn(rq*2.6)*.18;
        diffuseColor.rgb *= .74+.52*rn(rq*.09+9.)+.16*(rn(rq*3.7)-.5);                       // no two stretches of road alike
        rF = rWet*${k.toFixed(2)}; rP = smoothstep(.55, .70, rb)*rF; diffuseColor.rgb *= mix(1.-.34*rF, .38, rP);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor*(1.-.16*rF), .06, rP);')
      .replace('#include <normal_fragment_maps>', `vec3 rm = texture2D(normalMap, vNormalMapUv).xyz*2.-1.; rm.xy *= normalScale*(1.-.60*rF)*(1.-.97*rP);
        { vec2 g = rq*2.6, c = floor(g); float rt = rTime*1.1+rh(c)*7.; vec2 o = g-c-.5-(vec2(rh(c+floor(rt)), rh(c.yx+floor(rt)+4.))-.5)*.5; float d = length(o), f = fract(rt), w = sin((d-f*.5)*42.)*smoothstep(.07, 0., abs(d-f*.5))*(1.-f); rm.xy += rRain*rP*w*.06*o/max(d, .01); }   // rain rings
        vec3 rNw = normalize(vec3(rm.x, max(rm.z, .2), -rm.y)); normal = normalize((viewMatrix*vec4(rNw, 0.)).xyz);`)
      .replace('#include <opaque_fragment>', `if (rF > .01){ vec3 rV = normalize(rW-cameraPosition), rR = reflect(rV, normalize(mix(rNw, vec3(0.,1.,0.), .55))); rR.y = abs(rR.y); float rfr = .085+.90*pow(1.-clamp(-dot(rV, vec3(0.,1.,0.)), 0., 1.), 3.); vec3 rs = vec3(0.); float rr = mix(1.0, .30, rP);
          for (int i=0;i<10;i++){ vec3 d = rLP[i].xyz-rW; float t = dot(d, rR); if (t < 0.) continue; vec3 e = d-rR*t; float w = rLP[i].w*.5+t*.10*rr; float a = exp(-(e.x*e.x+e.z*e.z*.35)/(w*w)-e.y*e.y/(w*w*(3.+9.*rr))); rs += rLC[i]*a*(.45+.55*rP); }
          outgoingLight += rs*rfr*rF*mix(.55, 3.0, rP)+rP*vec3(.006,.008,.012)*(1.+5.*rfr); }
        #include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'road'+k; m.needsUpdate = true;
}
/** The ten nearest signs and lamps go into the road. */
export function mirror(glows){
  const near = glows.filter(g => g.z() < 5 && g.z() > -34).sort((a,b) => b.z()-a.z()).slice(0, 10);
  for (let i=0;i<10;i++){ const g = near[i]; if (!g){ ROAD.lp.value[i].set(0,-99,0,1); ROAD.lc.value[i].setRGB(0,0,0); continue; } ROAD.lp.value[i].set(g.x, g.y, g.z(), g.r); ROAD.lc.value[i].copy(g.c).multiplyScalar(g.k()); }
}

// ── the dark under their feet ──────────────────────────────────────────────
export function makeGround(scene, flat, tex, max = 110){
  const g = flat.clone(), a = new T.InstancedBufferAttribute(new Float32Array(max), 1); g.setAttribute('k', a);
  const m = new T.ShaderMaterial({ transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-6, uniforms:{ map:{ value:tex } }, vertexShader:'attribute float k; varying vec2 v; varying float q; void main(){ v = uv; q = k; gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position, 1.); }', fragmentShader:'varying vec2 v; varying float q; void main(){ float d = length(v-.5)*2.; gl_FragColor = vec4(0., 0., .004, q*pow(max(0., 1.-d), 1.5)); }' });
  const o = new T.InstancedMesh(g, m, max); o.frustumCulled = false; o.renderOrder = 1; o.count = 0; scene.add(o); const M = new T.Matrix4(); let n = 0;
  return { start(){ n = 0; }, add(x, y, z, sx, sz, k){ if (n >= max) return; M.makeScale(sx, 1, sz).setPosition(x, y+.012, z); o.setMatrixAt(n, M); a.array[n++] = k; }, end(){ o.count = n; o.instanceMatrix.needsUpdate = a.needsUpdate = true; } };
}
