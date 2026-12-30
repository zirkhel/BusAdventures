"""Heads for everybody but the driver. The same way as his (driver.py): MakeHuman's base head (base_head.npz, CC0), bent by a recipe, painted here, with hair that grows out of the face.
FACES_[name] is the recipe. Head(name, ...) makes the parts, dress() takes the old head off a sculpt and fits the hat to the new one, build() writes a finished character:
one mesh, one material and one atlas, so the game can treat it as it always did.
FLOCK_WORK=<scratch> python3 heads.py nurse walker ...   then pack.cjs on $FLOCK_WORK/h_<name>.glb"""
import os, sys, time; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import characters as C
from characters import *
from sculpt import raster, pad, noise, fbm, ridge
from scipy.spatial import cKDTree
from mathutils.bvhtree import BVHTree
from mathutils import Vector
from base_use import *
from recipes import FACES_
U = 'expression/units/caucasian/'
FEAR = {U+'mouth-open':.50, U+'mouth-depression-retraction':.30, U+'eyebrows-#-inner-up':.9, U+'eye-#-opened-up':.9, U+'mouth-retraction':.25}
SMILE = {U+'mouth-corner-puller':.9, U+'mouth-part-later':.4, U+'eye-#-slit':.30, U+'mouth-elevation':.4, U+'eyebrows-#-up':.15}
BLINK = {U+'eye-#-closure':1.}
nz = lambda v: v/(np.linalg.norm(v, axis=1)[:,None]+1e-9)
UP_, LO_ = np.unique(F['helper-upper-teeth']), np.unique(F['helper-lower-teeth'])
cen = lambda g, v: v[np.unique(F[g])].mean(0)

def bl(n, v, f):
    me = bpy.data.meshes.new(n); me.from_pydata([list(map(float,a)) for a in v], [], [list(map(int,a)) for a in f]); me.update(); o = bpy.data.objects.new(n, me); bpy.context.collection.objects.link(o); [setattr(p,'use_smooth',True) for p in me.polygons]; return o
def sub(v, f, lv, K):
    """Catmull-Clark, and whatever follows the points along."""
    o = bl('t', v, f)
    for k, x in K.items(): a = o.data.attributes.new(k, 'FLOAT_VECTOR' if x.ndim > 1 else 'FLOAT', 'POINT'); a.data.foreach_set('vector' if x.ndim > 1 else 'value', x.astype(np.float32).ravel())
    m = o.modifiers.new('s','SUBSURF'); m.levels = lv; dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); n = len(me.vertices); co = np.zeros(n*3); me.vertices.foreach_get('co', co); no = np.zeros(n*3); me.vertices.foreach_get('normal', no); out = {}
    for k, x in K.items(): b = np.zeros(n*(3 if x.ndim > 1 else 1), np.float32); me.attributes[k].data.foreach_get('vector' if x.ndim > 1 else 'value', b); out[k] = b.reshape(n,3) if x.ndim > 1 else b
    fs = [list(p.vertices) for p in me.polygons]; bpy.data.objects.remove(o); return co.reshape(-1,3), no.reshape(-1,3), fs, out
def G(p, x, y, z, sx, sy, sz): return np.exp(-((np.abs(p[:,0])-x)/sx)**2-((p[:,1]-y)/sy)**2-((p[:,2]-z)/sz)**2)
def smask(names):
    d = np.zeros(len(v0))
    for m in names: d = np.maximum(d, np.linalg.norm(apply(v0, {m:1.}), axis=1))
    return np.clip(d/np.percentile(d[d > 0], 80), 0, 1)
WING = smask(['ears/l-ear-wing-incr','ears/r-ear-wing-incr'])
LIPS, EARS = smask(['mouth/mouth-lowerlip-volume-incr','mouth/mouth-upperlip-volume-incr']), smask(['ears/l-ear-scale-incr','ears/r-ear-scale-incr'])

