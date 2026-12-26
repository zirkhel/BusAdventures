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

# ── paint ──────────────────────────────────────────────────────────────────
BLOOD = H('#4e0b10'); BLOODL = H('#7c1518')
def painter(pal, blood=(), bloodamt=0, dirt=.35, feet=.35, eyeglow=0, veins=0, rotten=0):
    """pal: material -> (colour, second colour, roughness, metal, kind)"""
    def paint(name, p, g, ao):
        c0, c1, ro, me, kind = pal[name]; a, b = H(c0), H(c1); n1 = fbm(p, 7, 4, 11); n2 = fbm(p, 45, 3, 21); emi = np.zeros((len(p), 3))
        c = mix(np.tile(a, (len(p), 1)), b, .5 + n1*.9 + n2*.35); r = ro + n2*.12
        if kind == 'skin':
            c = mix(c, c*np.array([1.06,.72,.66]), step(fbm(p, 14, 3, 31), .05, .5)*.55); c *= (1 + .16*n2)[:, None]
            if veins: c = mix(c, H('#3d4358'), step(ridge(p, 17, 41) , .8, 1)*veins)
            if rotten: c = mix(c, H('#4b1f22'), step(fbm(p, 9, 4, 51), .24, .42)*rotten); c = mix(c, H('#6d7046'), step(fbm(p, 5, 3, 61), .1, .45)*.5*rotten)
        elif kind == 'weave': c *= (1 + .10*np.sin(p[:, 0]*900)*np.sin(p[:, 2]*900) + .22*n2)[:, None]
        elif kind == 'stripe': c = mix(c, b*1.25, step(np.sin(p[:, 0]*150), .82, .95)*.7); c *= (1+.18*n2)[:, None]
        elif kind == 'plaid':
            c = mix(c, b, step(np.sin(p[:, 0]*75), .35, .5)*.55); c = mix(c, b, step(np.sin(p[:, 2]*75), .35, .5)*.55); c *= (1+.15*n2)[:, None]
        elif kind == 'leather': edge = step(-ao, -.98, -.9); c = mix(c, a*1.75, step(ridge(p, 26, 71), .55, 1)*.45); c *= (1+.2*n2)[:, None]; r = r - .14*step(ridge(p, 26, 71), .4, 1)
        elif kind == 'hair': c *= (1 + .55*noise(p*np.array([1,1,.12]), 230, 3))[:, None]
        elif kind == 'eye':
            for e in paint.eyes:
                w = np.linalg.norm(p - e, axis=1) < .03; f = np.hypot(p[:,0]-e[0], p[:,2]-e[2]); f = np.where(w, f, 9)
                c = mix(c, H(paint.iris), step(-f, -.0082, -.0070)*(0 if eyeglow else 1)); c = mix(c, H('#0b0908'), step(-f, -.0042, -.0032)); emi = emi
            if eyeglow: emi = c*eyeglow
        if kind not in ('eye', 'metal', 'teeth'):
            c = mix(c, c*np.array([.42,.38,.34]), step(fbm(p, 5, 4, 81), .02, .5)*dirt); c = mix(c, H('#1d1a18'), step(-p[:, 2], -.42, 0)*feet*(.7+n1))
        for (bx, by, bz, br, amt) in blood:
            q = p - V(bx, by, bz); dist = np.linalg.norm(q*np.array([1,1,.75]), axis=1) + .5*br*fbm(p, 13, 4, 91); w = step(-dist, -br*.8, -br*.55)*amt*step(fbm(p, 22, 3, 97), -.35, -.1)
            c = mix(c, mix(np.tile(BLOOD, (len(p),1)), BLOODL, .5+n2), w); r = r*(1-w) + .42*w
        if bloodamt: w = step(fbm(p, 11, 4, 95), .5-bloodamt, .6-bloodamt); c = mix(c, np.tile(BLOOD, (len(p),1)), w*.9); r = r*(1-w) + .42*w
        return np.clip(c, 0, 1), np.clip(r, .12, 1), np.full(len(p), float(me)), emi
    paint.eyes = []; paint.iris = '#4a3420'; return paint

