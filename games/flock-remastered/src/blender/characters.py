"""The cast of Flock Remastered: sculpts, paint and animation. Run: python3 characters.py [name ...]"""
import sys, os, numpy as np, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sculpt import *; from rig import *
OUT = os.environ.get('FLOCK_WORK', '/home/claude/w'); ASSETS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets')
H = lambda s: (np.array([int(s[i:i+2], 16) for i in (1, 3, 5)]) / 255.0)
mix = lambda a, b, t: a + (b - a) * np.clip(t, 0, 1)[:, None]
step = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1)

# ── anatomy ────────────────────────────────────────────────────────────────
def head(sc, J, m='skin', s=1.0, jaw=1.0, gaunt=0, open_=0, eye='eye', nose=1.0, brow=1.0, hairy=None):
    c = J['head']; X = lambda x, y, z: (c[0]+x*s, c[1]+y*s, c[2]+z*s); r = lambda *a: tuple(v*s for v in a)
    sc.cone(m, [('neck',.7),('chest',.3)], J['neck']-V(0,-.01,.05), X(0,.01,.05), .07*s, .062*s, .035)
    sc.ell(m, 'head', X(0,.012,.135), r(.082,.1,.1), .02); sc.ell(m, 'head', X(0,-.03,.06), r(.062*jaw,.068,.07), .04)
    sc.ell(m, 'head', X(0,-.062,.012), r(.032*jaw,.03,.024), .03)                                    # chin
    sc.cone(m, 'head', X(-.045,-.068,.118), X(.045,-.068,.118), .0165*s*brow, k=.022*s)                # brow
    for x in (-1, 1):
        sc.ell(m, 'head', X(x*.047,-.06,.07), r(.02,.022,.016), .025*s); sc.ell(m, 'head', X(x*.083,.008,.092), r(.012,.022,.032), .008, R=(0,0,x*18))
    sc.cone(m, 'head', X(0,-.082,.105), X(0,-.107*nose,.064), .009*s, .0145*s, .014*s)
    for x in (-1, 1): sc.cut(X(x*.032,-.098,.098), r(.019,.02+.008*gaunt,.014+.004*gaunt), .014*s)
    if gaunt:
        for x in (-1, 1): sc.cut(X(x*.075,-.055,.035), r(.024,.04,.03), .03*s)
    if open_:
        sc.cut(X(0,-.095,.018), r(.03,.035,.02*open_), .008*s); sc.ell('mouth', 'head', X(0,-.05,.02), r(.032,.025,.022), .004)
        for i in range(6): sc.ell('teeth', 'head', X((i-2.5)*.0092,-.079,.033), r(.0046,.006,.008), .001)
        for i in range(5): sc.ell('teeth', 'head', X((i-2)*.0092,-.075,.004), r(.0044,.005,.007), .001)
    else:
        for z, w in ((.032,.026),(.021,.023)): sc.cone('lip', 'head', X(-w,-.083,z), X(w,-.083,z), .0072*s, k=.012*s)
    for x in (-1, 1):
        sc.ell(eye, 'head', X(x*.032,-.077,.098), r(.0145,.0145,.0125 if gaunt or not hairy else .0112), .002)
        sc.cone(m, 'head', X(x*.018,-.0905,.1075), X(x*.047,-.082,.107), .0048*s, k=.004); sc.cone(m, 'head', X(x*.02,-.088,.0875), X(x*.045,-.082,.0885), .0042*s, k=.004)
        if hairy: sc.cone(hairy, 'head', X(x*.016,-.09,.124), X(x*.05,-.078,.125), .0062*s, .004*s, .004)

# The living have better faces than the dead. CARDS: the eyes are left out here and put in as real glass balls (portrait.py).
EYES = []; CARDS = {'v':0}; SOFT = {'v':0}
def face(sc, J, m='skin', s=1.0, jaw=1.0, gaunt=0, open_=0, eye='eye', nose=1.0, brow=1.0, hairy=None):
    """The same head as in the game, for somebody who is going to look at it: lids, nostrils, lips, cheekbones, ears with folds in them."""
    if SOFT['v']: jaw *= .90; brow *= .72
    c = J['head']; X = lambda x, y, z: (c[0]+x*s, c[1]+y*s, c[2]+z*s); r = lambda *a: tuple(v*s for v in a); E = lambda p, z, k=.02, R=(0,0,0): sc.ell(m, 'head', X(*p), r(*z), k*s, R=R)
    sc.cone(m, [('neck',.7),('chest',.3)], J['neck']-V(0,-.01,.05), X(0,.014,.05), .069*s, .061*s, .035)
    E((0,.012,.135),(.080,.099,.099)); E((0,-.026,.072),(.060*jaw,.066,.074),.035); E((0,-.069,.006),(.021*jaw,.019,.0165),.022)
    for x in (-1,1):
        sc.cone(m, [('neck',.8),('head',.2)], X(x*.052,.020,.050), J['neck']+V(x*.020,-.040,-.070), .0125*s, .0105*s, .022)                                 # the cords of the neck
        sc.cone(m, 'head', X(x*.062*jaw,.004,.040), X(x*.020*jaw,-.066,.002), .0165*s, .0135*s, .026*s)                                                           # jaw
        E((x*.0485,-.051,.0725),(.0215,.0190,.0135),.032,(0,x*12,x*-18)); E((x*.027,-.072,.050),(.014,.012,.018),.026)                                          # cheekbone, cheek
        sc.cone(m, 'head', X(x*.010,-.0855,.1155), X(x*.036,-.0800,.1215), .0088*s*brow, .0080*s*brow, .014*s); sc.cone(m, 'head', X(x*.036,-.0800,.1215), X(x*.057,-.0610,.1130), .0080*s*brow, .0060*s, .014*s)
        sc.cut(X(x*.032,-.103,.0985), r(.0185,.0190+.006*gaunt,.0125+.004*gaunt), .013*s)
        if gaunt: sc.cut(X(x*.075,-.055,.038), r(.023,.040,.029), .028*s)
    sc.cone(m, 'head', X(0,-.0835,.1090), X(0,-.1000*(.5+.5*nose),.0760), .0072*s, .0092*s, .011*s); E((0,-.1055*nose**.5,.0690),(.0118,.0112,.0100),.007)
    for x in (-1,1): E((x*.0125,-.0950,.0655),(.0078,.0098,.0072),.006); sc.cut(X(x*.0062,-.1060*nose**.5,.0590), r(.0036,.0060,.0030), .0022*s)
    for x in (-1,1):                                                                      # eyelids: a shell round the eye with a slit in it
        e = X(x*.032,-.0790,.0980); R_ = .0143*s; EYES.append((V(*e), R_)) if CARDS['v'] else None; sc.ell(m, 'head', e, (R_*1.17,)*3, .0045*s); w = .0056 if not gaunt else .0064
        sc.cut((e[0],e[1]-R_*1.05,e[2]-.0004*s), (R_*.98,R_*.85,w*s), .0014*s, R=(0,x*7,0));
        if not CARDS['v']: sc.ell(eye, 'head', e, (R_,)*3, .0008)
        sc.cut(X(x*.032,-.0955,.1085), r(.0165,.0050,.0013), .0030*s, R=(0,x*8,0)); E((x*.0325,-.0835,.0820),(.0130,.0050,.0036),.009,(0,x*8,0))                   # the crease above, the bag below
        q = (x*.0835,.0085,.0880); E(q,(.0100,.0195,.0300),.006,(8,0,x*20)); sc.cut(X(x*.0935,.0050,.0905), r(.0065,.0105,.0175), .0040*s, R=(8,0,x*20)); E((x*.0870,-.0010,.0830),(.0040,.0045,.0060),.004); E((x*.0815,.0000,.0610),(.0060,.0075,.0085),.005)
    if open_:
        sc.cut(X(0,-.095,.017), r(.0285,.036,.0205*open_), .007*s); sc.ell('mouth', 'head', X(0,-.046,.017), r(.031,.026,.024), .004); sc.ell('flesh', 'head', X(.002,-.066,.0060), r(.0145,.0200,.0050), .004)
        for i in range(8): a = (i-3.5)*.0072; y = -.0835+14*a*a; sc.ell('flesh', 'head', X(a,y+.002,.0405+.004*(open_-1)), r(.0042,.0050,.0052), .002); sc.ell('teeth', 'head', X(a,y,.0335+.003*(open_-1)-.0012*(i%3==1)), r(.0034,.0038,.0072+.0016*(i in (1,6))), .0007)
        for i in range(7): a = (i-3)*.0070; y = -.0790+14*a*a; sc.ell('teeth', 'head', X(a,y,.0035-.012*(open_-1)+.0014*(i%2)), r(.0032,.0036,.0064), .0007)
        lp = m
        for x in (-1,1): sc.cone(m, 'head', X(x*.0270,-.0720,.0180), X(0,-.0905,.0425+.008*(open_-1)), .0052*s, .0050*s, .006*s); sc.cone(m, 'head', X(x*.0270,-.0720,.0180), X(0,-.0850,-.0040-.016*(open_-1)), .0055*s, .0060*s, .006*s)
    else:
        for x in (-1,1):
            sc.cone('lip', 'head', X(x*.0225,-.0790,.0272), X(x*.0055,-.0885,.0300), .0022*s, .0034*s, .0040*s); sc.cone('lip', 'head', X(x*.0205,-.0790,.0246), X(0,-.0865,.0205), .0024*s, .0044*s, .0040*s)
            sc.cut(X(x*.0285,-.0900,.0430), r(.0018,.0070,.0170), .0075*s, R=(0,x*24,0)); E((x*.0270,-.0745,.0250),(.0060,.0055,.0060),.008)                             # the fold from nose to mouth
        sc.cone('lip', 'head', X(-.0055,-.0885,.0300), X(.0055,-.0885,.0300), .0032*s, .0032*s, .003*s); sc.cut(X(0,-.0930,.0252), r(.0235,.0110,.0007), .0016*s); sc.cut(X(0,-.0960,.0430), r(.0030,.0050,.0085), .0040*s); sc.cut(X(0,-.0920,.0085), r(.0150,.0060,.0030), .0070*s)
    if hairy:
        g = .55 if SOFT['v'] else 1
        for x in (-1,1): sc.cone(hairy, 'head', X(x*.0160,-.0920,.1220), X(x*.0370,-.0870,.1270), .0036*s*g, .0036*s*g, .003); sc.cone(hairy, 'head', X(x*.0370,-.0870,.1270), X(x*.0530,-.0690,.1215), .0036*s*g, .0020*s*g, .003)
    if SOFT['v'] and not gaunt:
        for x in (-1,1): sc.cone('lash', 'head', X(x*.0205,-.0930,.1020), X(x*.0330,-.0960,.1045), .0010*s, .0013*s, .001); sc.cone('lash', 'head', X(x*.0330,-.0960,.1045), X(x*.0470,-.0880,.1025), .0013*s, .0009*s, .001)
def enlarge(sc, J, f=1.12):
    """Slightly oversized heads read better from the game camera."""
    c = J['head']
    for q in sc.P + [x for x in sc.cuts if x.c[2] > c[2] - .02]:
        if q.bone is not None and q.bone != 'head': continue
        if q.kind == 'cone': q.a = c + (q.a - c)*f; q.b = c + (q.b - c)*f; q.r1 *= f; q.r2 *= f
        else: q.c = c + (q.c - c)*f; q.s = q.s*f; q.r *= f
    J['top'] = c + (J['top'] - c)*f

def hand(sc, J, S, m='skin', s=1.0, fist=False, claw=0):
    w, h = J['wr'+S], J['hd'+S]; b = 'hand'+S; u = (h-w)/np.linalg.norm(h-w); f = V(0,-1,0); f = f - u*(f@u); f /= np.linalg.norm(f); o = np.cross(u, f)
    c = w + u*.045*s; sc.cone(m, b, w - u*.01, c + u*.02*s, .027*s, .035*s, .015, sq=(1,1,1))
    for i in range(4):
        a = c + f*(.036 - i*.021)*s + u*.03*s
        if fist: k = a + u*.026*s + o*.0; e = k - o*.03*s*(1 if S=='L' else -1) - u*.005*s; g = e - u*.03*s
        else: k = a + u*.034*s + f*(.004*(1.5-i))*s; e = k + u*(.03-.012*claw)*s - o*(.012+.018*claw)*s*(1 if S=='L' else -1); g = e + u*.012*s
        sc.cone(m, b, a, k, .0125*s, .0115*s, .008); sc.cone(m, b, k, e, .0115*s, .0098*s, .005)
        if claw: sc.cone('nail', b, e, e + (e-k)*.45, .007*s, .002*s, .003)
    t = c + f*.036*s; sc.cone(m, b, t - u*.02*s, t + f*.022*s + u*.012*s, .0135*s, .012*s, .012); sc.cone(m, b, t + f*.022*s + u*.012*s, t + f*.02*s + u*.045*s, .012*s, .0095*s, .005)

def wrap(sc, mat, ctrl, w=.02, th=.0075, tube=0, R=.32, lift=.004, bone='auto', ds=.021, skip=()):
    """A strap that lies on whatever is under it, the whole way. ctrl: [(point inside, direction out)], followed in order; every step is pushed in from outside until it touches."""
    body = Sculpt(); body.P, body.cuts, body.mats = [q for q in sc.P if sc.mats[q.mat] not in skip and q.bone != 'head'], list(sc.cuts), sc.mats
    A = np.array([a for a, _ in ctrl], float); B = np.array([V(*b)/np.linalg.norm(b) for _, b in ctrl]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(A+B*.12, axis=0), axis=1))]
    def lay(t):
        p = np.stack([np.interp(t, L, A[:,i]) for i in range(3)], 1); d = np.stack([np.interp(t, L, B[:,i]) for i in range(3)], 1); d /= np.linalg.norm(d, axis=1)[:,None]; r = np.full(len(t), float(R))
        for _ in range(70): f = body.field(p+d*r[:,None]); r = np.where(f > lift, r-np.clip(f*.7, .0012, .03), r); r = np.maximum(r, 0)
        return p+d*r[:,None]
    q = lay(np.linspace(0, L[-1], max(8, int(L[-1]/.008)))); m = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    for _ in range(3): q[1:-1] = .25*q[:-2]+.5*q[1:-1]+.25*q[2:]                      # it is pulled tight
    n = max(4, int(m[-1]/ds)); u = np.linspace(0, m[-1], n); q = np.stack([np.interp(u, m, q[:,i]) for i in range(3)], 1)
    if tube: [sc.cone(mat, bone, a, b, tube, k=.002) for a, b in zip(q, q[1:])]; return q
    e = .004; g = np.stack([body.field(q+a)-body.field(q-a) for a in np.eye(3)*e], 1); g /= np.linalg.norm(g, axis=1)[:,None]+1e-9
    for i in range(n):
        t = q[min(i+1,n-1)]-q[max(i-1,0)]; t /= np.linalg.norm(t)+1e-9; o = g[i]-t*(g[i]@t); o /= np.linalg.norm(o)+1e-9
        sc.P.append(Prim('box', sc.m(mat), bone, .006, c=q[i], s=V(w, th, ds*.95), R=np.stack([np.cross(o,t), o, t], 1), r=min(th*.7, .005)))
    return q
def sling(sc, mat, a, b, y=0, **k):
    """All the way round: over the shoulder at a and down past the hip at b, both (x, z)."""
    m = V((a[0]+b[0])/2, y, (a[1]+b[1])/2); u = V(a[0]-b[0], 0, a[1]-b[1]); u /= np.linalg.norm(u); h = np.hypot(a[0]-b[0], a[1]-b[1])/2-.02; T = np.linspace(0, 2*pi, 25); return wrap(sc, mat, [(m+u*h*np.cos(t), u*np.cos(t)*(.35 if abs(np.sin(t)) > .3 else 1)+V(0,-np.sin(t),0)) for t in T], **k)
def packstraps(sc, mat, c, x, w=.02, d=.095, **k):
    wrap(sc, mat, [(c+V(x*d*.95,0,.13),(0,1,.35)), (c+V(x*d,0,.15),(0,.15,1)), (c+V(x*d,0,.12),(0,-1,.6)), (c+V(x*d*1.05,0,.02),(0,-1,0)), (c+V(x*d*.95,0,-.09),(x*.45,-1,0)), (c+V(x*d*.6,0,-.13),(x,-.1,0)), (c+V(x*d*.7,0,-.12),(x*.4,1,0))], w=w, R=.24, **k)

def hem(sc, z, tilt=0): sc.cut((0,0,z-.6), (1,1,.6), .006, R=(tilt,0,0), kind='box', r=.002)

def torso(sc, J, m, r=1.0, belly=0, k=.05, chest=1.0, bust=0):
    h = J['hips']; c = J['chest']; s = J['spine']; H_ = J['top'][2]/1.8
    sc.ell(m, 'hips', h+V(0,.01,-.02)*H_, (.155*r*H_,.115*r*H_,.11*H_), k); sc.ell(m, [('spine',.8),('hips',.2)], s+V(0,-.005-.04*belly,.02), (.158*r*H_+.02*belly,.112*r*H_+.06*belly,.17*H_), k)
    sc.ell(m, 'chest', c+V(0,.012,.07)*H_, (.188*chest*r*H_,.126*r*H_,.155*H_), k)
    for S in 'LR': sc.cone(m, [('chest',.6),('uarm'+S,.4)], c+V(0,.01,.17)*H_, J['sh'+S]+V(0,.0,-.005), .07*r*H_, .072*r*H_, .05)
    if bust:
        for x in (-1,1): sc.ell(m, 'chest', c+V(x*.065,-.085,.06)*H_, (.06,.045,.055), .04)

def arm(sc, J, S, up, lo, r=1.0, cuff=None, bare=None, k=.03, rl=None):
    a, e, w = J['sh'+S], J['el'+S], J['wr'+S]; rl = rl or r
    sc.cone(up, 'uarm'+S, a, e, .07*r, .056*r, k); L = w if bare is None else e+(w-e)*bare
    sc.cone(lo, 'farm'+S, e, L, .056*rl, .049*rl, k)
    if bare is not None: sc.cone('skin', 'farm'+S, e, w, .036*rl, .027*rl, .008)
    if cuff: d = (w-e)/np.linalg.norm(w-e); sc.cone(cuff, 'farm'+S, w-d*.03, w-d*.008, .055*rl, .057*rl, .004)

def leg(sc, J, S, m, shoe, r=1.0, bare=None, flare=0):
    a, k, n, t = J['hp'+S], J['kn'+S], J['an'+S], J['to'+S]
    sc.cone(m, 'thigh'+S, a+V(0,0,-.02), k, .088*r, .062*r, .03); e = n + (k-n)*(bare or .07)
    sc.cone(m, 'shin'+S, k, e, .061*r, (.052+flare)*r, .025)
    if bare: sc.cone('skin', 'shin'+S, k, n, .042*r, .03*r, .01)
    if shoe:
        sc.cone(shoe, 'foot'+S, n+V(0,.03,-.03), t+V(0,.02,.012), .047, .043, .02, sq=(1,1,.9)); sc.cone(shoe, [('foot'+S,.6),('shin'+S,.4)], n+V(0,.005,-.01), n+V(0,.005,.06), .046, .049, .02)
        sc.box('sole', 'foot'+S, ((n[0]+t[0])/2, (n[1]+t[1])/2+.005, .012), (.041,.112,.011), .02, r=.008)
    else: sc.cone('skin', 'foot'+S, n+V(0,.02,-.035), t, .035, .03, .02)

def cloth(amp=.006, f=9, stretch=(1,1,.45), seed=0, tear=0):
    f = f*1.7
    def fn(p, det):
        q = p @ rot(18, 24, 0) * np.array([1.15,1.15,.55]); w = .05*np.stack([noise(p,7,3),noise(p,7,4),noise(p,7,5)],1)
        a = ridge(q + w, f, seed); b = ridge((p + w) * np.array([.6,.6,1.7]), f*.9, seed+5); d = .75*amp*(1.25*np.sign(a)*np.abs(a)**1.4 + .8*np.maximum(b,0)**2 - .5) + amp*.35*noise(q, f*2.4, seed+9)
        if det: d = d + .0009*fbm(p, 60, 2, seed)
        return d
    return fn