class Head:
    """Everything above the collar, in metres round the point between the eyes (x right, y back, z up)."""
    def __init__(h, name, s=1., pal=None):
        r = h.r = dict(old=.4, red=.5, brow=1., lash=.45, stub=0, scalp='bald', beard=None, iris='#7a4a24', dead=0, mouth='rest', pores=1., asym=0); r.update(FACES_[name]); pal = pal or {}; h.name = name; h.dead = r['dead']
        r.setdefault('skin', pal['skin'][:2]); r.setdefault('lip', pal['lip'][:2] if not h.dead else ('#6b4a48','#4a3034')); r.setdefault('sclera', pal['eye'][0]); r.setdefault('rip',0); hc = pal.get('hair') or pal.get('beard') or ('#3a2a1e','#241810'); r.setdefault('hair', (hc[1], hc[0], r.get('grey', hc[0])))
        W = dict(macro(*r['macro'])); [W.__setitem__(k, W.get(k,0)+w) for k, w in r['face'].items()]; base = v0+apply(v0, W); L, R = cen('joint-l-eye', base), cen('joint-r-eye', base); h.S = .0765*s*r.get('size',1)/np.linalg.norm(L-R); h.o = (L+R)/2
        mine = h.mine = lambda v: np.stack([(v-h.o)[:,0], -(v-h.o)[:,2], (v-h.o)[:,1]], 1)*h.S
        def tuck(q): f = step(-q[:,2]/(h.S*np.linalg.norm(L-R)/.0765), .125, .20)[:,None]; c = V(0,.055*h.S*np.linalg.norm(L-R)/.0765,0); return q*V(0,0,1)+(c+(q*V(1,1,0)-c)*(1-r.get('tuck',.38)*f))      # the neck goes down inside the collar
        m0 = mine; mine = h.mine = lambda v: tuck(m0(v))
        ex = {} if h.dead else dict(blink=BLINK, fear=FEAR, smile=SMILE); rel = h.rel = mine(base); h.dl = {n:mine(base+apply(v0,e))-rel for n, e in ex.items()}; h.KEYS = list(h.dl); h.k = h.S*np.linalg.norm(L-R)/.0765      # k: size against the driver's
        k = h.k; hf = [f for f in F['body'].tolist() if min(rel[a][2] for a in f) > -.20*k and max(abs(rel[a][0]) for a in f) < .112*k and max(rel[a][2]+.150*k-.35*max(0,rel[a][1]-.05*k) for a in f) > -.03*k]
        ids = h.ids = np.unique([a for f in hf for a in f]); re = {a:i for i, a in enumerate(ids)}; h.hf = [[re[a] for a in f] for f in hf]
        ext = dict(lips=LIPS[ids], ears=EARS[ids], **{n:d[ids] for n, d in h.dl.items()}); h.v1, h.n1, h.f1, h.x1 = sub(rel[ids], h.hf, 1, ext); h.v3, h.n3, h.f3, h.x3 = sub(rel[ids], h.hf, r.get('fine',3), dict(lips=LIPS[ids], ears=EARS[ids]))
        h.T1, h.T3 = cKDTree(h.v1), cKDTree(h.v3); h.bv = BVHTree.FromPolygons([Vector(a) for a in h.v1], h.f1); h.ao1 = h.occl(h.v1, h.n1); h.TC = (rel[UP_].mean(0)+rel[LO_].mean(0))/2
        h.EC = [mine(np.array([q]))[0] for q in (L,R)]; h.er = np.ptp(rel[np.unique(F['helper-l-eye'])][:,0])/2*.985
        # landmarks of this very face, so paint and hair land where they should
        ey = h.EC[0]; z = np.array([h.near(V(0,-.2,q)) for q in np.linspace(.10*k,-.16*k,60)]); li = rel[ids][(LIPS[ids] > .6) & (np.abs(rel[ids][:,0]) < .02*k)]; h.lz = float(li[:,2].mean()); h.ly = float(li[:,1].min()); fr = rel[ids][(np.abs(rel[ids][:,0]) < .006*k) & (rel[ids][:,1] < .05*k)]; h.cz = float(fr[(fr[:,1] < h.ly+.035*k)][:,2].min()); h.top = float(rel[ids][:,2].max()); h.ex = float(ey[0]); h.lw = .94*float(np.abs(rel[ids][LIPS[ids] > .5][:,0]).max()); h.up = float(li[:,2].max())
        wg = rel[ids][WING[ids] > .30]; h.wy, h.wz = [((wg[:,i].min()+wg[:,i].max())/2, (wg[:,i].max()-wg[:,i].min())/2) for i in (1,2)]; ear = rel[ids][EARS[ids] > .5]; h.ey = float(ear[:,1].mean()); h.ez = float(ear[:,2].mean()); h.w = float(np.abs(rel[ids][(rel[ids][:,2] > .03*k)][:,0]).max()); h.back = float(rel[ids][rel[ids][:,2] > 0][:,1].max()); h.front = float(rel[ids][rel[ids][:,2] > .03*k][:,1].min())
    def near(h, p): q = h.bv.ray_cast(Vector(p), Vector((0,1,0))); return p if q[0] is None else np.array(q[0])
    def occl(h, p, n, k=36, R=.06):
        rng = np.random.default_rng(3); o = np.zeros(len(p)); D = nz(rng.normal(size=(k,3)))
        for i in range(len(p)):
            q = Vector(p[i]+n[i]*.0015); s = 0
            for d in D: e = d if d@n[i] > 0 else -d; q_ = h.bv.ray_cast(q, Vector(e), R); s += 0 if q_[0] is None else 1-q_[3]/R
            o[i] = 1-s/k
        return o
    def blend(h, T, X, p, k=6): d, i = T.query(p, k=k); w = 1/(d+1e-5)**2; w /= w.sum(1)[:,None]; return (X[i]*(w[...,None] if X.ndim > 1 else w)).sum(1)
    # ── what the years have done, in metres outwards ──
    def detail(h, p):
        x, y, z = (p/h.k).T; ax = np.abs(x); d = np.zeros(len(p)); q = p/h.k; w = noise(q,38,3); a_ = h.r['old']; e = h.ex/h.k
        d -= .0011*a_*step(np.sin((z+.004*w+.010*ax/.05*ax/.05)*640),.35,1)*step(z,.030,.040)*step(-z,-.082,-.066)*step(-ax,-.060,-.030)*(y < .02)                     # forehead
        a = np.arctan2(z+.004, ax-e-.014); r = np.hypot(ax-e-.014, z+.004); d -= .0010*a_*step(np.sin(a*15+.8*w),.3,1)*step(r,.005,.010)*step(-r,-.034,-.018)*(ax > e+.012)*(y < .05)       # crow's feet
        d -= .0009*max(0,a_-.15)*step(-np.abs(ax-.0065+.0012*w),-.0026,-.0008)*step(z,.010,.016)*step(-z,-.036,-.026)*(y < 0)                                               # between the brows
        d += h.r['pores']*(.00022*fbm(q,210,3,5)*(1+1.2*G(q,.0,-.055,-.045,.03,.03,.02))+.00010*noise(q,1100,9)-.00020*step(noise(q,520,12),.45,.8)*G(q,.028,-.03,-.040,.04,.05,.03))+.0005*(.4+a_)*fbm(q,55,3,8)
        if h.r['rip']: w_, t_ = h.cheek(p); d -= w_*(.0045-.0030*t_)
        if h.dead: d += h.dead*(.0016*fbm(q,34,4,18)+.0007*fbm(q,120,3,28)-.0014*step(ridge(q,17,41),.80,1)*0+.0011*step(ridge(q,17,41),.80,1)); d -= .004*h.wound(p)*(1+.6*noise(q,210,6))
        return d*h.k
    def cheek(h, p):
        """0-1 inside the hole in the cheek, and how much of a tooth there is."""
        x = h.r['rip']; k = h.k; q = p/k; a = (q[:,0]*x-.0350)/.0190; b = (q[:,2]-h.lz/k+.001)/.0165; w = step(-np.hypot(a,b)-.30*fbm(q,75,3,5), -1.0, -.72)*(q[:,0]*x > 0)*(q[:,1] < .055); s = (q[:,1]*1.15+np.abs(q[:,0])*.75)*760; z = np.abs(q[:,2]-h.lz/k+.001); return w, step(np.abs(np.sin(s/2)),.18,.50)*step(-z,-.0098,-.0080)*step(z,.0008,.0018)
    def wound(h, p):
        w = np.zeros(len(p))
        for (x,y,z,r) in h.r.get('wounds',()): w = np.maximum(w, step(-np.linalg.norm(p/h.k-V(x,y,z), axis=1)-.35*r*fbm(p/h.k,70,3,int(abs(x)*999)), -r, -r*.72))
        return w
    # ── where hair grows ──
    def angle(h, p): return np.arctan2(np.abs(p[:,0]), -(p[:,1]-h.ey+.015*h.k))
    def scalp(h, p, ears, soft=.006):
        """1 where there is hair on the head. line: how high the forehead goes."""
        k = h.k; an = h.angle(p); hl = h.r.get('line',0)*k; tp = h.top; Z = np.interp(an, [0,.45,.80,1.02,1.22,1.42,1.62,1.95,2.5,3.2], [.62*tp+hl,.64*tp+hl,.60*tp+hl,.36*tp+hl*.4,-.10*tp,-.16*tp,.12*tp,-.20*tp,-.62*tp,-.70*tp]); m = step(p[:,2]-Z+.0035*k*noise(p/k,95,4)+.0025*k*noise(p/k*V(1,1,.4),260,8), -soft*k, soft*k)
        if h.r['scalp'] == 'sides': m = m*step(-p[:,2]-.010*k*noise(p/k*V(1,1,.6),60,14)+.12*(p[:,1]-h.ey), -.52*tp, -.30*tp)              # bald on top, or under a hat
        w = np.hypot((p[:,1]-h.wy[0])/h.wy[1], (p[:,2]-h.wz[0])/h.wz[1]); m = m*np.where(np.abs(p[:,0]) > .04*k, step(w,1.0,1.22), 1); pt = h.r.get('patchy'); m = m if not pt else m*step(fbm(p/k,30,3,77), -.42+.5*pt, -.30+.5*pt); return m*(1-h.wound(p)) if h.dead else m
    def beardy(h, p, lp, kind):
        """1 where the beard is: full, moustache, goatee, long."""
        k = h.k; x, y, z = p.T; ax = np.abs(x); lo, up, cz, lw = h.lz, h.up, h.cz, h.lw; tash = step(-ax,-lw*1.42,-lw*1.05)*step(z,up-.0015*k-.022*k*step(ax,lw*.75,lw*1.25),up+.0025*k-.022*k*step(ax,lw*.75,lw*1.25))*step(-z,-(up+.0160*k)+.014*k*step(ax,lw*.7,lw*1.4),-(up+.0115*k)+.014*k*step(ax,lw*.7,lw*1.4))*(y < h.ly+.045*k); n = .0045*k*noise(p/k,90,4)+.0025*k*noise(p/k*V(1,1,.4),260,8)
        if kind == 'moustache': return tash*(1-step(lp,.6,.85))
        an = h.angle(p); Z = np.interp(an, [0,.16,.33,.50,.66,.84,1.0,1.14,1.26,1.6], np.array([up+.0125*k]*2+[up+.008*k,up-.001*k,up+.003*k,up+.018*k,up+.040*k,up+.060*k,up+.080*k,up+.10*k])); m = step(Z-z+n,-.003*k,.011*k)*step(-an,-1.46,-1.34)*step(z,cz-.055*k,cz-.028*k)*step(-y,-.080*k,-.050*k)
        if kind == 'goatee': m = np.maximum(tash, step(-ax,-lw*1.02,-lw*.70)*step(up-.004*k-z,0,.004*k)*step(z,cz-.03*k,cz-.01*k)*(y < h.ly+.05*k))
        return m*(1-step(lp,.55,.82))
    def browm(h, p): x, y, z = p.T; k = h.k; ax = np.abs(x)/h.ex*.0383; b = h.browz(ax); return step(-np.abs(z-b-.0012*k*noise(p/k,160,3)), -.0060*k*h.r['brow'], -.0020*k*h.r['brow'])*step(ax,.009,.017)*step(-ax,-.062,-.052)*(y < .03*k)
    def browz(h, ax): t = h.r.get('arch',0); return h.k*(np.interp(ax,[.010,.022,.040,.058],[.0165,.0205+t*.002,.0235+t*.004,.0150+t*.002])+h.r.get('browup',0))
    # ── paint ──
    def skin(h, p, g):
        r = h.r; k = h.k; q = p/k; x, y, z = q.T; ax = np.abs(x); e = h.ex/k; n_, n2 = fbm(q,26,4,5), fbm(q,120,3,7); ao = h.blend(h.T1, h.ao1, p); lp = h.blend(h.T1, h.x1['lips'], p); er = h.blend(h.T1, h.x1['ears'], p); a_ = r['old']; c = mix(np.tile(H(r['skin'][0]),(len(p),1)), H(r['skin'][1]), .35+.8*n_); ro = .52+.10*n2; dark = H(r['skin'][0]).mean() < .45; no = h.nosez = (h.up+.020*k)/k
        red = .9*G(q,.0,-.055,no,.018,.03,.016)+.8*G(q,.042,-.012,no-.002,.022,.03,.018)+.5*er; ch = V(1.10,.66,.60) if not dark else V(1.12,.78,.70); c = mix(c, c*ch, np.clip(red*(.75+.6*n_),0,1)*r['red']*(1 if not h.dead else .3))
        c = mix(c, c*V(.70,.52,.52), G(q,e-.002,-.028,.002,.024,.02,.017)*.22); c = mix(c, c*V(.62,.50,.56), (.12+.34*a_)*G(q,e,-.030,-.0215,.017,.02,.0055))                               # tired eyes
        sp = step(noise(q,170,21),.60,.80)*step(z,-.05,.0); c = mix(c, c*V(.74,.60,.52), sp*.5*a_*(not h.dead))
        fr = r.get('freckles',0)
        if fr: c = mix(c, c*V(.72,.52,.42), fr*step(noise(q,310,22),.42,.60)*(G(q,.022,-.04,-.022,.034,.05,.016)))
        ve = step(ridge(q,95,33),.90,1.)*(G(q,.040,-.015,-.045,.02,.03,.015)+G(q,.012,-.05,-.052,.01,.02,.01)); c = mix(c, H('#8c2f2c'), ve*.5*a_*(not h.dead))
        if r['scalp'] == 'bald' and not h.dead: sh = h.scalp(p, er)*(.75+.7*noise(q,900,3)); c = mix(c, H(r['hair'][0])*.5+c*.5, np.clip(sh,0,1)*.40)
        if r['stub']: sh = h.beardy(p, lp, 'full')*np.clip(.75+.9*noise(q,1000,3),0,1); c = mix(c, H(r['hair'][0])*.75+c*.25, sh*r['stub'])
        lm = step(lp,.35,.75); L = H(r['lip'][0]); c = mix(c, L*(1+.25*n2)[:,None], lm*.88); ro = np.where(lm > .5, .36, ro); c = mix(c, c*.35, lm*step(-np.abs(z-h.lz/k), -.0016,-.0004)*.5)
        # the edge of the lids
        for q_ in h.EC: d = np.linalg.norm(p-q_, axis=1)-h.er; u = step(p[:,2]-q_[2], -.004*k, .001*k); c = mix(c, H('#140c0a') if not h.dead else H('#4a1416'), step(-d,-.0030*k,-.0010*k)*(r['lash']*u+.25+.35*bool(h.dead))); sh = r.get('shadow'); c = c if not sh else mix(c, H(sh), .6*step(-d,-.010*k,-.003*k)*u)
        bm = h.browm(p)*(.9 if r['brow'] else 0); c = mix(c, H(r.get('browc', r['hair'][0]))*.8, bm*.8)
        if r['beard']: c = mix(c, H(r['hair'][0]), h.beardy(p, lp, r['beard'])*.75)
        if r['scalp'] in ('buzz','short','sides'): c = mix(c, H(r['hair'][0]), h.scalp(p, er)*(.80 if r['scalp'] != 'buzz' else .72+.25*noise(q,900,3)))
        if h.dead:
            c = mix(c, H('#3d4358'), step(ridge(q,17,41),.80,1)*.75*h.dead); c = mix(c, H('#4b1f22'), step(fbm(q,14,4,51),.20,.40)*.55*h.dead); c = mix(c, H('#6d7046'), step(fbm(q,7,3,61),.1,.45)*.35*h.dead); c = mix(c, c*V(.40,.28,.34), h.dead*np.clip(1.15*G(q,e,-.03,-.001,.024,.03,.018),0,1)*.9)      # sockets
            dm = np.linalg.norm((p-V(0,h.ly,h.lz-.006*k))/k*V(1,.8,.85), axis=1)+.016*fbm(q,30,3,7); bl_ = np.maximum(step(-dm,-.050,-.028)*r.get('blood',1), step(-np.abs(x-.008*np.sin(z*60)),-.026,-.010)*step(-z,-(h.lz/k-.01),-(h.lz/k-.03))*step(fbm(q*V(1,1,.25),60,3,9),-.25,.0)*r.get('blood',1)*(y < .0)); c = mix(c, mix(np.tile(BLOOD,(len(p),1)), BLOODL, .5+n2), bl_*.92); ro = ro*(1-bl_)+.34*bl_
            w = h.wound(p); meat = mix(np.tile(H('#3c0a0c'),(len(p),1)), H('#a02a26'), step(noise(q,190,14),-.2,.6)); meat = mix(meat, H('#d2c6a2'), step(noise(q,120,15),.55,.70)*.9); c = mix(c, H('#2a0708'), h.wound(p*1.0)*0+step(w,.02,.5)); c = mix(c, meat, step(w,.5,.9)); ro = ro*(1-w)+.25*w
        if h.r['rip']: w_, t_ = h.cheek(p); c = mix(c, H('#2a0506'), step(w_,.02,.35)); c = mix(c, mix(np.tile(H('#6a1416'),(len(p),1)), H('#3a0809'), .5+noise(q,150,8)), step(w_,.35,.7)); c = mix(c, mix(np.tile(H('#c9b684'),(len(p),1)), H('#8a6a3a'), .4+noise(q,90,9)), step(w_,.5,.8)*t_); ro = np.where(w_ > .3, .28, ro); w = np.maximum(w, w_)
        d = -h.detail(p)/(.0011*k); c = c*(1-.22*np.clip(d,0,1))[:,None]; h._part = np.maximum(step(w,.3,.6) if h.dead else 0, bl_*.0 if h.dead else 0); return c*(.36+.64*ao**1.1)[:,None], np.clip(ro,.25,.9), np.zeros(len(p))
    # ── hair as a coat over the skin ──
    def coat(h, m1, thick, down, f_=(420,1100), lv=1):
        """Points, faces, how much hair in each, and the same for every expression."""
        keep = [f for f in h.f1 if max(m1[a] for a in f) > .03]; i = np.unique([a for f in keep for a in f]); q = {a:n for n, a in enumerate(i)}; w = m1[i]; p = h.v1[i]; k = h.k; lock = noise(p/k*V(1,1,.55),70,6); t = thick(p)*k*w**.85*(1+.38*lock); pos = p+h.n1[i]*(t-.0016*k*(1-w))[:,None]+V(0,0,-1)*(down(p)*k*w)[:,None]
        return pos, [[q[a] for a in f] for f in keep], w, t, {n:h.x1[n][i] for n in h.KEYS}, i
    def coats(h):
        """[(name, mask, thickness, how far it hangs)] for this one."""
        r = h.r; k = h.k; o = []; lp, er = h.x1['lips'], h.x1['ears']; v = h.v1; z = lambda p: p[:,2]/k; cz = h.cz/k; up = h.up/k
        if r['beard']:
            b = r['beard']; L = r.get('len',1.); m = h.beardy(v, lp, b); gap = (np.abs(v[:,0]) < h.lw*.98)&(v[:,2] > h.lz-.012*k)&(v[:,2] < h.up+.001*k); m = m*(1-gap)
            if b == 'moustache': o.append(('beard', m, lambda p: .0105*L*(1-.30*step(np.abs(p[:,0])/k,.0,.03)), lambda p: .0050*L+.007*L*step(np.abs(p[:,0])/k,.012,.034)))
            else: o.append(('beard', m, lambda p: .0020+.0036*L*step(-z(p),-up+.0,-up+.030)+.0125*L*step(-z(p),-cz-.045,-cz+.01)+.006*L*G(p/k,.0,-.03,cz+.004,.035,.04,.03), lambda p: .044*L*step(-z(p),-cz-.025,-cz+.02)*step(-p[:,1]/k,-.05,.02)+.003))
        if r['scalp'] in ('short','sides'): L = r.get('hlen',1.); o.append(('hair', h.scalp(v, er), lambda p: .0075*L*(1+.5*step(z(p),.05,.10)), lambda p: .002*L))
        if r['brow'] and r.get('browfur',1): b = r['brow']; o.append(('brows', h.browm(v), lambda p: .0030*b*(.75+.5*noise(p/k*V(1,.5,1),260,5)), lambda p: np.full(len(p),-.0010)))
        return o
    def furpaint(h, n, pos, w, t, f_=(420,1100)):
        k = h.k; T = cKDTree(pos); cols = h.r['hair'] if n != 'brows' else (h.r.get('browc', h.r['hair'][0]),)+tuple(h.r['hair'][1:]) if 'browc' not in h.r else (h.r['browc'],)*3; cl = h.r.get('curl',0); st = V(1,1,.16) if not cl or n != 'hair' else V(1,1,1)
        def col(p, g):
            q = p/k; k1, k2 = noise(q*st,f_[0],3), noise(q*st*V(1,1,.75),f_[1],4); tt = np.clip(.45+.45*k1+.35*k2,0,1); c = mix(np.tile(H(cols[0]),(len(p),1)), H(cols[1]), tt); gr = step(noise(q*V(1,1,.10),f_[1]*.8,11),.30,.60)*h.r.get('greyness',.35); c = mix(c, H(cols[2]), gr); ao = h.blend(T, np.clip(.55+.45*t/(.012*k),0,1), p); return c*ao[:,None], np.full(len(p),.62), np.zeros(len(p))
        al = lambda p: np.clip(.5+(h.blend(T,w,p)-.36)*2.6+.95*noise(p/k*st,f_[0]*1.25,13)+.35*noise(p/k*st*V(1,1,.62),f_[1],14),0,1); hgt = lambda p: k*(.0012*noise(p/k*st,f_[0],3)+.0004*noise(p/k*st*V(1,1,.75),f_[1],4)); return col, hgt, al
    # ── eyes, teeth, the dark behind them ──
    def ball(h, n=16, m=8, full=.62):
        vs, fs = [], []; r_ = h.er
        for c in h.EC:
            b = len(vs)
            for i in range(m+1):
                for j in range(n): t = i/m*pi*full; a = j/n*2*pi; vs.append(c+r_*V(np.sin(t)*np.cos(a),-np.cos(t),np.sin(t)*np.sin(a)))
            for i in range(m):
                for j in range(n): fs.append([b+i*n+j,b+i*n+(j+1)%n,b+(i+1)*n+(j+1)%n,b+(i+1)*n+j] if i else [b+n+(j+1)%n,b+n+j,b+j][::-1])
        return np.array(vs), fs
    def iris(h, p, g):
        k = h.k; I = H(h.r['iris']); c = np.tile(H('#f3ede3') if not h.dead else H(h.r['sclera']),(len(p),1)); r = np.full(len(p),.08); lk = V(*h.r.get('look',(0,0)))
        for q in h.EC:
            w = np.linalg.norm(p-q,axis=1) < h.er*1.3; x, z = (p[:,0]-q[0])/k-lk[0]*.001, (p[:,2]-q[2])/k+.0008-lk[1]*.001; d = np.hypot(x,z); a = np.arctan2(z,x); fr = p[:,1] < q[1]
            if h.dead: c = np.where((w&fr)[:,None], mix(c, H('#a03a2a'), step(ridge(p/k,170,3),.86,1)*step(d,.006,.012)*.8), c); c = np.where((w&fr&(d < .0066))[:,None], np.tile(H(h.r['sclera'])*.62,(len(p),1)), c); c = np.where((w&fr&(d < .0020))[:,None], H('#17150c'), c); continue
            c = np.where((w&fr)[:,None], mix(c, H('#c98b80'), step(d,.0085,.0140)*.55), c); m = w&fr&(d < .0078); cc = mix(np.tile(I,(len(p),1))*(1+.28*noise(np.stack([a*9,d*300,d*0],1),1.,3))[:,None], I*.28, step(d,.0062,.0078)); cc = mix(cc, np.clip(I*1.45,0,1), step(-d,-.0045,-.0032)*.6); c = np.where(m[:,None], cc, c); c = np.where((w&fr&(d < .0034))[:,None], H('#08080a'), c); c = np.where((w&fr&(np.hypot(x+.0022,z-.0026) < .0011))[:,None], H('#ffffff'), c); sh = step(z,.0010,.0085); c = np.where(w[:,None], c*(1-.25*sh)[:,None], c)
        return c, r, np.zeros(len(p))
    def jaws(h):
        mg = ['helper-upper-teeth','helper-lower-teeth','helper-tongue']; mf = [(g,f) for g in mg for f in F[g].tolist()]; mi = np.unique([a for _,f in mf for a in f]); q = {a:i for i,a in enumerate(mi)}; h.mi = mi; k = h.k
        v = h.rel[mi]+V(0,.0070*k,0); fs = [[q[a] for a in f] for _,f in mf]; n = len(v); m, w = 6, 14; bag = [h.TC+k*V(.034*np.sin(t)*np.cos(a),.040*np.cos(t)-.004,.030*np.sin(t)*np.sin(a)) for t in (.25+i/m*(pi/2+.30) for i in range(m+1)) for a in (j/w*2*pi for j in range(w))]
        fs += [[n+i*w+j,n+i*w+(j+1)%w,n+(i+1)*w+(j+1)%w,n+(i+1)*w+j] for i in range(m) for j in range(w)]+[[n+j for j in range(w)][::-1]]; h.nb = n; return np.concatenate([v,np.array(bag)]), fs
    def teeth(h, p, g):
        k = h.k; T = cKDTree(np.concatenate([h.rel[h.mi]+V(0,.0070*k,0)])); d, i = T.query(p); up = np.isin(h.mi,UP_)[i]; lo = np.isin(h.mi,LO_)[i]; bagd = ~(up|lo)&(np.linalg.norm(p-h.TC,axis=1) > 0)&(d > .0040*k); z = p[:,2]; u0, u1 = h.rel[UP_][:,2].min(), h.rel[UP_][:,2].max(); l0, l1 = h.rel[LO_][:,2].min(), h.rel[LO_][:,2].max(); gap = step(np.cos(p[:,0]/k*900),-.98,-.80); tc = H('#e2d6b8') if not h.dead else H('#b09a62')
        c = np.tile(H('#9c4a46'),(len(p),1)); th = np.where(up, z < u0+.62*(u1-u0), z > l1-.62*(l1-l0)); tw = (up|lo)&th; c = np.where(tw[:,None], tc*(.55+.45*gap)[:,None], c); c = np.where(((up|lo)&~th)[:,None], H('#a04c48')*(.6 if h.dead else 1), c)
        if h.dead: c = mix(c, H('#4a0d0e'), step(fbm(p/k,70,3,5),-.05,.25)*.85)
        dp = step(-p[:,1], -(h.TC[1]+.020*k), -(h.TC[1]-.018*k)); c = c*(.15+.85*dp)[:,None]; c = np.where(bagd[:,None], H('#0c0404'), c); return c, np.where(bagd,1.,.55 if h.dead else .34), np.zeros(len(p))

