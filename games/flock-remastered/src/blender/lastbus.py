"""The Last Bus: the one everybody was waiting for. It never stopped, and they never got off. The body, an upper arm and a forearm with its hand,
sculpted and baked like the big funfair pieces. FLOCK_WORK=… python3 lastbus.py [names], then terminus.py picks them up."""
import os, sys, bpy, pickle, numpy as np, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fair import *; from fair import wear
X = 'x'
def flesh(name, p, g, c):
    """Skin that was never meant to be this big: pale and green on top, raw where it is stretched, veins, bruises, and black where it meets the metal."""
    if name not in ('flesh','limb'): return c
    n = fbm(p,1.6,4,201); f = fbm(p,9,3,203); a = mix(np.tile(H('#8f9a74'),(len(p),1)), H('#a8806a'), step(n,-.10,.22)); a = mix(a, H('#6b7a58'), step(fbm(p,2.4,3,205),.10,.34)*.7)
    a = mix(a, H('#7a2a2a'), step(fbm(p,3.1,4,207),.16,.30)*.80); a = mix(a, H('#4a3558'), step(fbm(p,2.0,3,209),.22,.40)*.55); v = ridge(p,2.3,211); a = mix(a, H('#4a1f33'), step(v,.90,.985)*.75); w = ridge(p,6.5,213); a = mix(a, H('#6b2c30'), step(w,.93,.99)*.5)
    if name == 'limb': a = a*.75+H('#b9a184')*.25
    a = mix(a, H('#5a0d10'), step(fbm(p*V(1,1,.35),2.6,4,215),.20,.30)*.85); return a*(1+.16*f)[:,None]
def folds_():
    return {'flesh': lambda p,d: .035*fbm(p,2.2,3)+(.012*ridge(p,5.5,221)+.006*noise(p,34,3) if d else 0), 'limb': lambda p,d: .010*fbm(p,6,3)+(.004*noise(p,40,3) if d else 0), 'clothA': lambda p,d: .016*fbm(p*V(1,1,.6),7,3), 'clothB': lambda p,d: .016*fbm(p*V(1,1,.6),7,5), 'clothC': lambda p,d: .016*fbm(p*V(1,1,.6),7,7)}
def head(s, c, q, look, m='limb', open_=.5, stuck=1):
    """Where a head of size q goes, facing along look. The heads themselves are the ones from heads.py (loose), put on in seat(). stuck: grown out of the metal, so the neck goes straight back into it."""
    s.heads = getattr(s,'heads',[])+[(tuple(c), q, tuple(look), stuck)]
    if stuck: d = np.array(look,float); d /= np.linalg.norm(d); p = np.array(c,float); s.ell('flesh',X,tuple(p-d*.085*q+V(0,0,-.055*q)),(.135*q,.135*q,.150*q),.16*q); s.ell(m,X,tuple(p-d*.015*q+V(0,0,-.075*q)),(.078*q,.078*q,.075*q),.07*q)       # the flesh they come out of
def bent(v):
    """The neck of somebody who is stuck goes straight back into the metal. The chin stays where it is."""
    v = np.array(v); lo = np.clip(-.105-v[:,2],0,None)*np.clip((v[:,1]-.005)/.045,0,1); v[:,1] += lo*2.2; v[:,2] += lo*.5; return v
def place(c, q, look, w):
    """Where a head (points round the eyes, x right, y back, w wide) ends up: 4x4."""
    d = np.array(look,float); d /= np.linalg.norm(d); u = np.array((0,0,1.)); r = np.cross(d,u); r /= np.linalg.norm(r); u = np.cross(r,d); k = .112*q/w; M = np.eye(4); M[:3,0] = -r*k; M[:3,1] = -d*k; M[:3,2] = u*k; M[:3,3] = np.array(c)+d*.090*q+u*.065*q; return M