def fleshy(amp=.002, wrinkle=0):
    return lambda p, det: amp*fbm(p, 28, 3, 2) + (wrinkle*np.maximum(ridge(p*np.array([.6,1,1.8]), 30, 5),0) if wrinkle else 0) + (.0005*noise(p, 240, 6) if det else 0)

def seat(sc, J, m, r): sc.ell(m, 'hips', J['hips']+V(0,.01,-.045), (.155*r+.012,.115*r+.014,.095), .012)      # trousers up to the belt
def bite(sc, bone, p, r=.034, n=(0,-1,0), ribs=0):
    """A piece gone: torn edge, wet inside, bone if it is deep enough."""
    p, n = V(*p), V(*n)/np.linalg.norm(n); u = np.cross(n, (0,0,1.)); u /= np.linalg.norm(u)+1e-9; w = np.cross(n, u)
    for a, k in ((0,.62),(1.3,.5),(2.7,.56),(4.1,.47),(5.3,.52)): sc.cut(p+(u*np.cos(a)+w*np.sin(a)*1.25)*r*.5, (r*k,)*3, .003)
    for a, k in ((.4,.5),(1.9,.44),(3.3,.52),(4.8,.4)): sc.ell('flesh', bone, p-n*r*.50+(u*np.cos(a)+w*np.sin(a)*1.2)*r*.42, (r*k,r*k,r*k*1.3), .004)
    for i in range(ribs): z = (i-(ribs-1)/2)*r*.62; sc.cone('bone', bone, p-n*r*.12+w*z-u*r*.6, p-n*r*.12+w*z+u*r*.6, r*.15, r*.13, .002)
def on(J, a, b, t, d): return J[a]*(1-t)+J[b]*t+V(*d)

def tatter(sc, m, bones, z, rx, ry, n, ln=.09, seed=1, y=.0):
    """Strips of cloth where a hem used to be."""
    r = np.random.default_rng(seed)
    for i in range(n):
        a = 2*np.pi*(i+r.random()*.6)/n; l = ln*r.uniform(.3,1.3)
        for k, w in ((0,1),(1,.55)): sc.box(m, bones, V(np.cos(a)*rx, np.sin(a)*ry+y, z-l*(.25+.5*k)), (r.uniform(.017,.030)*w, .0055, l*.32), .006, R=(0,r.uniform(-9,9),np.degrees(np.arctan2(np.sin(a)/ry, np.cos(a)/rx))-90), r=.003)
def rip(sc, hd, x, s=1.06, n=4):
    """No cheek any more: the back teeth show."""
    q = lambda a,b,c: hd+V(a*x,b,c)*s; sc.cut(q(.047,-.066,.028), (.026*s,.030*s,.021*s), .005); sc.ell('flesh', 'head', q(.021,-.043,.026), (.021*s,.026*s,.020*s), .003)
    for i in range(n):
        for z in (.034,.017): sc.ell('teeth', 'head', q(.0325+.0022*i,-.080+.0110*i,z), (.0050*s,.0062*s,.0072*s), .001)
# ── paint ──────────────────────────────────────────────────────────────────
BLOOD = H('#4e0b10'); BLOODL = H('#7c1518')
def painter(pal, blood=(), bloodamt=0, dirt=.35, feet=.35, eyeglow=0, veins=0, rotten=0):
    """pal: material -> (colour, second colour, roughness, metal, kind)"""
    def paint(name, p, g, ao):
        c0, c1, ro, me, kind = pal.get(name) or dict(flesh=('#7d1c1f','#531114',.3,0,'x'), bone=('#d2c6a2','#ab9c76',.55,0,'x'))[name]; a, b = H(c0), H(c1); n1 = fbm(p, 7, 4, 11); n2 = fbm(p, 45, 3, 21); emi = np.zeros((len(p), 3))
        c = mix(np.tile(a, (len(p), 1)), b, .5 + n1*.9 + n2*.35); r = ro + n2*.12
        if kind == 'skin':
            c = mix(c, c*np.array([1.06,.72,.66]), step(fbm(p, 14, 3, 31), .05, .5)*.55); c *= (1 + .16*n2)[:, None]
            rot_ = getattr(paint, 'rot', None)
            if rot_: c = mix(c, H('#4b1f22'), step(fbm(p, 9, 4, 51), .16, .36)*rot_); c = mix(c, H('#3d4358'), step(ridge(p, 17, 41), .76, 1)*rot_); w = step(-np.linalg.norm((p-paint.mouth)*V(1,.8,.7), axis=1)-.03*fbm(p,30,3,7), -.085, -.05); c = mix(c, BLOOD, w)
            if veins: c = mix(c, H('#3d4358'), step(ridge(p, 17, 41) , .8, 1)*veins)
            if rotten: c = mix(c, H('#4b1f22'), step(fbm(p, 9, 4, 51), .24, .42)*rotten); c = mix(c, H('#6d7046'), step(fbm(p, 5, 3, 61), .1, .45)*.5*rotten)
        elif kind == 'weave': c *= (1 + .10*np.sin(p[:, 0]*900)*np.sin(p[:, 2]*900) + .22*n2)[:, None]
        elif kind == 'camo':
            f1 = fbm(p*V(1,1,.8), 5.5, 4, 131); f2 = fbm(p*V(1,1,.8), 6.5, 4, 141); f3 = fbm(p*V(1,1,.8), 8, 4, 151); c = np.tile(a, (len(p), 1)); c = mix(c, b, step(f1, .02, .07)); c = mix(c, H('#6b5a3c'), step(f2, .12, .17)); c = mix(c, H('#1f2219'), step(f3, .20, .25)); c *= (1 + .08*np.sin(p[:,0]*900)*np.sin(p[:,2]*900) + .14*n2)[:, None]
        elif kind == 'floral':                                              # a holiday shirt: big flowers, small leaves
            f1 = noise(p, 17, 171); f2 = noise(p, 26, 181); c = np.tile(a, (len(p), 1)); c = mix(c, H('#2f8f4a'), step(f2, .60, .64)); c = mix(c, b, step(f1, .63, .66)); c = mix(c, H('#ffe04a'), step(f1, .77, .80)); c *= (1+.10*n2)[:, None]
        elif kind == 'stripe': c = mix(c, b*1.25, step(np.sin(p[:, 0]*150), .82, .95)*.7); c *= (1+.18*n2)[:, None]
        elif kind == 'plaid':
            c = mix(c, b, step(np.sin(p[:, 0]*75), .35, .5)*.55); c = mix(c, b, step(np.sin(p[:, 2]*75), .35, .5)*.55); c *= (1+.15*n2)[:, None]
        elif kind == 'leather': edge = step(-ao, -.98, -.9); c = mix(c, a*1.75, step(ridge(p, 26, 71), .55, 1)*.45); c *= (1+.2*n2)[:, None]; r = r - .14*step(ridge(p, 26, 71), .4, 1)
        elif kind == 'hair': c *= (1 + .55*noise(p*np.array([1,1,.12]), 230, 3))[:, None]
        elif kind == 'vest':                                                # hi-vis with reflective tape
            t = np.maximum(step(-np.abs(p[:,2]-1.075), -.028, -.024), step(-np.abs(p[:,2]-1.215), -.028, -.024)); t = np.maximum(t, step(-np.abs(np.abs(p[:,0])-.105), -.026, -.022)*step(p[:,2], 1.2, 1.21)); c *= (1+.12*n2)[:, None]
            c = mix(c, H('#d5d9dc'), t); r = r*(1-t)+.35*t; gap = step(-np.abs(p[:,0]+.004), -.034, -.028)*(p[:,1] < 0); c = mix(c, H('#25344f'), np.maximum(gap, step(-p[:,2], -1.0, -.985))); t = t*step(p[:,2], .985, 1.0); emi = np.tile(H('#c9d4e0')*.34, (len(p),1))*(t*(1-gap))[:, None]
        elif kind == 'dead': pass
        elif kind == 'eye':
            for e in paint.eyes:
                w = np.linalg.norm(p - e, axis=1) < .03; f = np.hypot(p[:,0]-e[0], p[:,2]-e[2]); f = np.where(w, f, 9)
                c = mix(c, H(paint.iris), step(-f, -.0082, -.0070)*(0 if eyeglow else 1)); c = mix(c, H('#0b0908'), step(-f, -.0042, -.0032)); emi = emi
            if eyeglow: emi = c*eyeglow
        if kind not in ('eye', 'metal', 'teeth'):
            c = mix(c, c*np.array([.42,.38,.34]), step(fbm(p, 5, 4, 81), .02, .5)*dirt); c = mix(c, H('#1d1a18'), step(-p[:, 2], -.42, 0)*feet*(.7+n1))
        wet_ = np.zeros(len(p))
        for (bx, by, bz, br, amt) in blood:
            q = p - V(bx, by, bz); dist = np.linalg.norm(q*np.array([1,1,.75]), axis=1) + .5*br*fbm(p, 13, 4, 91); w = step(-dist, -br*.8, -br*.55)*amt*step(fbm(p, 22, 3, 97), -.35, -.1)
            c = mix(c, mix(np.tile(BLOOD, (len(p),1)), BLOODL, .5+n2), w); r = r*(1-w) + .42*w; wet_ = np.maximum(wet_, w)
        if bloodamt: w = step(fbm(p, 11, 4, 95), .5-bloodamt, .6-bloodamt); c = mix(c, np.tile(BLOOD, (len(p),1)), w*.9); r = r*(1-w) + .42*w; wet_ = np.maximum(wet_, w)
        if getattr(paint, 'tags', None):                                    # red: which part this is, so the game can dye it. blue: trousers
            t = paint.tags.get(name, 'skin' if kind == 'skin' else 'x'); paint.part = {'top':.5+.5*(1-wet_), 'skin':np.zeros(len(p)), 'hair':np.full(len(p), .27)}.get(t, np.full(len(p), .5)); me = 0
            if t == 'pants': return np.clip(c, 0, 1), np.clip(r, .12, 1), 1-wet_, emi
        return np.clip(c, 0, 1), np.clip(r, .12, 1), np.full(len(p), float(me)), emi
    paint.eyes = []; paint.iris = '#4a3420'; paint.pal = pal; return paint

# ── the cast ───────────────────────────────────────────────────────────────
def cap(sc, J, m='cap', s=1.12, visor='visor', badge='brass'):
    q = lambda x,y,z: J['head']+V(x,y,z)*s
    sc.cyl(m, 'head', q(0,.012,.168), (.098*s,.108*s,.026), .01, R=(-5,0,0), r=.008); sc.cyl(m, 'head', q(0,.012,.214), (.135*s,.142*s,.02), .03, R=(-9,0,0), r=.018); sc.ell(m, 'head', q(0,.015,.222), (.118*s,.126*s,.032), .02, R=(-9,0,0))
    sc.torus('band', 'head', q(0,.012,.168), (.1*s,.11*s,1), .013, .003, R=(-5,0,0)); sc.ell(visor, 'head', q(0,-.115,.146), (.082*s,.062*s,.008), .006, R=(14,0,0)); sc.ell(badge, 'head', q(0,-.112,.196), (.02,.009,.022), .002)

def hero():
    J = joints(1.02, 1.16); sc = Sculpt(); torso(sc, J, 'vest', 1.2, belly=.42, chest=1.08); c = J['chest']; h = J['hips']; hd = J['head']
    for x in (-1, 1): sc.cone('coat', [('hips',.5),('thigh'+('L' if x>0 else 'R'),.5)], (x*.085,.02,.97), (x*.125,.02,.70), .125, .142, .03)
    hem(sc, .70); sc.cut((0,.2,.78), (.012,.2,.12), .01, kind='box'); head(sc, J, s=1.12, jaw=1.15, brow=1.1, nose=1.06, hairy='beard')
    for S, x in (('L',1),('R',-1)):
        arm(sc, J, S, 'coat', 'coat', 1.2, cuff='cuff'); hand(sc, J, S, 'glove', 1.2, fist=True); leg(sc, J, S, 'pants', 'boot', 1.14); sc.torus('gold', 'farm'+S, J['wr'+S]*.72+J['el'+S]*.28, (.06,.06,1), .006, .002, R=(0,x*45,0))
        sc.box('coat', [('chest',.7),('uarm'+S,.3)], J['sh'+S]+V(-x*.03,0,.075), (.062,.05,.012), .01, R=(0,x*20,0), r=.008); sc.ell('gold', [('chest',.7),('uarm'+S,.3)], J['sh'+S]+V(-x*.065,0,.09), (.01,.01,.006), .002)
        sc.box('coat', 'chest', c+V(x*.045,-.128,.2), (.03,.016,.06), .012, R=(-18,0,x*-24), r=.012)
    sc.torus('coat', [('chest',.6),('neck',.4)], c+V(0,.01,.235), (.094,.09,1), .03, .02, R=(-14,0,0)); sc.cone('tie', 'chest', c+V(0,-.128,.2), c+V(0,-.158,.05), .015, .022, .003, sq=(1,.5,1))
    sc.torus('belt', [('hips',.5),('spine',.5)], h+V(0,-.01,.045), (.178,.154,1), .02, .004); sc.box('gold', [('hips',.5),('spine',.5)], h+V(0,-.172,.045), (.036,.012,.028), .003, r=.007)
    sling(sc, 'strap', (-.133,1.47), (.205,.955), w=.024)                                          # ticket bag on a strap, all the way over the shoulder
    sc.box('bag', [('hips',.7),('thighL',.3)], (.235,.0,.93), (.045,.11,.085), .008, r=.02); sc.box('bag', [('hips',.7),('thighL',.3)], (.262,.0,.965), (.03,.115,.045), .004, r=.015); sc.box('gold', [('hips',.7),('thighL',.3)], (.293,.0,.94), (.006,.02,.016), .002, r=.004)
    q = lambda x,y,z: hd+V(x,y,z)*1.12
    sc.ell('beard', 'head', q(0,-.055,.012), (.066,.052,.05), .02); sc.ell('beard', 'head', q(0,-.06,-.018), (.05,.038,.034), .025)
    for x in (-1,1): sc.ell('beard', 'head', q(x*.062,-.02,.045), (.02,.035,.05), .015); sc.cone('beard', 'head', q(0,-.1,.045), q(x*.035,-.088,.03), .011, .006, .008)
    sc.ell('hair', 'head', q(0,.03,.1), (.09,.09,.085), .01); cap(sc, J)
    sc.folds = {'coat': cloth(.006, 9), 'vest': cloth(.0045, 8), 'pants': cloth(.007, 10, seed=3), 'skin': fleshy(.0014), 'glove': fleshy(.0018), 'beard': lambda p,d: .004*noise(p*V(1,1,.25), 95, 2), 'hair': lambda p,d: .003*noise(p*V(1,1,.2), 90, 4), 'cap': cloth(.0015, 12), 'bag': cloth(.002, 10)}
    pal = dict(skin=('#c08c6a','#a06c4e',.62,0,'skin'), lip=('#8d5546','#7d4a3e',.5,0,'skin'), eye=('#e9e4d8','#d8d0c0',.2,0,'eye'), coat=('#2b3c5e','#1f2d49',.9,0,'weave'), cuff=('#223150','#1a2740',.88,0,'weave'), pants=('#26304a','#1b2338',.92,0,'weave'), vest=('#f26a1b','#d9560f',.8,0,'vest'), tie=('#a3242c','#7d1a20',.7,0,'weave'),
        boot=('#1f1a18','#141110',.45,0,'leather'), sole=('#15120f','#0f0d0b',.9,0,'x'), belt=('#1a1513','#110e0d',.55,0,'leather'), strap=('#3d2a1c','#2b1d13',.7,0,'leather'), bag=('#6b4427','#4c2f1a',.68,0,'leather'), gold=('#e0ad48','#b07f2c',.3,1,'metal'), brass=('#e8b650','#b07f2c',.28,1,'metal'), glove=('#2c2623','#1d1917',.75,0,'leather'),
        beard=('#4a3626','#2b1e14',.88,0,'hair'), hair=('#33241b','#1d140e',.88,0,'hair'), cap=('#253553','#1a2740',.85,0,'weave'), band=('#a3242c','#7d1a20',.7,0,'weave'), visor=('#0d0d10','#08080a',.25,0,'x'))
    return J, sc, painter(pal, dirt=.2), 12000, 1024

def walker():
    J = joints(1.0, 1.0); sc = Sculpt(); head(sc, J, s=1.06, gaunt=1, open_=1.2, brow=1.15); torso(sc, J, 'jacket', .98); c = J['chest']; hd = J['head']
    arm(sc, J, 'L', 'jacket', 'jacket', .95, cuff='shirt'); arm(sc, J, 'R', 'jacket', 'jacket', .95, bare=.38)
    for S in 'LR': hand(sc, J, S, s=1.08, claw=.6)
    leg(sc, J, 'L', 'pants', 'shoe', .92); leg(sc, J, 'R', 'pants', 'shoe', .92, bare=.45)
    sc.box('shirt', 'chest', c+V(0,-.098,.09), (.048,.022,.135), .008, R=(-5,0,0), r=.012); sc.cone('shirt', [('chest',.7),('neck',.3)], c+V(0,-.02,.215), c+V(0,-.02,.235), .072, .066, .01)
    sc.cone('tie', 'chest', c+V(.0,-.118,.185), c+V(.012,-.132,.07), .014, .019, .003, sq=(1,.5,1)); sc.cone('tie', [('chest',.4),('spine',.6)], c+V(.012,-.13,.07), c+V(.03,-.12,-.07), .02, .016, .003, sq=(1,.5,1))
    for x in (-1,1): sc.box('jacket', 'chest', c+V(x*.06,-.112,.12), (.026,.012,.1), .006, R=(-4,x*14,x*-14), r=.008); sc.cone('jacket', [('hips',.7),('thigh'+('L' if x>0 else 'R'),.3)], (x*.075,.01,1.0), (x*.09,.01,.84), .095, .088, .03)
    sc.cut(c+V(-.12,-.09,-.02), (.055,.06,.06), .008); sc.ell('flesh', 'chest', c+V(-.095,-.045,-.02), (.06,.055,.07), .004)
    for i in range(3): sc.cone('bone', 'chest', c+V(-.135,-.075+.004*i,-.055+i*.034), c+V(-.055,-.112,-.045+i*.034), .0085, .0075, .003)
    sc.ell('hair', 'head', hd+V(.012,.035,.155)*1.06, (.09,.088,.086), .006); sc.ell('hair', 'head', hd+V(.035,-.05,.205)*1.06, (.055,.045,.022), .012)
    sc.cut(hd+V(-.07,.0,.2)*1.06, (.045,.06,.05), .006); sc.ell('flesh', 'head', hd+V(-.036,.004,.150)*1.06, (.041,.056,.043), .004)
    tatter(sc, 'jacket', [('hips',.6),('thighL',.2),('thighR',.2)], .905, .180, .108, 10, .12, 2); rip(sc, hd, 1); seat(sc, J, 'pants', .98); bite(sc, 'farmL', on(J,'elL','wrL',.35,(.0,-.045,0)), .030, ribs=1); bite(sc, 'uarmR', on(J,'shR','elR',.35,(-.045,-.045,0)), .036, (-.6,-1,0)); bite(sc, 'thighL', on(J,'hpL','knL',.62,(.0,-.068,0)), .036)
    sc.folds = {'jacket': cloth(.0075, 10), 'pants': cloth(.0075, 10, seed=5), 'shirt': cloth(.003, 16), 'skin': fleshy(.0025, .0012), 'flesh': lambda p,d: .004*fbm(p,45,3), 'hair': lambda p,d: .005*noise(p*V(1,1,.3), 80, 2)}
    pal = dict(skin=('#8fae8f','#6d8a74',.55,0,'skin'), eye=('#e8f2b0','#d5e09a',.3,0,'eye'), mouth=('#3a0b10','#240608',.3,0,'x'), teeth=('#cbbd8c','#a4935f',.4,0,'teeth'), nail=('#3d3a2c','#2a271c',.5,0,'x'), jacket=('#4a7674','#375c5e',.85,0,'weave'),
        shirt=('#c3c4b4','#9b9c8c',.85,0,'weave'), tie=('#8c2430','#6a1822',.7,0,'stripe'), pants=('#2f3b48','#232c37',.88,0,'weave'), shoe=('#221c1a','#171312',.45,0,'leather'), sole=('#12100e','#0c0a09',.9,0,'x'), flesh=('#7d1c1f','#531114',.3,0,'x'), bone=('#d2c6a2','#ab9c76',.55,0,'x'), hair=('#3a3630','#23211d',.9,0,'hair'))
    return J, sc, painter(pal, [(0,-.12,1.35,.17,.95),(0,-.09,1.57,.05,.9),(-.1,-.1,1.24,.12,1),(.3,0,1.1,.09,.8),(-.36,0,1.02,.09,.8)], .05, eyeglow=.75, veins=.6, rotten=.7), 8000, 1024

