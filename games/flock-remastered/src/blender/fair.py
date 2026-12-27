"""The funfair's big pieces, sculpted and baked like the cast: carousel horse, teddy, bumper car, coaster wagon, skull, clown gate.
Built once into FLOCK_WORK/fair_<name>.blendmesh; nightshift.py picks them up. Run: FLOCK_WORK=… python3 fair.py [names]"""
import os, sys, bpy, pickle, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sculpt import *; from sculpt import noise, fbm, ridge, V
from characters import H, mix, step
from math import pi, sin, cos
OUT = os.environ.get('FLOCK_WORK', '/home/claude/w'); X = 'x'

def wear(pal, q=1.0, chips=.5, dirt=.5, streak=.35, art=None):
    """Old paint. pal: material -> (colour, what shows under it, roughness, metal, kind). q: size of the thing, so the wear is in scale with it."""
    def paint(name, p, g, ao):
        c0, c1, ro, me, kind = pal[name]; a, b = H(c0), H(c1); P = p/q; n1 = fbm(P,3.2,4,11); n2 = fbm(P,22,3,21); n3 = noise(P,95,31); N_ = len(p)
        c = np.tile(a,(N_,1))*(1+.10*n1+.06*n2)[:,None]; r = np.full(N_, ro)+.05*n2; m = np.full(N_, float(me)); emi = np.zeros((N_,3)); open_ = step(ao,.90,.99); deep = 1-step(ao,.35,.86)
        if art is not None: c = art(name, p, g, c)
        if kind == 'paint':                                                 # faded where the sun gets at it, chipped down to primer, and in the middle of each chip rust
            up = step(g[:,2],.2,.95); c = mix(c, c*.72+.20, up*.30*(.5+n1)); w = fbm(P,5.5,5,41)+.22*fbm(P,26,3,43)+.16*(open_-.5); t = .46-.30*chips
            c = mix(c, H('#cfc4a8'), step(w,t,t+.02)*.95); c = mix(c, b*(1+.35*n2)[:,None], step(w,t+.035,t+.06)); r = r+step(w,t,t+.02)*(.88-r); m = m*(1-step(w,t,t+.02)); sc_ = step(ridge(P*V(1,.25,1),13,51),.90,.97)*step(fbm(P,2.2,2,52),.0,.3); c = mix(c, H('#d8cfb8'), sc_*.55)
        elif kind == 'plush':
            c *= (1+.42*noise(P*V(1,1,.55),150,3)+.18*noise(P,60,5))[:,None]; c = mix(c, H('#5a4634'), step(fbm(P,3.4,4,61),.08,.42)*.70); c = mix(c, H('#4d0c10'), step(fbm(P,2.6,4,63),.24,.32)*.85)
        elif kind == 'rubber': c *= (1+.25*n2)[:,None]; c = mix(c, H('#6b645a'), step(fbm(P,7,4,65),.10,.40)*.5)
        elif kind == 'metal': w = fbm(P,8,4,71); c = mix(c, b, step(w,.12,.34)); r = r+.45*step(w,.12,.34); m = m*(1-.7*step(w,.12,.34)); c *= (1+.18*noise(P*V(1,1,6),40,7))[:,None]
        elif kind == 'gold': w = fbm(P,9,4,73); c = mix(c, H('#4a2f18'), step(w,.16,.24)*.9); r = r+.4*step(w,.16,.24); m = m*(1-step(w,.16,.24)); c = mix(c, c*1.35, open_*.35)
        elif kind == 'bone': c = mix(c, b, step(fbm(P,4,5,75),-.05,.40)*.8); c = mix(c, H('#2a1a10'), step(ridge(P,3.1,77),.93,.985)*.85); c *= (1+.12*n3)[:,None]
        elif kind == 'hair': c *= (1+.45*noise(P*V(1,1,.3),46,3))[:,None]
        elif kind == 'leather': c = mix(c, a*1.7, step(ridge(P,16,79),.60,1)*.45*open_); c = mix(c, H('#b9a88a'), step(ridge(P,5,81),.95,.99)*.8)
        elif kind == 'glow': emi = np.tile(a,(N_,1))
        if kind != 'glow':
            c = mix(c, c*np.array([.30,.25,.21]), deep*(.55+.35*dirt)); dr = step(fbm(P,2.4,5,83)+.35*(1-open_),.10,.62)*dirt; c = mix(c, H('#3a2f24')*(1+.3*n2)[:,None], dr*.62); r = r+dr*(.9-r)*.7
            st = step(fbm(P*V(9,9,.55),1.6,3,85),.16,.42)*step(-g[:,2],-.45,.2)*streak; c = mix(c, H('#33251a'), st*.75)
        return np.clip(c,0,1), np.clip(r,.05,1), np.clip(m,0,1), emi
    paint.eyes = []; return paint

