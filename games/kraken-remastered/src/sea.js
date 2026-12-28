// The water: what it does to everything seen through it, the surface with the night above, light from the lantern and the moon, and the picture after the fact.
import * as T from 'three';
export const DEPTH = -10.3;                                                    // the sea bed
// Every material in the scene goes through this instead of ordinary fog. fogNear is the clock, fogFar is how awake the deep is (0..1), fogColor a tint.
const WATER = `vec3 seaAt(float y){ vec3 c = mix(vec3(.0016,.006,.011), vec3(.0035,.026,.038), smoothstep(-13., -6., y)); return mix(c, vec3(.014,.102,.128), smoothstep(-7.5, .4, y)); }`;
export const WATERFN = WATER;
T.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying float vFD; varying vec3 vFW;\n#endif';
T.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFD = -mvPosition.z; vFW = (inverse(viewMatrix)*mvPosition).xyz;\n#endif';
T.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG\n varying float vFD; varying vec3 vFW; uniform vec3 fogColor; uniform float fogNear, fogFar;\n${WATER}
 float caust(vec2 p, float t){ p = mod(p*1.15, 6.28318)-250.; vec2 i = p; float c = 1.; for (int n=0;n<3;n++){ float q = t*(1.-(3.5/float(n+1))); i = p+vec2(cos(q-i.x)+sin(q+i.y), sin(q-i.y)+cos(q+i.x)); c += 1./length(vec2(p.x/(sin(i.x+q)/.005), p.y/(cos(i.y+q)/.005))); } c = 1.17-pow(max(c/3., 0.), 1.4); return min(pow(abs(c), 8.), 1.5); }\n#endif`;
T.ShaderChunk.fog_fragment = `#ifdef USE_FOG
 if (vFW.y < .55){ float k_ = smoothstep(.12, -.12, vFW.y); vec3 g_ = cross(dFdx(vFW), dFdy(vFW)); g_ /= max(length(g_), 1e-9); float up_ = clamp(abs(g_.y)*1.2+.15, 0., 1.)*step(-.2, g_.y+.6);
  float ca_ = caust(vFW.xz*.55+vFW.y*vec2(.16,.10), fogNear*.55)*smoothstep(-13., -.5, vFW.y);
  vec3 w_ = gl_FragColor.rgb*(1.+ca_*up_*2.2)*mix(vec3(1.), mix(vec3(.40,.62,.74), vec3(.74,.92,.98), smoothstep(-11., -1., vFW.y)), 1.);
  float f_ = 1.-exp(-pow(max(vFD-17.5, 0.)*.062, 1.35)); gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(w_, seaAt(vFW.y)*fogColor, f_), k_); }
#endif`;
const NOISE = 'float h1(vec2 p){ p = fract(p*vec2(233.34, 851.73)); p += dot(p, p+23.45); return fract(p.x*p.y); } float n1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }';
const WAVE = 'float wave(vec2 p, float t){ return .050*sin(p.x*1.7+t*1.25)+.034*sin(p.x*3.1-t*1.8+p.y*.8)+.030*sin(p.y*1.1+t*.9)+.012*sin(p.x*7.3+t*2.9); }';
export const waveAt = (x, t) => .050*Math.sin(x*1.7+t*1.25)+.034*Math.sin(x*3.1-t*1.8+.6)+.012*Math.sin(x*7.3+t*2.9);