def walker2():
    """From the office: blouse, skirt, long hair, one shoe."""
    J = joints(.96, .88); sc = Sculpt(); head(sc, J, s=1.03, gaunt=1, open_=1.5, jaw=.86, brow=.8, nose=.9); torso(sc, J, 'blouse', .88, bust=1); c = J['chest']; hd = J['head']; h = J['hips']
    arm(sc, J, 'L', 'blouse', 'blouse', .80, bare=.30); arm(sc, J, 'R', 'blouse', 'blouse', .80, cuff='blouse')
    for S, x in (('L',1),('R',-1)):
        hand(sc, J, S, s=1.0, claw=.8); sc.cone('skirt', [('hips',.45),('thigh'+S,.55)], (x*.055,.01,.96), (x*.10,.0,.56), .102, .118, .045)
    hem(sc, .565); [leg(sc, J, S, 'skin', 'shoe' if S == 'L' else None, .74) for S in 'LR']; seat(sc, J, 'skirt', .88); sc.torus('belt', 'hips', h+V(0,.0,.05), (.128,.098,1), .012, .003); tatter(sc, 'skirt', [('thighL',.5),('thighR',.5)], .575, .19, .115, 9, .13, 3); tatter(sc, 'blouse', [('hips',.7),('spine',.3)], .985, .135, .105, 8, .07, 5)
    for x in (-1,1): sc.cone('blouse', [('chest',.7),('neck',.3)], c+V(x*.012,-.092,.16), c+V(x*.052,-.045,.215), .013, .011, .004)
    sc.ell('hair', 'head', hd+V(0,.028,.15)*1.03, (.094,.096,.092), .006); sc.ell('hair', 'head', hd+V(.012,-.035,.190), (.078,.062,.034), .014)
    for i in range(13): a = -.35+i*.32; q = V(np.cos(a)*.083, np.sin(a)*.083+.025, 0); sc.cone('hair', [('head',.75),('neck',.25)], hd+q+V(0,0,.13), hd+q*1.18+V(.006*(i%3-1),.012,-.10-.035*(i%4)), .023, .007, .012)
    for x in (-1,): sc.cone('hair', 'head', hd+V(.035,-.082,.185), hd+V(.068,-.088,.05), .017, .005, .008)
    rip(sc, hd, -1, 1.03); bite(sc, 'chest', c+V(.085,-.085,.14), .036, ribs=2); bite(sc, 'farmL', on(J,'elL','wrL',.5,(0,-.028,0)), .022, ribs=1); bite(sc, 'thighR', on(J,'hpR','knR',.93,(0,-.05,0)), .030); bite(sc, 'shinL', on(J,'knL','anL',.45,(0,-.04,0)), .026, ribs=1)
    sc.folds = {'blouse': cloth(.0055, 12), 'skirt': cloth(.006, 9, seed=5), 'skin': fleshy(.0022, .001), 'hair': lambda p,d: .005*noise(p*V(1,1,.16), 105, 2), 'flesh': lambda p,d: .004*fbm(p,45,3)}
    pal = dict(skin=('#a9b8a4','#869a88',.52,0,'skin'), eye=('#e8f2b0','#d5e09a',.3,0,'eye'), mouth=('#3a0b10','#240608',.3,0,'x'), teeth=('#cbbd8c','#a4935f',.4,0,'teeth'), nail=('#5a1018','#3a0a10',.35,0,'x'), blouse=('#b9b4a4','#94907f',.85,0,'weave'), belt=('#1f1a18','#141110',.45,0,'leather'),
        skirt=('#3b3a44','#2b2a33',.88,0,'weave'), shoe=('#221c1a','#171312',.35,0,'leather'), sole=('#12100e','#0c0a09',.9,0,'x'), hair=('#4a3426','#2e1f16',.85,0,'hair'))
    return J, sc, painter(pal, [(0,-.11,1.28,.15,.95),(0,-.09,1.51,.055,1),(.05,-.1,.8,.12,.7),(.36,0,1.0,.10,.9)], .05, eyeglow=.8, veins=.7, rotten=.55), 8500, 1024

def walker3():
    """A big man in what he slept in: bald, T-shirt too short for him, jogging trousers, bare feet."""
    J = joints(1.03, 1.16, 1.02); sc = Sculpt(); J['head'] += V(0,-.02,-.01); J['top'] += V(0,-.02,-.01); head(sc, J, s=1.1, jaw=1.28, open_=1.3, brow=1.25, nose=1.1); torso(sc, J, 'skin', 1.18, belly=1.25, chest=1.04, k=.06); c = J['chest']; hd = J['head']; h = J['hips']
    sc.ell('skin', 'head', hd+V(0,-.045,-.008), (.074,.062,.040), .03); sc.ell('tee', 'chest', c+V(0,.006,.072), (.238,.166,.172), .02); sc.ell('tee', [('spine',.6),('chest',.4)], c+V(0,-.045,-.07), (.212,.185,.135), .04)
    sc.cut(c+V(0,-.08,.262), (.082,.10,.062), .01); sc.ell('skin', [('chest',.7),('neck',.3)], c+V(0,-.02,.18), (.10,.075,.07), .01)
    for S, x in (('L',1),('R',-1)):
        arm(sc, J, S, 'skin', 'skin', 1.16, k=.035); sc.cone('tee', 'uarm'+S, J['sh'+S], J['sh'+S]*.45+J['el'+S]*.55, .098, .092, .03); hand(sc, J, S, s=1.22, claw=.4); leg(sc, J, S, 'sweats', None, 1.24)
        for i in range(4): a = i*1.57+.4; q = J['sh'+S]*.45+J['el'+S]*.55; sc.cone('tee', 'uarm'+S, q+V(np.cos(a)*.03,np.sin(a)*.08,.02), q+V(np.cos(a)*.03+x*.035,np.sin(a)*.085,-.045-.02*(i%2)), .018, .004, .006)
    seat(sc, J, 'sweats', 1.25); sc.torus('sweats', 'hips', h+V(0,-.012,.03), (.19,.155,1), .022, .01); tatter(sc, 'tee', [('spine',.8),('hips',.2)], c[2]-.165, .205, .185, 12, .10, 7, -.045)
    for x in (-1,1): sc.cone('cord', 'hips', h+V(x*.012,-.176,.03), h+V(x*.028,-.188,-.075), .005, .004, .002)
    for i in range(9): r = np.random.default_rng(i+40).random(3); sc.cone('hair', 'head', hd+V((r[0]-.5)*.15,.07+r[1]*.02,.10+r[2]*.05), hd+V((r[0]-.5)*.19,.10+r[1]*.03,.055+r[2]*.04), .012, .003, .006)
    rip(sc, hd, 1, 1.1, 5); bite(sc, 'spine', J['spine']+V(-.07,-.175,.03), .052, (-.3,-1,0)); bite(sc, 'farmR', on(J,'elR','wrR',.45,(0,-.045,0)), .034, ribs=2); bite(sc, 'uarmL', on(J,'shL','elL',.80,(.05,-.05,0)), .034, (.6,-1,0)); bite(sc, 'head', hd+V(-.05,-.02,.215)*1.0, .034, (-.5,-.2,1))
    sc.folds = {'tee': cloth(.0065, 9), 'sweats': cloth(.0085, 9, seed=5), 'skin': fleshy(.0034, .0012), 'flesh': lambda p,d: .004*fbm(p,45,3), 'hair': lambda p,d: .003*noise(p*V(1,1,.3), 90, 2)}
    pal = dict(skin=('#a3a98a','#838b70',.5,0,'skin'), eye=('#e8f2b0','#d5e09a',.3,0,'eye'), mouth=('#3a0b10','#240608',.3,0,'x'), teeth=('#b8a878','#8a7a4e',.4,0,'teeth'), nail=('#3d3a2c','#2a271c',.5,0,'x'), lip=('#6a4a48','#543a3a',.4,0,'skin'),
        tee=('#8f8d84','#6d6b64',.9,0,'weave'), sweats=('#4a4e57','#363941',.92,0,'weave'), cord=('#c8c2b2','#a59f8d',.8,0,'x'), hair=('#5a5044','#3a332b',.9,0,'hair'))
    return J, sc, painter(pal, [(0,-.18,1.24,.17,.9),(0,-.09,1.57,.07,1),(-.07,-.2,1.05,.13,.9),(-.42,0,1.05,.10,.9)], .05, eyeglow=.75, veins=.75, rotten=.75), 8500, 1024

def runner2():
    """She went for a run and is still at it: singlet, shorts, ponytail, headband."""
    J = joints(.98, .86, 1.05); sc = Sculpt(); head(sc, J, s=1.0, gaunt=1, open_=2.0, jaw=.86, brow=.95, nose=.95); torso(sc, J, 'singlet', .80, bust=1); c = J['chest']; hd = J['head']; h = J['hips']
    for S, x in (('L',1),('R',-1)):
        sc.ell('skin', [('chest',.4),('uarm'+S,.6)], J['sh'+S], (.066,.064,.064), .02); arm(sc, J, S, 'skin', 'skin', .74); hand(sc, J, S, s=1.02, claw=1); leg(sc, J, S, 'skin', 'sneaker', .78)
        sc.cone('shorts', [('hips',.3),('thigh'+S,.7)], J['hp'+S]+V(0,0,.0), J['hp'+S]*.60+J['kn'+S]*.40, .088, .092, .03); sc.torus('band', 'farm'+S, J['wr'+S]*.86+J['el'+S]*.14, (.030,.030,1), .010, .003, R=(0,x*45,0)) if S == 'L' else None
    seat(sc, J, 'shorts', .82); tatter(sc, 'singlet', [('hips',.6),('spine',.4)], 1.0, .125, .092, 10, .11, 9); tatter(sc, 'shorts', 'thighR', .72, .085, .085, 6, .07, 4); 
    sc.cut(c+V(-.055,-.10,-.10), (.055,.06,.075), .006); sc.ell('flesh', 'spine', c+V(-.045,-.045,-.10), (.055,.045,.075), .004)
    for i in range(4): sc.cone('bone', 'chest', c+V(-.10,-.060,-.145+i*.030), c+V(-.015,-.088,-.135+i*.030), .0078, .0068, .003)
    sc.ell('hair', 'head', hd+V(0,.020,.158), (.089,.098,.086), .006); sc.torus('band', 'head', hd+V(0,.008,.155), (.087,.098,1), .0125, .003, R=(-10,0,0)); sc.ell('hair', 'head', hd+V(0,.115,.175), (.03,.03,.03), .012)
    for i in range(5): sc.cone('hair', [('head',.8),('neck',.2)], hd+V((i-2)*.008,.125,.175), hd+V((i-2)*.026,.185+.01*(i%2),.0-.03*(i%3)), .021, .005, .012)
    for x in (-1,1): sc.cone('hair', 'head', hd+V(x*.06,-.06,.15), hd+V(x*.078,-.066,.03), .010, .003, .006)
    rip(sc, hd, 1, 1.0); bite(sc, 'thighL', on(J,'hpL','knL',.72,(0,-.055,0)), .034, ribs=1); bite(sc, 'uarmR', on(J,'shR','elR',.55,(-.03,-.035,0)), .028, (-.6,-1,0), ribs=1); bite(sc, 'shinR', on(J,'knR','anR',.4,(0,-.04,0)), .024)
    sc.folds = {'singlet': cloth(.0045, 13), 'shorts': cloth(.005, 12, seed=5), 'skin': fleshy(.0022, .0014), 'hair': lambda p,d: .005*noise(p*V(1,1,.18), 100, 2), 'flesh': lambda p,d: .004*fbm(p,45,3)}
    pal = dict(skin=('#c0c4b2','#979e8c',.48,0,'skin'), eye=('#ffb066','#ff9a48',.3,0,'eye'), mouth=('#3a0b10','#1c0507',.3,0,'x'), teeth=('#d8cda0','#a4935f',.4,0,'teeth'), nail=('#2d2a20','#1d1b14',.5,0,'x'), singlet=('#4f8f8a','#3a6d6a',.8,0,'weave'), shorts=('#2c2f38','#1f2128',.85,0,'weave'),
        band=('#c9c4b6','#9d988a',.85,0,'weave'), sneaker=('#c9c4b6','#8f8b80',.75,0,'weave'), sole=('#d8d4c8','#a8a498',.8,0,'x'), hair=('#7a5a34','#543c22',.88,0,'hair'))
    return J, sc, painter(pal, [(-.03,-.1,1.17,.13,.9),(0,-.09,1.54,.055,1),(-.42,0,1.0,.10,.9),(.12,-.05,.68,.09,.8)], .04, eyeglow=1.0, veins=.9, rotten=.45), 8500, 1024

TAGS = dict(jacket='top', hoodie='top', blouse='top', tee='top', singlet='top', pants='pants', jeans='pants', skirt='pants', sweats='pants', shorts='pants', hair='hair')      # what the game may dye
DYED = ('walker','walker2','walker3','runner','runner2'); FACES = DYED + ('brute','crawler','guard','inspector','bride')

def runner():
    J = joints(1.0, .93, 1.08); sc = Sculpt(); head(sc, J, s=1.02, gaunt=1, open_=1.9, jaw=.92, brow=1.2); torso(sc, J, 'hoodie', .86); c = J['chest']; hd = J['head']
    arm(sc, J, 'L', 'hoodie', 'hoodie', .84, bare=.55); arm(sc, J, 'R', 'hoodie', 'hoodie', .84, bare=.2)
    for S in 'LR': hand(sc, J, S, s=1.08, claw=1); leg(sc, J, S, 'jeans', 'sneaker', .82, bare=.3 if S=='L' else None)
    sc.torus('hoodie', [('chest',.6),('neck',.4)], c+V(0,.03,.225), (.088,.092,1), .034, .02, R=(-22,0,0)); sc.ell('hoodie', 'chest', c+V(0,.115,.2), (.085,.045,.075), .02, R=(25,0,0))
    sc.cut(c+V(.04,-.12,-.02), (.075,.075,.1), .008); sc.ell('skin', 'chest', c+V(.03,-.04,.0), (.1,.06,.13), .004)
    for x in (-1,1):
        for i in range(4): sc.cone('skin', 'chest', c+V(.03+x*.012,-.098,.055-i*.034), c+V(.03+x*.07,-.075,.045-i*.036), .0085, .008, .01)
    for x in (-1,1): sc.cone('cord', 'chest', c+V(x*.03,-.1,.19), c+V(x*.034,-.118,.1), .005, .004, .002)
    sc.box('hoodie', [('spine',.8),('hips',.2)], c+V(0,-.1,-.17), (.085,.018,.045), .01, r=.015); sc.torus('hoodie', 'hips', J['hips']+V(0,.0,.04), (.128,.1,1), .02, .02)
    for i in range(16):
        a = np.random.default_rng(i).random(3); sc.cone('hair', 'head', hd+V((a[0]-.5)*.12,.0+a[1]*.08,.2+a[2]*.02), hd+V((a[0]-.5)*.2,.04+a[1]*.12,.245+a[2]*.03), .016, .003, .008)
    sc.ell('hair', 'head', hd+V(0,.03,.15), (.088,.09,.088), .008)
    tatter(sc, 'hoodie', [('hips',.8),('spine',.2)], .985, .125, .10, 9, .09, 6); rip(sc, hd, -1, 1.02); bite(sc, 'uarmL', on(J,'shL','elL',.25,(.045,-.04,.01)), .036, (.7,-1,0)); bite(sc, 'thighR', on(J,'hpR','knR',.6,(0,-.058,0)), .038); bite(sc, 'farmR', on(J,'elR','wrR',.55,(0,-.03,0)), .022, ribs=1)
    sc.folds = {'hoodie': cloth(.007, 11), 'jeans': cloth(.0065, 12, seed=5), 'skin': fleshy(.0022, .0014), 'hair': lambda p,d: .004*noise(p*V(1,1,.3), 90, 2)}
    pal = dict(skin=('#c2cbb8','#98a58f',.5,0,'skin'), eye=('#ffb066','#ff9a48',.3,0,'eye'), mouth=('#3a0b10','#1c0507',.3,0,'x'), teeth=('#d8cda0','#a4935f',.4,0,'teeth'), nail=('#2d2a20','#1d1b14',.5,0,'x'), hoodie=('#b04a32','#883423',.92,0,'weave'),
        cord=('#d8d2c2','#b5af9d',.8,0,'x'), jeans=('#3c4d66','#2b384c',.9,0,'weave'), sneaker=('#c9c4b6','#8f8b80',.75,0,'weave'), sole=('#d8d4c8','#a8a498',.8,0,'x'), hair=('#6b5436','#48371f',.9,0,'hair'))
    return J, sc, painter(pal, [(.03,-.1,1.24,.12,.8),(0,-.09,1.57,.055,1),(-.45,0,1.0,.12,.9),(.45,0,.98,.1,.8)], .04, eyeglow=1.0, veins=.85, rotten=.45), 8000, 1024

