"""Models for Kraken Remastered: the diver, the Kraken, the boat, the chest, the wreck and what lies about on the bottom.
Uses the sculpting kit of Flock Remastered. KRAKEN_WORK=<scratch> python3 models.py [names]"""
import os, sys, time, numpy as np, bpy
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'flock-remastered', 'src', 'blender'))
from sculpt import *; from rig import *
from characters import H, mix, step, cloth
from math import sin, cos, pi
OUT = os.environ.get('KRAKEN_WORK', '/home/claude/w/kr'); ASSETS = os.path.join(HERE, '..', '..', 'assets'); X = 'x'

# ── paint that has been under water ────────────────────────────────────────
def sea(pal, q=1.0, growth=.4, art=None):
    """pal: material -> (colour, what shows underneath, roughness, metal, kind). q: size of the thing. growth: how much the sea has moved in."""
    def paint(name, p, g, ao):
        c0, c1, ro, me, kind = pal[name]; a, b = H(c0), H(c1); P = p/q; n1 = fbm(P,3.2,4,11); n2 = fbm(P,22,3,21); n3 = noise(P,95,31); K = len(p); emi = np.zeros((K,3))
        c = np.tile(a,(K,1))*(1+.14*n1+.08*n2)[:,None]; r = np.full(K,ro)+.06*n2; m = np.full(K,float(me)); edge = step(ao,.88,.99); deep = 1-step(ao,.35,.86)
        if art is not None: c = art(name, p, g, c, ao)
        if kind == 'canvas': c *= (1+.10*np.sin(p[:,0]*800)*np.sin(p[:,2]*800)+.20*n2)[:,None]; c = mix(c, b, step(fbm(P,4,4,41),.0,.42)*.7); c = mix(c, c*1.45, edge*.35)
        elif kind == 'copper': w = fbm(P,6,5,43)+.30*(1-edge)-.12; c = mix(c, c*1.5, edge*.55); c = mix(c, b, step(w,.10,.34)*.85); r = r+.45*step(w,.10,.34); m = m*(1-.8*step(w,.10,.34)); c *= (1+.12*noise(P*V(1,1,5),30,7))[:,None]
        elif kind == 'gold': c = mix(c, c*np.array([1.5,1.35,1.0]), edge*.7); c = mix(c, b, deep*.8); r = r+.15*n2
        elif kind == 'iron': w = fbm(P,8,4,45); c = mix(c, b, step(w,-.05,.25)); r = r+.3*step(w,-.05,.25); m = m*(1-.7*step(w,-.05,.25))
        elif kind == 'wood': gr = noise(P*V(.5,6,6),7,47)*.6+noise(P*V(1.2,16,16),9,48)*.4; c = mix(c, b, .5+gr*.9); c = mix(c, c*.45, step(ridge(P*V(.3,4,4),6,49),.90,.98)*.8)
        elif kind == 'paint': w = fbm(P,5.5,5,51)+.2*fbm(P,26,3,53)+.15*(edge-.5); c = mix(c, H('#cfc4a8'), step(w,.18,.20)*.9); c = mix(c, b, step(w,.22,.25)); r = r+.3*step(w,.18,.2)
        elif kind == 'rubber': c *= (1+.25*n2)[:,None]
        elif kind == 'rock': c = mix(c, b, step(n1+.5*n2,-.2,.35)); c *= (1+.25*n3)[:,None]
        elif kind == 'glow': emi = np.tile(a,(K,1))
        if kind not in ('glow','skin','glass'):
            c = mix(c, c*np.array([.34,.32,.34]), deep*.75); s_ = step(fbm(P,3.0,5,61)+.30*g[:,2],.12,.50)*growth; c = mix(c, H('#3f5a3a')*(1+.5*n2)[:,None], s_*.85); m = m*(1-s_); r = r+(.92-r)*s_
            bar = step(noise(P,15,63),.60,.72)*step(fbm(P,3,3,65),.02,.2)*growth; c = mix(c, H('#b9b49c')*(1+.3*n3)[:,None], bar*.8); m = m*(1-bar)
        return np.clip(c,0,1), np.clip(r,.06,1), np.clip(m,0,1), emi
    paint.eyes = []; return paint

