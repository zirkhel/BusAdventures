"""Grizzly's head, a sculpt of its own: it gets the detail the rest of him can do without. Three faces, one mesh each: roaring and smiling in the ring the way he was, and the way he is today.
Metres, from the head bone. x to his left, y backwards, z up."""
import os, sys
os.environ['FLOCK_WORK'] = os.environ.get('GRIZ_WORK', '/home/claude/w/gz')
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'flock-remastered', 'src', 'blender')); from characters import *
from sculpt import noise, fbm, ridge
S_ = 1.13                                                                       # a little bigger than life, for the cheap seats

def grizzly_head(J, roar=True, young=True):
    sc = Sculpt(); hd = J['head']; rng = np.random.default_rng(5); s = S_; q = lambda x,y,z: hd+V(x,y,z)*s
    E = lambda m, p, z, k=.02, R=(0,0,0): sc.ell(m, 'head', q(*p), tuple(v*s for v in z), k*s, R=R)
    C_ = lambda m, a, b, r1, r2=None, k=.006, sq=None: sc.cone(m, 'head', q(*a), q(*b), r1*s, (r1 if r2 is None else r2)*s, k*s, sq=sq)
    cut = lambda p, z, k=.006, R=(0,0,0): sc.cut(q(*p), tuple(v*s for v in z), k*s, R=R)
    dz = -.017 if roar else 0.                                                   # how far the jaw has dropped
    # the skull, and a face that is as wide at the jaw as at the temples
    sc.cone('skin', [('neck',.75),('chest',.25)], J['neck']+V(0,.030,-.075), hd+V(0,.030,.030)*s, .098, .086*s, .03)
    E('skin', (0,.014,.140), (.0785,.1000,.0970)); E('skin', (0,-.022,.070), (.0755,.0740,.0720), .035); E('skin', (0,-.026,.026+dz*.5), (.0690,.0640,.0480), .035)
    E('skin', (0,-.070,.000+dz), (.0300,.0215,.0200), .024); E('skin', (0,-.030,-.018+dz*.6), (.0600,.0560,.0300), .03)                    # chin, and what is under it
    for x in (-1,1):
        E('skin', (x*.0500,-.0560,.0640), (.0270,.0240,.0230), .022); E('skin', (x*.0540,-.0400,.0250+dz*.4), (.0240,.0300,.0300), .03)      # cheeks
        C_('skin', (x*.0090,-.0870,.1150), (x*.0360,-.0830,.1265), .0090, .0090, .014); C_('skin', (x*.0360,-.0830,.1265), (x*.0600,-.0600,.1130), .0090, .0070, .014)   # brow bone, high on the outside
        cut((x*.0325,-.1040,.1000), (.0190,.0200,.0125), .012)
    # nose: short, broad, round at the end
    C_('skin', (0,-.0860,.1080), (0,-.1040,.0800), .0085, .0120, .012); E('skin', (0,-.1085,.0730), (.0145,.0135,.0120), .008)
    for x in (-1,1): E('skin', (x*.0150,-.0975,.0690), (.0090,.0105,.0085), .006); cut((x*.0080,-.1080,.0620), (.0044,.0070,.0032), .0025)
    # eyes
    op = .0054 if roar else (.0050 if young else .0038)
    for x in (-1,1):
        e = (x*.0325,-.0790,.0985); R_ = .0145; E('skin', e, (R_*1.18,)*3, .0045); cut((e[0],e[1]-R_*1.05,e[2]-.0010), (R_*1.02,R_*.85,op), .0014, R=(0,x*5,0)); E('eye', e, (R_,)*3, .0008)
        cut((x*.0325,-.0960,.1098), (.0165,.0050,.0012), .003, R=(0,x*10,0)); E('skin', (x*.0335,-.0830,.0828), (.0150,.0058,.0046), .008, R=(0,x*8,0)); cut((x*.0350,-.0960,.0775), (.0150,.0080,.0014), .004, R=(0,x*-10,0))
        C_('skin', (x*.0380,-.0865,.1135), (x*.0540,-.0730,.1040), .0050, .0040, .012)                                                       # the fold that hangs over the outer corner
        # ears
        p = (x*.0835,.0120,.0830); E('skin', p, (.0110,.0205,.0320), .006, R=(8,0,x*24)); cut((x*.0945,.0070,.0860), (.0070,.0115,.0190), .004, R=(8,0,x*24)); E('skin', (x*.0880,.0000,.0800), (.0042,.0050,.0065), .004); E('skin', (x*.0830,.0040,.0540), (.0070,.0085,.0095), .005)
    # mouth
    if roar:
        cut((0,-.0980,.0385), (.0335,.0460,.0118), .005); cut((0,-.0980,.0265), (.0310,.0460,.0180), .005); cut((0,-.0980,.0110), (.0268,.0460,.0230), .005)          # wide at the top, corners up: he is having the time of his life
        E('mouth', (0,-.0400,.0180), (.0380,.0310,.0400), .003); E('tongue', (0,-.0640,-.0020), (.0205,.0240,.0095), .004)
        for i in range(8): a = (i-3.5)*.0062; E('teeth', (a,-.0930+15*a*a,.0432+1.5*a*a), (.0034,.0036,.0076), .0008)
        for i in range(8): a = (i-3.5)*.0054; E('teeth', (a,-.0868+15*a*a,-.0055+5*a*a), (.0029,.0034,.0050), .0008)
        P_ = lambda t: (.0345*np.sin(t)*(1 if np.cos(t) > 0 else 1-.10*np.cos(t)**2), -.0975+.0195*np.sin(t)**2+(.005*np.cos(t)**2 if np.cos(t) < 0 else 0), .0385+(.0135 if np.cos(t) > 0 else .0510)*np.cos(t))
        for i in range(28): a, b = i*pi/14, (i+1)*pi/14; lo = max(0,-np.cos((a+b)/2)); C_('lip', P_(a), P_(b), .0025+.0024*lo, k=.0025)
    else:
        sm = lambda t, z0, z1, dy=0: (.0300*t, -.0965+.0190*t*t+dy, z0+z1*t*t); T_ = np.linspace(-1, 1, 9)
        for a, b in zip(T_[:-1], T_[1:]): C_('teeth', sm(a,.0250,.0110), sm(b,.0250,.0110), .0050*(1-.72*a*a), .0050*(1-.72*b*b), .001); C_('lip', sm(a,.0310,.0065,-.0020), sm(b,.0310,.0065,-.0020), .0028, .0028, .002); C_('lip', sm(a,.0170,.0180,-.0020), sm(b,.0170,.0180,-.0020), .0044*(1-.45*a*a), .0044*(1-.45*b*b), .002)
    for x in (-1,1): cut((x*.0310 if roar else x*.0290,-.0960,.0600), (.0022,.0110,.0170), .008, R=(0,x*36,0))
    # moustache, down both sides, and the tuft on the chin
    w = .0430 if roar else .0385
    for x in (-1,1):
        C_('beard', (x*.0020,-.1035,.0590), (x*.0210,-.1000,.0575), .0052, .0056, .004); C_('beard', (x*.0210,-.1000,.0575), (x*w,-.0840,.0400), .0056, .0056, .004); C_('beard', (x*w,-.0840,.0400), (x*(w+.0010),-.0790,.0060+dz*.7), .0056, .0070, .005); C_('beard', (x*(w+.0010),-.0800,.0060+dz*.7), (x*(w-.0030),-.0800,-.0190+dz), .0070, .0044, .005)
        for i in range(7): t = i/6; C_('beard', (x*(w+.002-.010*t),-.0850,.0150+dz-.018*t), (x*(w+.002-.011*t),-.0950,-.0090+dz-.016*t+.004*rng.normal()), .0040, .0010, .003)
    None if young else E('beard', (0,-.0900,-.0020+dz), (.0120,.0075,.0080), .005); E('beard', (0,-.0850,-.0150+dz), (.0220,.0165,.0130), .008); C_('beard', (0,-.0880,-.0180+dz), (0,-.0930,(-.0440 if young else -.0290)+dz), .0150, .0040 if young else .0090, .006)
    if not young: E('beard', (0,-.0800,-.0100), (.0390,.0200,.0190), .010)
    for i in range(16): a = rng.uniform(-1,1); C_('beard', (.018*a,-.090-.006*(1-a*a),-.014+dz), (.013*a+.002*rng.normal(),-.096-.004*(1-a*a),(-.034 if young else -.027)+dz-(.012 if young else .005)*(1-a*a)+.004*rng.normal()), .0042, .0010, .003)
    # brows: bushy, up and then down
    for x in (-1,1):
        B = [(.0150,-.0945,.1205),(.0250,-.0950,.1238),(.0385,-.0895,.1270),(.0505,-.0770,.1235),(.0595,-.0640,.1150)]
        for (a, b), r_ in zip(zip(B[:-1], B[1:]), (.0030,.0038,.0036,.0024)): C_('brow', (x*a[0],a[1],a[2]), (x*b[0],b[1],b[2]), r_, r_*.92, .003)
        for i in range(20): t = i/19; a = [np.interp(t, np.linspace(0,1,5), [b[j] for b in B]) for j in range(3)]; C_('brow', (x*a[0],a[1]-.002,a[2]-.001), (x*(a[0]+.005),a[1]-.0030,a[2]+.0050), .0018, .0006, .002)
    fl = lambda b, k: V(*[float(noise((b[None]+k*7.1)*V(1,1,1), 17., 20+j)[0]) for j in range(3)])                                       # which way it wants to go, locks at a time
    def lock(b, n, L, r0, up): d = n*.50+V(.30,.35,up*.6)+.85*fl(b,0)+.12*rng.normal(size=3); d /= np.linalg.norm(d); m_ = b+d*L*.55; e_ = m_+(d+V(0,.25,-.15)+.5*fl(b,1))*L*.5; C_('hair', tuple(b), tuple(m_), r0, r0*.72, .005); C_('hair', tuple(m_), tuple(e_), r0*.72, r0*.22, .004)
    if young:                                                                     # the old days: brown, thick, never combed in its life
        E('hair', (0,.026,.172), (.0885,.1030,.0740), .010); E('hair', (0,.052,.110), (.0820,.0740,.0820), .010)
        for x in (-1,1): E('hair', (x*.0785,.0060,.1240), (.0085,.0190,.0330), .006); C_('hair', (x*.0795,-.0060,.1080), (x*.0795,-.0080,.0840), .0060, .0026, .004)
        for i in range(760):
            th = rng.uniform(-pi, pi); ph = np.arccos(rng.uniform(.30, 1.)); n = V(np.sin(ph)*np.sin(th), -np.sin(ph)*np.cos(th), np.cos(ph)); b = V(0,.026,.172)+n*V(.0865,.1005,.0720)
            if b[1] < -.030 and b[2] < .205: continue
            lock(b, n, rng.uniform(.018,.032), rng.uniform(.0032,.0050), .35)
        for i in range(34): a = (i-16.5)/16.5; b = V(.070*a,-.062+.034*a*a,.216-.012*a*a); L = rng.uniform(.6,1.1); C_('hair', tuple(b), tuple(b+V(.006*a+.005*rng.normal(),-.014,-.018)*L), .0050, .0014, .004)      # what falls over the band
    else:                                                                          # today: clipped short, high at the temples, grey at the sides
        E('hair', (0,.0330,.1700), (.0805,.0965,.0755), .003); E('hair', (0,.046,.118), (.0808,.0740,.0800), .012)
        for x in (-1,1): E('hair', (x*.0740,.0060,.1330), (.0080,.0300,.0440), .010); C_('hair', (x*.0775,-.0060,.1080), (x*.0785,-.0060,.0880), .0045, .0022, .003)
        for i in range(620):                                                       # a little longer in front, and that stands up
            th = rng.uniform(-1.1, 1.1); ph = rng.uniform(.25,.95); n = V(np.sin(ph)*np.sin(th), -np.sin(ph)*np.cos(th), np.cos(ph)); b = V(0,.033,.170)+n*V(.0790,.0950,.0745)
            if b[2] < .212: continue
            d = n+V(0,-.25,.6)+.16*rng.normal(size=3); d /= np.linalg.norm(d); C_('hair', tuple(b-d*.003), tuple(b+d*(.006+.006*max(0,np.cos(th))*rng.uniform(.5,1.2))), .0032, .0007, .0025)
    # the headband, tied at the back
    if young: sc._s('cyl', 'band', 'head', q(0,.0125,.1500), (.0892*s,.1122*s,.0165*s), .002, (-7,3,0), .006*s, sc.P)
    if young: E('band', (.010,.1230,.1360), (.0130,.0090,.0120), .004)
    for x in (-1,1) if young else (): C_('band', (.010,.124,.134), (.010+x*.022,.132,.092), .0060, .0085, .003, sq=(1,.4,1))
    strand = lambda f1, f2, A=.0018: lambda p, d: A*ridge(p*V(1,.55,.35), f1, 3)+(.45*A*ridge(p*V(1,.5,.25), f2, 5) if d else 0)
    sc.folds = {'hair': strand(190,520,.0014) if young else strand(420,900,.0007), 'beard': strand(330,800,.0010), 'brow': strand(300,700,.0008), 'band': lambda p, d: .0018*np.sin((p[:,2]-hd[2])*260+5*noise(p,14,2)+p[:,0]*18)+(.0003*noise(p,900,1) if d else 0),
                'skin': lambda p, d: (.00035*fbm(p,160,3,4)+.00012*noise(p,900,2) if d else np.zeros(len(p)))}

    def paint(name, p, g, ao):
        X, Y, Z = ((p-hd)/s).T; ax = np.abs(X); n1, n2 = fbm(p,60,3,5), noise(p*V(1,.55,.30),1000,7); one = np.ones((len(p),1)); m = np.zeros(len(p)); r = np.full(len(p), .8); e = np.zeros((len(p),3)); c = one*.5
        G = lambda x0, z0, sx, sz: np.exp(-((ax-x0)/sx)**2-((Z-z0)/sz)**2)
        if name == 'skin':
            c = one*H('#efc3ab')*(1+.05*n1)[:,None]; r[:] = .46; f = Y < .0
            red = f*(1.0*G(.052,.058,.024,.022)+.75*G(0,.072,.017,.014)+.25*G(.02,.20,.06,.03))+.75*np.exp(-((ax-.088)/.009)**2-((Z-.080)/.030)**2-((Y-.008)/.022)**2)+.25*step(-Z,.0,.05); c = mix(c, H('#d9705f'), np.clip(red*(.62+.25*n1),0,.80))
            c = mix(c, H('#b06a58'), .45*f*G(.0325,.0985,.021,.0135)); c = mix(c, H('#8f4a3c'), .7*(np.hypot(ax-.008,(Z-.062)*1.3) < .0045)*(Y < -.09))
            st = f*step(Z,-.045,-.01)*step(-Z,-.050,-.028)*step(ax,.036,.050)*.0+.30*step(-Z,-.034,.0)*(Y < .03)*step(-np.abs(ax-.05),-.045,-.01); c = mix(c, H('#8d6a58'), st*.35*np.clip(.7+.8*n2,0,1))
            sb = step(ax,.066,.074)*step(Z,.086,.100)*step(-Z,-.150,-.140)*(np.abs(Y+.004) < .024); c = mix(c, H('#4d3727'), sb*.0)
        elif name in ('hair','beard','brow'):
            root, tip, t = {'hair':('#33241a','#80512a',np.clip(.30+.9*step(Z,.150,.260)*(.6+.8*n2)+.35*n1,0,1)), 'beard':('#6a4526','#c8925a',np.clip(.45+.55*n2+.3*n1-.5*step(ax,.036,.046)+.25*step(-Z,.03,.06),0,1)), 'brow':('#7a5232','#b98654',np.clip(.45+.6*n2,0,1))}[name]
            if not young: gy = {'hair':.25+.75*step(-Z,-.185,-.120), 'beard':.55+.45*step(-ax,-.030,-.010), 'brow':.10}[name]; root, tip = {'hair':('#3b2f28','#7d6550'), 'beard':('#4a3c32','#a08a74'), 'brow':('#5f4634','#9a7a5c')}[name]
            c = mix(one*H(root), H(tip), t); r[:] = .62
            if not young: c = mix(c, H('#bdb4a8'), gy*np.clip(.35+.9*n2,0,.85))
        elif name == 'eye':
            for x in (-1,1):
                w = X*x > 0; d = np.hypot(X-x*.0322+.0, Z-.0980)*s; ir = w*step(-d,-.0076,-.0070); c0 = one*H('#f3efe8'); c = np.where(w[:,None], c0, c); c = np.where((ir > .5)[:,None], np.where((d > .0062)[:,None], H('#2f4450'), H('#7fa0ae')*(1+.25*noise(p,700,3))[:,None]), c); c = np.where((w&(d < .0032))[:,None], H('#0a0a0c'), c)
                hl = w&(np.hypot(X-x*.0322+.0028, Z-.1018) < .0014); c = np.where(hl[:,None], V(1,1,1), c); e = np.where(hl[:,None], V(.5,.5,.5), e)
            r[:] = .10
        elif name == 'teeth': c = one*H('#f3ecdc'); r[:] = .25
        elif name == 'tongue': c = one*H('#c9706c'); r[:] = .35
        elif name == 'mouth': c = one*H('#3a0f10'); r[:] = .6
        elif name == 'lip': c = one*H('#d5837a')*(1+.10*n1)[:,None]; r[:] = .36
        elif name == 'band':
            c = one*H('#17181b'); a = np.arctan2(X, -(Y-.012)); u = a*.105; v = Z-.150; k = noise(np.stack([u,v*1.5,u*0],1)+3, 62, 4)+.6*noise(np.stack([u,v*1.6,u*0],1)+3, 150, 9); c = mix(c, H('#dcdccb'), step(k,.30,.36)*(np.abs(v) < .03)); r[:] = .85      # a pattern of nobody's
        if roar and name in ('skin','lip'):                                      # inside the mouth
            lpz = (ax < .037)&(Y < -.060)&(Z < .050)&(Z > -.014)&(name == 'skin'); c = mix(c, H('#c4736b'), lpz*1.); w = np.where(Z > .0385, .0345*np.sqrt(np.clip(1-((Z-.0385)/.0135)**2,0,1)), .0335*np.sqrt(np.clip(1-((.0385-Z)/.0510)**2,0,1))); k = (ax < w)&(Y > -.0975+.0195*(ax/.0345)**2+.0042+.004*(Z < .0))&(Y < .0); c = mix(c, H('#5a1719'), k*1.); r = np.where(k, .4, r)
        if name in ('teeth','tongue'): c = np.clip(c/(.45+.55*np.maximum(ao,.35))[:,None], 0, 1)
        return c, r, m, e
    paint.fresh = True
    return sc, paint, 8500, 1024

HEADS = {'roar':(True,True), 'calm':(False,True), 'today':(False,False)}
if __name__ == '__main__':                                                      # the head on its own, to be looked at
    import time
    from cast import joints
    O = os.environ['FLOCK_WORK']
    for n, a in HEADS.items():
        if sys.argv[1:] and n not in sys.argv[1:]: continue
        t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30
        J = joints(1.16, 1.40, 1.04); J['head'] += V(0,0,.034); J['top'] += V(0,0,.034); rig = build_rig(n+'_rig', J); sc, pt, tr, N = grizzly_head(J, *a); hd = J['head']
        v, t = mesh_from(sc, hd-V(.16,.20,.17), hd+V(.16,.22,.36), .0028); ob = bl_mesh(n, v, t); reduce_unwrap(ob, tr); em = bake(sc, ob, N, pt, f'{O}/{n}'); ob.data.materials.append(material(n, f'{O}/{n}', em, 1.0)); skin(ob, rig, sc)
        ob.parent = None; ob.modifiers.clear(); bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True)
        bpy.ops.export_scene.gltf(filepath=f'{O}/{n}.glb', export_format='GLB', use_selection=True, export_image_format='WEBP', export_yup=True); print('DONE', n, round(time.time()-t0))