# ── the cast ───────────────────────────────────────────────────────────────
def hero():
    J = joints(1.02, 1.18); sc = Sculpt(); torso(sc, J, 'coat', 1.24, belly=.5, chest=1.08)
    c = J['chest']; h = J['hips']; hd = J['head']
    for x in (-1, 1):                                                                       # coat skirts, split at the back
        sc.cone('coat', [('hips',.45),('thigh'+('L' if x>0 else 'R'),.55)], (x*.09,.03,.96), (x*.14,.035,.60), .125, .152, .03)
    hem(sc, .60); sc.cut((0,.2,.70), (.012,.2,.16), .01, kind='box')
    head(sc, J, s=1.12, jaw=1.15, brow=1.1, nose=1.06, hairy='beard')
    for S in 'LR': arm(sc, J, S, 'coat', 'coat', 1.22, cuff='cuff'); hand(sc, J, S, 'glove', 1.22, fist=True); leg(sc, J, S, 'pants', 'boot', 1.18)
    for x in (-1, 1):
        sc.ell('coat', [('chest',.7),('uarm'+('L' if x>0 else 'R'),.3)], J['sh'+('L' if x>0 else 'R')]+V(-x*.01,0,.03), (.092,.085,.05), .02, R=(0,x*20,0))
        sc.box('coat', 'chest', c+V(x*.055,-.13,.19), (.035,.018,.07), .012, R=(-18,0,x*-24), r=.012)       # lapels
        sc.box('coat', [('hips',.6),('thigh'+('L' if x>0 else 'R'),.4)], (x*.2,-.075,.83), (.06,.02,.045), .006, R=(0,0,x*35), r=.012)  # pockets
    sc.torus('coat', [('chest',.6),('neck',.4)], c+V(0,.01,.235), (.098,.092,1), .032, .02, R=(-14,0,0))          # collar
    sc.torus('belt', [('hips',.5),('spine',.5)], h+V(0,-.012,.06), (.182,.158,1), .022, .004); sc.box('brass', [('hips',.5),('spine',.5)], h+V(0,-.178,.06), (.042,.013,.033), .003, r=.008)
    n = 18                                                                                   # cartridge sash, right shoulder to left hip
    body = Sculpt(); body.P, body.cuts, body.mats = list(sc.P), list(sc.cuts), sc.mats
    for i in range(n):
        a = i/(n-1)
        for sgn in (-1, 1):
            q = V(-.13+.30*a, 0, 1.47-.42*a); yy = .30
            # march from outside to the body surface
            for _ in range(40):
                d = body.field(np.array([[q[0], sgn*yy, q[2]]]))[0]
                if d < .004: break
                yy -= max(d*.8, .002)
            pt = (q[0], sgn*yy, q[2]); bone = 'auto'
            sc.box('strap', bone, pt, (.034,.012,.026), .006, R=(0,54,0), r=.008)
            if i % 2: sc.cone('brass', bone, (pt[0]-.015,pt[1]+sgn*.014,pt[2]-.012), (pt[0]+.017,pt[1]+sgn*.014,pt[2]+.012), .0085, .007, .002)
    for i in range(3): sc.ell('brass', 'chest', c+V(.022,-.168-.012*(i>1),.08-i*.085), (.012,.008,.012), .002)
    q = lambda x,y,z: hd+V(x,y,z)*1.12                                                       # beard, hair, driver's hat
    sc.ell('beard', 'head', q(0,-.055,.012), (.066,.052,.05), .02); sc.ell('beard', 'head', q(0,-.062,-.03), (.045,.036,.04), .025)
    for x in (-1,1): sc.ell('beard', 'head', q(x*.062,-.02,.045), (.02,.035,.05), .015); sc.cone('beard', 'head', q(0,-.1,.045), q(x*.035,-.088,.03), .011, .006, .008)
    sc.ell('hair', 'head', q(0,.035,.1), (.092,.09,.085), .01)
    sc.cyl('hat', 'head', q(0,.0,.158), (.178,.186,.0085), .012, R=(-7,0,0), r=.007); sc.ell('hat', 'head', q(0,.008,.2), (.106,.116,.082), .02, R=(-7,0,0)); sc.cut(q(0,.0,.29), (.03,.1,.03), .03, R=(-7,0,0))
    sc.torus('band', 'head', q(0,.006,.176), (.104,.114,1), .014, .003, R=(-7,0,0)); sc.ell('brass', 'head', q(0,-.114,.196), (.02,.007,.02), .002)
    sc.folds = {'coat': cloth(.0075, 9), 'pants': cloth(.007, 10, seed=3), 'skin': fleshy(.0014), 'glove': fleshy(.0018), 'beard': lambda p,d: .004*noise(p*V(1,1,.25), 95, 2), 'hair': lambda p,d: .003*noise(p*V(1,1,.2), 90, 4), 'hat': cloth(.002, 12), 'strap': lambda p,d: .0008*noise(p,80)}
    pal = dict(skin=('#b98362','#9a6448',.6,0,'skin'), lip=('#8d5546','#7d4a3e',.5,0,'skin'), eye=('#e9e4d8','#d8d0c0',.2,0,'eye'), coat=('#5a3823','#442a1b',.62,0,'leather'), cuff=('#3a2417','#2c1b12',.6,0,'leather'), pants=('#2c333d','#20262e',.9,0,'weave'),
        boot=('#33241b','#1f1712',.5,0,'leather'), sole=('#15120f','#0f0d0b',.9,0,'x'), belt=('#1f1613','#15100e',.5,0,'leather'), strap=('#b08a55','#8d6a3f',.7,0,'leather'), brass=('#d9a441','#a87527',.3,1,'metal'), glove=('#3b2a20','#2a1d16',.65,0,'leather'),
        beard=('#3b2a20','#22170f',.85,0,'hair'), hair=('#33241b','#1d140e',.85,0,'hair'), hat=('#3b2c20','#2a1f17',.85,0,'weave'), band=('#8f2f22','#6f2219',.7,0,'weave'))
    return J, sc, painter(pal, dirt=.3), 12000, 1024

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
    sc.cut(hd+V(-.07,.0,.2)*1.06, (.045,.06,.05), .006); sc.ell('flesh', 'head', hd+V(-.05,.0,.168)*1.06, (.045,.06,.045), .004)
    sc.folds = {'jacket': cloth(.0075, 10), 'pants': cloth(.0075, 10, seed=5), 'shirt': cloth(.003, 16), 'skin': fleshy(.0025, .0012), 'flesh': lambda p,d: .004*fbm(p,45,3), 'hair': lambda p,d: .005*noise(p*V(1,1,.3), 80, 2)}
    pal = dict(skin=('#8fae8f','#6d8a74',.55,0,'skin'), eye=('#e8f2b0','#d5e09a',.3,0,'eye'), mouth=('#3a0b10','#240608',.3,0,'x'), teeth=('#cbbd8c','#a4935f',.4,0,'teeth'), nail=('#3d3a2c','#2a271c',.5,0,'x'), jacket=('#4a7674','#375c5e',.85,0,'weave'),
        shirt=('#c3c4b4','#9b9c8c',.85,0,'weave'), tie=('#8c2430','#6a1822',.7,0,'stripe'), pants=('#2f3b48','#232c37',.88,0,'weave'), shoe=('#221c1a','#171312',.45,0,'leather'), sole=('#12100e','#0c0a09',.9,0,'x'), flesh=('#7d1c1f','#531114',.3,0,'x'), bone=('#d2c6a2','#ab9c76',.55,0,'x'), hair=('#3a3630','#23211d',.9,0,'hair'))
    return J, sc, painter(pal, [(0,-.12,1.35,.17,.95),(0,-.09,1.57,.05,.9),(-.1,-.1,1.24,.12,1),(.3,0,1.1,.09,.8),(-.36,0,1.02,.09,.8)], .05, eyeglow=.75, veins=.6, rotten=.7), 8000, 1024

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
    sc.folds = {'hoodie': cloth(.007, 11), 'jeans': cloth(.0065, 12, seed=5), 'skin': fleshy(.0022, .0014), 'hair': lambda p,d: .004*noise(p*V(1,1,.3), 90, 2)}
    pal = dict(skin=('#c2cbb8','#98a58f',.5,0,'skin'), eye=('#ffb066','#ff9a48',.3,0,'eye'), mouth=('#3a0b10','#1c0507',.3,0,'x'), teeth=('#d8cda0','#a4935f',.4,0,'teeth'), nail=('#2d2a20','#1d1b14',.5,0,'x'), hoodie=('#b04a32','#883423',.92,0,'weave'),
        cord=('#d8d2c2','#b5af9d',.8,0,'x'), jeans=('#3c4d66','#2b384c',.9,0,'weave'), sneaker=('#c9c4b6','#8f8b80',.75,0,'weave'), sole=('#d8d4c8','#a8a498',.8,0,'x'), hair=('#6b5436','#48371f',.9,0,'hair'))
    return J, sc, painter(pal, [(.03,-.1,1.24,.12,.8),(0,-.09,1.57,.055,1),(-.45,0,1.0,.12,.9),(.45,0,.98,.1,.8)], .04, eyeglow=1.0, veins=.85, rotten=.45), 8000, 1024