def brute():
    J = joints(1.16, 1.42, 1.12); sc = Sculpt(); J['neck'] += V(0,-.05,-.02); J['head'] += V(0,-.09,-.045); J['top'] += V(0,-.09,-.045)
    head(sc, J, s=1.1, jaw=1.45, open_=1.1, brow=1.6, nose=.9); torso(sc, J, 'shirt', 1.42, belly=2.1, chest=1.12, k=.07); c = J['chest']; hd = J['head']; h = J['hips']
    for S, x in (('L',1),('R',-1)):
        sc.ell('skin', [('chest',.5),('uarm'+S,.5)], J['sh'+S]+V(-x*.03,.02,.05), (.15,.13,.12), .05); arm(sc, J, S, 'skin', 'skin', 1.95, k=.04, rl=1.85); hand(sc, J, S, s=1.75, claw=.35); leg(sc, J, S, 'pants', 'boot', 1.62)
        wrap(sc, 'strap', [(c+V(x*.115,0,-.06),(0,-1,0)),(c+V(x*.125,0,.08),(0,-1,.1)),(c+V(x*.14,0,.16),(0,-1,.8)),(c+V(x*.145,.02,.18),(0,.1,1)),(c+V(x*.12,.02,.12),(0,1,.5)),(c+V(x*.06,.02,-.04),(0,1,0))], w=.030, th=.011, R=.50)
        sc.torus('iron', 'farm'+S, J['wr'+S]*.86+J['el'+S]*.14, (.078,.078,1), .017, .003, R=(0,x*45,0))
    sc.box('apron', [('spine',.8),('hips',.2)], c+V(0,-.262,-.17), (.17,.022,.17), .015, R=(8,0,0), r=.03); sc.torus('strap', 'hips', h+V(0,-.03,.05), (.24,.21,1), .026, .01)
    for i in range(6): sc.cone('stitch', 'spine', c+V(-.1+i*.034,-.293+.003*abs(i-3),-.13+i*.012), c+V(-.085+i*.034,-.293+.003*abs(i-3),-.08+i*.012), .006, k=.002)
    for i in range(7): sc.cone('stitch', 'head', hd+V(-.05+i*.012,-.035-.004*i,.262-.004*i), hd+V(-.036+i*.012,-.03-.004*i,.262-.006*i), .0045, k=.002)
    sc.box('iron', 'chest', c+V(.13,.21,.17), (.02,.05,.02), .003, R=(20,0,25)); sc.cone('wood', 'chest', c+V(.13,.2,.17), c+V(.2,.42,.33), .02, .018, .003)    # a cleaver handle in the back
    bite(sc, 'uarmL', on(J,'shL','elL',.3,(.075,-.075,.02)), .055, (.7,-1,.2)); bite(sc, 'farmR', on(J,'elR','wrR',.4,(0,-.075,0)), .046, ribs=2); bite(sc, 'chest', J['chest']+V(-.12,-.185,.10), .05, ribs=3)
    sc.folds = {'shirt': cloth(.009, 8), 'pants': cloth(.011, 7, seed=5), 'skin': fleshy(.005, .0015), 'apron': cloth(.006, 9)}
    pal = dict(skin=('#a7af8c','#828c70',.55,0,'skin'), eye=('#f5eda8','#e5d890',.3,0,'eye'), mouth=('#3a0b10','#1c0507',.3,0,'x'), teeth=('#b8a878','#8a7a4e',.4,0,'teeth'), nail=('#35311f','#242114',.5,0,'x'), shirt=('#8d8390','#6b6370',.9,0,'stripe'), apron=('#c9bfae','#9d9382',.7,0,'weave'),
        strap=('#3b2a20','#2a1d16',.6,0,'leather'), iron=('#6a6d72','#45474b',.45,1,'metal'), wood=('#7a5230','#543821',.7,0,'x'), stitch=('#1d1716','#120e0d',.7,0,'x'), pants=('#4a4550','#35313b',.9,0,'weave'), boot=('#2a211c','#1a1512',.55,0,'leather'), sole=('#12100e','#0c0a09',.9,0,'x'))
    return J, sc, painter(pal, [(0,-.35,1.28,.24,.95),(0,-.2,1.75,.07,.9),(.05,.25,1.6,.12,.8),(-.65,0,.95,.17,.85),(.65,0,.95,.13,.8)], .03, eyeglow=.7, veins=.7, rotten=.6), 9000, 1024

def crawler():
    J = joints(1.0, 1.0, 1.1); sc = Sculpt(); head(sc, J, s=1.06, gaunt=1, open_=1.6, brow=1.1); torso(sc, J, 'shirt', .93); c = J['chest']; hd = J['head']; h = J['hips']
    arm(sc, J, 'L', 'shirt', 'shirt', .92, bare=.1); arm(sc, J, 'R', 'shirt', 'shirt', .92, bare=.6)
    for S, x in (('L',1),('R',-1)):
        hand(sc, J, S, s=1.12, claw=1); k = J['kn'+S]; a = J['hp'+S]; e = a + (k-a)*(.75 if S=='L' else .42)
        sc.cone('pants', 'thigh'+S, a, e, .085, .075, .03); sc.cone('flesh', 'thigh'+S, e-V(0,0,-.02), e-V(0,0,.03), .062, .045, .006); sc.cone('bone', 'thigh'+S, e, e-V(0,0,.085), .018, .022, .004)
    for i in range(6): a = i*1.1; sc.cone('flesh', 'hips', h+V(.03*cos(a),.0,-.09-i*.055), h+V(.045*cos(a+1.1),.03*sin(a),-.145-i*.055), .024-.0015*i, k=.012)
    sc.cut(c+V(0,.14,-.02), (.055,.06,.17), .01); sc.ell('flesh', [('chest',.6),('spine',.4)], c+V(0,.055,-.02), (.075,.05,.17), .004)
    for i in range(7): sc.ell('bone', 'chest' if i>3 else 'spine', c+V(0,.105,-.15+i*.042), (.017,.02,.014), .004)
    sc.torus('pants', 'hips', h+V(0,0,.05), (.13,.098,1), .018, .02); sc.ell('hair', 'head', hd+V(0,.03,.15), (.092,.094,.09), .008)
    for i in range(22): a = np.random.default_rng(i+40).random(3); y = .02+a[1]*.1; x = (a[0]-.5)*.17; sc.cone('hair', [('head',.75),('neck',.25)], hd+V(x*.8,y,.17), hd+V(x*1.35,y+.05,-.06+a[2]*.05), .02, .006, .012)
    bite(sc, 'chest', J['chest']+V(.07,.12,.06), .05, (0,1,.2), ribs=3); bite(sc, 'uarmR', on(J,'shR','elR',.4,(-.04,-.04,0)), .034, (-.6,-1,0)); bite(sc, 'farmL', on(J,'elL','wrL',.4,(0,-.034,0)), .026, ribs=1)
    sc.folds = {'shirt': cloth(.007, 11), 'pants': cloth(.007, 10, seed=5), 'skin': fleshy(.0025, .0012), 'flesh': lambda p,d: .005*fbm(p,40,3), 'hair': lambda p,d: .005*noise(p*V(1,1,.18), 100, 2)}
    pal = dict(skin=('#a3b79c','#7c927c',.5,0,'skin'), eye=('#fff0a8','#eadb90',.3,0,'eye'), mouth=('#3a0b10','#1c0507',.3,0,'x'), teeth=('#cbbd8c','#a4935f',.4,0,'teeth'), nail=('#3d3a2c','#2a271c',.5,0,'x'), shirt=('#6e7f52','#4f5d3a',.9,0,'plaid'),
        pants=('#38424c','#272f38',.9,0,'weave'), flesh=('#86201f','#561214',.28,0,'x'), bone=('#d2c6a2','#ab9c76',.5,0,'x'), hair=('#2e2a26','#1a1714',.9,0,'hair'))
    return J, sc, painter(pal, [(0,-.09,1.57,.06,1),(0,.1,1.24,.2,.7),(0,0,.85,.2,.95),(-.4,0,1.0,.1,.9),(.45,0,.95,.12,.9)], .07, eyeglow=.8, veins=.7, rotten=.7), 7500, 1024

def inspector():
    J = joints(1.03, .96); sc = Sculpt(); torso(sc, J, 'coat', .98); c = J['chest']; hd = J['head']
    for S, x in (('L',1),('R',-1)): sc.cone('coat', [('hips',.55),('thigh'+S,.45)], (x*.07,.01,.98), (x*.105,.01,.55), .105, .135, .035)
    hem(sc, .55); head(sc, J, s=1.06, gaunt=1, open_=.9, jaw=.9, brow=1.2, nose=1.15)
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'coat', 'coat', .95, cuff='shirt'); hand(sc, J, S, s=1.06, claw=.5); leg(sc, J, S, 'pants', 'shoe', .9); sc.box('coat', 'chest', c+V(x*.055,-.118,.14), (.026,.012,.09), .006, R=(-5,x*14,x*-14), r=.008)
    for x in (-1,1): [sc.ell('brass', 'chest' if i < 2 else 'spine', c+V(x*.05,-.128+.006*i,.05-i*.09), (.011,.007,.011), .002) for i in range(3)]
    sc.box('shirt', 'chest', c+V(0,-.105,.17), (.035,.016,.07), .008, r=.01); sc.cone('tie', 'chest', c+V(0,-.122,.19), c+V(.01,-.13,.1), .013, .017, .003, sq=(1,.5,1))
    sc.box('machine', 'chest', c+V(-.02,-.165,-.05), (.075,.04,.055), .004, r=.012); sc.box('paper', 'chest', c+V(-.02,-.205,-.14), (.022,.003,.075), .002, R=(12,0,8), r=.002)
    for x in (-1,1): sc.cone('strap', 'chest', c+V(x*.075-.01,-.15,-.01), c+V(x*.085,-.07,.225), .012, k=.004)
    sc.ell('hair', 'head', hd+V(0,.03,.12), (.088,.09,.08), .006); cap(sc, J, s=1.06)
    for x in (-1,1): sc.torus('wire', 'head', hd+V(x*.034,-.103,.1), (.021,.019,1), .0034, .001, R=(90,0,0))
    bite(sc, [('neck',.6),('chest',.4)], J['neck']+V(.05,-.045,.03), .028, (.6,-1,0)); bite(sc, 'uarmL', on(J,'shL','elL',.45,(.04,-.045,0)), .034, (.6,-1,0)); bite(sc, 'thighR', on(J,'hpR','knR',.5,(-.02,-.115,0)), .044)
    sc.folds = {'coat': cloth(.0065, 9), 'pants': cloth(.007, 10, seed=5), 'skin': fleshy(.0025, .0012), 'hair': lambda p,d: .004*noise(p*V(1,1,.3), 80, 2)}
    pal = dict(skin=('#a9b58e','#82906c',.55,0,'skin'), eye=('#e8f2b0','#d5e09a',.3,0,'eye'), mouth=('#3a0b10','#240608',.3,0,'x'), teeth=('#cbbd8c','#a4935f',.4,0,'teeth'), nail=('#3d3a2c','#2a271c',.5,0,'x'), coat=('#5d2230','#431822',.88,0,'weave'), shirt=('#c9c7b8','#a3a192',.85,0,'weave'), tie=('#20242c','#14171c',.7,0,'x'), pants=('#2a2b33','#1e1f26',.9,0,'weave'),
        shoe=('#221c1a','#171312',.4,0,'leather'), sole=('#12100e','#0c0a09',.9,0,'x'), brass=('#d9a441','#a87527',.35,1,'metal'), machine=('#3c4248','#2a2f34',.5,.3,'x'), paper=('#e8e0c4','#cfc6a6',.8,0,'x'), strap=('#2b2019','#1c1510',.7,0,'leather'), hair=('#6d6a62','#4a4842',.9,0,'hair'), cap=('#5d2230','#431822',.85,0,'weave'), band=('#15161a','#0e0f12',.6,0,'x'), visor=('#0d0d10','#08080a',.25,0,'x'), wire=('#c0a060','#9c7d40',.3,1,'metal'))
    return J, sc, painter(pal, [(0,-.09,1.55,.06,.95),(.03,-.12,1.35,.12,.7),(.36,0,1.05,.09,.8)], .04, eyeglow=.8, veins=.6, rotten=.6), 8000, 1024

def guard():
    J = joints(1.06, 1.12); sc = Sculpt(); hd = J['head']; q = lambda x,y,z: hd+V(x,y,z)*1.05; sc.ell('helmet', 'head', q(0,.012,.145), (.112,.125,.105), .01); sc.cut(q(0,-.12,.07), (.078,.085,.080), .01)      # the helmet first, with a hole in it, and then a face to put there
    head(sc, J, s=1.05, gaunt=1, open_=1.5, brow=1.1); torso(sc, J, 'uniform', 1.12, chest=1.08); c = J['chest']; hd = J['head']
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'uniform', 'uniform', 1.12, cuff='glove'); hand(sc, J, S, 'glove', 1.15, claw=0); leg(sc, J, S, 'pants', 'boot', 1.06); sc.ell('pad', 'shin'+S, J['kn'+S]+V(0,-.05,.0), (.055,.035,.075), .01); sc.ell('pad', [('chest',.4),('uarm'+S,.6)], J['sh'+S]+V(x*.02,0,.035), (.095,.09,.06), .012, R=(0,x*24,0))
    sc.ell('plate', 'chest', c+V(0,-.025,.06), (.195,.14,.17), .015); sc.box('plate', 'spine', c+V(0,-.02,-.14), (.15,.13,.06), .02, r=.04); [sc.box('pouch', 'spine', c+V(x,-.15,-.17), (.035,.025,.04), .004, r=.01) for x in (-.09,0,.09)]
    sc.torus('belt', 'hips', J['hips']+V(0,-.005,.05), (.16,.128,1), .022, .004)
    for x in (-1,1): sc.ell('helmet', 'head', q(x*.092,.01,.085), (.018,.045,.05), .02)
    sc.cone('strap', 'head', q(-.07,-.05,.0), q(.07,-.05,.0), .008, k=.004)
    bite(sc, 'uarmR', on(J,'shR','elR',.55,(-.05,-.05,0)), .036, (-.6,-1,0)); bite(sc, 'thighL', on(J,'hpL','knL',.55,(0,-.075,0)), .042)
    sc.folds = {'uniform': cloth(.0065, 9), 'pants': cloth(.0075, 10, seed=5), 'skin': fleshy(.0025, .0012)}
    pal = dict(skin=('#9db08d','#77896c',.55,0,'skin'), eye=('#ffd98a','#f5c86a',.3,0,'eye'), mouth=('#4a0d12','#240608',.3,0,'x'), teeth=('#cbbd8c','#a4935f',.4,0,'teeth'), nail=('#3d3a2c','#2a271c',.5,0,'x'), uniform=('#2a3036','#1d2226',.9,0,'weave'), plate=('#c8d22a','#a9b21c',.75,0,'x'), pad=('#17191c','#0f1113',.5,0,'x'), pouch=('#15171a','#0e0f11',.7,0,'x'), belt=('#141518','#0c0d0f',.6,0,'leather'),
        pants=('#22272c','#181c20',.9,0,'weave'), boot=('#141416','#0c0c0e',.45,0,'leather'), sole=('#0e0d0c','#080807',.9,0,'x'), glove=('#1b1c1f','#121315',.7,0,'leather'), helmet=('#e6e8ea','#c5c9cc',.35,0,'x'), visorbar=('#2a2d31','#1b1d20',.3,0,'x'), strap=('#15171a','#0e0f11',.7,0,'x'))
    return J, sc, painter(pal, [(0,-.16,1.4,.13,.8),(.1,.05,1.8,.09,.8),(0,-.12,1.56,.05,.9)], .04, eyeglow=1.0, veins=.6, rotten=.6), 8500, 1024

def soldier():
    """Meets the bus at the gate. Alive in the first coat of paint, not in the second."""
    J = joints(1.05, 1.08); sc = Sculpt(); torso(sc, J, 'uniform', 1.08, chest=1.06); head(sc, J, s=1.05, jaw=1.1, brow=1.1); c = J['chest']; hd = J['head']; h = J['hips']
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'uniform', 'uniform', 1.08, cuff='uniform'); hand(sc, J, S, 'glove', 1.08, claw=0); leg(sc, J, S, 'pants', 'boot', 1.05); sc.ell('pad', 'shin'+S, J['kn'+S]+V(0,-.045,.0), (.052,.032,.07), .01); sc.box('pocket', 'thigh'+S, J['hp'+S]*.45+J['kn'+S]*.55+V(x*.075,.0,.0), (.022,.055,.075), .008, r=.012)
    sc.ell('plate', 'chest', c+V(0,-.02,.05), (.185,.135,.165), .015); sc.box('plate', 'spine', c+V(0,-.01,-.14), (.145,.125,.06), .02, r=.04)
    for i, x in enumerate((-.10,-.035,.035,.10)): sc.box('pouch', 'spine', c+V(x,-.150,-.13), (.027,.026,.052), .003, r=.009)
    sc.box('pouch', 'chest', c+V(.09,-.135,.10), (.028,.02,.045), .003, r=.008); sc.cone('black', 'chest', c+V(.09,-.135,.14), c+V(.10,-.13,.24), .006, .004, .002)
    for x in (-1,1): sc.cone('strap', 'chest', c+V(x*.085,-.13,.10), c+V(x*.10,.02,.225), .022, .024, .008, sq=(1,.5,1))
    sc.torus('belt', 'hips', h+V(0,-.005,.05), (.155,.125,1), .021, .004); sc.torus('uniform', [('chest',.6),('neck',.4)], c+V(0,.01,.225), (.082,.08,1), .024, .02, R=(-10,0,0))
    q = lambda x,y,z: hd+V(x,y,z)*1.05; sc.ell('helmet', 'head', q(0,.012,.168), (.118,.135,.098), .01); sc.cut(q(0,-.13,.075), (.10,.09,.068), .012); sc.torus('rim', 'head', q(0,.008,.142), (.118,.134,1), .008, .004, R=(6,0,0))
    sc.box('mount', 'head', q(0,-.128,.182), (.018,.012,.02), .003, r=.005)
    for x in (-1,1): sc.ell('helmet', 'head', q(x*.108,.012,.095), (.018,.045,.05), .012); sc.cone('strap', 'head', q(x*.088,-.02,.07), q(x*.022,-.075,-.008), .007, .007, .003)
    sc.cone('strap', 'head', q(-.024,-.078,-.008), q(.024,-.078,-.008), .009, k=.003)
    sc.folds = {'uniform': cloth(.006, 9), 'pants': cloth(.007, 10, seed=5), 'skin': fleshy(.0016), 'helmet': cloth(.0012, 14)}
    camo = 'camo'
    pal = dict(skin=('#c79a7c','#a87a5f',.6,0,'skin'), lip=('#94605299'[:7],'#7d4a40',.5,0,'skin'), eye=('#e9e4d8','#d8d0c0',.2,0,'eye'), uniform=('#59603f','#3b432c',.92,0,camo), pants=('#59603f','#3b432c',.92,0,camo), pocket=('#525a3b','#394029',.92,0,camo), helmet=('#565d3e','#3a412b',.85,0,camo), rim=('#2a2e20','#1d2016',.7,0,'x'), mount=('#17191a','#0e0f10',.4,.6,'x'),
        plate=('#4a4f38','#363b29',.85,0,'weave'), pouch=('#3f4430','#2c3022',.85,0,'weave'), pad=('#1b1d1a','#111310',.55,0,'x'), strap=('#2b2e22','#1d2018',.8,0,'x'), belt=('#23261c','#171912',.7,0,'leather'), black=('#111213','#0a0a0b',.5,0,'x'), glove=('#26281f','#191b15',.75,0,'leather'), boot=('#2a231c','#1b1612',.5,0,'leather'), sole=('#12100d','#0b0a08',.9,0,'x'))
    return J, sc, painter(pal, dirt=.18, feet=.2), 9000, 1024

def bride():
    J = joints(.97, .88); sc = Sculpt(); hd = J['head']; c = J['chest']; torso(sc, J, 'dress', .9, bust=1)
    for S, x in (('L',1),('R',-1)): sc.cone('dress', [('hips',.45),('thigh'+S,.55)], (x*.06,.01,.98), (x*.115,.03,.56), .1, .17, .05); sc.cone('dress', [('thigh'+S,.55),('shin'+S,.45)], (x*.115,.03,.56), (x*.17,.05,.07), .17, .255, .06)
    hem(sc, .07); head(sc, J, s=1.04, gaunt=1, open_=1.7, jaw=.86, brow=.8, nose=.9)
    for S in 'LR': arm(sc, J, S, 'dress', 'dress', .82, bare=.05); hand(sc, J, S, s=1.0, claw=1); leg(sc, J, S, 'stocking', 'shoe', .74)
    sc.torus('pearl', [('chest',.5),('neck',.5)], c+V(0,-.012,.225), (.072,.07,1), .009, .002, R=(-18,0,0)); sc.torus('sash', 'spine', c+V(0,0,-.16), (.128,.098,1), .018, .008)
    sc.ell('hair', 'head', hd+V(0,.03,.15), (.09,.092,.088), .008); sc.ell('hair', 'head', hd+V(0,.1,.19), (.05,.05,.05), .015)
    for x in (-1,1): sc.cone('hair', 'head', hd+V(x*.075,-.03,.12), hd+V(x*.085,-.02,-.06), .018, .006, .01)
    sc.torus('flower', 'head', hd+V(0,.02,.205), (.082,.088,1), .014, .004, R=(-12,0,0))
    for i in range(3): sc.cone('veil', [('head',.8),('neck',.2)] if i < 1 else [('head',.25),('chest',.75)] if i < 2 else [('chest',.6),('spine',.4)], (0,.105+.035*i,hd[2]+.2-.27*i), (0,.14+.035*i,hd[2]-.07-.27*i), .075+.03*i, .105+.03*i, .03, sq=(1.25,.28,1))
    bite(sc, 'uarmR', on(J,'shR','elR',.45,(-.035,-.04,0)), .030, (-.6,-1,0)); bite(sc, 'farmL', on(J,'elL','wrL',.45,(0,-.03,0)), .024, ribs=1); bite(sc, 'chest', J['chest']+V(.075,-.105,.13), .034)
    sc.folds = {'dress': cloth(.008, 7), 'veil': cloth(.0035, 6), 'skin': fleshy(.0022, .001), 'hair': lambda p,d: .004*noise(p*V(1,1,.2), 95, 2), 'flower': lambda p,d: .006*noise(p, 60, 2)}
    pal = dict(skin=('#c0cbc0','#96a69a',.5,0,'skin'), eye=('#c8f2ff','#a8dcf0',.3,0,'eye'), mouth=('#3a0b10','#1c0507',.3,0,'x'), teeth=('#d8cda0','#a4935f',.4,0,'teeth'), nail=('#5a1018','#3a0a10',.35,0,'x'), dress=('#e4dfd2','#c2bba9',.8,0,'weave'), stocking=('#b9b2a2','#968f80',.8,0,'x'), shoe=('#d8d2c4','#b0a998',.5,0,'x'), sole=('#8a8374','#6a6456',.9,0,'x'),
        pearl=('#f2ecdc','#d8d0bc',.2,0,'x'), sash=('#9fb4c4','#7f94a6',.6,0,'weave'), hair=('#2a1c16','#17100c',.85,0,'hair'), veil=('#eeebe2','#cfcabd',.85,0,'x'), flower=('#d98a94','#a85a66',.8,0,'x'))
    return J, sc, painter(pal, [(0,-.12,1.36,.16,.95),(0,-.09,1.53,.055,1),(.05,-.2,.75,.2,.7),(-.4,0,1.0,.12,.9),(.4,0,1.0,.12,.9)], .05, eyeglow=1.0, veins=.7, rotten=.35, feet=.7), 8500, 1024