# ── the diver ──────────────────────────────────────────────────────────────
def diver():
    J = joints(1.0, 1.18, 1.05); sc = Sculpt(); h, sp, c, hd = J['hips'], J['spine'], J['chest'], J['head']
    sc.ell('suit','hips',h+V(0,.005,.0),(.185,.150,.150),.05); sc.cone('suit','spine',sp+V(0,.0,-.02),sp+V(0,0,.14),.168,.180,.06,sq=(1,.84,1)); sc.ell('suit','chest',c+V(0,.0,.04),(.225,.165,.170),.06)
    for S in 'LR':
        x = 1 if S == 'L' else -1; sh, el, wr, hn = J['sh'+S], J['el'+S], J['wr'+S], J['hd'+S]; hp, kn, an = J['hp'+S], J['kn'+S], J['an'+S]
        sc.cone('suit',[('uarm'+S,.75),('chest',.25)],sh+V(-x*.03,0,.0),sh*.6+el*.4,.092,.084,.05); sc.cone('suit','uarm'+S,sh*.6+el*.4,el,.084,.078,.03); sc.cone('suit','farm'+S,el,wr,.078,.060,.03); sc.torus('rubber','farm'+S,wr*.92+el*.08,(.056,.056,1),.014,.005,R=(0,x*45,0))
        d = (hn-wr)/np.linalg.norm(hn-wr); sc.ell('glove','hand'+S,wr+d*.055,(.050,.040,.060),.02,R=(0,-x*45,0))
        for i in range(3): b = wr+d*.095+V(0,(i-1)*.027,0); sc.cone('glove','hand'+S,b,b+d*.050+V(-x*.012,0,-.022),.0170,.0150,.01)
        sc.cone('glove','hand'+S,wr+d*.03+V(0,-.03,0),wr+d*.075+V(-x*.03,-.052,-.012),.0175,.0150,.012)
        sc.cone('suit','thigh'+S,hp+V(0,.005,-.01),kn,.128,.104,.05); sc.cone('suit','shin'+S,kn,an+V(0,0,.06),.104,.080,.04)
        for z in (.30,.20): sc.torus('strap','shin'+S,V(an[0],an[1]-.012,z),(.092-.03*(.3-z),.092-.03*(.3-z),1),.010,.004)
        f = V(an[0],-.035,.055); sc.box('boot','foot'+S,f+V(0,0,.015),(.070,.150,.058),.02,r=.035); sc.box('lead','foot'+S,f+V(0,0,-.040),(.076,.158,.022),.006,r=.010); sc.ell('brass','foot'+S,f+V(0,-.105,.022),(.066,.055,.046),.006); sc.torus('strap','foot'+S,f+V(0,.02,.055),(.075,.080,1),.010,.004)
    sc.torus('leather','hips',h+V(0,.0,.085),(.182,.150,1),.022,.004); [sc.box('lead','hips',h+V(.185*sin(t),-.153*cos(t),.085),(.040,.022,.045),.004,R=(0,0,np.degrees(t)),r=.008) for t in (-1.15,-.62,.62,1.15,2.4,-2.4)]; sc.box('brass','hips',h+V(0,-.165,.085),(.030,.012,.026),.003,r=.006)
    sc.ell('copper','chest',c+V(0,.0,.155),(.245,.195,.115),.012); sc.torus('brass','chest',c+V(0,.0,.105),(.238,.188,1),.017,.004); [sc.ell('brass','chest',c+V(.244*sin(t),-.194*cos(t),.112),(.015,)*3,.002) for t in np.arange(12)*pi/6]
    sc.box('lead','chest',c+V(0,-.198,.005),(.075,.026,.085),.004,r=.02); [sc.cone('strap','chest',c+V(x*.05,-.185,.07),c+V(x*.10,-.175,.13),.010,k=.003) for x in (-1,1)]
    q = lambda x,y,z: hd+V(x,y,z); o = q(0,.01,.160); sc.torus('brass',[('chest',.5),('head',.5)],q(0,.01,.000),(.150,.150,1),.024,.004); sc.ell('copper','head',o,(.186,.192,.196),.02)
    F = o+V(0,-.176,-.005); sc.torus('brass','head',F,(.098,.098,1),.021,.004,R=(90,0,0)); sc.ell('glass','head',F+V(0,.022,0),(.090,.040,.090),.002); [sc.ell('brass','head',F+V(.118*sin(t),.018,.118*cos(t)),(.012,)*3,.002) for t in np.arange(8)*pi/4+.39]
    for x in (-1,1):
        S_ = o+V(x*.172,-.035,.0); sc.torus('brass','head',S_,(.062,.062,1),.015,.004,R=(0,90,0)); sc.ell('glass','head',S_-V(x*.012,0,0),(.022,.056,.056),.002); [sc.cone('brass','head',S_+V(x*.012,y,-.055),S_+V(x*.012,y,.055),.0062,k=.002) for y in (-.024,.024)]
    sc.torus('brass','head',o+V(0,-.095,.150),(.050,.050,1),.012,.004,R=(32,0,0)); sc.ell('glass','head',o+V(0,-.092,.146),(.046,.046,.016),.002,R=(32,0,0))
    sc.cone('brass','head',o+V(0,.0,.185),o+V(0,.0,.235),.024,.018,.01); sc.cyl('brass','head',o+V(0,-.045,.255),(.050,.050,.060),.006,R=(82,0,0),r=.012); sc.ell('bulb','head',o+V(0,-.108,.247),(.040,.012,.040),.002)
    sc.cone('brass','head',o+V(0,.17,.05),o+V(0,.235,.08),.026,.024,.01); sc.cone('rubber','chest',c+V(.13,-.19,.10),c+V(.225,-.10,.24),.013,k=.004); sc.cyl('brass','head',o+V(.15,-.06,-.10),(.022,.022,.022),.004,R=(0,60,20),r=.005)
    sc.ell('sack',[('hips',1)],h+V(-.215,-.03,-.07),(.075,.085,.115),.02); sc.cone('leather','hips',h+V(-.20,-.03,.02),h+V(-.19,-.02,.08),.016,k=.006)
    sc.folds = {'suit': cloth(.0125, 6.2, seed=3), 'sack': cloth(.007, 9, seed=8), 'copper': lambda p, d: .0016*fbm(p,11,3,5)}
    pal = dict(suit=('#a08c62','#5e5236',.92,0,'canvas'), glove=('#4a3626','#241a12',.7,0,'canvas'), boot=('#5a4028','#2c2016',.72,0,'canvas'), sack=('#8a7650','#4a3f2a',.95,0,'canvas'), leather=('#5a3a22','#2c1c12',.6,0,'canvas'), strap=('#4a3524','#241a12',.7,0,'canvas'), rubber=('#22211f','#121110',.6,0,'rubber'),
        lead=('#565b60','#33383a',.6,.3,'iron'), copper=('#c4713a','#3f7a68',.30,1,'copper'), brass=('#d0a04a','#5a7a5a',.26,1,'copper'), glass=('#0a1a1f','#05090a',.05,.2,'glass'), bulb=('#fff0c0','#fff0c0',.3,0,'glow'))
    return J, sc, sea(pal, .55, .10)