def brute():
    J = joints(1.16, 1.42, 1.12); sc = Sculpt(); J['neck'] += V(0,-.05,-.02); J['head'] += V(0,-.09,-.045); J['top'] += V(0,-.09,-.045)
    head(sc, J, s=1.1, jaw=1.45, open_=1.1, brow=1.6, nose=.9); torso(sc, J, 'shirt', 1.42, belly=2.1, chest=1.12, k=.07); c = J['chest']; hd = J['head']; h = J['hips']
    for S, x in (('L',1),('R',-1)):
        sc.ell('skin', [('chest',.5),('uarm'+S,.5)], J['sh'+S]+V(-x*.03,.02,.05), (.15,.13,.12), .05); arm(sc, J, S, 'skin', 'skin', 1.95, k=.04, rl=1.85); hand(sc, J, S, s=1.75, claw=.35); leg(sc, J, S, 'pants', 'boot', 1.62)
        sc.cone('strap', 'chest', c+V(x*.12,-.21,.12), c+V(x*.14,-.02,.33), .026, k=.004, sq=(1,.6,1)); sc.cone('strap', [('chest',.5),('spine',.5)], c+V(x*.14,.0,.33), c+V(x*.07,.2,.02), .026, k=.004, sq=(1,.6,1)); sc.cone('strap', [('chest',.5),('spine',.5)], c+V(x*.12,-.21,.12), c+V(x*.115,-.265,-.06), .026, k=.004, sq=(1,.6,1))
        sc.torus('iron', 'farm'+S, J['wr'+S]*.86+J['el'+S]*.14, (.078,.078,1), .017, .003, R=(0,x*45,0))
    sc.box('apron', [('spine',.8),('hips',.2)], c+V(0,-.262,-.17), (.17,.022,.17), .015, R=(8,0,0), r=.03); sc.torus('strap', 'hips', h+V(0,-.03,.05), (.24,.21,1), .026, .01)
    for i in range(6): sc.cone('stitch', 'spine', c+V(-.1+i*.034,-.293+.003*abs(i-3),-.13+i*.012), c+V(-.085+i*.034,-.293+.003*abs(i-3),-.08+i*.012), .006, k=.002)
    for i in range(7): sc.cone('stitch', 'head', hd+V(-.05+i*.012,-.035-.004*i,.262-.004*i), hd+V(-.036+i*.012,-.03-.004*i,.262-.006*i), .0045, k=.002)
    sc.box('iron', 'chest', c+V(.13,.21,.17), (.02,.05,.02), .003, R=(20,0,25)); sc.cone('wood', 'chest', c+V(.13,.2,.17), c+V(.2,.42,.33), .02, .018, .003)    # a cleaver handle in the back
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
    sc.folds = {'shirt': cloth(.007, 11), 'pants': cloth(.007, 10, seed=5), 'skin': fleshy(.0025, .0012), 'flesh': lambda p,d: .005*fbm(p,40,3), 'hair': lambda p,d: .005*noise(p*V(1,1,.18), 100, 2)}
    pal = dict(skin=('#a3b79c','#7c927c',.5,0,'skin'), eye=('#fff0a8','#eadb90',.3,0,'eye'), mouth=('#3a0b10','#1c0507',.3,0,'x'), teeth=('#cbbd8c','#a4935f',.4,0,'teeth'), nail=('#3d3a2c','#2a271c',.5,0,'x'), shirt=('#6e7f52','#4f5d3a',.9,0,'plaid'),
        pants=('#38424c','#272f38',.9,0,'weave'), flesh=('#86201f','#561214',.28,0,'x'), bone=('#d2c6a2','#ab9c76',.5,0,'x'), hair=('#2e2a26','#1a1714',.9,0,'hair'))
    return J, sc, painter(pal, [(0,-.09,1.57,.06,1),(0,.1,1.24,.2,.7),(0,0,.85,.2,.95),(-.4,0,1.0,.1,.9),(.45,0,.95,.12,.9)], .07, eyeglow=.8, veins=.7, rotten=.7), 7500, 1024