def seat(L, first=0):
    """All the heads of one part as one mesh: points, faces, corners of the picture."""
    import pickle; H_ = pickle.load(open(f'{OUT}/lheads.pkl','rb')); vs, fs, us = [], [], []
    for i, (c, q, look, stuck) in enumerate(L):
        h = H_[(first+i)%len(H_)]; M = place(c, q, look, h['w']); v = bent(h['v']) if stuck else np.array(h['v'])
        b = len(vs); vs += [tuple(p) for p in v@M[:3,:3].T+M[:3,3]]; fs += [tuple(b+a for a in f) for f in h['f']]; us += h['uv']
    return vs, fs, us
def arm_(s, a, e, h, q=1, m='limb', spread=1.0):
    """An ordinary arm, shoulder to elbow to hand, fingers wide."""
    a, e, h = [np.array(v,float) for v in (a,e,h)]; s.cone(m,X,tuple(a),tuple(e),.058*q,.044*q,.05*q); s.cone(m,X,tuple(e),tuple(h),.044*q,.030*q,.02*q); d = h-e; d = d/np.linalg.norm(d); w = np.cross(d,(0.2,.1,1)); w = w/np.linalg.norm(w); n = np.cross(w,d); s.ell(m,X,tuple(h+d*.035*q),(.040*q,)*3,.02*q)
    for i in range(4): t = (i-1.5)*.30*spread; f = d*cos(t)+w*sin(t); b = h+d*.045*q+w*(i-1.5)*.018*q; k = b+f*.050*q; s.cone(m,X,tuple(b),tuple(k),.0125*q,.011*q,.008*q); s.cone(m,X,tuple(k),tuple(k+(f*.8+n*.45)*.050*q),.011*q,.007*q,.005*q)
    t = h+d*.02*q-w*.035*q; s.cone(m,X,tuple(t),tuple(t+(d*.6-w*.8)*.065*q),.013*q,.009*q,.01*q)
def rider(s, hip, chest, look, arms, cloth='clothA', q=1.25):
    """Somebody who is stuck in it to the waist."""
    hip, chest = np.array(hip,float), np.array(chest,float); d = chest-hip; d = d/np.linalg.norm(d); s.cone(cloth,X,tuple(hip),tuple(chest),.135*q,.150*q,.09); L = np.array(look,float); L = L/np.linalg.norm(L); r = np.cross(L,d); r = r/np.linalg.norm(r); s.ell(cloth,X,tuple(chest),(.17*q,.13*q,.13*q),.06*q); s.cone('limb',X,tuple(chest),tuple(chest+d*.20*q),.055*q,.045*q,.04*q); head(s, tuple(chest+d*.27*q), q, look, stuck=0)
    for e, el, h in arms: a = chest+r*e*.16*q+d*.03*q; s.cone(cloth,X,tuple(a),tuple(a*.5+np.array(el)*.5),.068*q,.058*q,.05*q); arm_(s, tuple(a), el, h, q)