DARK = ('#1a1614','#0e0c0b',.6,0,'rubber')
def horse():
    """Hand-carved once, repainted eleven times."""
    s = Sculpt(); w = 'coat'; s.ell(w,X,(0,.02,1.02),(.165,.40,.185),.05); s.ell(w,X,(0,-.27,1.05),(.158,.19,.215),.08); s.ell(w,X,(0,.30,1.08),(.178,.21,.205),.08); s.ell(w,X,(0,.02,.93),(.13,.30,.12),.06)
    s.cone(w,X,(0,-.33,1.14),(0,-.55,1.46),.150,.098,.08); s.cone(w,X,(0,-.42,1.33),(0,-.53,1.60),.085,.070,.06); s.ell(w,X,(0,-.60,1.56),(.080,.115,.095),.05); s.cone(w,X,(0,-.64,1.55),(0,-.86,1.36),.078,.050,.05); s.ell(w,X,(0,-.62,1.48),(.058,.085,.085),.04); s.ell(w,X,(0,-.875,1.345),(.050,.050,.046),.03)
    s.cone(w,X,(-.020,-.70,1.60),(.020,-.70,1.60),.030,k=.03); [s.cone(w,X,(x*.050,-.685,1.575),(x*.040,-.80,1.47),.022,.014,.03) for x in (-1,1)]
    for x in (-1,1): s.cut((x*.034,-.905,1.365),(.012,.016,.018),.01); s.cone(w,X,(x*.045,-.545,1.64),(x*.062,-.525,1.745),.028,.006,.015); s.cut((x*.056,-.565,1.69),(.010,.012,.040),.006); s.ell('eyew',X,(x*.066,-.665,1.565),(.016,.026,.022),.003); s.ell('pupil',X,(x*.078,-.672,1.563),(.007,.013,.013),.002); s.cone(w,X,(x*.066,-.640,1.590),(x*.070,-.700,1.585),.010,k=.008)
    s.cut((0,-.86,1.315),(.036,.075,.012),.008); [s.ell('teeth',X,((i-2)*.012,-.880,1.322),(.0055,.006,.010),.001) for i in range(5)]
    def leg_(P, R, hoof=1):
        for (a, b), (r0, r1) in zip(zip(P, P[1:]), R): s.cone(w,X,a,b,r0,r1,.035)
        s.ell(w,X,P[1],(R[1][0]*1.12,)*3,.02); s.ell(w,X,P[2],(R[1][1]*1.22,)*3,.02); d = np.array(P[3])-np.array(P[2]); d = d/np.linalg.norm(d); e = np.array(P[3]); s.cone('hoof',X,tuple(e-d*.01),tuple(e+d*.055),.040,.050,.006); s.ell('hairw',X,tuple(e-d*.035),(.047,.047,.040),.015)
    for x, P, R in ((-1,((-.10,-.30,.95),(-.115,-.56,.80),(-.115,-.52,.55),(-.115,-.42,.48)),((.082,.055),(.047,.036),(.036,.034))),(1,((.10,-.28,.92),(.115,-.52,.70),(.115,-.74,.62),(.115,-.84,.56)),((.082,.055),(.047,.036),(.036,.034))),(-1,((-.105,.34,1.00),(-.125,.42,.72),(-.125,.66,.62),(-.125,.80,.54)),((.115,.062),(.050,.038),(.038,.035))),(1,((.105,.32,1.00),(.125,.36,.70),(.125,.56,.52),(.125,.70,.46)),((.115,.062),(.050,.038),(.038,.035)))): leg_(P, R)
    r = np.random.default_rng(4)
    for i in range(13):                                                        # the mane goes one way, to the left, in carved locks
        t = i/12; y, z = -.60+.40*t-.05*sin(pi*t), 1.67-.44*t; s.cone('mane',X,(0,y,z),(-.070-.02*sin(i*2.1),y+.055,z-.10),.040,.030,.014); s.cone('mane',X,(-.070-.02*sin(i*2.1),y+.055,z-.10),(-.125-.03*sin(i*1.7),y+.10+.02*cos(i),z-.23-.05*(i%2)),.030,.008,.014)
    for i in range(4): s.cone('mane',X,(-.01+.01*i,-.58,1.67),(-.035+.024*i,-.72-.02*(i%2),1.61-.02*i),.024,.006,.01)
    for i in range(6): a = i/5-.5; s.cone('mane',X,(a*.04,.47,1.12),(a*.12,.66+.03*(i%2),1.00),.036,.040,.02); s.cone('mane',X,(a*.12,.66+.03*(i%2),1.00),(a*.20,.76+.05*(i%3)/2,.66-.05*(i%2)),.040,.010,.02)
    s.ell('blanket',X,(0,.03,1.045),(.180,.200,.185),.006); s.cut((0,.03,.86),(.4,.4,.12),.02,kind='box'); s.ell('saddle',X,(0,.03,1.175),(.130,.150,.055),.02); s.ell('saddle',X,(0,.165,1.235),(.105,.030,.055),.02); s.cone('saddle',X,(0,-.10,1.20),(0,-.125,1.275),.030,.022,.02); s.ell('gold',X,(0,-.128,1.285),(.028,.020,.018),.006)
    s.torus('strap',X,(0,.02,1.02),(.182,.192,1),.012,.004,R=(90,0,0)) if 0 else s.cone('strap',X,(-.165,.0,1.10),(-.09,.0,.835),.013,k=.004); s.cone('strap',X,(.165,.0,1.10),(.09,.0,.835),.013,k=.004); s.cone('strap',X,(-.09,.0,.835),(.09,.0,.835),.013,k=.004)
    for x in (-1,1):
        s.cone('strap',X,(x*.165,-.06,1.13),(x*.10,-.455,1.115),.013,k=.004); s.cone('strap',X,(x*.165,.16,1.13),(x*.13,.485,1.09),.012,k=.004); s.cone('strap',X,(x*.083,-.60,1.62),(x*.054,-.83,1.36),.0085,k=.003); s.cone('strap',X,(x*.052,-.82,1.40),(x*.15,-.20,1.24),.0075,k=.003); [s.ell('gold',X,(x*(.165-.065*t),-.06-.395*t,1.13-.10*sin(pi*t)-.012*t),(.021,.021,.021),.004) for t in (.18,.42,.66,.9)]; s.cone('stirrup',X,(x*.178,.0,1.06),(x*.190,-.01,.86),.007,k=.002); s.torus('gold',X,(x*.190,-.01,.83),(.030,.034,1),.007,.002,R=(90,0,90))
        [s.cone('gold',X,(x*.177,.03+.045*i,.965),(x*.180,.03+.045*i,.915),.011,.004,.004) for i in range(-3,4)]
    s.cone('strap',X,(-.10,-.455,1.115),(.10,-.455,1.115),.013,k=.004); s.ell('rose',X,(0,-.485,1.12),(.040,.026,.040),.004); s.torus('strap',X,(0,-.80,1.42),(.063,.060,1),.0085,.003,R=(50,0,0)); s.ell('rose',X,(.088,-.60,1.60),(.022,.026,.026),.003); s.ell('rose',X,(-.088,-.60,1.60),(.022,.026,.026),.003)
    s.cyl('pole',X,(0,.02,1.40),(.022,.022,.62),.004)
    s.folds = {'mane': lambda p,d: .006*np.sin(p[:,2]*95+p[:,1]*70+fbm(p,9,2)*5), 'coat': lambda p,d: .002*fbm(p,14,3), 'rose': lambda p,d: .006*np.sin(np.arctan2(p[:,2]-1.12,p[:,0])*5+np.hypot(p[:,0],p[:,2]-1.12)*160), 'pole': lambda p,d: .004*np.sin(p[:,2]*62+np.arctan2(p[:,1]-.02,p[:,0]))}
    pal = dict(coat=('#e9e2cf','#6b4a2c',.38,0,'paint'), eyew=('#f4efe0','#cfc4a8',.2,0,'x'), pupil=('#170c0a','#0a0505',.15,0,'x'), teeth=('#e0d3a8','#a4935f',.4,0,'bone'), hoof=('#c29436','#6b4a2c',.4,.5,'gold'), hairw=('#d9a53c','#6b4a2c',.5,.2,'paint'), mane=('#d99a2e','#6b4a2c',.42,.15,'paint'), blanket=('#b01f2b','#6b4a2c',.45,0,'paint'), saddle=('#25408c','#6b4a2c',.4,0,'paint'), gold=('#e0ae3e','#7a5520',.3,.9,'gold'), strap=('#1f7d78','#6b4a2c',.45,0,'paint'), stirrup=('#5a2e1c','#2a1710',.6,0,'leather'), rose=('#d8425c','#6b4a2c',.45,0,'paint'), pole=('#d9a441','#7a5520',.28,.95,'gold'))
    dark = dict(pal, coat=('#2a2430','#6b4a2c',.34,0,'paint'), mane=('#b9b3a4','#6b4a2c',.5,0,'paint'), hairw=('#b9b3a4','#6b4a2c',.5,0,'paint'), blanket=('#1f7d78','#6b4a2c',.45,0,'paint'), saddle=('#b01f2b','#6b4a2c',.4,0,'paint'), strap=('#d9a53c','#6b4a2c',.45,0,'paint'))
    return s, (-.32,-1.05,.36),(.32,1.0,2.06), .0085, 2300, 640, wear(pal,.9,chips=.62,dirt=.45), [wear(dark,.9,chips=.62,dirt=.40)]