def specs(h, seg=20, ring=6):
    """Round glasses on that very nose."""
    col, R, w = h.r['specs']; k = h.k; vs, fs = [], []
    def tube(P, r, closed=False):
        P = np.array(P); n = len(P); b = len(vs)
        for i in range(n):
            t = P[(i+1)%n]-P[i-1] if closed else P[min(i+1,n-1)]-P[max(i-1,0)]; t = t/np.linalg.norm(t); a = np.cross(t,V(.13,.2,.97)); a /= np.linalg.norm(a); c = np.cross(t,a); vs.extend(P[i]+r*(np.cos(q)*a+np.sin(q)*c) for q in np.arange(ring)/ring*2*pi)
        for i in range(n if closed else n-1):
            for j in range(ring): fs.append([b+i*ring+j,b+i*ring+(j+1)%ring,b+((i+1)%n)*ring+(j+1)%ring,b+((i+1)%n)*ring+j])
    fy = min(q[1] for q in h.EC)-h.er-.010*k; r = .0014*k*w*1.25
    for s, c in zip((1,-1),h.EC): c = V(c[0]*1.02,fy,c[2]-.003*k); x = np.sign(c[0]); tube([c+k*R*V(np.cos(a),.10*np.cos(a)*x,np.sin(a)) for a in np.arange(seg)/seg*2*pi], r, True); e = c+V(x*R*k,.003*k,.004*k); tube([e, V(x*h.w*1.0,h.wy[0]-.045*k,h.wz[0]+.022*k), V(x*h.w*1.0,h.wy[0]-.004*k,h.wz[0]+.020*k)], r*.8)
    a = abs(h.EC[0][0])*1.02-R*k; tube([V(-a,fy,h.EC[0][2]),V(0,fy-.003*k,h.EC[0][2]+.005*k),V(a,fy,h.EC[0][2])], r); return np.array(vs), fs