def boss():
    """The Dispatcher: whatever ran the depot, grown into its own spare parts."""
    J = joints(1.5, 1.5, 1.1); J['neck'] += V(0,-.09,-.05); J['head'] += V(0,-.17,.02); J['top'] += V(0,-.17,.02); sc = Sculpt(); hd = J['head']; c = J['chest']; h = J['hips']
    head(sc, J, s=1.5, jaw=1.5, open_=1.5, brow=1.7, gaunt=1); torso(sc, J, 'suit', 1.5, belly=2.4, chest=1.2, k=.08)
    for S, x in (('L',1),('R',-1)): sc.ell('suit', [('chest',.5),('uarm'+S,.5)], J['sh'+S]+V(-x*.04,.02,.05), (.21,.18,.17), .06); arm(sc, J, S, 'suit', 'skin', 2.6, k=.05, rl=2.5); hand(sc, J, S, s=2.4, claw=.5); leg(sc, J, S, 'suit', 'boot', 2.15)
    sc.torus('rubber', [('chest',.8),('neck',.2)], c+V(0,-.05,.20), (.40,.37,1), .095, .01, R=(-16,0,0)); sc.torus('hub', [('chest',.8),('neck',.2)], c+V(0,-.05,.20), (.31,.285,1), .03, .006, R=(-16,0,0))
    sc.box('plateb', 'chest', c+V(0,-.36,.02), (.21,.03,.075), .006, R=(6,0,0), r=.012); sc.torus('chain', [('hips',.6),('spine',.4)], h+V(0,-.04,.09), (.40,.36,1), .032, .006)
    for i in range(20): a = i*2*pi/20; sc.torus('chain', [('hips',.6),('spine',.4)], h+V(.42*cos(a),-.04+.38*sin(a),.07), (.028,.02,1), .009, .002, R=(90 if i%2 else 0,0,a*57.3))
    q = lambda x,y,z: hd+V(x,y,z)*1.5; [sc.torus('goggle', 'head', q(x*.034,-.1,.1), (.036,.034,1), .011, .003, R=(90,0,0)) for x in (-1,1)]; sc.torus('strapb', 'head', q(0,.0,.105), (.092,.105,1), .012, .004); sc.ell('cap', 'head', q(0,.015,.17), (.093,.105,.06), .008); sc.ell('cap', 'head', q(0,-.1,.165), (.07,.05,.01), .008, R=(10,0,0))
    for i, (x, y, z) in enumerate(((.18,.27,.22),(-.16,.28,.16),(.02,.31,.1))): sc.cone('pipe', 'chest', c+V(x,y-.08,z-.1), c+V(x*1.1,y+.06,z+.42), .042, .046, .01); sc.torus('pipe', 'chest', c+V(x*1.1,y+.06,z+.42), (.044,.044,1), .012, .003)
    bite(sc, 'uarmR', on(J,'shR','elR',.35,(-.09,-.09,.02)), .070, (-.7,-1,.2)); bite(sc, 'farmL', on(J,'elL','wrL',.45,(0,-.085,0)), .056, ribs=2)
    sc.folds = {'suit': cloth(.013, 5), 'skin': fleshy(.007, .002)}
    pal = dict(skin=('#a3a884','#7c8264',.55,0,'skin'), eye=('#ffb04a','#ff9a30',.3,0,'eye'), mouth=('#5a0f14','#2c0709',.3,0,'x'), teeth=('#b8a878','#8a7a4e',.4,0,'teeth'), nail=('#35311f','#242114',.5,0,'x'), suit=('#35506a','#263a4e',.88,0,'weave'), boot=('#241d19','#171210',.55,0,'leather'), sole=('#12100e','#0c0a09',.9,0,'x'), rubber=('#1c1c1e','#121214',.85,0,'x'), hub=('#8a8f94','#5e6368',.4,1,'metal'),
        plateb=('#e0c04a','#bd9c30',.5,0,'x'), chain=('#7d8085','#54575c',.4,1,'metal'), goggle=('#4a3d30','#2f261e',.5,.6,'metal'), strapb=('#1d1713','#120e0b',.8,0,'x'), cap=('#a3242c','#7d1a20',.85,0,'weave'), pipe=('#6d5a4c','#4a3a30',.6,.8,'metal'))
    return J, sc, painter(pal, [(0,-.45,1.55,.30,.8),(0,-.25,2.15,.10,.95),(-.7,0,1.2,.25,.9),(.7,0,1.2,.2,.8),(.1,-.45,1.2,.2,.7)], .06, eyeglow=1.5, veins=.8, rotten=.55, feet=.2), 14000, 1024

def ringmaster():
    """He kept the show going. Nobody has dared to tell him that the audience is dead."""
    J = joints(1.32, 1.04, 1.10); J['head'] += V(0,-.03,0); J['top'] += V(0,-.03,0); sc = Sculpt(); hd = J['head']; c = J['chest']; h = J['hips']; q = lambda x,y,z: hd+V(x,y,z)*1.36
    torso(sc, J, 'coat', 1.0, chest=1.10, k=.06); head(sc, J, s=1.36, gaunt=1, open_=1.7, jaw=.92, brow=1.3, nose=1.25)
    for S, x in (('L',1),('R',-1)):
        arm(sc, J, S, 'coat', 'coat', 1.22, cuff='glove'); hand(sc, J, S, 'glove', 1.45, claw=.45); leg(sc, J, S, 'pants', 'boot', 1.18); sc.cone('boot', 'shin'+S, J['kn'+S]+V(0,.0,-.06), J['an'+S]+V(0,0,.02), .088, .070, .01); sc.torus('gold', 'shin'+S, J['kn'+S]+V(0,0,-.05), (.090,.090,1), .010, .003)
        sc.cone('coat', [('hips',.6),('thigh'+S,.4)], h+V(x*.09,.10,.04), h+V(x*.17,.24,-.70), .125, .085, .03, sq=(1,.45,1)); sc.cone('coat', [('hips',.65),('thigh'+S,.35)], h+V(x*.165,.01,.06), h+V(x*.215,.08,-.52), .095, .070, .035, sq=(.62,1.25,1)); sc.cone('gold', [('hips',.65),('thigh'+S,.35)], h+V(x*.185,-.105,.03), h+V(x*.235,-.005,-.50), .010, .009, .003)      # the skirts and the tails of the coat, edged with braid
        sc.ell('pants', [('hips',.7),('thigh'+S,.3)], h+V(x*.070,-.014,-.030), (.135,.152,.135), .05); f = J['an'+S]; t_ = J['to'+S]; sc.cone('boot', 'foot'+S, f+V(0,.02,-.035), t_+V(0,-.05,.028), .070, .062, .02, sq=(1,1,.85)); sc.ell('boot', 'foot'+S, f+V(0,.03,-.02), (.070,.080,.075), .03)
        sc.torus('gold', [('chest',.35),('uarm'+S,.65)], J['sh'+S]+V(x*.02,0,.055), (.105,.10,1), .024, .006, R=(0,x*20,0)); [sc.cone('gold', 'uarm'+S, J['sh'+S]+V(x*.02+.105*cos(a),.10*sin(a),.05-.03*x*cos(a)), J['sh'+S]+V(x*.03+.118*cos(a),.112*sin(a),-.035-.03*x*cos(a)), .011, .007, .003) for a in np.linspace(0,2*pi,13)[:-1]]
        sc.torus('gold', 'farm'+S, on(J,'el'+S,'wr'+S,.72,(0,0,0)), (.075,.075,1), .012, .003, R=(0,x*45,0))
        sc.box('lapel', 'chest', c+V(x*.085,-.146,.10), (.036,.010,.15), .006, R=(-5,x*14,x*-16), r=.008)
    sc.torus('coat', [('neck',.5),('chest',.5)], J['neck']+V(0,.01,-.01), (.105,.105,1), .040, .015, R=(-14,0,0)); sc.torus('gold', [('neck',.5),('chest',.5)], J['neck']+V(0,.005,.035), (.108,.108,1), .009, .003, R=(-14,0,0)); sc.ell('vest', [('chest',.55),('spine',.45)], c+V(0,-.066,-.10), (.128,.112,.30), .01); [sc.ell('gold', 'chest' if i < 2 else 'spine', c+V(x*.038,-.168+.004*i,.10-i*.10), (.014,.009,.014), .002) for i in range(4) for x in (-1,1)]
    [sc.cone('gold', 'chest', c+V(-.10,-.165,.12-i*.10), c+V(.10,-.165,.12-i*.10), .0085, k=.003) for i in range(3)]; sc.ell('bow', [('neck',.5),('chest',.5)], J['neck']+V(.055,-.115,-.02), (.050,.022,.036), .006, R=(0,18,0)); sc.ell('bow', [('neck',.5),('chest',.5)], J['neck']+V(-.055,-.115,-.02), (.050,.022,.036), .006, R=(0,-18,0)); sc.ell('gold', [('neck',.5),('chest',.5)], J['neck']+V(0,-.130,-.02), (.017,.014,.018), .003)
    sc.torus('belt', 'hips', h+V(0,-.005,.10), (.205,.160,1), .024, .005); sc.box('gold', 'hips', h+V(0,-.172,.10), (.040,.012,.034), .003, r=.006)
    # top hat, moustache with wax in it, hair
    sc.cyl('hat', 'head', q(0,.012,.185), (.150,.160,.010), .008, R=(-7,4,0), r=.010); sc.cyl('hat', 'head', q(.006,.022,.262), (.136,.142,.105), .004, R=(-7,4,0), r=.012); sc.cyl('band', 'head', q(.001,.015,.212), (.141,.147,.026), .002, R=(-7,4,0), r=.006); sc.cyl('hat', 'head', q(.012,.031,.338), (.147,.153,.012), .010, R=(-7,4,0), r=.010)
    for x in (-1,1):
        P_ = [q(x*.006,-.104,.050),q(x*.040,-.106,.040),q(x*.076,-.088,.046),q(x*.096,-.082,.074),q(x*.084,-.086,.094)]; [sc.cone('hair','head',a,b,.0135-.0024*i,.0112-.0024*i,.004) for i, (a, b) in enumerate(zip(P_, P_[1:]))]; sc.cone('hair','head',q(x*.084,-.004,.15),q(x*.074,-.030,.045),.022,.012,.01)
    sc.cone('hair','head',q(0,-.088,.004),q(0,-.100,-.045),.016,.004,.006); sc.ell('hair','head',q(0,.04,.12),(.112,.115,.10),.01)
    bite(sc, 'uarmL', on(J,'shL','elL',.55,(.03,-.07,0)), .050, (.5,-1,0)); bite(sc, 'thighR', on(J,'hpR','knR',.45,(-.02,-.10,0)), .055)
    sc.folds = {'coat': cloth(.0070, 8), 'pants': cloth(.0075, 9, seed=5), 'skin': fleshy(.0030, .0014), 'hair': lambda p,d: .004*noise(p*V(1,1,.3), 80, 2), 'gold': lambda p,d: .002*noise(p, 120, 3)}
    pal = dict(skin=('#d9d8c4','#aeb49a',.5,0,'skin'), eye=('#ffdf5a','#ffb52a',.3,0,'eye'), mouth=('#5a0c12','#2c0709',.3,0,'x'), teeth=('#d8cc98','#a4935f',.4,0,'teeth'), nail=('#3d3a2c','#2a271c',.5,0,'x'), coat=('#b01622','#7c0d18',.72,0,'weave'), lapel=('#15131a','#0d0c11',.45,0,'x'), vest=('#e2d3a0','#b9a566',.7,0,'weave'), gold=('#e2b23c','#a87a22',.32,1,'metal'), bow=('#121117','#0b0a0e',.5,0,'x'), belt=('#141216','#0c0b0e',.45,0,'leather'),
        pants=('#e4dcc6','#b8ad90',.85,0,'weave'), boot=('#121115','#08080a',.28,0,'leather'), sole=('#0e0d0c','#080807',.9,0,'x'), glove=('#ece8dc','#c2bca8',.75,0,'weave'), hat=('#17151d','#0d0c12',.42,0,'weave'), band=('#b01622','#7c0d18',.6,0,'x'), hair=('#1a1412','#0e0a09',.6,0,'hair'))
    return J, sc, painter(pal, [(0,-.16,1.88,.09,.95),(.03,-.19,1.66,.13,.75),(.42,0,1.55,.10,.8),(-.6,-.03,1.2,.12,.9)], .045, eyeglow=1.5, veins=.7, rotten=.45, dirt=.30, feet=.2), 12000, 1024

def bellringer():
    """Rang for every funeral for forty years. Now they come when he rings."""
    J = joints(1.40, 1.42, 1.22); J['chest'] += V(0,-.05,0); J['neck'] += V(0,-.17,-.10); J['head'] += V(0,-.29,-.07); J['top'] += V(0,-.31,-.09); sc = Sculpt(); hd = J['head']; c = J['chest']; h = J['hips']; q = lambda x,y,z: hd+V(x,y,z)*1.42
    head(sc, J, s=1.42, gaunt=1, open_=1.7, jaw=1.25, brow=1.8, nose=1.2); torso(sc, J, 'robe', 1.36, belly=.9, chest=1.12, k=.08); sc.ell('robe', [('chest',.85),('neck',.15)], c+V(.05,.13,.20), (.30,.23,.25), .09)                         # the hump
    for S, x in (('L',1),('R',-1)):
        sc.ell('robe', [('chest',.5),('uarm'+S,.5)], J['sh'+S]+V(-x*.03,.02,.04), (.18,.16,.15), .06); arm(sc, J, S, 'robe', 'skin', 2.05, k=.05, rl=1.95); sc.cone('robe', 'farm'+S, J['el'+S], on(J,'el'+S,'wr'+S,.42,(0,0,-.02)), .130, .150, .02); hand(sc, J, S, s=2.0, claw=.4); leg(sc, J, S, "robe", "boot", 1.5)
        sc.cone('robe', [('hips',.4),('thigh'+S,.6)], h+V(x*.08,0,.0), J['kn'+S]+V(x*.0,0,.0), .190, .205, .07); sc.cone('robe', [('thigh'+S,.35),('shin'+S,.65)], J['kn'+S], J['an'+S]+V(x*.02,.02,.20), .205, .225, .07); hz = J['an'+S][2]+.16
        for i in range(11): a = i*2*pi/11; l = .05+.11*((i*7+(3 if x > 0 else 0))%6)/5; p_ = J['an'+S]; sc.cone('robe', 'shin'+S, V(p_[0]+x*.02+.185*cos(a),p_[1]+.02+.185*sin(a),hz+.05), V(p_[0]+x*.02+.205*cos(a),p_[1]+.02+.205*sin(a),hz-l), .055, .012, .025)
        f = J['an'+S]; t_ = J['to'+S]; sc.cone('boot', 'foot'+S, f+V(0,.03,-.05), t_+V(0,-.09,.035), .095, .085, .03, sq=(1,1,.85)); sc.ell('boot', 'foot'+S, f+V(0,.03,-.02), (.090,.10,.085), .03)
    # hood, thrown over the head and hanging down the back
    sc.ell('hood', 'head', q(0,.030,.115), (.142,.150,.152), .015); sc.ell('hood', [('neck',.6),('chest',.4)], J['neck']+V(0,.07,.0), (.235,.20,.14), .05); sc.cone('hood', 'head', q(0,.10,.19), q(0,.22,.12), .085, .025, .04); sc.cut(q(0,-.135,.045), (.108,.150,.122), .015); head(sc, J, s=1.42, gaunt=1, open_=1.7, jaw=1.25, brow=1.8, nose=1.2); sc.torus('hood', 'head', q(0,-.080,.060), (.112,.128,1), .024, .014, R=(80,0,0))
    # rope for a belt, keys, a chain across the chest, a rosary of teeth
    sc.torus('rope', [('hips',.6),('spine',.4)], h+V(0,-.02,.13), (.315,.262,1), .027, .006); sc.cone('rope', 'hips', h+V(.10,-.30,.12), h+V(.13,-.33,-.30), .022, .018, .006); sc.ell('rope', 'hips', h+V(.13,-.33,-.32), (.032,.030,.045), .004); [sc.cone('iron', 'hips', h+V(-.16+.05*i,-.29,.06), h+V(-.18+.06*i,-.31,-.13), .009, .008, .002) for i in range(3)]; sc.torus('iron', 'hips', h+V(-.12,-.30,.08), (.045,.045,1), .009, .002, R=(90,0,0))
    for i in range(17): t = i/16; p = c+V(lerp_(-.30,.30,t),-.245-.045*sin(pi*t),lerp_(.26,-.22,t)); sc.torus('iron', [('chest',.7),('spine',.3)], p, (.034,.022,1), .0095, .002, R=(90 if i%2 else 20,0,40))
    [sc.cone('bone', 'chest', c+V(.17*sin(a),-.235-.03*cos(a),.19-.15*cos(a)), c+V(.175*sin(a),-.25-.03*cos(a),.155-.165*cos(a)), .015, .004, .003) for a in np.linspace(-1.2,1.2,9)]
    bite(sc, 'farmR', on(J,'elR','wrR',.60,(0,-.075,.01)), .052, ribs=2); bite(sc, 'farmL', on(J,'elL','wrL',.62,(0,-.075,.0)), .046)
    sc.folds = {'robe': cloth(.0120, 6), 'hood': cloth(.0080, 8), 'skin': fleshy(.0060, .002), 'rope': lambda p,d: .005*np.sin(p[:,2]*150+p[:,0]*90)}
    pal = dict(skin=('#98a08c','#6c7462',.55,0,'skin'), eye=('#8dffb0','#58f08a',.3,0,'eye'), mouth=('#3c0a10','#1e0507',.3,0,'x'), teeth=('#c6b98a','#8a7a4e',.4,0,'teeth'), nail=('#2e2a1c','#1d1a10',.5,0,'x'), robe=('#4a3a2a','#30251a',.95,0,'weave'), hood=('#3a2d20','#241b12',.95,0,'weave'), boot=('#201913','#130f0b',.6,0,'leather'), sole=('#12100e','#0c0a09',.9,0,'x'), rope=('#b59a66','#8a7242',.95,0,'x'), iron=('#4c4f52','#2f3134',.5,.9,'metal'))
    return J, sc, painter(pal, [(0,-.42,1.90,.14,.9),(0,-.30,1.55,.16,.7),(.75,0,1.25,.16,.8),(-.75,0,1.25,.16,.8)], .05, eyeglow=1.6, veins=.8, rotten=.65, dirt=.5, feet=.45), 14000, 1024