def bear():
    """First prize. He has been sat out in the rain, and somebody opened him to see."""
    s = Sculpt(); f = 'fur'; s.ell(f,X,(0,0,.30),(.265,.235,.300),.05); s.ell('belly',X,(0,-.075,.29),(.200,.185,.225),.012); s.ell(f,X,(0,-.03,.72),(.215,.200,.195),.05); s.ell('belly',X,(0,-.195,.665),(.102,.080,.078),.02); s.ell('nose',X,(0,-.272,.695),(.036,.022,.026),.006); s.cut((0,-.275,.640),(.045,.02,.007),.006); s.cut((0,-.275,.655),(.005,.02,.022),.005)
    for x in (-1,1):
        s.ell(f,X,(x*.165,-.01,.885),(.080,.042,.080),.02); s.ell('belly',X,(x*.165,-.040,.882),(.052,.022,.052),.006); s.cone(f,X,(x*.215,-.02,.485),(x*.335,-.165,.250),.082,.076,.04); s.ell('belly',X,(x*.348,-.205,.215),(.058,.040,.052),.01); s.cone(f,X,(x*.130,-.12,.115),(x*.205,-.400,.110),.108,.098,.05); s.ell('belly',X,(x*.212,-.482,.115),(.078,.026,.080),.01)
    s.ell('button',X,(-.078,-.207,.762),(.028,.012,.028),.002); s.cut((.078,-.215,.762),(.026,.02,.024),.012); s.cone('thread',X,(.078,-.205,.765),(.095,-.245,.665),.0045,k=.002); s.ell('button',X,(.098,-.248,.655),(.024,.010,.024),.002)
    s.cut((.045,-.275,.300),(.030,.09,.115),.022,R=(0,14,0)); r = np.random.default_rng(3); [s.ell('fluff',X,(.045+r.normal(0,.030),-.225-abs(r.normal(0,.022)),.285+r.normal(0,.060)),(r.uniform(.022,.044),)*3,.02) for i in range(15)]; s.cone('fluff',X,(.05,-.25,.22),(.085,-.30,.07),.030,.024,.02); s.ell('fluff',X,(.10,-.34,.045),(.055,.045,.030),.02)
    for i in range(7): z = .40-.034*i; s.cone('thread',X,(-.012,-.262,z),(.012-.0*i,-.264,z-.008),.0045,k=.002) if i < 2 else None
    s.torus('bow',X,(0,-.03,.525),(.155,.150,1),.022,.006,R=(8,0,0)); [s.ell('bow',X,(x*.065,-.205,.515),(.062,.028,.040),.008,R=(0,x*22,0)) for x in (-1,1)]; s.ell('bow',X,(0,-.222,.515),(.022,.020,.024),.004); [s.cone('bow',X,(x*.02,-.22,.50),(x*.055,-.245,.40),.018,.024,.006) for x in (-1,1)]
    fur = lambda p,d: .0045*noise(p,62,3)+(.0025*noise(p*V(1,1,.6),150,5) if d else 0); s.folds = {'fur':fur,'belly':fur,'fluff':lambda p,d: .010*noise(p,42,3),'bow':lambda p,d: .003*noise(p,40,3)}
    pal = dict(fur=('#d8638f','#7a3a4c',.95,0,'plush'), belly=('#e6d3bd','#9a8468',.95,0,'plush'), nose=('#1c1614','#0c0a09',.35,0,'rubber'), button=('#1a1614','#0e0c0b',.2,0,'x'), thread=('#201814','#0e0c0b',.8,0,'x'), fluff=('#ece7da','#b9b09c',1,0,'hair'), bow=('#b3862c','#6b4a2c',.7,0,'hair'))
    b2 = dict(pal, fur=('#8a5a30','#4a2f18',.95,0,'plush'), bow=('#b01f2b','#6b0f18',.7,0,'hair'))
    return s, (-.45,-.56,-.01),(.45,.27,1.0), .0068, 1700, 512, wear(pal,.75,dirt=.55), [wear(b2,.75,dirt=.5)]