def body():
    s = Sculpt(); b = 'paint'; F = -2.7                                        # the front is at -y
    s.box(b,X,(0,0,1.02),(1.30,2.7,.62),.03,r=.16); s.box('cream',X,(0,0,2.62),(1.28,2.68,.46),.05,r=.26); s.box('glass',X,(0,.05,1.95),(1.20,2.58,.50),.02,r=.10); [s.box(b,X,(x*1.215,y,1.95),(.06,.075,.50),.02,r=.03) for x in (-1,1) for y in (-2.45,-1.45,-.35,.75,1.85)]; s.box('chrome',X,(0,F+.02,1.60),(1.18,.05,.035),.01,r=.02)
    s.cut((0,F+.10,2.80),(.86,.10,.20),.02,kind='box',r=.04); s.box('hole',X,(0,F+.14,2.80),(.86,.03,.20),.005,r=.02)                # the blind sits in here
    # the front has burst open: a mouth from headlight to headlight
    s.ell('flesh',X,(0,F+.12,.92),(1.18,.42,.66),.16); s.cut((0,F-.05,.86),(.98,.62,.47),.10); s.ell('maw',X,(0,F+.52,.86),(.95,.22,.45),.02); s.ell('tongue',X,(0,F+.18,.56),(.42,.44,.12),.06); s.cone('tongue',X,(0,F-.05,.55),(.10,F-.36,.40),.20,.11,.08)
    r = np.random.default_rng(12)
    for i in range(17):
        t = (i-8)/8; x = .93*t; a = np.sqrt(max(0,1-t*t*.92)); l = r.uniform(.16,.34)*(.65+.6*a); y = F+.10-.22*a; s.cone('teeth',X,(x,y,.90+.48*a),(x*.96+r.normal(0,.02),y-.02,.90+.48*a-l),.052,.008,.012) if i != 5 else None
        l = r.uniform(.14,.30)*(.65+.6*a); s.cone('teeth',X,(x+.05,y,.80-.42*a),(x+.05+r.normal(0,.02),y-.03,.80-.42*a+l),.050,.008,.012) if i not in (11,12) else None
    for x in (-1,1):                                                          # headlights have become eyes, one bigger than the other
        k = 1.18 if x < 0 else .92; s.ell('flesh',X,(x*1.02,F+.05,1.42),(.34*k,.24,.30*k),.12); s.ell('lamp',X,(x*1.02,F-.135,1.42),(.195*k,.10,.185*k),.004); s.ell('iris',X,(x*.985,F-.225,1.41),(.045*k,.030,.105*k),.003); s.torus('chrome',X,(x*1.02,F-.13,1.42),(.215*k,.205*k,1),.026,.01,R=(90,0,0)); s.cone('flesh',X,(x*.70,F-.05,1.60),(x*1.30,F+.02,1.70+.05*k),.085,.075,.09)
        for y in (-1.72,1.75): s.cyl('rubber',X,(x*1.24,y,.50),(.50,.50,.15),.01,R=(0,90,0),r=.06); s.cyl('chrome',X,(x*1.38,y,.50),(.27,.27,.03),.01,R=(0,90,0),r=.02)
        s.cone('chrome',X,(x*1.2,F+.05,2.55),(x*1.62,F-.34,2.70),.028,k=.01); s.box('rubber',X,(x*1.64,F-.36,2.36),(.10,.05,.30),.02,R=(0,x*8,0),r=.04)
        s.cone('rubber',X,(x*.25,F-.03,1.62),(x*.70,F-.05,2.18),.016,k=.004)
    # what has grown over it
    for c, q in (((-1.05,-2.1,2.75),(.55,.70,.42)),((-.55,-1.5,3.02),(.75,.80,.30)),((.95,-1.6,2.80),(.60,.95,.38)),((.35,-.5,3.02),(.95,1.05,.34)),((-1.05,-.3,2.60),(.42,1.0,.55)),((1.18,.4,2.45),(.32,.95,.62)),((-1.20,-1.75,1.40),(.30,.70,.62)),((1.22,-1.75,1.40),(.30,.70,.62)),((-.1,1.2,3.05),(1.05,1.3,.30)),((-1.25,1.2,1.25),(.22,.9,.70)),((1.25,1.3,1.6),(.22,.8,.60))): s.ell('flesh',X,c,q,.22)
    for x in (-1,1): s.ell('flesh',X,(x*1.42,-1.55,2.05),(.42,.48,.52),.20); s.cone('flesh',X,(x*1.1,-1.3,2.6),(x*1.5,-1.55,2.1),.34,.36,.2)                # the shoulders
    for a, m, e in (((-1.15,F+.02,2.35),(-.55,F-.10,2.05),(-.30,F-.04,1.62)),((1.15,F+.02,2.40),(.75,F-.10,2.20),(.66,F-.05,1.70)),((.10,F+.02,3.02),(.05,F-.10,2.55),(.16,F-.08,2.22))): s.cone('flesh',X,a,m,.105,.075,.08); s.cone('flesh',X,m,e,.075,.035,.05)
    # the passengers
    rider(s,(-.62,-1.95,3.00),(-.70,-2.30,3.38),(-.25,-1,-.15),[(-1,(-.45,-2.72,3.45),(-.38,-3.12,3.30)),(1,(-1.12,-2.62,3.42),(-1.30,-3.02,3.55))],'clothA'); rider(s,(.60,-1.80,3.02),(.72,-2.05,3.45),(.15,-1,.10),[(-1,(1.08,-2.35,3.62),(1.12,-2.70,3.90)),(1,(.42,-2.45,3.52),(.32,-2.90,3.50))],'clothB')
    rider(s,(-1.28,-1.10,2.72),(-1.58,-1.30,3.02),(-1,-.9,.0),[(-1,(-1.72,-1.72,3.10),(-1.80,-2.12,2.92)),(1,(-1.95,-1.12,3.22),(-2.22,-1.30,3.50))],'clothC'); rider(s,(1.30,-.55,2.72),(1.58,-.78,3.00),(1,-1,.1),[(-1,(1.92,-.72,3.10),(2.18,-1.05,3.20)),(1,(1.62,-1.22,3.02),(1.74,-1.62,2.88))],'clothA')
    rider(s,(.05,-.6,3.12),(.02,-.85,3.55),(0,-1,.25),[(-1,(.45,-1.02,3.82),(.52,-1.20,4.22)),(1,(-.38,-1.08,3.80),(-.52,-1.42,4.05))],'clothC'); rider(s,(-.5,.7,3.10),(-.62,.55,3.50),(-.5,-1,.3),[(-1,(-.30,.18,3.75),(-.18,-.12,4.02)),(1,(-1.02,.40,3.70),(-1.25,.12,3.95))],'clothB')
    [head(s,c,1.55,d) for c, d in (((-1.32,F+.55,1.92),(-.5,-1,.0)),((1.30,F+.62,2.12),(.5,-1,-.1)),((-.36,F-.02,2.40),(-.15,-1,-.15)),((.42,F+.0,1.95),(.1,-1,.0)),((1.38,.15,2.00),(1,-.5,0)),((-1.36,.35,2.10),(-1,-.5,.1)))]                                        # faces against the glass
    for a, e, h in (((-.75,F+.05,1.86),(-.82,F-.25,1.98),(-.70,F-.62,2.02)),((.80,F+.05,2.02),(.95,F-.22,2.20),(.86,F-.56,2.32)),((-.05,F+.05,1.90),(.0,F-.22,1.78),(-.10,F-.55,1.80)),((-1.30,-.55,1.90),(-1.62,-.72,1.98),(-1.85,-1.02,2.06)),((1.30,-1.05,1.60),(1.62,-1.22,1.58),(1.82,-1.55,1.66))): arm_(s,a,e,h,1.25)
    for x, y, z, l in ((-.55,F-.02,.40,.32),(.62,F-.02,.42,.40),(.15,F+.1,.36,.25)): s.cone('flesh',X,(x,y,z),(x+.04,y,z-l),.05,.014,.03)
    s.folds = {**folds_(), 'glass': lambda p,d: 0*p[:,0]}
    pal = dict(paint=('#a5231f','#5a3018',.34,.10,'paint'), cream=('#d8caa2','#6a4a2e',.40,.05,'paint'), glass=('#0d1418','#05080a',.10,.2,'x'), chrome=('#a9b0b4','#5a3a24',.25,1,'metal'), hole=('#0a0807','#050404',.8,0,'x'), flesh=('#8f9a74','#6b2c30',.52,0,'x'), limb=('#b09a80','#6b2c30',.55,0,'x'), maw=('#3a0a0e','#140405',.35,0,'x'), tongue=('#8a2430','#4a1018',.28,0,'x'), teeth=('#d9cda6','#7d6a44',.40,0,'bone'), lamp=('#ffc65a','#ffc65a',.2,0,'glow'), iris=('#120604','#120604',.2,0,'x'), rubber=('#191817','#0e0c0b',.85,0,'rubber'), eye=('#fff0b8','#fff0b8',.3,0,'glow'), clothA=('#2f4d6b','#1a2836',.9,0,'x'), clothB=('#7a6a3a','#40361c',.9,0,'x'), clothC=('#5b2f4a','#301828',.9,0,'x'))
    return s, (-2.5,-3.65,-.02),(2.5,2.85,4.55), .030, 9500, 1536, wear(pal,2.2,chips=.62,dirt=.55,streak=.7,art=flesh), []