lerp_ = lambda a, b, t: a+(b-a)*t

# Same sculpt, other clothes: texture-only variants so no two walkers look alike.
ROT = dict(skin=('#97ab88','#71876c',.5,0,'skin'), lip=('#5a2a2a','#3a1518',.4,0,'skin'), eye=('#ffe27a','#ffcf4a',.3,0,'dead'))
VARIANTS = dict(soldier=[dict(ROT)], walker=[dict(jacket=('#7a5a34','#5c4226',.88,0,'plaid'), tie=('#3a4a3a','#28342a',.7,0,'x'), pants=('#454138','#343129',.9,0,'weave'), skin=('#a8ad92','#838a70',.55,0,'skin'), hair=('#8a7a5c','#675a42',.9,0,'hair')),
                        dict(jacket=('#17181c','#0f1013',.6,0,'weave'), shirt=('#dcd9d0','#bab7ae',.8,0,'weave'), tie=('#b8bcc4','#8f949c',.5,0,'x'), pants=('#17181c','#0f1013',.7,0,'weave'), skin=('#b3bfae','#8c9a88',.55,0,'skin'), hair=('#14110f','#0b0908',.85,0,'hair')),
                        dict(jacket=('#6a6f78','#50545c',.9,0,'stripe'), tie=('#c08a2c','#96691e',.7,0,'stripe'), pants=('#5a5f68','#42464e',.9,0,'stripe'), skin=('#8a7a60','#6a5c48',.55,0,'skin'), hair=('#1c1814','#100d0b',.9,0,'hair'))],
                runner=[dict(hoodie=('#2f7fa8','#235f7e',.6,0,'weave'), jeans=('#17181c','#0f1013',.7,0,'weave'), sneaker=('#e8b524','#b98d18',.6,0,'weave'), skin=('#a8ad92','#838a70',.5,0,'skin'), hair=('#14110f','#0b0908',.85,0,'hair')), dict(hoodie=('#3f6a4a','#2d4e36',.92,0,'weave'), jeans=('#2c2c30','#1e1e22',.9,0,'weave'), hair=('#1c1814','#100d0b',.9,0,'hair'), skin=('#b0a48e','#8a7f6a',.5,0,'skin')), dict(hoodie=('#c9a227','#9c7c1a',.92,0,'weave'), jeans=('#4a4f58','#363a42',.9,0,'weave'), sneaker=('#a3242c','#7d1a20',.75,0,'weave'))],
                crawler=[dict(shirt=('#a8a08e','#857d6c',.9,0,'weave'), pants=('#5a4632','#423324',.9,0,'weave'), hair=('#8a7a5c','#675a42',.9,0,'hair'))], brute=[dict(shirt=('#a3602c','#7c461e',.9,0,'weave'), apron=('#3c4248','#2a2f34',.7,0,'weave'), pants=('#33404a','#242e36',.9,0,'weave'), skin=('#b0a58c','#8a806a',.55,0,'skin'))])

SKINH = dict(lip=('#a5574f','#8e4a44',.5,0,'skin'), eye=('#efe9dd','#ded6c6',.2,0,'eye'), sole=('#1c1917','#141210',.9,0,'x'))
def raincoat():
    J = joints(.95, .9); sc = Sculpt(); torso(sc, J, 'coat', .93); c = J['chest']; hd = J['head']
    for S, x in (('L',1),('R',-1)): sc.cone('coat', [('hips',.5),('thigh'+S,.5)], (x*.07,.0,.95), (x*.105,.0,.56), .105, .15, .035)
    hem(sc, .56); sc.ell('coat', 'head', hd+V(0,.028,.13), (.118,.122,.135), .02); sc.cut(hd+V(0,-.1,.085), (.076,.1,.105), .012); head(sc, J, s=1.05, jaw=.86, nose=.88, brow=.7, hairy='hair')
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'coat', 'coat', 1.0, cuff='coat'); hand(sc, J, S, s=.95); leg(sc, J, S, 'jeans', 'wellies', .84); sc.cone('wellies', 'shin'+S, J['an'+S]+V(0,0,.05), J['an'+S]+V(0,0,.24), .056, .066, .01)
    sc.ell('hair', 'head', hd+V(0,-.0,.172), (.09,.094,.066), .006)
    for x in (-1,1): sc.cone('hair', 'head', hd+V(x*.06,-.065,.155), hd+V(x*.072,-.055,.0), .02, .012, .012)
    sc.box('pack', 'chest', c+V(0,.165,.02), (.125,.065,.16), .02, r=.045); sc.box('pack', 'chest', c+V(0,.228,-.045), (.09,.03,.07), .01, r=.025); sc.cone('strap', 'chest', c+V(-.05,.17,.185), c+V(.05,.17,.185), .012, k=.004)
    for x in (-1,1): packstraps(sc, 'strap', c, x, w=.017, d=.088)
    for i in range(4): sc.ell('btn', 'chest' if i<2 else 'spine', c+V(0,-.122+.004*i,.1-i*.08), (.011,.006,.011), .002)
    sc.folds = {'coat': cloth(.0055, 8), 'jeans': cloth(.006, 11), 'pack': cloth(.004, 9), 'skin': fleshy(.001), 'hair': lambda p,d: .003*noise(p*V(1,1,.2), 95, 2)}
    pal = dict(SKINH, skin=('#d9a98a','#c08a6c',.6,0,'skin'), coat=('#e8b524','#c9931a',.32,0,'x'), jeans=('#34445c','#263347',.9,0,'weave'), wellies=('#2f6b55','#224f40',.35,0,'x'), hair=('#7a4326','#552c18',.8,0,'hair'), pack=('#a03a34','#7c2a27',.85,0,'weave'), strap=('#2c2a2c','#1f1d1f',.8,0,'weave'), btn=('#3a2f20','#2a2218',.4,0,'x'))
    return J, sc, painter(pal, dirt=.18, feet=.25), 7500, 1024

def oldman():
    J = joints(.96, 1.0); sc = Sculpt(); torso(sc, J, 'coat', 1.05, belly=.7); c = J['chest']; hd = J['head']
    for S, x in (('L',1),('R',-1)): sc.cone('coat', [('hips',.55),('thigh'+S,.45)], (x*.08,.01,.95), (x*.115,.01,.46), .115, .15, .035)
    hem(sc, .46); head(sc, J, s=1.07, nose=1.14, brow=1.1, hairy='hair')
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'coat', 'coat', 1.02, cuff='coat'); hand(sc, J, S, s=1.0); leg(sc, J, S, 'pants', 'shoe', .98); sc.box('coat', 'chest', c+V(x*.05,-.132,.13), (.03,.014,.09), .008, R=(-10,x*10,x*-18), r=.01)
    sc.torus('scarf', [('chest',.5),('neck',.5)], c+V(0,-.005,.235), (.078,.078,1), .038, .012, R=(-8,0,0)); sc.box('scarf', 'chest', c+V(.045,-.135,.1), (.034,.018,.12), .01, R=(-6,0,0), r=.014)
    sc.ell('hair', 'head', hd+V(0,.04,.1), (.09,.082,.08), .008); sc.cone('hair', 'head', hd+V(-.03,-.1,.045), hd+V(.03,-.1,.045), .011, k=.008)
    sc.cyl('hat', 'head', hd+V(0,.0,.175), (.142,.155,.007), .01, R=(-4,0,0), r=.006); sc.ell('hat', 'head', hd+V(0,.005,.215), (.095,.108,.078), .015); sc.cut(hd+V(0,0,.305), (.022,.09,.032), .03); sc.torus('band', 'head', hd+V(0,.004,.193), (.094,.106,1), .013, .003)
    for x in (-1,1): sc.torus('wire', 'head', hd+V(x*.034,-.102,.103), (.0225,.02,1), .0032, .001, R=(90,0,0))
    sc.folds = {'coat': cloth(.006, 9), 'pants': cloth(.007, 10), 'scarf': cloth(.006, 18), 'skin': fleshy(.0016, .0014), 'hair': lambda p,d: .003*noise(p, 95, 2)}
    pal = dict(SKINH, skin=('#c9977c','#ac7a60',.62,0,'skin'), coat=('#4b5568','#384152',.92,0,'weave'), pants=('#4a3f36','#372f28',.9,0,'weave'), shoe=('#3a2418','#26170f',.4,0,'leather'), scarf=('#a5342e','#c9a05a',.92,0,'plaid'), hair=('#d5d2ca','#aaa69c',.85,0,'hair'), hat=('#53483d','#3f362e',.9,0,'weave'), band=('#241d18','#1a1512',.7,0,'x'), wire=('#c0a060','#9c7d40',.3,1,'metal'))
    return J, sc, painter(pal, dirt=.18, feet=.25), 7500, 1024

def nurse():
    J = joints(.97, .93); sc = Sculpt(); c = J['chest']; hd = J['head']; torso(sc, J, 'cardi', 1.06, bust=1)
    for S, x in (('L',1),('R',-1)): sc.cone('cardi', [('hips',.7),('thigh'+S,.3)], (x*.07,.02,1.08), (x*.09,.02,.80), .115, .125, .03)
    hem(sc, .80); sc.cut(c+V(0,-.18,-.12), (.045,.12,.42), .01); torso(sc, J, 'scrub', .97, bust=1); head(sc, J, s=1.05, jaw=.88, nose=.9, brow=.75, hairy='hair')
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'cardi', 'cardi', 1.0, bare=.55); hand(sc, J, S, s=.95); leg(sc, J, S, 'scrub', 'shoe', .95, flare=.012)
    sc.ell('hair', 'head', hd+V(0,.034,.152), (.096,.094,.092), .01); sc.ell('hair', 'head', hd+V(0,.105,.2), (.052,.05,.05), .015)
    q = wrap(sc, 'tube', [(c+V(.052,0,.03),(0,-1,0)),(c+V(.060,0,.15),(.2,-1,.5)),(c+V(.066,.03,.17),(.8,.1,1)),(c+V(0,.05,.17),(0,1,.9)),(c+V(-.066,.03,.17),(-.8,.1,1)),(c+V(-.060,0,.15),(-.2,-1,.5)),(c+V(-.045,0,.0),(0,-1,0))], tube=.0062, lift=.0105); sc.cyl('steel', 'chest', q[0]+V(0,-.006,-.012), (.020,.020,.007), .002, R=(90,0,0)); [sc.cone('steel', 'chest', q[-1], q[-1]+V(a,-.004,-.035), .0045, k=.002) for a in (-.014,.014)]
    sc.box('bag', [('hips',.6),('thighL',.4)], (.215,.02,.9), (.045,.09,.075), .01, r=.02); sc.box('heart', [('hips',.6),('thighL',.4)], (.262,.02,.9), (.006,.028,.028), .002, R=(45,0,0), r=.004); sling(sc, 'bag', (-.108,c[2]+.13), (.185,.93), w=.014, th=.006)
    sc.folds = {'scrub': cloth(.006, 9), 'cardi': cloth(.005, 14), 'skin': fleshy(.001), 'hair': lambda p,d: .004*noise(p*V(1,.4,1), 80, 2)}
    pal = dict(SKINH, skin=('#7d5138','#643e2a',.58,0,'skin'), scrub=('#3e8f8c','#2f716f',.9,0,'weave'), cardi=('#d8d0c0','#b7ae9c',.92,0,'weave'), shoe=('#e4e0d6','#bab6aa',.7,0,'x'), hair=('#1f1815','#120d0b',.8,0,'hair'), tube=('#23262a','#17191c',.4,0,'x'), steel=('#c8ccd0','#9a9ea4',.25,1,'metal'), bag=('#b7332f','#8f2522',.7,0,'weave'), heart=('#f2ece0','#ddd5c5',.7,0,'x'))
    return J, sc, painter(pal, dirt=.16, feet=.2), 7500, 1024

# ── five more passengers. The camera sits behind them, so each has to be known from the back. ──
def butcher():
    J = joints(1.03, 1.24); sc = Sculpt(); torso(sc, J, 'shirt', 1.24, belly=1.25, chest=1.05); c = J['chest']; hd = J['head']; h = J['hips']; seat(sc, J, 'pants', 1.24); head(sc, J, s=1.1, jaw=1.25, nose=1.1, brow=1.15, hairy='hair')
    for S, x in (('L',1),('R',-1)):
        arm(sc, J, S, 'shirt', 'shirt', 1.32, bare=.18, rl=1.45); hand(sc, J, S, s=1.2, fist=True); leg(sc, J, S, 'pants', 'boot', 1.2)
        wrap(sc, 'strap', [(c+V(x*.10,0,.02),(0,-1,0)),(c+V(x*.10,0,.13),(0,-1,.5)),(c+V(x*.10,0,.15),(0,.1,1)),(c+V(x*.07,0,.12),(0,1,.4)),(c+V(-x*.13,0,-.14),(-x*.3,1,0))], w=.024)       # crossed at the back
    sc.box('apron', [('spine',.6),('hips',.4)], c+V(0,-.215,-.19), (.17,.02,.25), .02, R=(5,0,0), r=.03); sc.cone('apron', [('hips',.6),('thighL',.2),('thighR',.2)], h+V(0,-.10,-.06), h+V(0,-.12,-.36), .16, .19, .03, sq=(1,.45,1))
    sc.torus('strap', [('hips',.5),('spine',.5)], h+V(0,-.02,.06), (.205,.185,1), .022, .006); sc.box('strap', [('hips',.5),('spine',.5)], h+V(0,.175,.055), (.05,.02,.028), .006, r=.01); [sc.cone('strap', 'hips', h+V(x*.02,.18,.04), h+V(x*.05,.185,-.10), .012, k=.003) for x in (-1,1)]
    q = lambda x,y,z: hd+V(x,y,z)*1.1; sc.ell('hair', 'head', q(0,.03,.09), (.094,.09,.075), .01); sc.cyl('hat', 'head', q(0,.012,.205), (.105,.115,.045), .006, R=(-5,0,0), r=.012); sc.torus('band', 'head', q(0,.012,.168), (.104,.114,1), .012, .003, R=(-5,0,0))
    for x in (-1,1): sc.cone('hair', 'head', q(0,-.108,.047), q(x*.052,-.092,.034), .015, .007, .006)
    sc.folds = {'shirt': cloth(.0055, 9), 'apron': cloth(.0055, 8), 'pants': cloth(.007, 10), 'skin': fleshy(.0014), 'hair': lambda p,d: .003*noise(p, 95, 2)}
    pal = dict(SKINH, skin=('#cf9478','#b27459',.6,0,'skin'), shirt=('#e9e4da','#c9c2b4',.9,0,'weave'), apron=('#f1ece2','#d5cdbd',.75,0,'weave'), strap=('#a5282c','#7c1a1e',.75,0,'weave'), pants=('#3c4654','#2b333f',.9,0,'plaid'), boot=('#e2ded4','#b5b0a4',.4,0,'x'), hair=('#6b3f24','#4a2a17',.85,0,'hair'), hat=('#f3efe6','#d9d3c6',.8,0,'weave'), band=('#a5282c','#7c1a1e',.75,0,'weave'))
    return J, sc, painter(pal, [(0,-.3,1.12,.17,.95),(.1,-.3,.86,.11,.9),(-.2,.16,1.3,.07,.7)], .02, dirt=.12, feet=.2), 7500, 768

def bouncer():
    J = joints(1.08, 1.34); sc = Sculpt(); torso(sc, J, 'bomber', 1.34, belly=.5, chest=1.16); c = J['chest']; hd = J['head']; h = J['hips']; head(sc, J, s=1.08, jaw=1.3, nose=1.12, brow=1.25, hairy='hair'); sc.cone('skin', [('neck',.6),('chest',.4)], c+V(0,.03,.2), hd+V(0,.03,.03), .10, .085, .03)
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'bomber', 'bomber', 1.42, cuff='rib'); hand(sc, J, S, 'glove', 1.2, fist=True); leg(sc, J, S, 'pants', 'boot', 1.18); sc.cone('lime', 'uarm'+S, J['sh'+S]*.52+J['el'+S]*.48, J['sh'+S]*.36+J['el'+S]*.64, .104, .100, .003)
    sc.torus('rib', [('hips',.6),('spine',.4)], h+V(0,-.0,.03), (.185,.150,1), .03, .01); sc.torus('rib', [('chest',.6),('neck',.4)], c+V(0,.01,.235), (.10,.098,1), .026, .01, R=(-12,0,0)); sc.box('lime', 'chest', c+V(0,.196,.085), (.135,.022,.042), .004, R=(-4,0,0), r=.008); [sc.box('bomber', 'chest', c+V(-.10+i*.0335,.219,.083), (.009,.007,.021), .001, R=(-4,0,0), r=.003) for i in range(7)]
    q = lambda x,y,z: hd+V(x,y,z)*1.08; sc.ell('stubble', 'head', q(0,.022,.135), (.088,.100,.094), .008)
    for x in (-1,1): sc.ell('stubble', 'head', q(x*.05,-.05,.012), (.028,.03,.03), .015)
    sc.cone('wire', 'head', q(.086,.0,.10), q(.075,.06,.0), .0055, k=.002); sc.cone('wire', 'head', q(.075,.06,.0), q(.05,.09,-.06), .0055, k=.002)      # earpiece
    sc.folds = {'bomber': cloth(.0085, 7), 'pants': cloth(.0065, 10), 'skin': fleshy(.0014), 'rib': lambda p,d: .002*np.sin(np.arctan2(p[:,1],p[:,0])*60)}
    pal = dict(SKINH, skin=('#8a5a3e','#6e452e',.58,0,'skin'), stubble=('#5a3a29','#472d20',.75,0,'hair'), hair=('#1f1713','#130d0a',.85,0,'hair'), bomber=('#24262c','#16171b',.5,0,'x'), rib=('#15161a','#0e0f12',.9,0,'weave'), lime=('#c6e03a','#a9c42a',.5,0,'x'), pants=('#1e2026','#14161a',.88,0,'weave'), boot=('#17171a','#0d0d0f',.35,0,'leather'), glove=('#1a1a1c','#101012',.6,0,'leather'), wire=('#d8d8d8','#bcbcbc',.4,0,'x'))
    return J, sc, painter(pal, dirt=.10, feet=.2), 7500, 768

def cop():
    J = joints(1.0, 1.06); sc = Sculpt(); torso(sc, J, 'shirt', 1.08, chest=1.06); c = J['chest']; hd = J['head']; h = J['hips']; head(sc, J, s=1.06, jaw=1.05, hairy='hair')
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'shirt', 'shirt', 1.08, cuff='shirt'); hand(sc, J, S, s=1.05, fist=True); leg(sc, J, S, 'pants', 'boot', 1.04); sc.box('black', [('chest',.7),('uarm'+S,.3)], J['sh'+S]+V(-x*.03,0,.066), (.055,.04,.01), .008, R=(0,x*20,0), r=.008)
    seat(sc, J, 'pants', 1.08); sc.ell('plate', 'chest', c+V(0,.008,.045), (.206,.158,.170), .012); sc.ell('plate', 'spine', c+V(0,.0,-.10), (.186,.142,.115), .02)
    for i in range(10): [sc.box('white' if (i+j)%2 else 'black', 'chest', c+V(-.113+i*.025,.166-.0013*(i-4.5)**2,.090-.026*j), (.0125,.010,.013), .001, R=(0,0,-(i-4.5)*3), r=.001) for j in range(2)]
    sc.torus('belt', 'hips', h+V(0,-.0,.05), (.160,.128,1), .022, .004); sc.box('belt', 'hips', h+V(.165,.0,.0), (.022,.04,.05), .004, r=.01); sc.box('belt', 'hips', h+V(-.07,.128,.045), (.03,.022,.03), .004, r=.008); sc.box('belt', 'hips', h+V(.06,.13,.045), (.022,.022,.035), .004, r=.008); sc.box('belt', 'chest', c+V(.11,-.11,.14), (.022,.02,.04), .004, r=.008)
    q = lambda x,y,z: hd+V(x,y,z)*1.06; sc.ell('hair', 'head', q(0,.032,.1), (.09,.088,.085), .01); cap(sc, J, s=1.06)
    sc.folds = {'shirt': cloth(.0055, 9), 'pants': cloth(.0065, 10), 'skin': fleshy(.0012), 'hair': lambda p,d: .003*noise(p, 95, 2)}
    pal = dict(SKINH, skin=('#d3a083','#b98266',.6,0,'skin'), hair=('#8a6a3e','#6b4f2c',.85,0,'hair'), shirt=('#8fb4dc','#7398c2',.88,0,'weave'), plate=('#16181d','#0e0f13',.65,0,'weave'), black=('#111216','#0b0c0f',.6,0,'x'), white=('#f2f4f6','#d9dde0',.45,0,'x'), pants=('#1d2433','#141926',.9,0,'weave'), boot=('#141416','#0c0c0e',.4,0,'leather'), belt=('#141518','#0c0d0f',.5,0,'leather'), cap=('#141925','#0d1019',.85,0,'weave'), band=('#f0f2f4','#d4d8dc',.6,0,'weave'), visor=('#0d0d10','#08080a',.25,0,'x'), brass=('#e8b650','#b07f2c',.28,1,'metal'))
    return J, sc, painter(pal, dirt=.12, feet=.2), 7500, 768