def bumper():
    s = Sculpt(); b = 'body'; s.box('rubber',X,(0,0,.20),(.560,.880,.060),.02,r=.10); s.torus('trim',X,(0,0,.285),(.0,.0,1),.0) if 0 else s.box('trim',X,(0,0,.282),(.565,.880,.016),.004,r=.10)
    s.box(b,X,(0,.02,.395),(.500,.800,.115),.03,r=.10); s.ell(b,X,(0,-.44,.470),(.430,.440,.155),.08); s.ell(b,X,(0,.62,.50),(.440,.26,.23),.10); [s.ell(b,X,(x*.40,.30,.50),(.110,.42,.110),.06) for x in (-1,1)]
    s.cut((0,.14,.68),(.315,.320,.275),.03,kind='box',r=.09); s.box('seat',X,(0,.30,.400),(.300,.200,.060),.02,r=.05); s.box('seat',X,(0,.475,.640),(.295,.060,.225),.03,R=(-10,0,0),r=.05); [s.cut((x,.405,.66),(.007,.03,.20),.012,kind='box') for x in (-.15,0,.15)]
    s.ell('scoop',X,(0,-.40,.625),(.145,.215,.052),.012); s.cut((0,-.600,.632),(.095,.060,.026),.01); [s.cone('trim',X,(x*.245,-.20,.615),(x*.265,-.70,.555),.011,.007,.003) for x in (-1,1)]
    for x in (-1,1):
        s.ell(b,X,(x*.285,-.735,.485),(.105,.10,.098),.04); s.torus('trim',X,(x*.285,-.825,.490),(.074,.074,1),.013,.003,R=(90,0,0)); s.ell('lamp' if x < 0 else 'deadl',X,(x*.285,-.815,.490),(.066,.030,.066),.003); s.cone('fin',X,(x*.385,.42,.61),(x*.415,.80,.735),.030,.014,.02); s.ell('tail',X,(x*.36,.855,.50),(.042,.018,.030),.003)
    s.cone('steel',X,(0,-.30,.52),(0,-.055,.770),.020,k=.004); s.torus('wheelr',X,(0,-.045,.785),(.125,.125,1),.0165,.003,R=(48,0,0)); [s.cone('steel',X,(0,-.045,.785),(.12*cos(a),-.045-.12*sin(a)*.67,.785+.12*sin(a)*-.74),.009,k=.004) for a in (pi/2,pi*7/6,pi*11/6)]
    s.box('trim',X,(0,-.895,.40),(.17,.016,.030),.006,r=.01); s.cut((.30,-.80,.33),(.13,.10,.08),.05); s.cut((-.52,.10,.40),(.05,.17,.07),.04); s.cone('steel',X,(0,.66,.62),(0,.70,1.20),.026,.022,.01)
    def art(n, p, g, c):
        if n != 'body': return c
        st = (np.abs(np.abs(p[:,0])-.085) < .030)&(g[:,2] > .25)&(p[:,1] > -.95); c = np.where(st[:,None], H('#e6dcc0'), c); d = np.hypot(p[:,1]-.02, (p[:,2]-.42)*1.0); side = (np.abs(g[:,0]) > .6); c = np.where((side&(d < .105))[:,None], H('#e6dcc0'), c); y = p[:,1]-.02; z = p[:,2]-.42; seven = side&(((np.abs(z-.050) < .014)&(np.abs(y) < .046))|(np.abs(y*np.sign(p[:,0])*-1+(z)*.55-.012) < .014)&(np.abs(z) < .064)); return np.where(seven[:,None], H('#151318'), c)
    pal = dict(body=('#1f4ea8','#6e3d1e',.24,.15,'paint'), rubber=('#1a1918','#0e0c0b',.85,0,'rubber'), trim=('#c9ced2','#6e4a30',.18,1,'metal'), seat=('#7c1b22','#3a0d10',.42,0,'leather'), scoop=('#e0a526','#6e3d1e',.28,.1,'paint'), lamp=('#ffe0a0','#ffe0a0',.3,0,'glow'), deadl=('#8c8a80','#4a463e',.15,.2,'x'), fin=('#e0a526','#6e3d1e',.28,.1,'paint'), tail=('#ff3a24','#ff3a24',.3,0,'glow'), steel=('#8f969b','#5a3a24',.3,1,'metal'), wheelr=('#161412','#0c0a09',.4,0,'leather'))
    red = dict(pal, body=('#a81f28','#5a3018',.24,.15,'paint'), seat=('#1b1a1e','#0c0b0e',.42,0,'leather'))
    return s, (-.62,-.97,.0),(.62,.95,1.24), .0100, 2600, 640, wear(pal,1.0,chips=.60,dirt=.45,art=art), [wear(red,1.0,chips=.66,dirt=.45,art=art)]