def dive_moves(rig, J):
    s2 = lambda t: sin(2*pi*t); c2 = lambda t: cos(2*pi*t)
    def hang(P, t):                                                           # one hand on the line, feet treading slowly
        P.torso((0,0,.018*s2(t)), hips=(10,0,4*s2(t)), spine=(4,0,0), chest=(2,3*c2(t),0), neck=(-8,0,0), head=(-6,0,5*s2(t))); P.chain('L','arm',(.62,-.45,.62),(.05,-.45,.90)); P.chain('R','arm',(-.72,-.30,-.55-.10*s2(t)),(-.35,-.85,.10+.18*c2(t)))
        P.chain('L','leg',(.10,-.28-.16*s2(t),-1),(.02,.42-.10*c2(t),-1),(0,-.5,-.9)); P.chain('R','leg',(-.12,-.18+.20*s2(t),-1),(-.02,.55+.14*c2(t),-1),(0,-.4,-.9))
    def down(P, t):                                                           # head first and arms ahead, one stroke
        k = sin(pi*min(1,t*1.15)); P.torso((0,-.04*k,0), hips=(10+44*k,0,0), spine=(8*k,0,0), chest=(6*k,0,0), neck=(-14-14*k,0,0), head=(-10-10*k,0,0)); P.chain('L','arm',(.42,-.55-.35*k,.55-1.25*k),(.05,-.65-.2*k,.8-1.5*k)); P.chain('R','arm',(-.45,-.4-.45*k,-.5-.5*k),(-.1,-.8,.1-.9*k))
        P.chain('L','leg',(.12,-.25+.95*k,-1),(.04,.42+.6*k,-1+.3*k),(0,-.3+.8*k,-1)); P.chain('R','leg',(-.12,-.15+.45*k,-1),(-.04,.55+1.1*k,-1+.5*k),(0,-.3+.8*k,-1))
    def up(P, t):                                                             # hauls himself up the line, hand over hand
        k = sin(pi*min(1,t*1.15)); P.torso((0,0,.05*k), hips=(6-10*k,0,0), spine=(-3*k,0,0), chest=(-4*k,0,8*k), neck=(-10-8*k,0,0), head=(-8-10*k,0,0)); P.chain('L','arm',(.42,-.42,.75-1.0*k),(.05,-.75,.85-.7*k)); P.chain('R','arm',(-.45,-.35,-.5+1.55*k),(-.02,-.45,.2+.9*k))
        P.chain('L','leg',(.12,-.28-.42*k,-1+.2*k),(.02,.42+.5*k,-1),(0,-.4,-.9)); P.chain('R','leg',(-.12,-.15+.35*k,-1),(-.02,.55+.25*k,-1),(0,-.2,-1))
    def grab(P, t):                                                           # both arms in it up to the elbows
        k = s2(t); P.torso((0,-.10,-.10), hips=(46,0,0), spine=(16,0,0), chest=(10,0,9*k), neck=(-22,0,0), head=(-18,0,-6*k)); P.chain('L','arm',(.30,-.70,-.55-.25*k),(-.10,-.65,-.80+.35*k)); P.chain('R','arm',(-.30,-.70,-.55+.25*k),(.10,-.65,-.80-.35*k))
        P.chain('L','leg',(.18,.15,-1),(.05,.75,-.75),(0,.2,-1)); P.chain('R','leg',(-.18,.0,-1),(-.05,.85,-.65),(0,.2,-1))
    def caught(P, t):                                                         # everything he has, and it does not help
        a = s2(t*2); b = c2(t*3); P.torso((.02*a,0,.02*b), hips=(-14+10*a,0,12*b), spine=(-8,0,0), chest=(-10,0,-14*a), neck=(-12,0,0), head=(-16+10*b,0,18*a)); P.chain('L','arm',(.8,-.3+.3*a,.5+.4*b),(.3+.3*b,-.5,.7*a)); P.chain('R','arm',(-.8,-.3-.3*b,.4-.4*a),(-.3,-.5+.3*a,-.7*b+.3))
        P.chain('L','leg',(.25,-.6*a,-1),(.1,.5+.4*b,-.9),(0,-.3,-1)); P.chain('R','leg',(-.25,.6*a,-1),(-.1,.5-.4*b,-.9),(0,-.3,-1))
    def limp(P, t):                                                           # nothing left in the tank
        k = s2(t); P.torso((0,0,0), hips=(24+3*k,0,0), spine=(14,0,0), chest=(12,0,0), neck=(20,0,0), head=(16+3*k,0,6)); P.chain('L','arm',(.55,-.40,.25+.08*k),(.25,-.45,.40)); P.chain('R','arm',(-.55,-.40,.20-.08*k),(-.25,-.50,.38)); P.chain('L','leg',(.14,-.30,-1),(.04,.15,-1),(0,-.3,-1)); P.chain('R','leg',(-.14,-.18,-1),(-.04,.28,-1),(0,-.3,-1))
    def sit(P, t):                                                            # waiting for his turn on the gunwale
        k = s2(t); P.torso((0,0,-.42), hips=(-4,0,0), spine=(8+1.5*k,0,0), chest=(8+1.5*k,0,0), neck=(2,0,0), head=(4,0,7*k)); P.chain('L','arm',(.35,-.35,-1),(-.10,-1,-.15)); P.chain('R','arm',(-.35,-.35,-1),(.10,-1,-.15)); P.chain('L','leg',(.16,-1,-.10),(.02,-.12-.05*k,-1),(0,-1,-.2)); P.chain('R','leg',(-.16,-1,-.10),(-.02,-.12+.05*k,-1),(0,-1,-.2))
    def cheer(P, t):                                                          # up with the gold
        k = abs(s2(t)); P.torso((0,0,.03*k), hips=(0,0,0), spine=(-4,0,0), chest=(-6,0,0), neck=(-4,0,0), head=(-12,0,0)); P.chain('L','arm',(.55,-.25,.65+.25*k),(.10,-.15,1)); P.chain('R','arm',(-.55,-.25,.65+.25*k),(-.10,-.15,1)); P.feet('L',(.14,.0,.09)); P.feet('R',(-.14,.0,.09))
    for n, fn, dur, k, lp in (('hang',hang,2.6,14,1),('down',down,.50,9,0),('up',up,.50,9,0),('grab',grab,.62,10,1),('caught',caught,1.1,18,1),('limp',limp,3.2,8,1),('sit',sit,3.6,8,1),('cheer',cheer,.8,10,1)): action(rig, J, n, fn, dur, k, bool(lp))