def punk():
    J = joints(.98, .95); sc = Sculpt(); torso(sc, J, 'leather', .98); c = J['chest']; hd = J['head']; h = J['hips']; hem(sc, 1.0); torso(sc, J, 'tee', .90); seat(sc, J, 'tartan', .92); head(sc, J, s=1.05, jaw=.95, nose=.95, hairy='hair')
    for S, x in (('L',1),('R',-1)):
        arm(sc, J, S, 'leather', 'leather', 1.04, cuff='leather'); hand(sc, J, S, s=.98, fist=True); leg(sc, J, S, 'tartan', 'boot', .84); sc.cone('boot', 'shin'+S, J['an'+S]+V(0,0,.05), J['an'+S]+V(0,0,.25), .056, .060, .008)
        for i in range(4): sc.cone('stud', [('chest',.6),('uarm'+S,.4)], J['sh'+S]+V(-x*(.075-i*.028),.012,.062-.006*i), J['sh'+S]+V(-x*(.075-i*.028),.014,.105-.006*i), .010, .002, .002)
        sc.torus('stud', 'farm'+S, J['wr'+S]*.8+J['el'+S]*.2, (.054,.054,1), .008, .002, R=(0,x*45,0))
    q = lambda x,y,z: hd+V(x,y,z)*1.05; sc.ell('buzz', 'head', q(0,.022,.135), (.087,.098,.092), .008)
    for i in range(9):                                                           # the mohawk, spike by spike
        a = -1.05+i*.33; d = V(0, np.sin(a), np.cos(a)); b = q(0,.022,.135)+d*V(0,.095,.088); sc.cone('mohawk', 'head', b-d*.01, b+d*(.155-.012*abs(i-3)), .023, .006, .010, sq=(.75,1,1))
    for i in range(3): sc.box('patch', 'chest', c+V(0,.134,.10-.055*i), (.075-.02*(i==1),.012,.011), .002, r=.003)
    sc.box('patch', 'chest', c+V(.0,.136,.045), (.012,.012,.075), .002, r=.003); sc.torus('stud', [('hips',.6),('spine',.4)], h+V(0,0,.04), (.142,.112,1), .013, .003)
    for i in range(7): sc.ell('chain', 'hips', h+V(.13+.012*np.sin(i*.9),.05-.02*i,-.03-.045*np.sin(i*.52)), (.010,.012,.010), .001)
    sc.folds = {'leather': cloth(.006, 9), 'tartan': cloth(.005, 11), 'tee': cloth(.004, 10), 'skin': fleshy(.001), 'mohawk': lambda p,d: .004*noise(p*V(1,.4,.4), 110, 2)}
    pal = dict(SKINH, skin=('#e0b59c','#c69780',.58,0,'skin'), lip=('#3a1a26','#2a121b',.4,0,'skin'), hair=('#2a1a20','#1c1116',.85,0,'hair'), buzz=('#5e2546','#4a1c37',.8,0,'hair'), mohawk=('#ff2f92','#d81a72',.55,0,'hair'), leather=('#1b1a1d','#0f0e10',.36,0,'leather'), tee=('#e0ddd4','#bdb9ae',.9,0,'weave'), tartan=('#a3222c','#1f1a1c',.9,0,'plaid'), boot=('#161416','#0c0b0c',.35,0,'leather'), stud=('#d4d8dc','#a5a9ae',.25,1,'metal'), chain=('#d4d8dc','#a5a9ae',.25,1,'metal'), patch=('#f0ece0','#cfcabb',.8,0,'x'))
    return J, sc, painter(pal, dirt=.12, feet=.2), 7500, 768

def hunter():
    J = joints(.99, 1.04); sc = Sculpt(); torso(sc, J, 'coat', 1.10, belly=.45); c = J['chest']; hd = J['head']; h = J['hips']
    for S, x in (('L',1),('R',-1)): sc.cone('coat', [('hips',.6),('thigh'+S,.4)], (x*.08,.01,.96), (x*.115,.01,.74), .118, .138, .03)
    hem(sc, .75); head(sc, J, s=1.07, nose=1.1, brow=1.1, hairy='beard')
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'coat', 'coat', 1.10, cuff='coat'); hand(sc, J, S, s=1.05, fist=True); leg(sc, J, S, 'pants', 'wellies', 1.0); sc.cone('wellies', 'shin'+S, J['an'+S]+V(0,0,.05), J['an'+S]+V(0,0,.27), .058, .070, .01); sc.box('coat', [('hips',.6),('thigh'+S,.4)], h+V(x*.12,-.10,-.06), (.05,.03,.05), .008, r=.012)
    sc.torus('belt', [('hips',.5),('spine',.5)], h+V(0,-.005,.07), (.172,.146,1), .020, .004); [sc.cyl('shell', [('hips',.5),('spine',.5)], h+V(.165*np.sin(a),.150*np.cos(a),.075), (.012,.012,.030), .002, r=.003) for a in np.linspace(-1.1,1.1,9)]
    q = lambda x,y,z: hd+V(x,y,z)*1.07; sc.ell('beard', 'head', q(0,-.052,.008), (.066,.054,.056), .02); sc.ell('beard', 'head', q(0,-.06,-.03), (.05,.036,.04), .025); [sc.ell('beard', 'head', q(x*.062,-.02,.045), (.02,.035,.05), .015) for x in (-1,1)]; sc.ell('beard', 'head', q(0,.034,.09), (.09,.088,.08), .01)
    sc.ell('blaze', 'head', q(0,.014,.175), (.100,.112,.078), .008); sc.ell('blaze', 'head', q(0,-.115,.150), (.072,.062,.009), .008, R=(10,0,0)); [sc.ell('fur', 'head', q(x*.092,.012,.095), (.020,.046,.062), .01) for x in (-1,1)]; sc.ell('fur', 'head', q(0,.098,.105), (.062,.026,.045), .012)
    sc.folds = {'coat': cloth(.0065, 8), 'pants': cloth(.007, 10), 'skin': fleshy(.0014), 'beard': lambda p,d: .004*noise(p*V(1,1,.25), 95, 2), 'fur': lambda p,d: .006*noise(p, 120, 4)}
    pal = dict(SKINH, skin=('#c58d6e','#a56f52',.62,0,'skin'), coat=('#55603a','#3a4427',.9,0,'camo'), pants=('#5a4a34','#443726',.92,0,'weave'), wellies=('#2f4a33','#223826',.4,0,'x'), beard=('#8d5a2e','#6a4020',.88,0,'hair'), blaze=('#ff6a12','#e2560a',.75,0,'weave'), fur=('#a58a66','#7d6547',.95,0,'hair'), belt=('#4a2f1c','#352113',.55,0,'leather'), shell=('#c8322a','#a02620',.45,0,'x'))
    return J, sc, painter(pal, dirt=.16, feet=.25), 7500, 768

# ── two more common ones ──
def collector():
    J = joints(.99, 1.06); sc = Sculpt(); c = J['chest']; hd = J['head']; h = J['hips']; torso(sc, J, 'coat', 1.12, belly=.35)
    for S, x in (('L',1),('R',-1)): sc.cone('coat', [('hips',.6),('thigh'+S,.4)], (x*.08,.01,.97), (x*.112,.01,.80), .118, .130, .03)
    hem(sc, .81); head(sc, J, s=1.07, nose=1.2, brow=1.05, hairy='hair')
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'coat', 'coat', 1.12, cuff='coat'); hand(sc, J, S, 'glove', s=1.05, fist=True); leg(sc, J, S, 'pants', 'shoe', 1.02); sc.box('knee', 'shin'+S, J['kn'+S]+V(0,-.058,.0), (.042,.012,.05), .006, r=.01)
    sc.torus('scarf', [('neck',.5),('chest',.5)], c+V(0,-.005,.235), (.080,.080,1), .034, .012, R=(-8,0,0))
    q = lambda x,y,z: hd+V(x,y,z)*1.07; sc.ell('hair', 'head', q(0,.034,.085), (.09,.088,.08), .01); [sc.ell('hair', 'head', q(x*.076,-.02,.055), (.018,.034,.045), .012) for x in (-1,1)]; sc.cone('hair', 'head', q(-.032,-.104,.044), q(.032,-.104,.044), .013, k=.009)
    sc.ell('beanie', 'head', q(0,.014,.165), (.104,.114,.094), .008); sc.torus('rim', 'head', q(0,.008,.135), (.100,.111,1), .021, .006, R=(-6,0,0)); sc.ell('pom', 'head', q(0,.03,.268), (.036,.036,.034), .004); sc.torus('strap', 'head', q(0,.006,.176), (.101,.112,1), .007, .002, R=(-6,0,0)); sc.cyl('lamp', 'head', q(0,-.118,.182), (.021,.021,.014), .003, R=(80,0,0))      # headlamp
    # the big blue sack over the shoulder, full of empties
    sc.ell('sack', 'chest', c+V(.03,.222,-.13), (.200,.122,.245), .02); sc.ell('sack', [('chest',.6),('spine',.4)], c+V(.04,.215,-.29), (.175,.112,.130), .03); sc.cone('sack', 'chest', c+V(.02,.215,.10), c+V(-.05,.10,.235), .085, .040, .03); sc.cone('sack', 'chest', c+V(-.05,.10,.235), c+V(-.085,-.10,.17), .034, .028, .012)
    for i,(x,z,m,r) in enumerate(((-.07,.115,'gls',14),(.0,.145,'brn',-6),(.075,.135,'gls',-16),(.135,.09,'clr',-30),(-.02,.09,'clr',20))): p = c+V(.03+x,.215+.02*(i%2),z); d = V(np.sin(np.radians(-r))*.5,.18,.9); d = d/np.linalg.norm(d); sc.cone(m, 'chest', p-d*.04, p+d*.055, .030, .027, .006); sc.cone(m, 'chest', p+d*.055, p+d*.115, .024, .0105, .006); sc.cone('lamp', 'chest', p+d*.112, p+d*.126, .012, k=.001)
    sc.torus('strap', [('hips',.5),('spine',.5)], h+V(0,-.005,.06), (.172,.145,1), .017, .004)
    sc.folds = {'coat': cloth(.0065, 8), 'pants': cloth(.007, 10), 'scarf': cloth(.006, 18), 'sack': lambda p,d: .010*np.abs(noise(p, 16, 5))+.004*noise(p, 48, 2), 'skin': fleshy(.0016, .001), 'hair': lambda p,d: .003*noise(p, 95, 2), 'beanie': lambda p,d: .0022*np.sin(p[:,0]*260), 'rim': lambda p,d: .002*np.sin(np.arctan2(p[:,1],p[:,0])*60), 'pom': lambda p,d: .006*noise(p, 150, 4)}
    pal = dict(SKINH, skin=('#c98f73','#a76d54',.6,0,'skin'), coat=('#b8322c','#1f1b1c',.92,0,'plaid'), pants=('#4b4f4a','#34372f',.92,0,'weave'), knee=('#7a6a4a','#5c4f36',.9,0,'weave'), shoe=('#5a4028','#3c2a19',.6,0,'leather'), glove=('#7d7a70','#5a574e',.9,0,'weave'), scarf=('#d9cfb8','#b0a589',.92,0,'weave'), hair=('#7a7269','#57504a',.88,0,'hair'), beanie=('#e8e2d4','#c9c1b0',.95,0,'weave'), rim=('#2d5f8a','#1f4463',.95,0,'weave'), pom=('#2d5f8a','#1f4463',.98,0,'weave'), strap=('#22201e','#151413',.7,0,'weave'), lamp=('#f4f0dc','#d8d0b0',.2,.2,'x'), sack=('#2b6fc2','#1d4f92',.34,0,'x'), gls=('#3f8f45','#2a6a30',.14,0,'x'), brn=('#7a4a1e','#553214',.14,0,'x'), clr=('#b9d6d2','#93b5b2',.12,0,'x'))
    return J, sc, painter(pal, dirt=.24, feet=.3), 9000, 1024

def tourist():
    J = joints(.985, 1.05); sc = Sculpt(); c = J['chest']; hd = J['head']; h = J['hips']; torso(sc, J, 'shirt', 1.12, belly=1.15); hem(sc, .88); seat(sc, J, 'shorts', 1.08); head(sc, J, s=1.06, nose=1.05, brow=.95, jaw=1.08, hairy='hair')
    for S, x in (('L',1),('R',-1)):
        a, e, w = J['sh'+S], J['el'+S], J['wr'+S]; sc.cone('skin', 'uarm'+S, a, e, .052, .044, .01); sc.cone('skin', 'farm'+S, e, w, .044, .030, .01); sc.cone('shirt', 'uarm'+S, a, a*.42+e*.58, .078, .074, .03); hand(sc, J, S, s=1.03, fist=True)
        p, k, n, t = J['hp'+S], J['kn'+S], J['an'+S], J['to'+S]; sc.cone('shorts', 'thigh'+S, p+V(0,0,-.02), p*.22+k*.78, .094, .088, .03); sc.cone('skin', 'thigh'+S, p, k, .066, .050, .01); sc.cone('skin', 'shin'+S, k, n, .049, .036, .012); sc.ell('skin', 'shin'+S, k*.62+n*.38+V(0,.018,0), (.046,.048,.085), .02)
        sc.cone('sock', 'shin'+S, n+V(0,.004,.0), n*.55+k*.45, .042, .050, .006); sc.cone('sock', 'foot'+S, n+V(0,.02,-.035), t, .040, .035, .02); sc.box('sole', 'foot'+S, ((n[0]+t[0])/2, (n[1]+t[1])/2+.005, .012), (.045,.118,.011), .006, r=.008); [sc.torus('sandal', 'foot'+S, n*(1-u)+t*u+V(0,.02,-.022), (.045,.040,1), .010, .003, R=(78,0,0)) for u in (.30,.78)]
        packstraps(sc, 'strap', c, x, w=.018)
    sc.box('pack', 'chest', c+V(0,.190,-.01), (.120,.070,.155), .015, r=.045); sc.box('pack', 'chest', c+V(0,.262,-.05), (.085,.024,.075), .010, r=.025); sc.cone('map', 'chest', c+V(.05,.205,.10), c+V(.085,.215,.285), .024, k=.002); sc.cone('steel', 'chest', c+V(-.142,.185,-.11), c+V(-.142,.185,.05), .033, k=.003); sc.cone('strap', 'chest', c+V(-.142,.185,.05), c+V(-.142,.185,.085), .020, k=.002)
    q = lambda x,y,z: hd+V(x,y,z)*1.06; sc.ell('hair', 'head', q(0,.034,.09), (.091,.088,.08), .01); sc.ell('hat', 'head', q(0,.010,.190), (.100,.110,.072), .012); sc.cyl('hat', 'head', q(0,.004,.166), (.150,.160,.009), .014, R=(-5,0,0), r=.008); sc.torus('band', 'head', q(0,.009,.186), (.108,.118,1), .012, .003); sc.torus('strap', [('neck',.4),('chest',.6)], c+V(0,-.01,.215), (.088,.098,1), .009, .003, R=(-14,0,0))
    sc.folds = {'shirt': cloth(.006, 9), 'shorts': cloth(.0065, 10), 'pack': cloth(.004, 9), 'skin': fleshy(.0012), 'hat': cloth(.004, 14), 'sock': lambda p,d: .0016*np.sin(p[:,2]*420), 'hair': lambda p,d: .003*noise(p, 95, 2)}
    pal = dict(SKINH, skin=('#e0927a','#c96f5c',.55,0,'skin'), hair=('#c9a25a','#a5813f',.85,0,'hair'), shirt=('#13a3a0','#ff6f91',.8,0,'floral'), shorts=('#d3bf93','#b09c72',.9,0,'weave'), sock=('#f4f1ea','#d8d3c8',.9,0,'weave'), sandal=('#6a4526','#4a2f19',.6,0,'leather'), hat=('#f2ead8','#d4c9b0',.9,0,'weave'), band=('#d8402f','#ae2f22',.8,0,'weave'), pack=('#7cc43a','#5a9628',.8,0,'weave'), strap=('#232326','#161618',.7,0,'weave'), map=('#f0ead6','#c0b48e',.8,0,'plaid'), steel=('#c4cad0','#9298a0',.25,1,'metal'))
    return J, sc, painter(pal, dirt=.10, feet=.12), 8200, 1024