def skullparts(s, c, k, m='bone', jaw=.0):
    q = lambda x,y,z: (c[0]+x*k, c[1]+y*k, c[2]+z*k); z3 = lambda a,b,d: (a*k,b*k,d*k)
    s.ell(m,X,q(0,.16,.36),z3(.62,.74,.60),.10*k); s.ell(m,X,q(0,-.24,.20),z3(.52,.44,.46),.14*k); s.ell(m,X,q(0,-.32,-.16),z3(.36,.36,.36),.12*k); s.cone(m,X,q(-.36,-.60,.20),q(.36,-.60,.20),.105*k,k=.10*k)
    for x in (-1,1): s.cone(m,X,q(x*.26,-.60,-.14),q(x*.56,-.14,-.10),.090*k,.060*k,.08*k); s.cone(m,X,q(x*.50,-.40,.18),q(x*.54,-.28,-.12),.070*k,k=.07*k); s.cut(q(x*.60,-.10,.12),z3(.12,.24,.20),.08*k); s.cut(q(x*.255,-.66,.045),z3(.175,.26,.165),.05*k); s.cut(q(x*.050,-.74,-.155),z3(.052,.14,.10),.03*k)
    s.ell(m,X,q(0,-.44,-.40),z3(.27,.26,.12),.07*k); [s.ell('teeth',X,q(.235*sin(a),-.44-.245*cos(a),-.52),z3(.036,.034,.075),.008*k) for a in np.linspace(-1.35,1.35,10)]
    j = -.10-jaw; s.cone(m,X,q(.40,-.02,-.22),q(.36,-.12,-.52+j),.070*k,.075*k,.05*k); s.cone(m,X,q(-.40,-.02,-.22),q(-.36,-.12,-.52+j),.070*k,.075*k,.05*k); [s.cone(m,X,q(x*.36,-.12,-.52+j),q(x*.13,-.56,-.64+j),.080*k,.090*k,.07*k) for x in (-1,1)]; s.ell(m,X,q(0,-.60,-.66+j),z3(.15,.09,.095),.06*k); [s.ell('teeth',X,q(.225*sin(a),-.40-.235*cos(a),-.545+j),z3(.033,.032,.062),.008*k) for i, a in enumerate(np.linspace(-1.25,1.25,9)) if i != 5]