# ── the Kraken: body and head. The arms are made in the game, they never lie still long enough to be modelled ──
def kraken():
    s = Sculpt(); r = np.random.default_rng(5); K = 'skin'
    s.ell(K,X,(0,.62,1.42),(.92,1.05,1.10),.10,R=(-24,0,0)); s.ell(K,X,(0,1.25,1.95),(.70,.95,.80),.30,R=(-35,0,0)); s.ell(K,X,(0,-.22,.52),(.92,.78,.62),.38)
    for x in (-1,1):
        s.ell(K,X,(x*.60,-.60,.72),(.36,.32,.33),.16); s.cone(K,X,(x*.16,-.86,1.00),(x*.95,-.42,1.10),.13,.15,.13); s.cone(K,X,(x*.95,-.42,1.10),(x*1.12,.05,1.42),.14,.03,.10); s.cut((x*.66,-.90,.73),(.225,.20,.170),.05,R=(0,x*-8,0)); s.cone(K,X,(x*.40,-.98,.50),(x*.94,-.62,.44),.085,.09,.10)
        for i in range(4): a = (x*(.52+.13*i),-.02+.28*i,1.72+.16*i-.05*i*i); s.cone(K,X,a,(a[0]+x*.20,a[1]+.10,a[2]+.26-.04*i),.085,.012,.07)
    s.cut((0,-.92,.16),(.40,.34,.26),.10); s.ell('maw',X,(0,-.62,.16),(.34,.16,.22),.03); s.cone('beak',X,(0,-.70,.38),(0,-1.02,.10),.20,.02,.02,sq=(.8,1,1)); s.cone('beak',X,(0,-.70,-.06),(0,-.96,.06),.15,.02,.02,sq=(.8,1,1))
    for i in range(9):
        t = -.15+pi*(i/8)*1.10-pi*.02; d = V(cos(t),-sin(t),0); a = d*V(.52,.55,0)+V(0,.05,.12); b = d*V(1.18,1.05,0)+V(0,.05,-.12+.05*sin(i*2.1)); s.cone(K,X,a,b,.34,.25,.22)
    for i in range(3): s.cone(K,X,(-.7+.7*i,.5,.1),(-1.0+1.0*i,1.5,-.15),.36,.26,.25)
    for i in range(26):                                                        # what has settled on it over the years
        u = r.normal(size=3); u[2] = abs(u[2]); u /= np.linalg.norm(u); c = V(0,.75,1.45)+u*V(.90,1.02,1.08); R_ = r.uniform(.028,.065)
        if c[1] > -.5: s.cone('shell',X,c,c+u*R_*1.1,R_,R_*.55,.015)
    s.cut((.42,-.30,1.86),(.035,.60,.05),.05,R=(-40,14,22)); s.cut((-.58,.10,1.98),(.030,.50,.05),.05,R=(-25,-20,-30))
    def hide(p, d):
        w = .030*fbm(p,3.2,4,71)+.020*np.maximum(ridge(p*V(1,1,1.5),4.6,73),0)**3; wart = np.maximum(noise(p,13,75)-.32,0)*.055
        return w+wart+(.0035*noise(p,70,77)+.0030*ridge(p,38,78) if d else 0)
    s.folds = {'skin': hide}
    def art(name, p, g, c, ao):
        if name != 'skin': return c
        a = mix(np.tile(H('#5e1f24'),(len(p),1)), H('#2a1220'), step(fbm(p,1.8,4,81),-.15,.30)); a = mix(a, H('#93402c'), step(fbm(p,3.4,4,83),.12,.36)*.7); a = mix(a, H('#c98a5e'), step(noise(p,13,75),.40,.62)*.55); a = mix(a, H('#b98a6a'), step(-p[:,2],-.30,.12)*step(-g[:,2],-.1,.7)*.7)
        v = ridge(p,2.6,85); a = mix(a, H('#1a0c18'), step(v,.90,.985)*.7); a = mix(a, a*.42, 1-step(ao,.35,.85)); return a*(1+.22*fbm(p,16,3,87))[:,None]
    pal = dict(skin=('#5e1f24','#2a1220',.42,0,'skin'), beak=('#1c1512','#0c0908',.25,0,'glass'), maw=('#3a0a10','#1a0508',.3,0,'glass'), shell=('#8f8a78','#4f4a3e',.9,0,'rock'))
    return s, (-2.0,-1.9,-.62),(2.0,3.0,3.3), .026, 9000, 1536, sea(pal, 1.6, .0, art)

