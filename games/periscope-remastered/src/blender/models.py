"""Ships for Periscope Remastered. Every ship is four units long, bow towards +x, the waterline at z = 0. Uses the sculpting kit of Flock Remastered and the paint of Kraken Remastered.
PERI_WORK=<scratch> python3 models.py [names]"""
import os, sys, time, importlib.util, numpy as np, bpy
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ['KRAKEN_WORK'] = os.environ.get('PERI_WORK', '/home/claude/w/ps')
_s = importlib.util.spec_from_file_location('kraken_models', os.path.join(HERE, '..', '..', '..', 'kraken-remastered', 'src', 'blender', 'models.py')); K = importlib.util.module_from_spec(_s); sys.modules['kraken_models'] = K; _s.loader.exec_module(K)
from kraken_models import *
B = 'x'
def hull(s, half, beam, deck, keel, well=None, rake=.0, m='hull'):
    """Side view first: a long ellipsoid gives the raked stem and the round stern, a box takes the top off, another lowers the middle."""
    s.ell(m,B,(0,0,deck),(half,beam,deck-keel),.02); s.box(m,B,(-.12*half,0,(deck+keel*.4)/2),(half*.70,beam*.86,(deck-keel*.4)/2),.14,r=.06); s.cone(m,B,(half*.80,0,deck-.05),(half*1.03,0,deck+.05),beam*.30,.03,.10,sq=(1,.6,1))
    s.cut((0,0,deck+.50),(half*1.4,beam*2,.50),.006,kind='box',r=.004)
    if well: a, b, d = well; s.cut(((a+b)/2,0,d+.5),((b-a)/2,beam*2,.50),.03,kind='box',r=.01)
def house(s, x, y0, z, w, d, h, m='house', rows=1, lit=(), k=.006, slope=0):
    s.box(m,B,(x,y0,z+h/2),(w/2,d/2,h/2),k,r=.012); s.box('trim',B,(x,y0,z+h),(w/2+.018,d/2+.018,.010),.004,r=.005)
    for r in range(rows):
        zz = z+h*(r+.58)/rows; n = max(2,int(w/.085))
        for i in range(n):
            xx = x-w/2+w*(i+.5)/n
            for sd in (-1,1): s.box('lit' if (i*7+r*3)%5 in lit else 'dark',B,(xx,y0+sd*(d/2+.002),zz),(.020,.008,.024),.001,r=.004)
def mast(s, x, z, h, r=.018, arms=((.75,.16),)): s.cone('trim',B,(x,0,z),(x,0,z+h),r*1.3,r*.8,.01); [s.cone('trim',B,(x,-w,z+h*f),(x,w,z+h*f),r*.7,k=.006) for f, w in arms]
def funnel(s, x, z, h, r, lean=.06, band=True):
    a, b = V(x,0,z), V(x-lean,0,z+h); s.cone('house',B,a,b,r,r*.94,.015,sq=(1,.75,1)); s.cone('black',B,b-(b-a)*.16,b+V(0,0,.02),r*1.05,r*1.05,.004,sq=(1,.75,1)); s.cut(b+V(0,0,.05),(r*.72,r*.5,.09),.004)
    if band: s.cone('red',B,a+(b-a)*.55,a+(b-a)*.72,r*1.04,r*1.03,.003,sq=(1,.75,1))
def gun(s, x, z, d=1, q=1): s.cyl('grey2',B,(x,0,z+.03*q),(.085*q,.085*q,.03*q),.005,r=.01); s.box('grey2',B,(x+d*.01,0,z+.085*q),(.085*q,.070*q,.045*q),.012,r=.022); [s.cone('grey2',B,(x+d*.07*q,y*q,z+.09*q),(x+d*.30*q,y*q,z+.135*q),.016,.014,.004) for y in (-.024,.024)]
def boat_(s, x, y, z, q=1): s.ell('boat',B,(x,y,z),(.13*q,.042*q,.045*q),.004); [s.cone('trim',B,(x+a*q,y,z-.03),(x+a*q,y*.8,z+.09),.012,k=.004) for a in (-.09,.09)]
def rail(s, x0, x1, y, z, n):
    for sd in (-1,1): s.cone('trim',B,(x0,sd*y,z+.06),(x1,sd*y,z+.06),.0095,k=.002); [s.cone('trim',B,(x0+(x1-x0)*i/n,sd*y,z),(x0+(x1-x0)*i/n,sd*y,z+.06),.0085,k=.002) for i in range(n+1)]