PALA = dict(flesh=('#8f9a74','#6b2c30',.52,0,'x'), limb=('#b09a80','#6b2c30',.55,0,'x'), bone=('#cdbf98','#7d6a44',.5,0,'bone'), eye=('#fff0b8','#fff0b8',.3,0,'glow'), chrome=('#a9b0b4','#5a3a24',.25,1,'metal'), clothA=('#2f4d6b','#1a2836',.9,0,'x'), clothB=('#7a6a3a','#40361c',.9,0,'x'), clothC=('#5b2f4a','#301828',.9,0,'x'), rubber=('#191817','#0e0c0b',.85,0,'rubber'))
def upper():
    """From the shoulder down to the elbow, along -z. People, mostly."""
    s = Sculpt(); s.ell('flesh',X,(0,0,.0),(.42,.42,.40),.10); s.cone('flesh',X,(0,0,-.05),(0,.05,-1.35),.36,.25,.14); s.ell('flesh',X,(.05,-.12,-.55),(.34,.30,.42),.14); s.ell('flesh',X,(0,.04,-1.42),(.28,.28,.26),.10)
    s.cone('clothA',X,(-.18,-.20,-.10),(.10,-.30,-.70),.15,.13,.08); head(s,(-.24,-.34,.10),1.35,(-.2,-1,.4)); s.cone('clothB',X,(.24,.05,-.30),(.20,.02,-.95),.14,.12,.08); head(s,(.36,-.18,-.98),1.30,(.6,-1,-.5)); arm_(s,(.20,-.26,-.35),(.48,-.42,-.10),(.58,-.70,.14),1.2); arm_(s,(-.22,-.10,-.80),(-.46,-.32,-.88),(-.52,-.64,-.80),1.2); arm_(s,(-.10,.25,-.4),(-.36,.40,-.2),(-.50,.52,.08),1.15)
    [s.cone('chrome',X,(-.30+.1*i,.26,-.2-.35*i),(.32,.20-.1*i,-.45-.30*i),.022,k=.02) for i in range(3)]; s.cone('rubber',X,(.12,.30,.10),(.02,.30,-1.35),.045,k=.03)
    s.folds = folds_(); return s, (-.95,-1.05,-1.85),(.95,.80,.62), .0165, 3200, 768, wear(PALA,1.0,dirt=.5,art=flesh), []