def skull():
    s = Sculpt(); skullparts(s,(0,0,0),1.0,jaw=.10); [s.ell('glow',X,(x*.25,-.46,.05),(.075,.06,.075),.002) for x in (-1,1)]
    s.folds = {'bone': lambda p,d: .012*fbm(p,5,4)-(.030*step(ridge(p,2.6,5),.94,1) if d else 0)}
    pal = dict(bone=('#d9ceb0','#8d7a56',.62,0,'bone'), teeth=('#cdbd90','#77643c',.45,0,'bone'), glow=('#ff4a20','#ff4a20',.3,0,'glow'))
    return s, (-.80,-1.0,-1.10),(.80,.98,1.05), .0155, 2600, 640, wear(pal,1.9,dirt=.45,streak=.6), []

def wagon():
    """Front car of the coaster: a shark with a tooth missing, and the last passenger still has his arm up."""
    s = Sculpt(); b = 'body'; s.box(b,X,(0,.18,.44),(.500,.900,.235),.05,r=.13); s.ell(b,X,(0,-.70,.46),(.470,.560,.270),.12); s.ell(b,X,(0,-1.04,.40),(.330,.24,.175),.10); s.cut((0,-1.10,.335),(.40,.30,.050),.03); s.cone(b,X,(0,-.62,.70),(0,-.40,.98),.070,.012,.09)
    [s.cone('teeth',X,(.355*sin(a),-.92-.255*cos(a),.385),(.345*sin(a),-.92-.245*cos(a),.310),.030,.006,.004) for i, a in enumerate(np.linspace(-1.35,1.35,13)) if i != 8]; [s.cone('teeth',X,(.345*sin(a),-.92-.235*cos(a),.275),(.34*sin(a),-.92-.23*cos(a),.335),.026,.005,.004) for a in np.linspace(-1.2,1.2,11)]; s.ell('mouth',X,(0,-.94,.335),(.330,.235,.045),.004)
    for y in (-.06,.66): s.cut((0,y,.78),(.375,.270,.300),.03,kind='box',r=.07); s.box('seat',X,(0,y+.06,.470),(.355,.200,.055),.02,r=.045); s.box('seat',X,(0,y+.275,.740),(.355,.060,.290),.03,R=(-9,0,0),r=.055); [s.cut((x,y+.205,.76),(.007,.03,.24),.012,kind='box') for x in (-.12,.12)]; s.cone('steel',X,(-.40,y-.02,.760),(.40,y-.02,.760),.021,k=.003); [s.cone('steel',X,(x*.40,y-.02,.760),(x*.42,y+.17,.55),.019,k=.003) for x in (-1,1)]; s.cone('pad',X,(-.26,y-.02,.760),(.26,y-.02,.760),.038,k=.004)
    for x in (-1,1):
        s.ell('eyew',X,(x*.335,-.87,.60),(.070,.105,.080),.012); s.ell('pupil',X,(x*.385,-.90,.605),(.028,.055,.045),.003); s.cone(b,X,(x*.30,-.99,.675),(x*.40,-.74,.690),.034,k=.03); s.cone('trim',X,(x*.500,-.42,.54),(x*.505,1.04,.54),.016,k=.004); s.cone('trim',X,(x*.500,-.42,.34),(x*.505,1.04,.34),.012,k=.004)
        for y in (-.62,.78): s.cyl('iron',X,(x*.42,y,.130),(.130,.130,.050),.006,R=(0,90,0),r=.02); s.cyl('steel',X,(x*.475,y,.130),(.060,.060,.012),.004,R=(0,90,0),r=.006); s.box('iron',X,(x*.42,y,.215),(.045,.16,.050),.01,r=.02)
        [s.cone('flame',X,(x*.492,-.36+.24*i,.44),(x*.502,-.12+.24*i,.455+.03*(i%2)),.040,.008,.02) for i in range(5)]
    s.box('iron',X,(0,1.12,.28),(.09,.10,.045),.01,r=.02); s.cut((.42,-1.0,.52),(.10,.14,.12),.06); s.cut((-.52,.5,.45),(.05,.22,.08),.05)
    # him
    skullparts(s,(-.13,.72,1.215),.165,'bone',.22); s.cone('bone',X,(-.13,.78,1.09),(-.13,.80,.62),.026,k=.01); [s.torus('bone',X,(-.13,.745,.985-.062*i),(.112-.010*abs(i-1),.075,1),.0125,.004,R=(12,0,0)) for i in range(5)]; s.cone('rag',X,(-.24,.77,1.04),(-.02,.77,1.04),.042,k=.03); s.cone('rag',X,(-.13,.79,.74),(-.13,.78,.58),.085,.110,.03)
    for a, e, h in (((-.255,.77,1.03),(-.39,.70,1.27),(-.34,.60,1.55)),((-.005,.77,1.03),(.09,.63,.86),(.06,.63,.785))): s.cone('bone',X,a,e,.022,.017,.006); s.cone('bone',X,e,h,.017,.014,.006); s.ell('bone',X,h,(.032,.018,.036),.008); [s.cone('bone',X,(h[0]+(i-1.5)*.013,h[1],h[2]+.03),(h[0]+(i-1.5)*.027,h[1]-.012,h[2]+.105),.0085,.006,.004) for i in range(4)]
    s.folds = {'rag': lambda p,d: .008*fbm(p,16,3), 'bone': lambda p,d: .003*fbm(p,30,3)}
    def art(n, p, g, c):
        if n != 'body': return c
        return np.where(((p[:,2] < .33+.06*np.sin(p[:,1]*3))&(p[:,1] < .1))[:,None], H('#d9cfb4'), c)
    pal = dict(body=('#a51d26','#5a3018',.26,.12,'paint'), teeth=('#e2d8b8','#8d7a56',.4,0,'bone'), mouth=('#2a0a0c','#120405',.6,0,'x'), seat=('#1d1a1c','#0e0c0d',.45,0,'leather'), steel=('#9aa1a6','#5a3a24',.25,1,'metal'), pad=('#1a1918','#0e0c0b',.7,0,'rubber'), eyew=('#e8e0c8','#8d7a56',.25,0,'paint'), pupil=('#121012','#080708',.1,0,'x'), trim=('#cfa03a','#6a4418',.25,.95,'gold'), iron=('#3a3c3e','#4e2c18',.55,.8,'metal'), flame=('#e59a26','#5a3018',.28,.1,'paint'), bone=('#cfc4a2','#8d7a56',.62,0,'bone'), rag=('#2f6f6a','#1a3f3c',.95,0,'hair'))
    return s, (-.62,-1.34,.0),(.62,1.26,1.72), .0118, 4200, 768, wear(pal,1.15,chips=.64,dirt=.45,art=art), []