# ── the rest ───────────────────────────────────────────────────────────────
def chest():
    s = Sculpt(); r = np.random.default_rng(3); s.box('wood',X,(0,0,.20),(.46,.30,.20),.01,r=.02); s.cut((0,0,.34),(.41,.25,.16),.01,kind='box',r=.02); [s.box('wood',X,(0,-.302,z),(.455,.010,.058),.004,r=.008) for z in (.075,.20,.325)]
    for x in (-.36,0,.36): s.box('iron',X,(x,0,.20),(.030,.318,.212),.003,r=.008); [s.ell('iron',X,(x,-.322,z),(.013,)*3,.002) for z in (.06,.15,.25,.34)]
    s.box('iron',X,(0,0,.015),(.475,.315,.022),.003,r=.008); s.torus('iron',X,(0,0,.395),(.470,.310,1),.0,.001); s.box('brass',X,(0,-.330,.31),(.058,.016,.066),.003,r=.01); s.cut((0,-.350,.30),(.010,.02,.022),.003)
    R = (-62,0,0); L = rot(*R); at = lambda x,y,z: V(0,.31,.40)+L@V(x,y,z)                                  # the lid leans back on its hinges
    s.cyl('wood',X,at(0,-.30,.0),(.30,.17,.46),.004,R=(R[0],90,0) if False else (0,0,0),r=.02) if False else None
    for i in range(9): t = pi*(i+.5)/9; a = at(-.46,-.30+.30*cos(t),.17*sin(t)+.02); b = at(.46,-.30+.30*cos(t),.17*sin(t)+.02); s.cone('wood',X,a,b,.040,.040,.012); [s.cone('iron',X,at(x,-.30+.33*cos(pi*i/9),.20*sin(pi*i/9)+.02),at(x,-.30+.33*cos(pi*(i+1)/9),.20*sin(pi*(i+1)/9)+.02),.024,.024,.004) for x in (-.36,0,.36)]
    s.ell('gold',X,(0,0,.32),(.40,.24,.13),.02)
    for i in range(95): x, y = r.uniform(-.38,.38), r.uniform(-.23,.23); z = .33+.13*np.sqrt(max(0,1-(x/.42)**2-(y/.27)**2)); s.cyl('gold',X,(x,y,z),(.052,.052,.0075),.002,R=(r.uniform(-55,55),r.uniform(-55,55),r.uniform(0,180)),r=.004)
    for x, y, z, rr in ((.20,-.12,.47,.040),(-.24,.02,.48,.034)): s.ell('ruby',X,(x,y,z),(rr,)*3,.002)
    s.torus('gold',X,(-.06,-.05,.50),(.085,.085,1),.013,.004,R=(35,20,0)); [s.cone('gold',X,V(-.06,-.05,.50)+rot(35,20,0)@V(.085*cos(t),.085*sin(t),.0),V(-.06,-.05,.50)+rot(35,20,0)@V(.10*cos(t),.10*sin(t),.075),.014,.004,.004) for t in np.arange(7)*2*pi/7]
    for i in range(16): t = r.uniform(0,2*pi); d = r.uniform(.42,.85); s.cyl('gold',X,(d*1.15*cos(t),d*.75*sin(t)-.05,.012),(.052,.052,.0075),.002,R=(r.uniform(-22,22),r.uniform(-22,22),0),r=.004)
    pal = dict(wood=('#6e4a2a','#3a2616',.8,0,'wood'), iron=('#4a4c4e','#5a3420',.55,.7,'iron'), brass=('#c99a4a','#5a7a5a',.3,1,'copper'), gold=('#ffc648','#7a4a12',.22,1,'gold'), ruby=('#c01028','#5a0612',.08,.0,'glass'))
    return s, (-1.05,-.75,-.04),(1.05,.85,1.05), .0095, 8000, 1024, sea(pal, .5, .22)