SKINH = dict(lip=('#a5574f','#8e4a44',.5,0,'skin'), eye=('#efe9dd','#ded6c6',.2,0,'eye'), sole=('#1c1917','#141210',.9,0,'x'))
def raincoat():
    J = joints(.95, .9); sc = Sculpt(); torso(sc, J, 'coat', .93); c = J['chest']; hd = J['head']
    for S, x in (('L',1),('R',-1)): sc.cone('coat', [('hips',.5),('thigh'+S,.5)], (x*.07,.0,.95), (x*.105,.0,.56), .105, .15, .035)
    hem(sc, .56); sc.ell('coat', 'head', hd+V(0,.028,.13), (.118,.122,.135), .02); sc.cut(hd+V(0,-.1,.085), (.076,.1,.105), .012); head(sc, J, s=1.05, jaw=.86, nose=.88, brow=.7, hairy='hair')
    for S, x in (('L',1),('R',-1)): arm(sc, J, S, 'coat', 'coat', 1.0, cuff='coat'); hand(sc, J, S, s=.95); leg(sc, J, S, 'jeans', 'wellies', .84); sc.cone('wellies', 'shin'+S, J['an'+S]+V(0,0,.05), J['an'+S]+V(0,0,.24), .056, .066, .01)
    sc.ell('hair', 'head', hd+V(0,-.0,.172), (.09,.094,.066), .006)
    for x in (-1,1): sc.cone('hair', 'head', hd+V(x*.06,-.065,.155), hd+V(x*.072,-.055,.0), .02, .012, .012)
    sc.box('pack', 'chest', c+V(0,.165,.02), (.125,.065,.16), .02, r=.045); sc.box('pack', 'chest', c+V(0,.228,-.045), (.09,.03,.07), .01, r=.025); sc.cone('strap', 'chest', c+V(-.05,.17,.185), c+V(.05,.17,.185), .012, k=.004)
    for x in (-1,1): sc.cone('strap', 'chest', c+V(x*.085,.08,.19), c+V(x*.085,-.115,.1), .019, k=.006, sq=(1,.6,1)); sc.cone('strap', 'chest', c+V(x*.085,-.115,.1), c+V(x*.12,-.05,-.08), .019, k=.006, sq=(1,.6,1))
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
    sc.torus('tube', [('chest',.7),('neck',.3)], c+V(0,-.015,.2), (.082,.085,1), .0085, .002, R=(-20,0,0)); sc.cone('tube', 'chest', c+V(.05,-.095,.165), c+V(.045,-.145,.03), .007, k=.002); sc.cyl('steel', 'chest', c+V(.045,-.152,.02), (.02,.02,.007), .002, R=(90,0,0))
    sc.box('bag', [('hips',.6),('thighL',.4)], (.215,.02,.9), (.045,.09,.075), .01, r=.02); sc.box('heart', [('hips',.6),('thighL',.4)], (.262,.02,.9), (.006,.028,.028), .002, R=(45,0,0), r=.004); sc.cone('bag', 'chest', c+V(-.11,.09,.2), c+V(.15,.12,-.2), .014, k=.004); sc.cone('bag', 'chest', c+V(-.11,-.05,.21), c+V(.15,-.12,-.18), .014, k=.004)
    sc.folds = {'scrub': cloth(.006, 9), 'cardi': cloth(.005, 14), 'skin': fleshy(.001), 'hair': lambda p,d: .004*noise(p*V(1,.4,1), 80, 2)}
    pal = dict(SKINH, skin=('#7d5138','#643e2a',.58,0,'skin'), scrub=('#3e8f8c','#2f716f',.9,0,'weave'), cardi=('#d8d0c0','#b7ae9c',.92,0,'weave'), shoe=('#e4e0d6','#bab6aa',.7,0,'x'), hair=('#1f1815','#120d0b',.8,0,'hair'), tube=('#23262a','#17191c',.4,0,'x'), steel=('#c8ccd0','#9a9ea4',.25,1,'metal'), bag=('#b7332f','#8f2522',.7,0,'weave'), heart=('#f2ece0','#ddd5c5',.7,0,'x'))
    return J, sc, painter(pal, dirt=.16, feet=.2), 7500, 1024