export function makeSea(scene){
  const time = { value:0 }, dark = { value:0 }, tint = { value:new T.Color(1,1,1) }, all = [];
  const add = (g, m, o = 0) => { const q = new T.Mesh(g, m); q.renderOrder = o; q.frustumCulled = false; scene.add(q); all.push(q); return q; };
  // far water and, above the surface, the night
  const back = add(new T.PlaneGeometry(260, 150), new T.ShaderMaterial({ depthWrite:false, uniforms:{ time, tint, dark }, vertexShader:'varying vec3 w; varying vec3 r; void main(){ w = (modelMatrix*vec4(position,1.)).xyz; r = w-cameraPosition; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }',
    fragmentShader:`varying vec3 w, r; uniform float time, dark; uniform vec3 tint; ${WATER} ${NOISE}
    void main(){ float k = (-8.-cameraPosition.z)/r.z; float y = cameraPosition.y+r.y*k, x = cameraPosition.x+r.x*k; vec3 c = seaAt(y)*tint; float b = n1(vec2(x*.16+time*.02, y*.10-time*.015))*.6+n1(vec2(x*.4-time*.03, y*.22))*.4; c *= .72+.55*b;
      vec2 s = vec2(w.x, w.y); float edge = smoothstep(-1., 0., cameraPosition.y+r.y*(.75-cameraPosition.z)/r.z);
      vec3 n = mix(vec3(.030,.050,.092), vec3(.006,.011,.030), smoothstep(0., 34., w.y)); float cl = n1(vec2(w.x*.05+time*.012, w.y*.13))*.6+n1(vec2(w.x*.12+time*.02, w.y*.3))*.4; n += vec3(.040,.052,.075)*smoothstep(.45,.85,cl)*smoothstep(40.,4.,w.y);
      vec2 g = floor(w.xy*.9), gf = fract(w.xy*.9)-.5-.3*(vec2(h1(g+3.), h1(g+9.))-.5); float st = step(.90, h1(g))*smoothstep(.09,.02,length(gf))*(.6+.4*sin(time*2.+h1(g.yx)*40.))*2.2; n += st*.5*smoothstep(4.,16.,w.y)*(1.-smoothstep(.45,.7,cl));
      float m = length(w.xy-vec2(15.5,17.5)); n += vec3(1.5,1.42,1.18)*smoothstep(3.1,2.9,m)*(.72+.28*n1(w.xy*.9))+vec3(.20,.22,.24)*exp(-m*.16);
      gl_FragColor = vec4(mix(c, n, edge), 1.); }` }), -10); back.position.set(0,-4,-60);
  // the surface, seen from below
  const top = add(new T.PlaneGeometry(120, 58, 90, 40).rotateX(-Math.PI/2).translate(0,0,-28.25), new T.ShaderMaterial({ side:T.DoubleSide, uniforms:{ time, tint }, vertexShader:`varying vec3 w; uniform float time; ${WAVE} void main(){ w = position; w.y += wave(w.xz, time); gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader:`varying vec3 w; uniform float time; uniform vec3 tint; ${WATER} ${NOISE} void main(){ vec2 p = w.xz; float a = n1(p*vec2(1.1,.8)+time*.32)+.5*n1(p*vec2(2.7,1.9)-time*.45)+.25*n1(p*5.3+time*.7); float d = length(w-cameraPosition); float s = pow(smoothstep(.62,1.42,a), 2.2);
      vec3 c = mix(vec3(.012,.086,.108), vec3(.10,.42,.45), s); float moon = exp(-pow(abs(w.x-4.-w.z*-.14)/5.,2.)); c += vec3(.35,.62,.60)*s*moon*1.3; c += vec3(1.1,.55,.20)*exp(-length(p-vec2(-3.3,.2))*.75)*(.25+s*1.6); float f = 1.-exp(-pow(max(d-15.,0.)*.055,1.25)); gl_FragColor = vec4(mix(c, seaAt(-.2)*tint, f), 1.); }` }));
  // where the water is cut open towards us
  add(new T.PlaneGeometry(60, 1, 160, 1).translate(0,0,.76), new T.ShaderMaterial({ transparent:true, depthWrite:false, uniforms:{ time }, vertexShader:`varying float v; varying float x; uniform float time; ${WAVE} void main(){ v = position.y+.5; x = position.x; float y = wave(vec2(position.x,.75), time); gl_Position = projectionMatrix*viewMatrix*vec4(position.x, y+(v-.82)*.42, .76, 1.); }`,
    fragmentShader:`varying float v, x; uniform float time; ${NOISE} void main(){ float l = smoothstep(.10,.0,abs(v-.82)); float b = smoothstep(0.,.82,v)*step(v,.82); float n = n1(vec2(x*3.+time*.5, time*.6)); gl_FragColor = vec4(mix(vec3(.10,.42,.46), vec3(.75,1.05,1.02), l), l*(.55+.45*n)+b*b*.34); }` }), 6);
  // light falling through it
  const rays = add((() => { const g = [], n = 9, P = [], U = [], K = []; for (let i=0;i<n;i++){ const x = -7+i*1.75+Math.sin(i*7.1)*.7, w = .5+.5*Math.abs(Math.sin(i*3.3)), z = -5.5+4.5*Math.abs(Math.sin(i*5.7)), dx = -2.4-.5*Math.sin(i); for (const [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){ P.push(x+(a-.5)*w*(1+b*1.5)+dx*b, .02-b*9.5, z); U.push(a,b); K.push(i); } } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P,3)); q.setAttribute('uv', new T.Float32BufferAttribute(U,2)); q.setAttribute('k', new T.Float32BufferAttribute(K,1)); return q; })(),
    new T.ShaderMaterial({ transparent:true, depthWrite:false, blending:T.AdditiveBlending, side:T.DoubleSide, uniforms:{ time, dark }, vertexShader:'attribute float k; varying vec2 u; varying float q; void main(){ u = uv; q = k; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader:`varying vec2 u; varying float q; uniform float time, dark; ${NOISE} void main(){ float s = smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x); float a = n1(vec2(u.x*5.+q*9., time*.35+q))*.7+.3*n1(vec2(u.x*13., time*.6)); gl_FragColor = vec4(vec3(.10,.38,.42)*s*a*pow(max(1.-u.y,0.),1.5)*(.55+.45*sin(time*.4+q*2.))*.50*(1.-.6*dark), 1.); }` }), 5);
  return { time, dark, tint, top, back, rays, update(t, d){ time.value = t; dark.value = d; scene.fog.near = t; scene.fog.far = d; scene.fog.color.copy(tint.value); } };
}

// ── what floats in it ──────────────────────────────────────────────────────
export function makeBubbles(scene, max = 170){
  const g = new T.IcosahedronGeometry(1, 2), m = new T.ShaderMaterial({ transparent:true, depthWrite:false, vertexShader:'varying vec3 n, e; void main(){ vec4 p = modelViewMatrix*instanceMatrix*vec4(position,1.); n = normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal); e = normalize(-p.xyz); gl_Position = projectionMatrix*p; }', fragmentShader:'varying vec3 n, e; void main(){ float f = 1.-abs(dot(normalize(n), normalize(e))); float s = pow(max(dot(normalize(n), normalize(vec3(-.4,.8,.5))),0.), 18.); gl_FragColor = vec4(vec3(.45,.85,.88)*(.3+pow(f,2.)*1.5)+s*1.6, .10+pow(f,2.2)*.75+s); }' });
  const o = new T.InstancedMesh(g, m, max); o.frustumCulled = false; o.renderOrder = 4; o.count = 0; scene.add(o); const L = [], M = new T.Matrix4();
  return { add(x, y, z, r, vx = 0, vy = 0, life = 9){ if (L.length >= max) L.shift(); L.push({ x, y, z, r, vx, vy, k:Math.random()*7, up:0, life }); }, burst(x, y, z, n, f, r = .05){ for (let i=0;i<n;i++){ const a = Math.random()*6.28, q = f*(.4+Math.random()); this.add(x+Math.cos(a)*.15, y+Math.sin(a)*.15, z+(Math.random()-.5)*.4, r*(.45+Math.random()*1.3), Math.cos(a)*q, Math.sin(a)*q); } },
    update(dt, t){ let n = 0; for (let i=L.length-1;i>=0;i--){ const b = L[i]; b.life -= dt; b.up = Math.min(2.6, b.up+dt*2.2); b.vx *= Math.exp(-dt*3.2); b.vy *= Math.exp(-dt*3.2); b.x += (b.vx+Math.sin(t*5+b.k)*.16)*dt; b.y += (b.vy+b.up*(.55+b.r*5))*dt; if (b.life <= 0 || b.y > -.06){ L.splice(i,1); continue; } } for (const b of L){ const q = b.r*(1+.10*Math.sin(t*9+b.k)); M.makeScale(q*1.06, b.r*.94, b.r).setPosition(b.x, b.y, b.z); o.setMatrixAt(n++, M); } o.count = n; o.instanceMatrix.needsUpdate = true; }, clear(){ L.length = 0; } };
}
export function makeSnow(scene, n = 420){                                       // what always hangs in the water
  const p = new Float32Array(n*3), k = new Float32Array(n); for (let i=0;i<n;i++){ p[i*3] = (Math.random()-.5)*20; p[i*3+1] = -Math.random()*11.5; p[i*3+2] = -9+Math.random()*17; k[i] = Math.random(); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p,3)); g.setAttribute('k', new T.BufferAttribute(k,1));
  const u = { time:{ value:0 }, px:{ value:1 }, lamp:{ value:new T.Vector3(0,99,0) }, dir:{ value:new T.Vector3(0,-1,0) }, on:{ value:1 } };
  const o = new T.Points(g, new T.ShaderMaterial({ transparent:true, depthWrite:false, blending:T.AdditiveBlending, uniforms:u, vertexShader:'attribute float k; uniform float time, px, on; uniform vec3 lamp, dir; varying float a; void main(){ vec3 p = position; p.y = -mod(-p.y+time*(.05+.08*k), 11.5); p.x += sin(time*.3+k*40.)*.35; vec4 m = viewMatrix*vec4(p,1.); vec3 d = p-lamp; float l = length(d); float c = smoothstep(.80,.97,dot(d/max(l,.01), dir))*exp(-l*.42)*on; a = (.10+.25*k)*smoothstep(-12.,-1.,p.y)+c*2.6; gl_PointSize = px*(.9+k*1.5+c*2.)*22./-m.z; gl_Position = projectionMatrix*m; }', fragmentShader:'varying float a; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(vec3(.62,.86,.84)*a*smoothstep(1.,.1,d), 1.); }' })); o.frustumCulled = false; o.renderOrder = 5; scene.add(o); return u;
}

// ── the picture afterwards ─────────────────────────────────────────────────
const VS = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', pass = (fs, u) => new T.ShaderMaterial({ vertexShader:VS, fragmentShader:'varying vec2 v; '+fs, uniforms:u, depthTest:false, depthWrite:false });
export function makePost(R){
  const gl = R.getContext(); if (!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;
  const O = { type:T.HalfFloatType, depthBuffer:false, magFilter:T.LinearFilter, minFilter:T.LinearFilter }, main = new T.WebGLRenderTarget(4,4,{ type:T.HalfFloatType, samples:4 }), N = 5, mips = Array.from({ length:N }, () => new T.WebGLRenderTarget(4,4,O)), ups = Array.from({ length:N-1 }, () => new T.WebGLRenderTarget(4,4,O)), tex = () => ({ value:null }), px = () => ({ value:new T.Vector2() });
  const bright = pass('uniform sampler2D a; uniform vec2 p; vec3 s(vec2 o){ return min(texture2D(a, v+o*p).rgb, vec3(6.)); } void main(){ vec3 c = (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c*smoothstep(.62, 1.7, l), 1.); }', { a:tex(), p:px() });
  const down = pass('uniform sampler2D a; uniform vec2 p; void main(){ vec3 c = texture2D(a, v).rgb*4.; c += texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb; gl_FragColor = vec4(c/8., 1.); }', { a:tex(), p:px() });
  const up = pass('uniform sampler2D a, b; uniform vec2 p; void main(){ vec3 c = texture2D(a, v+vec2(p.x*2.,0.)).rgb+texture2D(a, v-vec2(p.x*2.,0.)).rgb+texture2D(a, v+vec2(0.,p.y*2.)).rgb+texture2D(a, v-vec2(0.,p.y*2.)).rgb; c += 2.*(texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb); gl_FragColor = vec4(c/12.+texture2D(b, v).rgb, 1.); }', { a:tex(), b:tex(), p:px() });
  const last = pass(`uniform sampler2D a, b; uniform float t, low, beat, line, asp; float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
    void main(){ float wet = smoothstep(line+.01, line-.05, v.y); vec2 q = v+wet*vec2(sin(v.y*26.+t*1.5)*.0011, sin(v.x*19.*asp-t*1.2)*.0009); vec2 c0 = (v-.5)*vec2(asp,1.); float r = length((v-.5)*vec2(1.,.86)); vec2 ab = (v-.5)*r*r*(.006+.010*low);
      vec3 s = vec3(texture2D(a, q+ab).r, texture2D(a, q).g, texture2D(a, q-ab).b); gl_FragColor = vec4(s+texture2D(b, q).rgb*.20, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
      vec3 c = gl_FragColor.rgb; float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, 1.10-.75*low); c = mix(c, c*c*(3.-2.*c), .16); float vg = smoothstep(.30-.16*low-.05*beat, .82-.30*low, r); c *= 1.-vg*(.62+.35*low); c = mix(c, vec3(.30,.015,.01), vg*low*(.28+.45*beat)); c += (h(v*913.+fract(t)*7.)-.5)*.024*(1.-l*.6); gl_FragColor = vec4(clamp(c,0.,1.),1.); }`, { a:tex(), b:tex(), t:{ value:0 }, low:{ value:0 }, beat:{ value:0 }, line:{ value:1 }, asp:{ value:1 } });
  const quad = new T.Mesh(new T.PlaneGeometry(2,2), bright), Q = new T.Scene(), C = new T.OrthographicCamera(-1,1,1,-1,0,1), V = new T.Vector2(); quad.frustumCulled = false; Q.add(quad); let W = 0, H = 0; const draw = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(Q, C); };
  return { u:last.uniforms, render(scene, cam, time){ R.getDrawingBufferSize(V); if (V.x !== W || V.y !== H){ W = V.x; H = V.y; main.setSize(W,H); mips.forEach((m,i) => m.setSize(Math.max(2,W>>(i+1)), Math.max(2,H>>(i+1)))); ups.forEach((m,i) => m.setSize(Math.max(2,W>>(i+1)), Math.max(2,H>>(i+1)))); last.uniforms.asp.value = W/H; }
    R.setRenderTarget(main); R.render(scene, cam); bright.uniforms.a.value = main.texture; bright.uniforms.p.value.set(1/W,1/H); draw(bright, mips[0]); for (let i=1;i<N;i++){ down.uniforms.a.value = mips[i-1].texture; down.uniforms.p.value.set(1/mips[i-1].width, 1/mips[i-1].height); draw(down, mips[i]); }
    let from = mips[N-1]; for (let i=N-2;i>=0;i--){ up.uniforms.a.value = from.texture; up.uniforms.b.value = mips[i].texture; up.uniforms.p.value.set(.5/from.width,.5/from.height); draw(up, ups[i]); from = ups[i]; } last.uniforms.a.value = main.texture; last.uniforms.b.value = from.texture; last.uniforms.t.value = time; draw(last, null); } };
}