# ── the rest of him ────────────────────────────────────────────────────────
class _Neck:
    """Stands in for the old head while the body is made, so only what sits on the head is left."""
    def __call__(o, sc, J, m='skin', **k): c = J['head']; f = o.s = k.get('s',1.0); sc.m('skin'); sc.cone('skin', [('neck',.7),('chest',.3)], J['neck']-V(0,-.012,.05), (c[0],c[1]+.022*f,c[2]+.02*f), .056*f, .050*f, .030)
NECK = _Neck()
def dress(name):
    """A sculpt without its head, and where the new one goes."""
    keep = C.face, C.plain_head; C.face = C.plain_head = NECK
    try: J, sc, paint, tris, N = C.cast(name)
    finally: C.face, C.plain_head = keep
    r = FACES_[name]; hd = J['head'].copy(); s = NECK.s; C.enlarge(sc, J); gone = set(r.get('drop',()))|{'eye','lash','mouth','teeth','lip'}; ok = []
    for q in sc.P:
        b = str(q.bone); m = sc.mats[q.mat]
        ok.append(not ((m in gone and 'head' in b) or (m == 'skin' and 'head' in b)))
    for q in sc.cuts: q.at = sum(ok[:q.at])
    sc.P = [q for q, k in zip(sc.P, ok) if k]; dy, dz = r.get('hat',(.012,.030)); g_ = max(1., s/1.10); low = r.get('sink',.012)*g_; dy *= g_; dz = dz*g_-low; kx = r.get('hatk',1.); hats = [q for q in sc.P if q.bone == 'head']+([q for q in sc.cuts if q.c[2] > hd[2]-.03])
    for q in hats:
        f = lambda p: hd+(p-hd)*V(kx,kx,r.get('hatz',kx))+V(0,dy,dz)
        if q.kind == 'cone': q.a, q.b = f(q.a), f(q.b); q.r1 *= kx; q.r2 *= kx
        else: q.c = f(q.c); q.s = q.s*kx; q.r *= kx
    eye = hd+V(0,-.0990*s/1.12+.019*g_,.1230*s/1.12+.019*g_)+V(*r.get('at',(0,0,0)))-V(0,0,low); return J, sc, paint, tris, N, hd, s/1.12, eye