def fore():
    """Elbow to fingertips, along -z: a hand as wide as a door, made of the ones who pushed to get on first."""
    s = Sculpt(); s.ell('flesh',X,(0,0,0),(.27,.27,.26),.08); s.cone('flesh',X,(0,0,0),(0,-.02,-1.15),.25,.33,.12); s.cone('clothC',X,(.12,-.18,-.15),(-.10,-.22,-.80),.14,.13,.08); head(s,(-.22,-.36,-.88),1.35,(-.3,-1,.2)); arm_(s,(.18,-.14,-.55),(.44,-.36,-.50),(.50,-.66,-.36),1.15); arm_(s,(-.20,.05,-.45),(-.44,-.08,-.22),(-.60,-.26,.02),1.1)
    s.ell('flesh',X,(0,-.10,-1.42),(.46,.26,.36),.12); [s.cone('chrome',X,(-.26,.12,-.25-.3*i),(.27,.02,-.35-.3*i),.02,k=.02) for i in range(3)]
    for i, (x, l) in enumerate(((-.36,.80),(-.13,.98),(.12,.96),(.35,.78))):
        a = np.array((x,-.16,-1.62)); b = a+np.array((x*.45,-.34,-.24*l/.9)); c = b+np.array((x*.20,-.20,-.36*l)); s.cone('limb',X,tuple(a),tuple(b),.125,.100,.08); s.ell('limb',X,tuple(b),(.108,)*3,.03); s.cone('limb',X,tuple(b),tuple(c),.098,.070,.03); s.cone('bone',X,tuple(c),tuple(c+np.array((x*.05,-.10,-.24))),.058,.006,.012)
    a = np.array((.40,-.20,-1.30)); b = a+np.array((.30,-.26,-.10)); c = b+np.array((-.02,-.26,-.22)); s.cone('limb',X,tuple(a),tuple(b),.125,.10,.08); s.cone('limb',X,tuple(b),tuple(c),.098,.068,.03); s.cone('bone',X,tuple(c),tuple(c+np.array((-.05,-.12,-.18))),.055,.006,.012)
    s.folds = folds_(); return s, (-1.0,-1.25,-2.75),(1.0,.55,.42), .0165, 3400, 768, wear(PALA,1.0,dirt=.5,art=flesh), []