def boat():
    s = Sculpt(); s.ell('hull',X,(0,0,.42),(1.95,.72,.66),.02); s.cut((0,0,1.02),(2.4,1.2,.44),.01,kind='box',r=.01); s.cut((0,0,.66),(1.78,.60,.46),.02); s.box('wood',X,(0,0,.36),(1.45,.52,.025),.01,r=.01)
    for i in range(24): t = 2*pi*i/24; u = 2*pi*(i+1)/24; s.cone('trim',X,(1.90*cos(t),.70*sin(t),.60),(1.90*cos(u),.70*sin(u),.60),.045,.045,.02)
    for z in (.10,.26,.42): [s.cone('hull',X,(1.96*np.sqrt(max(0,1-((z-.42)/.66)**2))*cos(2*pi*i/28),.735*np.sqrt(max(0,1-((z-.42)/.66)**2))*sin(2*pi*i/28),z),(1.96*np.sqrt(max(0,1-((z-.42)/.66)**2))*cos(2*pi*(i+1)/28),.735*np.sqrt(max(0,1-((z-.42)/.66)**2))*sin(2*pi*(i+1)/28),z),.020,.020,.02) for i in range(28)]
    s.box('wood',X,(0,0,-.20),(1.25,.045,.10),.03,r=.02); s.box('wood',X,(-1.92,0,.35),(.05,.05,.42),.03,r=.02)
    s.cone('trim',X,(.55,-.45,.55),(.78,0,2.05),.045,.035,.01); s.cone('trim',X,(.55,.45,.55),(.78,0,2.05),.045,.035,.01); s.cone('trim',X,(.78,0,2.05),(1.62,0,1.95),.038,.030,.01); s.torus('iron',X,(1.55,0,1.86),(.07,.07,1),.020,.005,R=(90,0,0)); s.cone('rope',X,(1.55,-.02,1.80),(1.62,-.10,.2),.012,k=.004)
    s.box('hull2',X,(-.55,.05,.62),(.24,.20,.24),.01,r=.02); s.torus('iron',X,(-.55,-.24,.72),(.21,.21,1),.022,.004,R=(90,0,0)); [s.cone('iron',X,(-.55,-.24,.72),V(-.55,-.24,.72)+V(.21*cos(t),0,.21*sin(t)),.012,k=.004) for t in np.arange(5)*2*pi/5]; s.cone('brass',X,(-.42,.05,.86),(-.42,.05,1.06),.05,.05,.01); s.cone('brass',X,(-.66,.05,.86),(-.66,.05,1.02),.05,.05,.01)
    s.cone('iron',X,(-1.30,0,.45),(-1.30,0,1.55),.022,.018,.006); s.cone('iron',X,(-1.30,0,1.55),(-1.05,-.05,1.60),.016,.014,.006); s.cyl('iron',X,(-1.05,-.05,1.50),(.085,.085,.018),.004,r=.006); s.cyl('iron',X,(-1.05,-.05,1.26),(.085,.085,.018),.004,r=.006); s.ell('lamp',X,(-1.05,-.05,1.38),(.068,.068,.095),.003); [s.cone('iron',X,(-1.05+.08*cos(t),-.05+.08*sin(t),1.26),(-1.05+.08*cos(t),-.05+.08*sin(t),1.50),.007,k=.002) for t in np.arange(5)*2*pi/5]
    for k in range(3): s.torus('rope',X,(-1.02,.10,.42+.045*k),(.19-.012*k,.19-.012*k,1),.026,.006)
    s.box('hull2',X,(.05,.28,.52),(.22,.15,.14),.01,r=.015)
    pal = dict(hull=('#8c2f26','#5a3a22',.6,0,'paint'), hull2=('#3a6470','#5a3a22',.6,0,'paint'), trim=('#cdbf9a','#6a4a2c',.65,0,'paint'), wood=('#7d5a38','#3f2a18',.8,0,'wood'), iron=('#43474a','#5a3420',.5,.7,'iron'), brass=('#d0a04a','#5a7a5a',.28,1,'copper'), rope=('#b39a68','#6a5636',.95,0,'canvas'), lamp=('#ffc270','#ffc270',.3,0,'glow'))
    return s, (-2.15,-.95,-.42),(2.05,.95,2.25), .0175, 8500, 1024, sea(pal, 1.2, .12)