RECT = dict(head=(0,0,576,576), hair=(576,0,448,256), beard=(576,256,448,320), eyes=(832,576,192,192), mouth=(832,768,192,192), brows=(832,960,192,128), specs=(832,1088,64,64), body=(0,576,832,832))      # x, y, w, h in the atlas
AW, AH = 1024, 1408
def res(a, w, h): from PIL import Image as I_; return np.stack([np.asarray(I_.fromarray(a[...,i].astype(np.float32)).resize((w,h), I_.BICUBIC)) for i in range(a.shape[-1])], -1)
class Atlas:
    def __init__(s): s.m = dict(col=np.zeros((AH,AW,4)), nrm=np.tile(V(.5,.5,1),(AH,AW,1)), orm=np.tile(V(.5,.8,0),(AH,AW,1)), emi=np.zeros((AH,AW,3))); s.m['col'][...,3] = 1
    def put(s, n, ob, **I):
        x, y, w, h = RECT[n]
        for k, a in I.items(): s.m[k][y:y+h,x:x+w] = np.clip(res(a,w,h),0,1)
        if ob is not None: uv = ob.data.uv_layers.active.data; a = np.zeros(len(uv)*2); uv.foreach_get('uv', a); a = a.reshape(-1,2)*V(w/AW,h/AH)+V(x/AW,y/AH); uv.foreach_set('uv', a.ravel())