# ── the two legendary ones ──
def ronin():
    J = joints(.985, .95); sc = Sculpt(); c = J['chest']; hd = J['head']; h = J['hips']; torso(sc, J, 'haori', 1.0, bust=.8)
    for S, x in (('L',1),('R',-1)): sc.cone('haori', [('hips',.6),('thigh'+S,.4)], (x*.07,.03,1.02), (x*.105,.045,.74), .112, .135, .03)
    hem(sc, .75); sc.cut(c+V(0,-.19,-.20), (.042,.13,.50), .01); torso(sc, J, 'kimono', .93, bust=.8); head(sc, J, s=1.05, jaw=.88, nose=.9, brow=.75, hairy='hair')
    for S, x in (('L',1),('R',-1)):
        arm(sc, J, S, 'haori', 'wrap', 1.0); sc.cone('haori', 'farm'+S, J['el'+S], J['el'+S]*.45+J['wr'+S]*.55, .062, .098, .015); hand(sc, J, S, s=.96, fist=True)
        leg(sc, J, S, 'hakama', 'boot', .98, flare=.018); sc.cone('boot', 'shin'+S, J['an'+S]+V(0,0,.04), J['an'+S]+V(0,0,.16), .052, .056, .008)
        wrap(sc, 'trim', [(c+V(x*.060,0,.17),(x*.2,-1,.7)),(c+V(x*.046,0,.06),(0,-1,0)),(c+V(x*.050,0,-.16),(0,-1,0))], w=.013, th=.006)
    seat(sc, J, 'hakama', 1.02); sc.cone('hakama', 'hips', h+V(0,-.02,.05), h+V(0,-.015,-.12), .118, .115, .02)
    sc.torus('sash', [('hips',.4),('spine',.6)], h+V(0,0,.10), (.150,.122,1), .040, .008); sc.ell('sash', [('hips',.4),('spine',.6)], h+V(0,.165,.10), (.05,.03,.04), .008)
    for x, l in ((-.05,.36),(.045,.29)): sc.cone('sash', [('hips',.7),('thighR' if x < 0 else 'thighL',.3)], h+V(x*.5,.175,.09), h+V(x*1.5,.205,.09-l), .026, .034, .006, sq=(1,.35,1))
    sc.cyl('mon', 'chest', c+V(0,.152,.075), (.058,.058,.008), .003, R=(86,0,0)); sc.box('haori', 'chest', c+V(0,.161,.075), (.008,.008,.048), .001, R=(-4,45,0), r=.002); sc.box('haori', 'chest', c+V(0,.161,.075), (.008,.008,.048), .001, R=(-4,-45,0), r=.002)
    q = lambda x,y,z: hd+V(x,y,z)*1.05; sc.ell('hair', 'head', q(0,.03,.13), (.094,.096,.10), .01); [sc.cone('hair', 'head', q(x*.076,-.045,.14), q(x*.085,-.035,-.01), .020, .012, .012) for x in (-1,1)]
    P = [(0,.115,.06),(0,.165,-.06),(.012,.185,-.18),(-.012,.19,-.30),(0,.192,-.42)]                         # the braid, down over the crest and the sash
    for i in range(9): t = i/8*(len(P)-1); a = min(int(t), len(P)-2); p = V(*P[a])*(1-t+a)+V(*P[a+1])*(t-a); sc.ell('hair', [('head',max(0,1-i*.3)),('chest',min(1,i*.3))] if i < 4 else 'chest', hd+p, (.034-.0018*i,.028-.0014*i,.036), .012, R=(0,28*(-1)**i,0))
    sc.torus('sash', 'chest', hd+V(0,.192,-.45), (.018,.018,1), .010, .002)
    for i in range(12): u = i/11; sc.cyl('straw', 'head', q(0,.010+.004*u,.176+.118*u), (.262*(1-u)+.014,.262*(1-u)+.014,.0065), .013, r=.004)          # the hat: a cone of straw
    sc.folds = {'haori': cloth(.006, 9), 'kimono': cloth(.0045, 10), 'hakama': cloth(.009, 9, (1,1,.18)), 'sash': cloth(.004, 14), 'skin': fleshy(.001), 'hair': lambda p,d: .004*noise(p*V(1,1,.3), 95, 2), 'straw': lambda p,d: .0022*np.sin(np.hypot(p[:,0],p[:,1])*330)+.0016*noise(p, 90, 3)}
    pal = dict(SKINH, skin=('#d8ad8c','#bb8c6c',.56,0,'skin'), lip=('#a8625a','#8f5048',.45,0,'skin'), hair=('#15121a','#0b090e',.55,0,'hair'), haori=('#4b2f78','#352056',.7,0,'weave'), kimono=('#e6dfd2','#c6bdae',.85,0,'weave'), trim=('#1c1626','#120e19',.7,0,'weave'), hakama=('#23222c','#16151c',.85,0,'weave'), sash=('#c22a30','#981d24',.6,0,'weave'), wrap=('#d9cfbc','#b5aa96',.9,0,'weave'), mon=('#f1ebdf','#d8d0c0',.75,0,'x'), boot=('#1a181c','#100f12',.5,0,'leather'), straw=('#d9b56a','#a98442',.85,0,'weave'))
    return J, sc, painter(pal, dirt=.10, feet=.22), 8200, 1024

def prepper():
    J = joints(1.0, 1.10); sc = Sculpt(); c = J['chest']; hd = J['head']; h = J['hips']; torso(sc, J, 'parka', 1.14, belly=.6)
    for S, x in (('L',1),('R',-1)): sc.cone('parka', [('hips',.6),('thigh'+S,.4)], (x*.08,.01,.98), (x*.118,.01,.78), .122, .138, .03)
    hem(sc, .79); head(sc, J, s=1.07, nose=1.15, brow=1.15, hairy='beard')
    for S, x in (('L',1),('R',-1)):
        arm(sc, J, S, 'parka', 'parka', 1.14, cuff='tape'); hand(sc, J, S, 'glove', s=1.06, fist=True); leg(sc, J, S, 'cargo', 'boot', 1.06); sc.box('cargo', 'thigh'+S, J['hips']+V(x*.185,-.0,-.24), (.028,.055,.07), .008, r=.014); sc.torus('tape', 'shin'+S, J['an'+S]+V(0,0,.17), (.064,.064,1), .012, .003)
        packstraps(sc, 'strap', c, x, w=.021)
    # everything he owns, on his back: the pack, the bed roll on top, a pot, a water can, an axe handle
    sc.box('pack', 'chest', c+V(0,.225,-.02), (.165,.095,.215), .02, r=.05); sc.box('pack', 'chest', c+V(0,.325,-.085), (.115,.035,.10), .012, r=.03); sc.box('flap', 'chest', c+V(0,.232,.175), (.170,.104,.035), .008, r=.03)
    for x in (-1,1): sc.box('strap', 'chest', c+V(x*.075,.338,.07), (.012,.008,.125), .003, r=.004); sc.box('pack', 'chest', c+V(x*.195,.225,-.09), (.04,.065,.09), .012, r=.025)
    sc.cone('roll', 'chest', c+V(-.225,.215,.285), c+V(.225,.215,.285), .074, k=.004); [sc.torus('strap', 'chest', c+V(x*.11,.215,.285), (.077,.077,1), .008, .002, R=(0,90,0)) for x in (-1,1)]
    sc.cyl('steel', 'chest', c+V(.02,.385,-.11), (.066,.066,.032), .004, R=(90,0,0), r=.01); sc.cone('steel', 'chest', c+V(.02,.38,-.05), c+V(.02,.40,.075), .009, k=.003)
    sc.cone('wood', 'chest', c+V(-.215,.26,-.26), c+V(-.215,.24,.24), .013, k=.002); sc.box('red', 'chest', c+V(-.215,.265,.225), (.016,.062,.035), .004, r=.006)
    q = lambda x,y,z: hd+V(x,y,z)*1.07; sc.ell('beard', 'head', q(0,-.055,.0), (.068,.056,.062), .02); sc.ell('beard', 'head', q(0,-.066,-.055), (.052,.036,.055), .025); [sc.ell('beard', 'head', q(x*.064,-.02,.045), (.02,.036,.052), .015) for x in (-1,1)]; sc.ell('beard', 'head', q(0,.036,.085), (.094,.09,.085), .01)
    sc.ell('foil', 'head', q(0,.012,.165), (.104,.115,.088), .006); sc.cone('foil', 'head', q(0,.015,.235), q(.012,.03,.325), .045, .006, .02); sc.torus('foil', 'head', q(0,.010,.135), (.106,.117,1), .014, .004, R=(-5,0,0))                 # keeps the signals out
    sc.torus('rubber', [('neck',.4),('chest',.6)], c+V(0,-.01,.225), (.092,.100,1), .012, .004, R=(-14,0,0)); sc.ell('rubber', 'chest', c+V(0,-.185,.10), (.062,.040,.066), .012); [sc.cyl('lens', 'chest', c+V(x*.028,-.222,.122), (.021,.021,.007), .002, R=(78,0,x*14)) for x in (-1,1)]; sc.cyl('steel', 'chest', c+V(0,-.230,.066), (.027,.027,.024), .003, R=(75,0,0), r=.005)      # gas mask, ready
    sc.torus('strap', [('hips',.5),('spine',.5)], h+V(0,-.005,.07), (.178,.150,1), .020, .004)
    sc.folds = {'parka': cloth(.0075, 8), 'cargo': cloth(.007, 10), 'pack': cloth(.006, 8), 'flap': cloth(.004, 10), 'roll': lambda p,d: .004*noise(p*V(.3,1,1), 60, 2), 'skin': fleshy(.0014), 'beard': lambda p,d: .004*noise(p*V(1,1,.25), 95, 2), 'foil': lambda p,d: .0065*np.abs(noise(p, 55, 5))-.002+.003*noise(p, 120, 6)}
    pal = dict(SKINH, skin=('#cb9576','#ab7657',.62,0,'skin'), parka=('#8a7350','#66543a',.9,0,'weave'), cargo=('#4a4f41','#33372d',.92,0,'weave'), tape=('#b9bcbf','#8d9094',.4,.4,'x'), glove=('#2a2722','#191714',.7,0,'leather'), boot=('#2b2119','#19130e',.5,0,'leather'), strap=('#2a2b25','#1b1c18',.75,0,'weave'), pack=('#4d5a35','#364026',.9,0,'camo'), flap=('#5b693f','#404b2c',.88,0,'weave'), roll=('#d8652a','#ad4a1b',.85,0,'weave'), steel=('#b6bcc2','#868c93',.3,1,'metal'), wood=('#9a6b3c','#714b28',.8,0,'x'), red=('#b52a26','#8a1d1b',.45,.3,'x'), beard=('#8f8a80','#6a655c',.88,0,'hair'), foil=('#dfe4e8','#a9b0b7',.24,.9,'metal'), rubber=('#1c1e1c','#111311',.55,0,'x'), lens=('#d9b45a','#a8853a',.12,.3,'x'))
    return J, sc, painter(pal, dirt=.22, feet=.3), 9000, 1024

# ── the last one, and nobody gets him for nothing ──
def ninja():
    J = joints(1.0, .98); sc = Sculpt(); c = J['chest']; hd = J['head']; h = J['hips']; torso(sc, J, 'suit', 1.0, belly=.1); hem(sc, .86); head(sc, J, s=1.04, jaw=.95, nose=.95, brow=1.05, hairy='hood')
    for S, x in (('L',1),('R',-1)):
        arm(sc, J, S, 'suit', 'wrap', 1.0); e, w = J['el'+S], J['wr'+S]; hand(sc, J, S, 'glove', s=1.0, fist=True); leg(sc, J, S, 'suit', 'boot', 1.0, flare=.012); k, n = J['kn'+S], J['an'+S]
        for i in range(5): u = .16+.17*i; sc.torus('wrap', 'farm'+S, e*(1-u)+w*u, (.050-.010*u,.050-.010*u,1), .010, .004, R=(0,62*x,8*(-1)**i))
        for i in range(5): u = .28+.15*i; sc.torus('wrap', 'shin'+S, k*(1-u)+n*u+V(0,.004,0), (.060-.012*u,.062-.012*u,1), .011, .005, R=(7*(-1)**i,5*(-1)**i,0))
        sc.box('plate', 'farm'+S, e*.45+w*.55+V(x*.012,.044,.008), (.030,.010,.074), .004, R=(-4,0,0), r=.008); sc.box('plate', 'shin'+S, k*.62+n*.38+V(0,-.058,0), (.034,.010,.085), .004, r=.009)
        for i in range(3): sc.box('plate', 'uarm'+S, J['sh'+S]+V(x*(.030+.016*i),.004,.040-.044*i), (.052,.064,.012), .005, R=(0,x*(26+13*i),0), r=.010)
        wrap(sc, 'strap', [(c+V(-x*.12,0,-.13),(-x*.2,-1,0)),(c+V(x*.09,0,.10),(0,-1,.4)),(c+V(x*.105,0,.14),(0,0,1)),(c+V(x*.09,0,.10),(0,1,.4)),(c+V(-x*.12,0,-.13),(-x*.2,1,0))], w=.014, th=.006)
    q = lambda x,y,z: hd+V(x,y,z)*1.04
    sc.ell('hood', 'head', q(0,.012,.158), (.103,.117,.099), .012); sc.ell('hood', 'head', q(0,.036,.110), (.100,.098,.110), .012); sc.ell('hood', 'head', q(0,.034,.035), (.092,.092,.10), .02); [sc.cone('hood', 'head', q(0,-.103,.146), q(x*.050,-.086,.139), .0125, .0135, .010) for x in (-1,1)]; [sc.cone('hood', 'head', q(x*.050,-.086,.139), q(x*.092,-.020,.110), .0135, .020, .012) for x in (-1,1)]          # over the brow
    sc.ell('mask', 'head', q(0,-.030,.012), (.082,.092,.066), .014); sc.cone('mask', 'head', q(0,-.108,.060), q(0,-.100,-.01), .024, .032, .02); [sc.cone('mask', 'head', q(x*.018,-.106,.054), q(x*.084,-.028,.060), .021, .024, .014) for x in (-1,1)]     # and over the nose: only the eyes are left
    sc.torus('scarf', [('neck',.6),('chest',.4)], c+V(0,-.012,.232), (.088,.092,1), .038, .014, R=(-9,0,0)); sc.torus('scarf', [('neck',.5),('chest',.5)], c+V(0,-.004,.205), (.104,.104,1), .030, .014, R=(-14,6,0)); sc.ell('scarf', 'chest', c+V(.045,.128,.215), (.040,.034,.036), .012)
    for a, pts in enumerate(([(.06,.14,.21),(.13,.22,.11),(.20,.27,-.03),(.235,.34,-.17),(.30,.42,-.27)],[(.04,.15,.20),(.02,.22,.05),(.035,.24,-.12),(-.005,.29,-.29),(.02,.35,-.46)])):    # the tails
        for i in range(12):
            t = i/11*(len(pts)-1); j = min(int(t), len(pts)-2); g = lambda t_: V(*pts[min(int(t_),len(pts)-2)])*(1-t_+min(int(t_),len(pts)-2))+V(*pts[min(int(t_),len(pts)-2)+1])*(t_-min(int(t_),len(pts)-2))
            if i < 11: sc.cone('scarf', 'chest', c+g(t), c+g(min(t+4/11, len(pts)-1.0001)), .036+.0016*i, .038+.0016*i, .010, sq=(1,.24,1))
    sc.torus('sash', [('hips',.4),('spine',.6)], h+V(0,0,.09), (.154,.124,1), .034, .008); sc.torus('strap', [('hips',.6),('spine',.4)], h+V(0,0,.055), (.160,.130,1), .010, .003); sc.ell('sash', [('hips',.4),('spine',.6)], h+V(-.03,.150,.09), (.04,.026,.034), .008)
    for x, l in ((-.05,.27),(-.015,.21)): sc.cone('sash', [('hips',.7),('thighR',.3)], h+V(x,.160,.08), h+V(x*1.9,.186,.08-l), .022, .028, .006, sq=(1,.35,1))
    sc.box('pouch', 'hips', h+V(.145,.075,.03), (.036,.050,.056), .006, R=(0,0,-28), r=.014); sc.box('pouch', 'hips', h+V(.155,.082,.066), (.040,.054,.018), .004, R=(0,0,-28), r=.010); sc.torus('rope', 'hips', h+V(-.170,.045,-.02), (.050,.050,1), .013, .003, R=(0,82,14)); sc.torus('rope', 'hips', h+V(-.182,.047,-.02), (.046,.046,1), .012, .003, R=(4,84,14))
    sc.folds = {'suit': cloth(.007, 9), 'hood': cloth(.0035, 14), 'mask': cloth(.0035, 13), 'scarf': cloth(.0035, 11), 'sash': cloth(.004, 14), 'wrap': cloth(.0022, 22), 'pouch': cloth(.003, 12), 'skin': fleshy(.001), 'plate': lambda p,d: .0016*np.abs(noise(p, 40, 3)), 'rope': lambda p,d: .003*np.sin(p[:,2]*260+p[:,1]*260)}
    pal = dict(SKINH, skin=('#c9976f','#a8774f',.56,0,'skin'), suit=('#2b3353','#1d233c',.88,0,'weave'), hood=('#262d4a','#191e34',.9,0,'weave'), mask=('#1f2540','#151a2d',.9,0,'weave'), scarf=('#d32a22','#9c1a18',.8,0,'weave'), sash=('#b3231f','#841716',.8,0,'weave'), wrap=('#b9ae97','#8f856f',.92,0,'weave'), glove=('#1b1c24','#121319',.6,0,'leather'), boot=('#17181f','#0f1015',.6,0,'leather'), plate=('#3a3d48','#23252d',.32,.8,'metal'), strap=('#6b4a2c','#48311c',.6,0,'leather'), pouch=('#5a3f27','#3e2a19',.62,0,'leather'), rope=('#c7b184','#9a8559',.92,0,'weave'))
    return J, sc, painter(pal, dirt=.12, feet=.2), 9000, 1024

CAST = dict(ninja=ninja, walker2=walker2, walker3=walker3, runner2=runner2, collector=collector, tourist=tourist, ronin=ronin, prepper=prepper, butcher=butcher, bouncer=bouncer, cop=cop, punk=punk, hunter=hunter, soldier=soldier, inspector=inspector, guard=guard, bride=bride, boss=boss, ringmaster=ringmaster, bellringer=bellringer, hero=hero, walker=walker, runner=runner, brute=brute, crawler=crawler, raincoat=raincoat, oldman=oldman, nurse=nurse)
BOSSES = ('boss','bellringer'); LIVING = ('hero','oldman','raincoat','nurse','butcher','bouncer','cop','punk','hunter','ronin','prepper','collector','tourist','ninja'); WOMEN = ('nurse','raincoat','ronin','walker2','runner2','bride'); plain_head = head
def more_nurse(sc, J): hd = J['head']; sc.ell('hair','head',hd+V(0,.012,.166),(.0875,.100,.0835),.006); [sc.cone('hair','head',hd+V(x*.074,-.030,.150),hd+V(x*.080,-.010,.085),.013,.006,.008) for x in (-1,1)]
MORE_HAIR = dict(nurse=more_nurse)
def cast(name, card=False):
    """One of them, with the right kind of head on."""
    global head; EYES.clear(); CARDS['v'] = card; SOFT['v'] = name in WOMEN; head = face if name in LIVING else plain_head; q = CAST[name](); (MORE_HAIR.get(name) or (lambda *a: None))(q[1], q[0]); q[2].pal['lash'] = ('#120d0b','#0c0908',.6,0,'x'); head = plain_head; return q
if __name__ == '__main__':
    from animate import animate, stab
    for name in sys.argv[1:] or CAST:
        bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30
        J, sc, paint, tris, N = cast(name); live = name in LIVING; tris = round(tris*1.2) if live else tris; enlarge(sc, J); paint.eyes = [q.c for q in sc.P if sc.mats[q.mat] == 'eye']; paint.mouth = J['head']+V(0,-.09,.015); pts = np.array(list(J.values())); big = 1.4 if name in ('brute','guard') else 2.1 if name in BOSSES else 1.7 if name == 'ringmaster' else 1.35 if name == 'bride' else 1
        lo = pts.min(0) - V(.2, .38*big, .06); hi = pts.max(0) + V(.2, .36*big, .42 if name == 'ringmaster' else .24 if name == 'bellringer' else .17)
        v, t = mesh_from(sc, lo, hi, .0105 if name in BOSSES else .0068 if name in ('brute','bride','ringmaster') else .0046 if live else .0056); ob = bl_mesh(name, v, t); reduce_unwrap(ob, tris, face=(J['head']+(J['top']-J['head'])*.36, np.linalg.norm(J['top']-J['head'])*.72, 1.75) if name in FACES or live else None, spare=.35 if live else 1); paint.tags = TAGS if name in DYED else None; paint.fresh = live
        emi = bake(sc, ob, N, paint, f'{OUT}/{name}'); ob.data.materials.append(material(name, f'{OUT}/{name}', emi, 1.6))
        for i, over in enumerate(VARIANTS.get(name, [])):
            keep = dict(paint.pal); paint.pal.update(over); paint.rot = .75 if name == 'soldier' else None; bake(sc, ob, N, paint, f'{OUT}/{name}_v{i}'); paint.pal.clear(); paint.pal.update(keep); paint.rot = None; Image.open(f'{OUT}/{name}_v{i}_col.jpg').resize((768,768)).save(f'{ASSETS}/{name}_{i+1}.webp', quality=82)
        rig = build_rig(name + '_rig', J); skin(ob, rig, sc); animate(name.rstrip('23'), rig, J)
        if name in ('butcher','bouncer','cop','punk','hunter','ronin','prepper','collector','tourist','ninja'): stab(name, rig, J)
        bpy.ops.export_scene.gltf(filepath=f'{ASSETS}/{name}.glb', export_format='GLB', export_animation_mode='NLA_TRACKS', export_image_format='WEBP', export_image_quality=82, export_optimize_animation_size=True, export_def_bones=False, export_yup=True, export_force_sampling=True)
        if os.environ.get('BLEND'): bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/{name}.blend')
        print('DONE', name, len(ob.data.polygons), 'tris', os.path.getsize(f'{ASSETS}/{name}.glb')//1024, 'KB', flush=True)