def wreck():
    s = Sculpt(); r = np.random.default_rng(8); L_ = 5.2
    pr = lambda i, t: (lambda w: V(-L_/2+L_*i/11, w*1.62*np.sin(min(t,1)*1.45), .05+2.35*(1-np.cos(t*1.45))*(1+.12*(i-5.5)**2/30)))(.45+.55*sin(pi*min(1,(i+1.4)/11)))
    [s.cone('wood',X,(-L_/2-.3+i*.55,0,.02+.02*(i-5)**2*.4),(-L_/2-.3+(i+1)*.55,0,.02+.02*(i-4)**2*.4),.16,.16,.05) for i in range(11)]
    for i in range(12):
        for x in (-1,1):
            if (i, x) in ((3,-1),(7,1)): continue
            top = r.uniform(.72,1.05) if x > 0 else r.uniform(.45,.95); T = np.linspace(0,top,7); q = [pr(i,t)*V(1,x,1) for t in T]; [s.cone('wood',X,q[k],q[k+1],.115-.045*T[k],.115-.045*T[k+1],.02) for k in range(6)]
    for t, i0, i1 in ((.30,0,8),(.42,2,11),(.55,0,5),(.55,7,11),(.70,4,9),(.82,1,6)):
        for i in range(i0,i1): a, b = pr(i,t)+V(0,.07,0), pr(i+1,t)+V(0,.07,0); s.cone('plank',X,a,b,.115,.115,.004,sq=(1,.38,1))
    for t, i0, i1 in ((.22,1,7),(.34,3,10),(.46,0,4)):
        for i in range(i0,i1): a, b = pr(i,t)*V(1,-1,1)-V(0,.07,0), pr(i+1,t)*V(1,-1,1)-V(0,.07,0); s.cone('plank',X,a,b,.115,.115,.004,sq=(1,.38,1))
    s.cone('wood',X,(.2,.1,.1),(1.35,-.5,3.9),.15,.10,.03); s.cone('wood',X,(.15,-1.0,2.7),(2.05,.35,3.05),.06,.05,.02); s.cone('wood',X,(-L_/2-.2,0,.6),(-L_/2-1.6,0,2.0),.10,.05,.03); [s.cone('rope',X,(1.25,-.45,3.6),(x,y,1.6),.018,k=.01) for x, y in ((2.3,.9),(-.6,-1.1))]
    s.folds = {'wood': lambda p,d: .018*fbm(p*V(1,1,1),4,4,3)+(.006*ridge(p,16,4) if d else 0), 'plank': lambda p,d: .010*fbm(p,5,3,6)+(.005*ridge(p*V(.3,1,1),14,4) if d else 0)}
    pal = dict(wood=('#4f4030','#241c16',.9,0,'wood'), plank=('#5a4a36','#2a2018',.92,0,'wood'), rope=('#6a5a3e','#3a3022',.95,0,'canvas'))
    return s, (-4.6,-2.1,-.25),(3.3,2.1,4.1), .036, 9000, 1024, sea(pal, 2.6, .75)
def rockA():
    s = Sculpt(); [s.ell('rock',X,c,q,.22,R=R) for c, q, R in (((0,0,.30),(.95,.70,.55),(0,8,20)),((.55,.15,.55),(.55,.50,.62),(10,-12,0)),((-.60,-.10,.20),(.60,.50,.38),(0,0,-25)))]; s.folds = {'rock': lambda p,d: .10*fbm(p,1.9,5,3)+.05*ridge(p*V(1,1,2),2.4,5)+(.006*noise(p,50,7) if d else 0)}
    r = np.random.default_rng(2)
    for i in range(7): a = V(r.uniform(-.8,.9),r.uniform(-.55,.1),.45); [s.cone('coral',X,a,a+V(r.normal(0,.16),r.normal(0,.12),r.uniform(.35,.65)),.042,.026,.04) for _ in range(4)]
    return s, (-1.6,-1.2,-.3),(1.6,1.2,1.6), .024, 2600, 512, sea(dict(rock=('#4a5250','#262d30',.9,0,'rock'), coral=('#b0503c','#6a2a2a',.8,0,'rock')), 1.1, .55)
def rockB():
    s = Sculpt(); [s.ell('rock',X,c,q,.20,R=R) for c, q, R in (((0,0,.8),(.70,.62,1.25),(0,6,0)),((.35,.1,.3),(.80,.65,.55),(0,0,30)),((-.2,-.05,1.7),(.42,.40,.75),(8,-10,0)))]; s.folds = {'rock': lambda p,d: .13*fbm(p,1.7,5,13)+.06*ridge(p*V(1,1,2.2),2.1,15)+(.006*noise(p,50,17) if d else 0)}
    return s, (-1.4,-1.2,-.4),(1.6,1.2,2.8), .026, 2200, 512, sea(dict(rock=('#465050','#20282c',.9,0,'rock')), 1.2, .6)