def unwrap(ob, ang=1.2, margin=.004): activate(ob); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=ang, island_margin=margin); bpy.ops.object.mode_set(mode='OBJECT')
def keys(ob, X):
    if not X: return
    ob.shape_key_add(name='Basis'); co = np.array([q.co[:] for q in ob.data.vertices])
    for k, d in X.items(): s = ob.shape_key_add(name=k); s.data.foreach_set('co', (co+d).ravel()); s.value = 0
def paint_part(ob, Nt, colour, height=None, smooth=None, alpha=None, part=.5):
    I, p, nn, t, b = raster(ob, Nt); g = nn if smooth is None else nz(smooth(p))
    if height is not None: e = .0005; dh = np.stack([height(p+a)-height(p-a) for a in np.eye(3)*e], 1)/(2*e); dh -= g*(dh*g).sum(1)[:,None]; g = nz(g-dh)
    c, r, m = colour(p, g); mk = np.zeros(Nt*Nt, bool); mk[I] = True; mk = mk.reshape(Nt,Nt)
    def img(x): z = np.zeros((Nt*Nt,x.shape[1])); z[I] = x; return pad(z.reshape(Nt,Nt,-1), mk)
    tn = nz(np.stack([(g*t).sum(1),(g*b).sum(1),np.maximum((g*nn).sum(1),.05)],1)); al = np.ones(len(p)) if alpha is None else alpha(p); pt = np.full(len(p), part) if np.isscalar(part) else part()
    return dict(col=img(np.concatenate([c,al[:,None]],1)), nrm=img(tn*.5+.5), orm=img(np.stack([pt,r,m],1))), img, c, p