def curl():
    """What it spits: a passenger rolled up into a ball, still holding on to his knees. Centre in the middle, about a metre across."""
    s = Sculpt(); s.ell('clothB',X,(0,.10,.02),(.30,.33,.36),.10); s.cone('clothB',X,(0,.30,-.18),(0,.22,.26),.24,.22,.10); s.cone('clothB',X,(0,.18,.30),(0,-.02,.42),.13,.09,.08); [s.cone('limb',X,(0,.34,-.22+.09*i),(0,.36,-.18+.09*i),.030,k=.04) for i in range(6)]
    for x in (-1,1):
        s.cone('clothA',X,(x*.13,.16,-.34),(x*.17,-.36,-.06),.125,.100,.06); s.cone('clothA',X,(x*.17,-.36,-.06),(x*.13,-.20,-.44),.095,.068,.03); s.ell('rubber',X,(x*.13,-.27,-.47),(.062,.14,.052),.02); s.ell('limb',X,(x*.17,-.41,-.04),(.075,.06,.075),.03)
        s.cone('clothB',X,(x*.27,.12,.26),(x*.38,-.18,.10),.085,.070,.05); s.cone('limb',X,(x*.38,-.18,.10),(x*.10,-.46,-.10),.052,.038,.02); s.ell('limb',X,(x*.06,-.48,-.11),(.055,.040,.050),.02); [s.cone('limb',X,(x*.03,-.50,-.08-.028*i),(-x*.075,-.475,-.07-.032*i),.0135,.010,.006) for i in range(4)]
    head(s,(0,-.16,.40),1.55,(0,-1,-.28)); s.cone('flesh',X,(-.28,.05,.30),(.05,-.38,.22),.030,.020,.03); s.cone('flesh',X,(.30,.10,-.1),(-.10,-.47,-.24),.034,.018,.03); s.ell('flesh',X,(.18,.24,.18),(.16,.14,.18),.08)
    s.folds = folds_(); return s, (-.62,-.72,-.66),(.62,.60,.76), .0115, 1500, 512, wear(PALA,.8,dirt=.5,art=flesh), []

ALL = dict(lcurl=curl, lbody=body, lupper=upper, lfore=fore)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL:
        t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); s, lo, hi, vox, tris, N, paint, more = ALL[n](); v, t = mesh_from(s, np.array(lo,float), np.array(hi,float), vox); ob = bl_mesh(n, v, t); m_ = ob.modifiers.new('w','WELD'); m_.merge_threshold = vox*.12; activate(ob); bpy.ops.object.modifier_apply(modifier='w')
        while len(ob.data.polygons) > tris*3: was = len(ob.data.polygons); m_ = ob.modifiers.new('e','DECIMATE'); m_.ratio = max(.12, tris*1.5/was); bpy.ops.object.modifier_apply(modifier='e'); print('  ', was, '->', len(ob.data.polygons), flush=True)
        reduce_unwrap(ob, tris, margin=.003); em = bake(s, ob, N, paint, f'{OUT}/f_{n}')
        me = ob.data; uv = me.uv_layers.active.data; pickle.dump(dict(heads=getattr(s,'heads',[]), v=[tuple(x.co) for x in me.vertices], f=[tuple(p.vertices) for p in me.polygons], uv=[[tuple(uv[l].uv) for l in p.loop_indices] for p in me.polygons], n=[tuple(x.normal) for x in me.vertices], em=bool(em)), open(f'{OUT}/fair_{n}.pkl','wb')); print('DONE', n, len(t), '->', len(me.polygons), 'tris', round(time.time()-t0), 's', flush=True)