def dazzle(cols, seed, f=1.0, deck=.42):
    """The paint they used to confuse people like you."""
    C = [H(c) for c in cols]
    def art(name, p, g, c, ao):
        if name in ('hull','house'):
            x, z = p[:,0], p[:,2]; a = np.sin((x*2.3+z*3.4)*f+seed); b = np.sin((x*3.7-z*2.6)*f+seed*2.1+1.2*np.sign(a)); k = np.where(a > .25, 0, np.where(b > .1, 1, 2)); e = np.zeros_like(c)
            for i, q in enumerate(C): e[k == i] = q
            c = e*(1+.10*fbm(p,3,4,5)+.06*fbm(p,16,3,7))[:,None]
        if name == 'hull':
            z = p[:,2]; low = step(-z,-.045,-.035); c = mix(c, H('#7a2a20')*(1+.2*fbm(p,5,3,9))[:,None], low); c = mix(c, H('#141414'), step(-np.abs(z-.045),-.022,-.018))
            st = step(noise(p*V(9,2,.7),2.2,71)*.6+noise(p*V(26,3,1.1),2,72)*.4,.16,.46)*step(z,.04,.12)*(1-step(z,deck-.06,deck)); c = mix(c, H('#5e3018'), st*.62)
        if name in ('hull','house','red'): w = fbm(p,7.5,5,51)+.22*fbm(p,30,3,53)+.10*step(-p[:,2],-.12,.05); c = mix(c, H('#5a3018')*(1+.3*fbm(p,20,3,55))[:,None], step(w,.40,.46)*.85)
        return c
    return art
PAL = dict(hull=('#8b979c','#5a3018',.55,0,'flat'), house=('#b9c0be','#6a3a20',.55,0,'flat'), trim=('#7e8a8e','#5a3420',.5,.2,'iron'), black=('#17191a','#2a1a12',.6,0,'iron'), red=('#a8301f','#5a2a18',.55,0,'flat'), grey2=('#6f7c80','#3a3f40',.45,.3,'iron'), wood=('#8a6a48','#4a3420',.85,0,'wood'), boat=('#d8cfb6','#7a5a3a',.6,0,'paint'),
    dark=('#0a1014','#0a1014',.12,.2,'glass'), lit=('#ffb65a','#ffb65a',.3,0,'glow'), lamp=('#ff2a16','#ff2a16',.3,0,'glow'), lens=('#dff2ff','#dff2ff',.1,0,'glow'), canvas=('#6a6a4a','#3a3a28',.95,0,'canvas'), brass=('#c09a4a','#5a7a5a',.3,1,'copper'))

def freighter():
    s = Sculpt(); hull(s,1.98,.34,.46,-.36,(-1.18,1.12,.33)); s.box('wood',B,(0,0,.325),(1.2,.27,.012),.003,r=.004)
    house(s,-.02,0,.33,.62,.50,.20,rows=1,lit=(1,)); house(s,-.02,0,.53,.50,.42,.17,rows=1,lit=(0,)); house(s,.06,0,.70,.30,.50,.14,rows=1,lit=(2,)); s.box('trim',B,(.06,0,.86),(.20,.28,.008),.003,r=.004); funnel(s,-.16,.68,.42,.085)
    boat_(s,-.16,-.27,.63); boat_(s,-.16,.27,.63); house(s,-1.42,0,.46,.42,.40,.15,rows=1,lit=(3,)); boat_(s,-1.42,-.23,.68,.8)
    for x in (.72,-.74):
        mast(s,x,.33,1.02,.024,((.80,.20),)); s.cone('trim',B,(x,0,.50),(x+.42,-.05,1.02),.016,.012,.005); s.cone('trim',B,(x,0,.50),(x-.40,.05,1.02),.016,.012,.005); s.box('trim',B,(x,0,.37),(.07,.14,.05),.006,r=.01)
        for d in (-.27,.27): s.box('grey2',B,(x+d,0,.37),(.135,.19,.045),.004,r=.01); s.box('canvas',B,(x+d,0,.42),(.125,.18,.018),.010,r=.012)
    s.box('wood',B,(.45,-.10,.50),(.07,.07,.06),.003,r=.006); s.box('wood',B,(.98,.06,.48),(.08,.08,.07),.003,r=.006); s.box('canvas',B,(-1.02,-.04,.50),(.12,.11,.07),.02,r=.03)
    [s.cone('trim',B,(x,y,.33),(x,y,.50),.022,.020,.004) for x in (.36,-.40) for y in (-.18,.18)]; [s.ell('trim',B,(x+.02,y,.51),(.036,.030,.030),.006) for x in (.36,-.40) for y in (-.18,.18)]
    gun(s,-1.72,.46,-1,.75); s.box('trim',B,(1.55,0,.49),(.07,.10,.035),.006,r=.01); s.cone('trim',B,(1.82,0,.46),(1.82,0,.70),.012,k=.004); rail(s,1.22,1.78,.17,.46,6); s.ell('lit',B,(.72,0,1.37),(.026,)*3,.002)
    return s, (-2.12,-.42,-.40),(2.12,.42,1.46), .0128, 7600, 1024, sea(PAL,1.2,.0,dazzle(('#d9dcd2','#27343c','#5d8390'),.7,1.0,.44))