def grow(name, h, at, low, one=False, morphs=False, tags=False):
    """Skin, hair, eyes and mouth as painted meshes in the atlas: [(object, follows the neck)]."""
    own = []; dead = h.dead
    def add(n, ob, w=None, X=None): own.append((ob, w)); keys(ob, X if morphs else None)
    # skin
    v = h.rel[h.ids]; X = {k:h.dl[k][h.ids] for k in h.KEYS}; ob = bl('head', v, h.hf)
    if len(h.hf)*2 > low:                                                      # fewer triangles, most of them left in the face
        for i, k in enumerate(h.KEYS): a = ob.data.attributes.new(k,'FLOAT_VECTOR','POINT'); a.data.foreach_set('vector', X[k].astype(np.float32).ravel())
        g = ob.vertex_groups.new(name='thin'); w = np.clip(1.1-1.3*np.exp(-(np.linalg.norm((v-V(0,h.ly,-.025*h.k))/h.k*V(1,.7,1),axis=1)/.055)**2)-.45*step(v[:,2]/h.k,.05,.09)*(h.r['scalp'] in ('bald','sides','buzz')),.02,1); [g.add([i], float(q), 'REPLACE') for i, q in enumerate(w)]; activate(ob); m = ob.modifiers.new('d','DECIMATE'); m.ratio = low/(len(h.hf)*2); m.vertex_group = 'thin'; m.vertex_group_factor = 1.5; bpy.ops.object.modifier_apply(modifier='d'); ob.vertex_groups.clear(); v = np.array([q.co[:] for q in ob.data.vertices]); d, i = cKDTree(h.rel[h.ids]).query(v, k=3); w = 1/(d+1e-6); w /= w.sum(1)[:,None]; X = {k:(x[i]*w[...,None]).sum(1) for k, x in X.items()}
        [ob.data.attributes.remove(ob.data.attributes[k]) for k in h.KEYS if k in ob.data.attributes]
    unwrap(ob); I, img, c, p = paint_part(ob, 768, h.skin, h.detail, lambda p: h.blend(h.T3,h.n3,p,5), None, (lambda: np.where(h._part > .5, .5, 0.)) if tags else 1.); at.put('head', ob, **I); add('head', ob, 'neck', X)
    # hair
    for n, m1, th, dn in h.coats():
        pos, fs, w, t, X, i = h.coat(m1, th, dn); o = bl(n, pos, fs); n_ = len(fs)*2; lim = dict(hair=1500,beard=1500,brows=260)[n]//(1 if one or not dead else 2.5 if n == 'hair' else 2); col, hgt, al = h.furpaint(n, pos, w, t)
        if n_ > lim: activate(o); m = o.modifiers.new('d','DECIMATE'); m.ratio = lim/n_; bpy.ops.object.modifier_apply(modifier='d'); q = np.array([a.co[:] for a in o.data.vertices]); d, j = cKDTree(pos).query(q); X = {k:x[j] for k, x in X.items()}
        unwrap(o, 1.3); I, *_ = paint_part(o, dict(hair=448,beard=448,brows=192)[n], col, hgt, None, al, .27 if tags else 1.); at.put(n, o, **I); add(n, o, None, X)
    # eyes and mouth
    ev, ef = h.ball(*((10,5) if dead else (16,7))); o = bl('eyes', ev, ef); unwrap(o, 1.5); I, img, c, p = paint_part(o, 256, h.iris); gl = FACES_[name].get('glow'); emi = np.zeros((256,256,3))
    if dead: emi = img(np.clip(c*V(1.,1.,.75),0,1)*(gl or .85))
    at.put('eyes', o, **I, emi=emi); add('eyes', o)
    mv, mf = h.jaws(); o = bl('mouth', mv, mf); unwrap(o); I, *_ = paint_part(o, 256, h.teeth); at.put('mouth', o, **I); add('mouth', o, None, {k:np.concatenate([h.dl[k][h.mi], np.zeros((len(mv)-h.nb,3))]) for k in h.KEYS})
    if dead and len(o.data.polygons) > 260: activate(o); m = o.modifiers.new('d','DECIMATE'); m.ratio = 320/len(o.data.polygons); bpy.ops.object.modifier_apply(modifier='d')
    return own, add