def clown():
    """Fourteen metres of painted plaster over the way in. The paint has started to come off."""
    s = Sculpt(); f = 'face'; s.torus('lip',X,(0,-.55,4.55),(4.62,4.08,1),.52,.10,R=(90,0,0)); s.cut((0,-.5,1.95),(6.6,2.5,2.65),.02,kind='box',r=.05); s.ell(f,X,(0,.30,8.3),(6.9,1.05,6.0),.8); [s.box(f,X,(x*5.55,.25,2.4),(1.15,.50,2.6),.8,r=.4) for x in (-1,1)]; s.ell(f,X,(0,-.20,11.4),(4.6,.95,2.3),1.0); [s.ell(f,X,(x*4.15,-.45,7.5),(1.75,.95,1.65),1.0) for x in (-1,1)]; [s.cone(f,X,(x*1.0,-.75,9.0),(x*3.7,-.50,8.75),.42,.30,.6) for x in (-1,1)]
    [s.cone(f,X,(x*1.15,-1.05,8.6),(x*4.75,-.55,6.2),.30,.26,.35) for x in (-1,1)]; [s.cone(f,X,(-2.8+.3*i,-.95,12.35+.42*i),(2.8-.3*i,-.95,12.35+.42*i),.13,k=.18) for i in range(2)]
    s.cut((0,0,4.55),(4.15,3,3.55),.30); s.cut((0,0,1.9),(4.15,3,2.75),.30,kind='box',r=.2)
    [s.cone('lip',X,(x*4.52,-.55,4.62),(x*4.52,-.55,.0),.50,.46,.12) for x in (-1,1)]
    r = np.random.default_rng(5)
    for i, a in enumerate(np.linspace(.36,pi-.36,15)): l = (1.15 if i%2 else .75)*r.uniform(.8,1.2); x, z = 4.22*cos(a), 4.55+3.62*sin(a); s.cone('teeth',X,(x,-.55,z+.1),(x*.97+.06*sin(i*3),-.62,z-l),.29,.035,.05) if i != 9 else None
    s.ell('nose',X,(0,-1.75,9.05),(1.12,1.05,1.06),.05)
    for x in (-1,1):
        s.cut((x*2.55,-1.35,10.75),(1.10,.55,1.12),.22); s.ell('eyew',X,(x*2.55,-.86,10.75),(1.02,.42,1.05),.03); s.ell('iris',X,(x*2.30,-1.16,10.62),(.50,.18,.52),.01); s.ell('pupil',X,(x*2.27,-1.31,10.62),(.12,.08,.42),.008); s.cone(f,X,(x*1.45,-1.25,11.45),(x*3.55,-1.05,11.95),.26,.24,.18); s.cone(f,X,(x*1.6,-1.10,9.95),(x*3.4,-1.0,9.85),.18,k=.20)
        s.cone('brow',X,(x*1.05,-1.42,11.95),(x*2.6,-1.30,12.75),.24,.27,.06); s.cone('brow',X,(x*2.6,-1.30,12.75),(x*4.1,-1.05,12.70),.27,.09,.06); s.ell('cheek',X,(x*4.55,-1.18,7.55),(.95,.42,.92),.12)
        for i in range(30): a = r.uniform(0,1); z = 6.4+7.0*a; rad = r.uniform(.62,1.02); s.ell('hair',X,(x*(6.55+.75*sin(a*pi)+r.uniform(-.55,1.05)),r.uniform(-.75,.75),z),(rad,rad*.9,rad),.10)
        s.ell('hair',X,(x*3.9,.1,13.5),(1.0,.8,.8),.12)
    s.cone('hat',X,(1.5,.1,13.8),(2.9,.0,17.2),1.45,.10,.05); s.torus('band',X,(1.42,.1,13.75),(1.60,1.55,1),.24,.05,R=(0,22,0)); s.ell('pom',X,(2.95,.0,17.45),(.44,.44,.44),.03); [s.ell('pom',X,(1.75+.42*i,-1.18+.33*i,14.55+1.0*i),(.24,.20,.24),.03) for i in range(3)]
    def hair_(p, d): u = p+.25*np.stack([noise(p,1.1,1),noise(p,1.1,2),noise(p,1.1,3)],1); return .10*np.sin(9*u[:,2]+7*u[:,0])*.5+.09*noise(u,2.6,7)
    s.folds = {'hair':hair_,'face':lambda p,d: .03*fbm(p,.9,3)-(.09*step(ridge(p,.42,9),.965,1) if d else 0),'pom':lambda p,d: .05*noise(p,4.5,3),'lip':lambda p,d: .03*noise(p*V(1,1,1),1.6,3)}
    def art(n, p, g, c):
        if n == 'face':
            ax = np.abs(p[:,0]); dia = ((np.abs(ax-2.55)/1.05+np.abs(p[:,2]-10.6)/3.0) < 1)&(g[:,1] < .2); c = np.where(dia[:,None], H('#2a4f96'), c); rim = (np.hypot(p[:,0]/5.6,(p[:,2]-4.55)/5.05) < 1)&(p[:,2] > 4.2)&(g[:,1] < .2); c = np.where(rim[:,None], H('#c9343a'), c)
            back = step(g[:,1],.3,.7); c = mix(c, H('#6b5236'), back)
        if n == 'hat': u = (p[:,2]*1.5+p[:,0]*.9)%2 < 1; c = np.where(u[:,None], H('#d6a52e'), c)
        return c
    pal = dict(face=('#ded8c6','#6a4a30',.50,0,'paint'), lip=('#a8141f','#4a1a14',.26,0,'paint'), teeth=('#d9cb9c','#8d7a56',.45,0,'bone'), nose=('#ff3a24','#ff3a24',.3,0,'glow'), eyew=('#e8dfbe','#a08a58',.22,0,'bone'), iris=('#ffd23a','#ffd23a',.3,0,'glow'), pupil=('#0c0908','#0c0908',.2,0,'x'), brow=('#17131a','#4a2f1c',.5,0,'paint'), cheek=('#cf4f74','#6a4a30',.45,0,'paint'), hair=('#c8501a','#5a2410',.85,0,'hair'), hat=('#17706c','#5a3a24',.5,0,'paint'), band=('#a8141f','#4a1a14',.5,0,'paint'), pom=('#e0b23a','#8a6418',.9,0,'hair'))
    return s, (-9.4,-3.1,.0),(9.4,1.8,18.1), .105, 7600, 1024, wear(pal,9.0,chips=.60,dirt=.42,streak=.7,art=art), []