def tanker():
    """Full of things that burn. The red lamps are a courtesy."""
    s = Sculpt(); hull(s,1.99,.35,.44,-.38,(-.92,1.26,.27)); house(s,-1.36,0,.44,.62,.50,.18,rows=1,lit=(1,)); house(s,-1.32,0,.62,.46,.44,.16,rows=1,lit=(0,)); house(s,-1.22,0,.78,.26,.52,.13,rows=1,lit=(2,)); funnel(s,-1.50,.76,.40,.095,.04); boat_(s,-1.45,-.28,.72)
    s.box('trim',B,(.18,0,.47),(1.10,.045,.012),.003,r=.005); [s.cone('trim',B,(x,0,.27),(x,0,.47),.016,k=.004) for x in np.arange(-.8,1.3,.3)]
    for i, x in enumerate(np.arange(-.70,1.20,.38)):
        for y in (-.17,.17): s.cyl('red' if i%2 == 0 else 'brass',B,(x,y,.36),(.135,.115,.085),.004,r=.035); s.torus('black',B,(x,y,.36),(.137,.117,1),.010,.003); s.cyl('trim',B,(x,y,.455),(.035,.035,.016),.003,r=.006)
    [s.cone('red',B,(-.88,y,.30),(1.2,y,.30),.018,k=.004) for y in (-.03,.05)]; mast(s,.98,.30,.86,.022,((.82,.18),)); mast(s,-.52,.30,.78,.020,((.82,.16),)); s.box('trim',B,(1.55,0,.47),(.07,.10,.035),.006,r=.01); rail(s,1.30,1.80,.17,.44,5)
    [s.ell('lamp',B,p,(.040,)*3,.002) for p in ((.98,0,1.18),(-.52,0,1.10),(1.90,0,.60))]; s.cone('trim',B,(1.90,0,.44),(1.90,0,.58),.014,k=.004)
    return s, (-2.12,-.42,-.42),(2.12,.42,1.30), .0128, 7600, 1024, sea(PAL,1.2,.0,dazzle(('#c9563a','#2b2523','#d8c9a8'),2.4,.8,.42))
def destroyer():
    s = Sculpt(); hull(s,2.0,.215,.36,-.24,(-1.95,.55,.245)); house(s,.42,0,.36,.44,.30,.17,rows=1,lit=(4,)); house(s,.40,0,.53,.30,.26,.14,rows=1); s.box('house',B,(.42,0,.70),(.12,.17,.035),.01,r=.015); s.cyl('grey2',B,(.36,0,.79),(.06,.06,.055),.006,r=.015); s.cone('trim',B,(.36,-.10,.80),(.36,.10,.80),.018,k=.006)
    mast(s,.20,.60,.86,.020,((.62,.17),(.80,.11))); [s.cone('trim',B,(.02,y,.36),(.20,0,1.10),.014,k=.004) for y in (-.09,.09)]; s.box('trim',B,(.20,0,1.10),(.05,.05,.03),.005,r=.01)
    funnel(s,-.10,.245,.56,.092,.08); funnel(s,-.52,.245,.48,.088,.08); gun(s,1.22,.36,1); gun(s,.86,.47,1); s.cyl('house',B,(.86,0,.42),(.10,.10,.06),.01,r=.01); gun(s,-1.16,.36,-1); s.cyl('house',B,(-1.16,0,.30),(.10,.10,.06),.01,r=.01); gun(s,-1.56,.245,-1)
    s.box('grey2',B,(-.84,0,.30),(.16,.07,.04),.006,r=.01); [s.cone('grey2',B,(-1.02,y,.34),(-.64,y,.34),.021,k=.006) for y in (-.05,0,.05)]
    s.cone('trim',B,(-.31,0,.245),(-.31,0,.62),.045,.035,.006); s.cyl('trim',B,(-.31,0,.62),(.075,.075,.012),.003,r=.004); s.cyl('grey2',B,(-.31,-.03,.69),(.055,.055,.05),.004,R=(90,0,0),r=.01); s.ell('lens',B,(-.31,-.085,.69),(.045,.012,.045),.002)
    [s.cyl('grey2',B,(-1.86+.05*(i%2),-.10+.05*i,.285),(.022,.022,.035),.003,r=.006) for i in range(5)]; boat_(s,-.32,.17,.36,.7); rail(s,1.40,1.86,.09,.36,5); rail(s,-1.90,-1.30,.14,.245,6); s.ell('lit',B,(.20,0,1.46),(.022,)*3,.002)
    return s, (-2.12,-.30,-.30),(2.12,.30,1.54), .0118, 8200, 1024, sea(PAL,1.1,.0,dazzle(('#aab6b8','#46575f','#7e9096'),1.3,.9,.34))