def build(name, tris=None, morphs=True, variants=()):
    t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30; from animate import animate, stab
    J, sc, paint, tr, N, hd, s, eye = dress(name); dead = FACES_[name].get('dead',0); h = Head(name, s, paint.pal); at = Atlas(); own = []; tags = name in C.DYED; one = name in C.BOSSES+('ringmaster',); low = FACES_[name].get('low', 3600 if one else 1950 if dead else 4400)
    if dead: morphs = False
    own, add = grow(name, h, at, low, one, morphs, tags)
    if h.r.get('specs'): sv, sf = specs(h, 16, 5); o = bl('specs', sv, sf); unwrap(o); cc = H(h.r['specs'][0]); I, *_ = paint_part(o, 64, lambda p, g: (np.tile(cc,(len(p),1)), np.full(len(p),.3), np.full(len(p),1.))); at.put('specs', o, **I); add('specs', o, None, {k:np.zeros((len(sv),3)) for k in h.KEYS})
    hn = sum(sum(len(q.vertices)-2 for q in o.data.polygons) for o, _ in own)
    # the body, as it was
    big = 1.4 if name in ('brute','guard') else 2.1 if name in C.BOSSES else 1.7 if name == 'ringmaster' else 1.35 if name == 'bride' else 1; pts = np.array(list(J.values())); lo = pts.min(0)-V(.2,.38*big,.06); hi = pts.max(0)+V(.2,.36*big,.48 if name == 'ringmaster' else .28 if name == 'bellringer' else .24)
    paint.eyes = [hd]; paint.mouth = hd+V(0,-.09,.015); vx, tx = mesh_from(sc, lo, hi, .0105 if name in C.BOSSES else .0068 if name in ('brute','bride','ringmaster') else .0052); bo = bl_mesh(name, vx, tx); full = sum(1 for q in sc.P if q.bone == 'head') > 0; nb = tris or round(tr*(.85 if one else .62 if dead else .92)); reduce_unwrap(bo, nb, face=(hd+(J['top']-hd)*.7, np.linalg.norm(J['top']-hd)*.9, 1.25) if full else None); paint.tags = C.TAGS if tags else None; paint.fresh = not dead
    def body(ob, tag):
        e = bake(sc, ob, 1024, paint, f'{OUT}/hb_{name}{tag}'); rd = lambda k: np.asarray(Image.open(f'{OUT}/hb_{name}{tag}_{k}.jpg').convert('RGB'), float)[::-1]/255; c = rd('col'); return dict(col=np.concatenate([c,np.ones(c.shape[:2]+(1,))],2), nrm=rd('nrm'), orm=rd('orm'), **({'emi':rd('emi')} if e else {}))
    at.put('body', None, **body(bo, '')); wr = lambda tag, only=None: [Image.fromarray((np.clip(a if k != 'nrm' else a,0,1)*255+.5).astype(np.uint8)[::-1]).save(f'{OUT}/h_{name}{tag}_{k}.png') for k, a in at.m.items() if only is None or k in only]; wr(''); keep_ = {k:a.copy() for k, a in at.m.items()}
    for i, over in enumerate(C.VARIANTS.get(name, [])):                        # the same one in other clothes
        old = dict(paint.pal); paint.pal.update(over); paint.rot = .75 if name == 'soldier' else None; at.put('body', None, col=body(bo, f'_v{i}')['col']); r_ = h.r['skin'], h.r['hair']
        if 'skin' in over: h.r['skin'] = over['skin'][:2]
        if 'hair' in over: h.r['hair'] = (over['hair'][1], over['hair'][0], over['hair'][0])
        if name == 'soldier': h.dead = 1.; h.r.update(blood=1, wounds=((.036,-.03,.030,.018),(-.040,-.02,-.040,.016)), rip=0)
        hb = own[0][0]; save_uv(hb, 'head', 1); at.put('head', None, col=paint_part(hb, 768, h.skin, None, None)[0]['col']); save_uv(hb, 'head', 0); paint.pal.clear(); paint.pal.update(old); paint.rot = None; h.r['skin'], h.r['hair'] = r_
        a = (np.clip(at.m['col'],0,1)*255+.5).astype(np.uint8)[::-1]; Image.fromarray(a).resize((768,1056), Image.LANCZOS).save(f'{OUT}/{name}_{i+1}.webp', quality=82)
    at.m = keep_
    uv = bo.data.uv_layers.active.data; a = np.zeros(len(uv)*2); uv.foreach_get('uv', a); x, y, w, q = RECT['body']; uv.foreach_set('uv', (a.reshape(-1,2)*V(w/AW,q/AH)+V(x/AW,y/AH)).ravel())
    rig = build_rig(name+'_rig', J); skin(bo, rig, sc)
    # put together
    mt = bpy.data.materials.new(name); mt.use_nodes = True; nt = mt.node_tree; bs = nt.nodes['Principled BSDF']
    def tex(k, data): x = nt.nodes.new('ShaderNodeTexImage'); x.image = bpy.data.images.load(f'{OUT}/h_{name}_{k}.png'); x.image.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; return x
    q = tex('col',0); nt.links.new(q.outputs[0], bs.inputs['Base Color']); nt.links.new(q.outputs[1], bs.inputs['Alpha']); nm = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(tex('nrm',1).outputs[0], nm.inputs['Color']); nt.links.new(nm.outputs[0], bs.inputs['Normal']); sp = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(tex('orm',1).outputs[0], sp.inputs[0]); nt.links.new(sp.outputs[1], bs.inputs['Roughness']); nt.links.new(sp.outputs[2], bs.inputs['Metallic'])
    if at.m['emi'].max() > 0: nt.links.new(tex('emi',0).outputs[0], bs.inputs['Emission Color']); bs.inputs['Emission Strength'].default_value = 1.6
    tilt = h.r.get('tilt',0); Rt = rot(tilt,0,0)
    for o, w in own:
        for K in (o.data.shape_keys.key_blocks if o.data.shape_keys else [None]):
            d = o.data.vertices if K is None else K.data; co = np.zeros(len(d)*3); d.foreach_get('co', co); d.foreach_set('co', (co.reshape(-1,3)@Rt.T+eye).ravel())
        if o.data.shape_keys: co = np.zeros(len(o.data.vertices)*3); o.data.shape_keys.key_blocks[0].data.foreach_get('co', co); o.data.vertices.foreach_set('co', co)
        co = np.array([q.co[:] for q in o.data.vertices]); k = h.k; ww = step(co[:,2]-eye[2]-.25*(co[:,1]-eye[1]), -.165*k, -.115*k) if w else np.ones(len(co)); a, b = o.vertex_groups.new(name='head'), o.vertex_groups.new(name='neck')
        for i, z in enumerate(ww): a.add([i],float(z),'REPLACE') if z > 0 else None; b.add([i],float(1-z),'REPLACE') if z < 1 else None
        o.data.update(); o.data.materials.clear(); o.data.materials.append(mt); o.data.uv_layers.active.name = 'UVMap'
    bo.data.materials.clear(); bo.data.materials.append(mt); bo.data.uv_layers.active.name = 'UVMap'
    if own[0][0].data.shape_keys: bo.shape_key_add(name='Basis'); [o.shape_key_add(name='Basis') for o, _ in own if not o.data.shape_keys]
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o, _ in own]; bo.select_set(True); bpy.context.view_layer.objects.active = bo; bpy.ops.object.join()
    if bo.data.shape_keys: [setattr(q,'value',0) for q in bo.data.shape_keys.key_blocks]
    animate(name.rstrip('23'), rig, J)
    if name in ('butcher','bouncer','cop','punk','hunter','ronin','prepper','collector','tourist','ninja'): stab(name, rig, J)
    f = f'{OUT}/h_{name}.glb'; bpy.ops.export_scene.gltf(filepath=f, export_format='GLB', export_animation_mode='NLA_TRACKS', export_image_format='WEBP', export_image_quality=80, export_optimize_animation_size=True, export_def_bones=False, export_yup=True, export_force_sampling=True)
    print('DONE', name, 'body', nb, 'head', hn, 'tris', os.path.getsize(f)//1024, 'KB', round(time.time()-t0), 's', 'keys', [q.name for q in bo.data.shape_keys.key_blocks] if bo.data.shape_keys else 0, flush=True)
LOOSE, LOOSE_SKIN = ('walker','walker2','runner','walker3','runner2','crawler'), ('#b09c7e','#857a5c')
def loose(names, low=1000, skin=LOOSE_SKIN):
    """Heads without bodies, for The Last Bus: six in one picture (f_lheads), each a pickle of points round the eyes. python3 heads.py loose"""
    global AW, AH; import pickle; keep = AW, AH, dict(RECT); AW, AH = 1536, 1024; bpy.ops.wm.read_factory_settings(use_empty=True); at = Atlas(); out = []
    for i, n in enumerate(names):
        x, y = i%3*512, i//3*512; RECT.update(head=(x,y,384,384), hair=(x,y+384,256,128), beard=(x+256,y+384,128,128), eyes=(x+384,y,128,128), mouth=(x+384,y+128,128,128), brows=(x+384,y+256,128,64)); J, sc, paint, *_ = dress(n); was = FACES_[n]; FACES_[n] = dict(was, skin=skin, rip=was.get('rip',0)); h = Head(n, 1.0, paint.pal); FACES_[n] = was; own, _ = grow(n, h, at, low); V_, F_, U_, N_ = [], [], [], []
        for o, _ in own:
            most = dict(head=700, hair=230, beard=200, brows=0, eyes=100, mouth=130).get(o.name.split('.')[0], 100); now_ = sum(len(p.vertices)-2 for p in o.data.polygons)
            if not most: bpy.data.objects.remove(o); continue
            if now_ > most: activate(o); m = o.modifiers.new('d','DECIMATE'); m.ratio = most/now_; bpy.ops.object.modifier_apply(modifier='d')
            b = len(V_); me = o.data; uv = me.uv_layers.active.data; V_ += [tuple(np.array(q.co)/h.k) for q in me.vertices]; N_ += [tuple(q.normal) for q in me.vertices]; F_ += [tuple(b+a for a in p.vertices) for p in me.polygons]; U_ += [[tuple(uv[l].uv) for l in p.loop_indices] for p in me.polygons]; bpy.data.objects.remove(o)
        out.append(dict(v=V_, f=F_, uv=U_, w=h.w/h.k)); print('loose', n, sum(len(f)-2 for f in F_), 'tris', flush=True)
    at.m['emi'] *= .45; [Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)[::-1]).save(f'{OUT}/f_lheads_{k}.png') for k, a in at.m.items()]; pickle.dump(out, open(f'{OUT}/lheads.pkl','wb')); AW, AH = keep[:2]; RECT.update(keep[2])
def save_uv(ob, n, back):
    """Head UVs out of the atlas and in again, to paint the same head a second time."""
    x, y, w, h = RECT[n]; uv = ob.data.uv_layers.active.data; a = np.zeros(len(uv)*2); uv.foreach_get('uv', a); a = a.reshape(-1,2); a = (a-V(x/AW,y/AH))/V(w/AW,h/AH) if back else a*V(w/AW,h/AH)+V(x/AW,y/AH); uv.foreach_set('uv', a.ravel())
if __name__ == '__main__':
    for n in sys.argv[1:]:
        try: build(n) if n != 'loose' else loose(LOOSE)
        except Exception: import traceback; traceback.print_exc()