CAST = dict(hero=hero, walker=walker, runner=runner, brute=brute, crawler=crawler, raincoat=raincoat, oldman=oldman, nurse=nurse)
if __name__ == '__main__':
    from animate import animate
    for name in sys.argv[1:] or CAST:
        bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30
        J, sc, paint, tris, N = CAST[name](); enlarge(sc, J); paint.eyes = [q.c for q in sc.P if sc.mats[q.mat] == 'eye']; pts = np.array(list(J.values())); big = 1.4 if name == 'brute' else 1
        lo = pts.min(0) - V(.2, .38*big, .06); hi = pts.max(0) + V(.2, .36*big, .17)
        v, t = mesh_from(sc, lo, hi, .0068 if name == 'brute' else .0056); ob = bl_mesh(name, v, t); reduce_unwrap(ob, tris)
        emi = bake(sc, ob, N, paint, f'{OUT}/{name}'); ob.data.materials.append(material(name, f'{OUT}/{name}', emi, 1.6))
        rig = build_rig(name + '_rig', J); skin(ob, rig, sc); animate(name, rig, J)
        bpy.ops.export_scene.gltf(filepath=f'{ASSETS}/{name}.glb', export_format='GLB', export_animation_mode='NLA_TRACKS', export_image_format='WEBP', export_image_quality=82, export_optimize_animation_size=True, export_def_bones=False, export_yup=True, export_force_sampling=True)
        if os.environ.get('BLEND'): bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/{name}.blend')
        print('DONE', name, len(ob.data.polygons), 'tris', os.path.getsize(f'{ASSETS}/{name}.glb')//1024, 'KB', flush=True)