def ptboat():
    s = Sculpt(); s.ell('hull',B,(-.25,0,.52),(2.25,.62,.74),.03); s.box('hull',B,(-.55,0,.20),(1.35,.50,.28),.10,r=.08); s.cut((0,0,1.02),(2.6,1.4,.44),.008,kind='box',r=.005); s.cut((-2.4,0,.3),(.45,1.2,1.0),.01,kind='box',r=.01); s.cut((-.95,0,.92),(1.05,1.4,.44),.03,kind='box',r=.01)
    s.box('wood',B,(-.70,0,.475),(1.05,.44,.014),.004,r=.005); house(s,.42,0,.56,.90,.66,.20,rows=1); s.box('house',B,(.18,0,.86),(.30,.27,.14),.02,r=.05); [s.box('dark',B,(.18+.302,y,.90),(.012,.07,.055),.002,r=.01) for y in (-.16,0,.16)]; [s.box('dark',B,(x,sd*.272,.90),(.07,.010,.055),.002,r=.01) for x in (.05,.28) for sd in (-1,1)]
    for x, z in ((-.35,.60),(.80,.72)): s.cyl('grey2',B,(x,0,z+.05),(.16,.16,.09),.01,r=.03); [s.cone('black',B,(x+.05,y,z+.20),(x+.50,y,z+.32),.022,.018,.004) for y in (-.05,.05)]
    for y in (-.46,.46): s.cone('grey2',B,(-1.15,y,.60),(.30,y*1.02,.66),.085,.085,.01); s.ell('brass',B,(.36,y*1.02,.665),(.11,.075,.075),.004); [s.torus('black',B,(x,y,.63),(.088,.088,1),.012,.003,R=(0,90,0)) for x in (-.85,-.1)]
    mast(s,-.12,.95,.95,.030,((.62,.24),(.85,.14))); s.cone('grey2',B,(-1.45,0,.48),(-1.45,0,.72),.07,.06,.01); s.cone('black',B,(-1.45,0,.76),(-1.95,0,.90),.034,.030,.006); s.box('grey2',B,(-1.45,0,.76),(.12,.09,.06),.01,r=.02); [s.cyl('grey2',B,(-1.80,y,.56),(.07,.07,.09),.004,r=.015) for y in (-.32,-.16,.16,.32)]; s.ell('lit',B,(-.12,0,1.93),(.036,)*3,.002)
    base = dazzle(('#4f646c','#2a3940','#7a9096'),3.1,.9,.55)
    def art(name, p, g, c, ao):                                                # a mouth on the bow, because somebody had paint left
        c = base(name, p, g, c, ao)
        if name == 'hull':
            x, z = p[:,0], p[:,2]; u = (x-.72)/1.0; mid = .29+.12*u; h_ = .115*np.clip(1.25-np.abs(u-.45)*1.5,0,1); d = np.abs(z-mid)/np.maximum(h_,1e-3); inside = (d < 1)&(u > 0)&(u < 1.12); th = np.abs(((x*7.5)%1)-.5)*2; teeth = inside&(d > .35+.62*th); c[inside] = H('#8e1d18'); c[teeth] = H('#ece6d2'); lip = (d < 1.16)&(d >= 1)&(u > -.02)&(u < 1.14); c[lip] = H('#101010')
            e = np.hypot((x-1.30)/.095,(z-.575+.02)/.052); c[e < 1.25] = H('#101010'); c[e < 1] = H('#ece6d2'); c[np.hypot((x-1.33)/.035,(z-.555)/.035) < 1] = H('#101010')
        return c
    return s, (-2.12,-.72,-.26),(2.12,.72,2.02), .0165, 6800, 1024, sea(PAL,1.4,.0,art)