ALL = dict(horse=horse, bear=bear, bumper=bumper, skull=skull, wagon=wagon, clown=clown)
if __name__ == '__main__':
    import time
    for n in sys.argv[1:] or ALL:
        t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); s, lo, hi, vox, tris, N, paint, more = ALL[n](); v, t = mesh_from(s, np.array(lo,float), np.array(hi,float), vox); ob = bl_mesh(n, v, t); m_ = ob.modifiers.new('w','WELD'); m_.merge_threshold = vox*.12; activate(ob); bpy.ops.object.modifier_apply(modifier='w')
        while len(ob.data.polygons) > tris*3: was = len(ob.data.polygons); m_ = ob.modifiers.new('e','DECIMATE'); m_.ratio = max(.12, tris*1.5/was); bpy.ops.object.modifier_apply(modifier='e'); print('  ', was, '->', len(ob.data.polygons))
        reduce_unwrap(ob, tris, margin=.003)
        em = bake(s, ob, N, paint, f'{OUT}/f_{n}'); [bake(s, ob, N, p_, f'{OUT}/f_{n}{i+2}') for i, p_ in enumerate(more)]
        me = ob.data; uv = me.uv_layers.active.data; pickle.dump(dict(v=[tuple(x.co) for x in me.vertices], f=[tuple(p.vertices) for p in me.polygons], uv=[[tuple(uv[l].uv) for l in p.loop_indices] for p in me.polygons], n=[tuple(x.normal) for x in me.vertices], em=bool(em)), open(f'{OUT}/fair_{n}.pkl','wb')); print('DONE', n, len(t), '->', len(me.polygons), 'tris', round(time.time()-t0), 's', flush=True)