def oldhat():
    """Somebody who came down here before you."""
    s = Sculpt(); s.ell('copper',X,(0,0,.10),(.186,.192,.196),.01,R=(20,28,0)); L = rot(20,28,0); F = V(0,0,.10)+L@V(0,-.176,0); s.torus('brass',X,F,(.098,.098,1),.021,.004,R=(110,28,0)); s.cut(F,(.088,.10,.088),.006); s.ell('hole',X,V(0,0,.10)+L@V(0,-.05,0),(.09,.03,.09),.002)
    s.ell('bone',X,V(0,0,.09)+L@V(0,-.085,.01),(.062,.050,.072),.006); [s.cut(V(0,0,.09)+L@V(x*.024,-.135,.018),(.017,.02,.019),.004) for x in (-1,1)]; s.torus('brass',X,V(0,0,.10)+L@V(0,.0,-.165),(.150,.150,1),.024,.004,R=(20,28,0))
    return s, (-.30,-.32,-.14),(.30,.30,.36), .0060, 1800, 512, sea(dict(copper=('#a8643a','#3f7a68',.45,1,'copper'), brass=('#b08a48','#4f7a62',.4,1,'copper'), hole=('#050505','#020202',.9,0,'glass'), bone=('#d6caa6','#8a7a54',.7,0,'rock')), .5, .55)

def anchor():
    """Crown at the origin, ring at the top."""
    s = Sculpt(); s.cone('iron',X,(0,0,.02),(0,0,.98),.052,.038,.02); s.cone('iron',X,(-.27,0,.86),(.27,0,.86),.026,.026,.01); [s.ell('iron',X,(x,0,.86),(.045,)*3,.006) for x in (-.28,.28)]; s.torus('iron',X,(0,0,1.06),(.080,.080,1),.022,.006,R=(90,0,0)); s.ell('iron',X,(0,0,.0),(.085,.060,.075),.03)
    for sd in (-1,1):
        p = [V(sd*.44*sin(a),0,.44-.46*cos(a)) for a in np.linspace(0,1.25,7)]; [s.cone('iron',X,p[i],p[i+1],.050-.003*i,.047-.003*i,.012) for i in range(6)]; t = p[-1]; s.cone('iron',X,t+V(-sd*.02,0,-.07),t+V(sd*.05,0,.16),.075,.008,.012,sq=(1,1,1)); s.box('iron',X,t+V(-sd*.035,0,.02),(.020,.085,.085),.012,R=(0,sd*22,0),r=.012)
    [s.torus('rope',X,(0,0,.93+.03*k),(.050,.050,1),.017,.005) for k in range(3)]
    return s, (-.62,-.20,-.14),(.62,.20,1.20), .0085, 1700, 512, sea(dict(iron=('#4c5256','#7a4024',.5,.6,'iron'), rope=('#b39a68','#6a5636',.95,0,'canvas')), .5, .12)
PROPS = dict(anchor=anchor, kraken=kraken, chest=chest, boat=boat, wreck=wreck, rockA=rockA, rockB=rockB, oldhat=oldhat)
def shrink(ob, tris):
    while len(ob.data.polygons) > tris*3: was = len(ob.data.polygons); m = ob.modifiers.new('e','DECIMATE'); m.ratio = max(.12, tris*1.5/was); activate(ob); bpy.ops.object.modifier_apply(modifier='e')
def export(path): bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_animation_mode='NLA_TRACKS', export_image_format='WEBP', export_image_quality=84, export_optimize_animation_size=True, export_def_bones=False, export_yup=True, export_force_sampling=True)
if __name__ == '__main__':
    for n in sys.argv[1:] or ['diver', *PROPS]:
        t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30
        if n == 'diver':
            J, sc, paint = diver(); pts = np.array(list(J.values())); v, t = mesh_from(sc, pts.min(0)-V(.25,.36,.08), pts.max(0)+V(.25,.34,.22), .0062); ob = bl_mesh(n, v, t); reduce_unwrap(ob, 9500, face=(J['head']+V(0,0,.15), .30, 1.5)); em = bake(sc, ob, 1024, paint, f'{OUT}/{n}'); ob.data.materials.append(material(n, f'{OUT}/{n}', em, 2.2)); rig = build_rig('diver_rig', J); skin(ob, rig, sc); dive_moves(rig, J)
        else:
            s, lo, hi, vox, tris, N, paint = PROPS[n](); v, t = mesh_from(s, np.array(lo,float), np.array(hi,float), vox); ob = bl_mesh(n, v, t); shrink(ob, tris); reduce_unwrap(ob, tris, margin=.003); em = bake(s, ob, N, paint, f'{OUT}/{n}'); ob.data.materials.append(material(n, f'{OUT}/{n}', em, 2.0))
        export(f'{OUT}/{n}.glb'); print('DONE', n, len(ob.data.polygons), 'tris', os.path.getsize(f'{OUT}/{n}.glb')//1024, 'KB', round(time.time()-t0), 's', flush=True)