def mine():
    s = Sculpt(); s.ell('hull',B,(0,0,0),(.50,.50,.50),.02); s.torus('trim',B,(0,0,0),(.505,.505,1),.030,.01); r = np.random.default_rng(1)
    for el, n, o in ((62,3,0),(24,6,.3),(-20,6,.8),(-55,3,.2)):
        for i in range(n): a = 2*pi*i/n+o; d = V(np.cos(np.radians(el))*cos(a),np.cos(np.radians(el))*sin(a),np.sin(np.radians(el))); s.cone('trim',B,d*.48,d*.60,.060,.050,.012); s.cone('brass',B,d*.58,d*.70,.034,.030,.006); s.ell('brass',B,d*.70,(.036,)*3,.004)
    s.cyl('trim',B,(0,0,.50),(.13,.13,.03),.01,r=.01); s.ell('lamp',B,(0,0,.60),(.085,)*3,.004); s.torus('trim',B,(0,0,-.56),(.09,.09,1),.03,.01,R=(90,0,0))
    pal = dict(PAL, hull=('#2c3436','#6a3820',.5,.2,'iron')); return s, (-.80,-.80,-.74),(.80,.80,.76), .0125, 2600, 512, sea(pal,.5,.25)
def light():
    """The lighthouse on its rock. Nobody has told it there is a war on."""
    s = Sculpt(); [s.ell('rock',B,c,q,.25,R=R) for c, q, R in (((0,0,-.1),(1.7,1.0,.62),(0,5,0)),((-.8,.2,.1),(.9,.8,.55),(0,-12,20)),((1.0,-.1,-.05),(1.0,.7,.42),(0,10,-15)))]; s.cone('house',B,(0,0,.35),(0,0,2.35),.30,.19,.03); [s.cone('red',B,(0,0,a),(0,0,b),.30-(a-.35)*.055+.006,.30-(b-.35)*.055+.006,.002) for a, b in ((.75,1.15),(1.55,1.95))]
    s.cyl('black',B,(0,0,2.38),(.29,.29,.03),.006,r=.01); s.cyl('lit',B,(0,0,2.56),(.13,.13,.13),.004,r=.02); [s.cone('black',B,(.15*cos(t),.15*sin(t),2.4),(.15*cos(t),.15*sin(t),2.72),.014,k=.003) for t in np.arange(6)*pi/3]; s.cone('red',B,(0,0,2.70),(0,0,2.98),.20,.02,.01); s.box('house',B,(.75,.05,.62),(.34,.22,.20),.01,r=.01); [s.box('red',B,(.75,.05+y,.88),(.38,.17,.018),.01,R=(-y*250,0,0),r=.01) for y in (-.12,.12)]; [s.box('lit',B,(x,-.175,.62),(.04,.01,.05),.002,r=.005) for x in (.6,.9)]
    s.folds = {'rock': lambda p,d: .13*fbm(p,1.9,5,3)+.07*ridge(p*V(1,1,2),2.4,5)+(.006*noise(p,40,7) if d else 0)}; pal = dict(PAL, rock=('#4a5052','#23292c',.95,0,'rock'), house=('#e4e0d2','#8a6a4a',.7,0,'paint'))
    return s, (-2.4,-1.5,-.75),(2.4,1.5,3.1), .025, 4200, 1024, sea(pal,1.6,.15)

PROPS = dict(freighter=freighter, tanker=tanker, destroyer=destroyer, ptboat=ptboat, mine=mine, light=light)
if __name__ == '__main__':
    for n in sys.argv[1:] or PROPS:
        t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); s, lo, hi, vox, tris, N, paint = PROPS[n](); v, t = mesh_from(s, np.array(lo,float), np.array(hi,float), vox); ob = bl_mesh(n, v, t); shrink(ob, tris); reduce_unwrap(ob, tris, margin=.003); em = bake(s, ob, N, paint, f'{OUT}/{n}'); ob.data.materials.append(material(n, f'{OUT}/{n}', em, 2.0)); export(f'{OUT}/{n}.glb'); print('DONE', n, len(ob.data.polygons), 'tris', os.path.getsize(f'{OUT}/{n}.glb')//1024, 'KB', round(time.time()-t0), 's', flush=True)
