"""Models for Heli Rescue Remastered. Nose towards +x, the ground at z = 0 (aircraft: the skids at z = 0). Machines and houses are built at 1 unit = 2.5 m, people at 1 unit = 1 m.
Uses the sculpting kit of Flock Remastered and the paint of Kraken Remastered. HELI_WORK=<scratch> python3 models.py [names]"""
import os, sys, time, importlib.util, numpy as np, bpy
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ['KRAKEN_WORK'] = os.environ.get('HELI_WORK', '/home/claude/w/hr')
_s = importlib.util.spec_from_file_location('kraken_models', os.path.join(HERE, '..', '..', '..', 'kraken-remastered', 'src', 'blender', 'models.py')); K = importlib.util.module_from_spec(_s); sys.modules['kraken_models'] = K; _s.loader.exec_module(K)
from kraken_models import *
B = 'x'
PAL = dict(hull=('#c8412a','#5a2a1c',.42,.05,'flat'), cream=('#e6dcc2','#7a5a3a',.45,0,'flat'), glass=('#0c161c','#0a1014',.08,.3,'glass'), dark=('#101214','#0a0a0a',.7,0,'flat'), metal=('#8a9498','#4a3a30',.4,.6,'iron'), black=('#1b1e20','#2a1c14',.6,.2,'iron'), lit=('#ffb65a','#ffb65a',.3,0,'glow'), red=('#ff2a16','#ff2a16',.3,0,'glow'), lens=('#fff4d8','#fff4d8',.1,0,'glow'),
    olive=('#6a7048','#3a3424',.62,.1,'flat'), olive2=('#4c5236','#2c2a1c',.66,.1,'flat'), track=('#26282a','#4a3626',.75,.3,'iron'), steel=('#7d8a94','#46525c',.42,.3,'flat'), wood=('#7a3a28','#3a2018',.85,0,'wood'), plank=('#8a6e4e','#463626',.88,0,'wood'), plaster=('#d8cbaa','#8a7450',.9,0,'paint'), roof=('#4a3a38','#241c1c',.8,0,'rock'), turf=('#4c5a30','#2c3420',.95,0,'rock'), stone=('#77756c','#45443f',.92,0,'rock'), concrete=('#8f8f88','#5c5a54',.9,0,'rock'), canvas=('#7a7a52','#4a4a34',.95,0,'canvas'), white=('#e8e6de','#a8a090',.5,0,'flat'), hay=('#c9a550','#7a5a28',.95,0,'wood'))
def dirt(q=1.0, art=None, low=.0):
    """Wear, and mud from the ground up."""
    def a(name, p, g, c, ao):
        if art: c = art(name, p, g, c, ao)
        if name in ('hull','cream','olive','olive2','steel','white'):
            w = fbm(p/q,7,5,51)+.2*fbm(p/q,30,3,53)+.16*step(ao,.90,1.)-.05; c = mix(c, c*.55, step(w,.34,.42)*.6); c = mix(c, c*np.array([.62,.52,.42]), step(-p[:,2],-low-.38,-low)*(.55+.4*fbm(p,5,3,55)))
        return c
    return sea(PAL, q, .0, a)
def heli():
    """An army machine on a rescue job. No medical markings: she carries a gun and bombs."""
    s = Sculpt(); s.ell('hull',B,(.62,0,.62),(.92,.46,.46),.03); s.box('hull',B,(.02,0,.70),(.74,.45,.40),.16,r=.20); s.box('hull',B,(-.02,0,1.10),(.62,.24,.16),.10,r=.12); s.cone('hull',B,(-.55,0,.86),(-2.35,0,1.02),.27,.095,.14); s.cone('hull',B,(-2.18,0,1.02),(-2.58,0,1.62),.12,.075,.05,sq=(1.5,.45,1)); s.cone('hull',B,(-2.18,0,1.0),(-2.42,0,.72),.09,.05,.04,sq=(1.4,.45,1)); s.box('hull',B,(-1.92,0,1.02),(.15,.50,.025),.02,r=.02); [s.box('hull',B,(-1.92,y,1.06),(.17,.018,.12),.008,r=.015) for y in (-.50,.50)]
    s.cut((.02,0,.72),(.40,.9,.27),.02,kind='box',r=.06)                      # the doors are off; it is quicker
    s.box('dark',B,(.02,0,.44),(.42,.40,.02),.004,r=.01); s.box('dark',B,(-.40,0,.70),(.03,.36,.24),.004,r=.02); s.box('dark',B,(-.28,0,.52),(.10,.34,.06),.01,r=.02); s.box('dark',B,(.42,0,.70),(.02,.36,.24),.004,r=.02)
    for y in (-1,1):
        s.ell('glass',B,(1.02,y*.17,.76),(.46,.285,.285),.006); s.box('glass',B,(.62,y*.440,.80),(.15,.035,.15),.004,r=.05); s.ell('glass',B,(1.16,y*.20,.46),(.24,.16,.12),.006); s.box('metal',B,(.02,y*.462,.985),(.48,.014,.018),.003,r=.006); s.box('metal',B,(.02,y*.462,.435),(.44,.03,.018),.003,r=.006)
        for x in (-.42,.62): s.cone('metal',B,(x,y*.30,.36),(x,y*.52,.06),.030,.026,.012)
        s.cone('metal',B,(-.92,y*.53,.045),(1.08,y*.53,.045),.036,k=.006); s.cone('metal',B,(1.08,y*.53,.045),(1.30,y*.53,.17),.036,.028,.006); s.cone('metal',B,(-.55,y*.18,1.13),(-.82,y*.24,1.17),.085,.075,.02); s.cut((-.88,y*.255,1.18),(.10,.055,.055),.006); s.box('dark',B,(.40,y*.235,1.12),(.10,.03,.07),.006,r=.02)
        s.box('metal',B,(.55,y*.50,.34),(.16,.035,.035),.01,r=.01); s.cyl('black',B,(.72,y*.60,.34),(.05,.05,.24),.006,R=(0,90,0),r=.01); [s.cone('black',B,(.92,y*.60+a,.34+b),(1.14,y*.60+a,.34+b),.013,k=.002) for a, b in ((.022,.0),(-.022,.0),(0,.024),(0,-.024))]
    s.cone('cream',B,(1.30,0,1.02),(1.10,0,1.02),.001,.001,.001) ; s.cone('metal',B,(0,0,1.22),(0,0,1.50),.060,.050,.02); s.cyl('metal',B,(0,0,1.44),(.10,.10,.03),.01,r=.01); s.ell('metal',B,(.92,0,.17),(.11,.11,.10),.02); s.ell('lens',B,(1.00,0,.135),(.06,.085,.075),.004); s.ell('red',B,(-.30,0,1.27),(.045,)*3,.004); s.ell('lit',B,(-2.62,0,1.66),(.035,)*3,.004); s.cone('black',B,(-1.2,0,1.0),(-1.36,0,1.30),.010,k=.004)
    def art(name, p, g, c, ao):
        if name == 'hull':
            z = p[:,2]; x = p[:,0]; y = np.abs(p[:,1]); k = fbm(p*V(1,1,1.5),1.15,3,5)+.25*fbm(p,4.2,2,7); c[:] = H('#8a8d58')*(1+.10*fbm(p,9,3,9))[:,None]; c[k > .10] = H('#4b5634'); c[k < -.24] = H('#6b5638'); c[z < .47] = H('#a39c78')   # three colours from the store, pale underneath
            c[(x < -1.52)&(x > -1.64)] = H('#e8a92e'); c[(x > .98)&(z > .93)&(y < .24)] = H('#1c1d1a')                                       # the yellow band is so that friends know her
            for q in range(3): u = x+.84+.13*q; v = z-.93; c[(np.abs(u+np.abs(v)*.9) < .030)&(np.abs(v) < .085)&(y > .05)] = H('#ece4c8')  # three chevrons
            rv = (np.abs(((x*9)%1)-.5) < .09)&(np.abs(z-.60) < .012)&(x > -.6); c[rv] *= .5
        return c
    return s, (-2.80,-.72,-.03),(1.62,.72,1.76), .0125, 9500, 1024, dirt(1.1, art)
def rotor():
    s = Sculpt()
    for a in range(4): d = V(cos(a*pi/2),sin(a*pi/2),0); s.box('black',B,d*1.16,(1.02,.062,.011),.004,R=(5,0,a*90),r=.008); s.box('metal',B,d*.16,(.14,.035,.022),.01,R=(0,0,a*90),r=.01); s.box('white',B,d*2.02,(.16,.064,.012),.002,R=(5,0,a*90),r=.008)
    s.cyl('metal',B,(0,0,.0),(.085,.085,.045),.02,r=.02); return s, (-2.3,-2.3,-.08),(2.3,2.3,.10), .0125, 900, 512, dirt(1.)
def tail():
    s = Sculpt(); [s.box('black',B,(.20*cos(a),0,.20*sin(a)),(.19,.010,.034),.004,R=(0,-np.degrees(a),0),r=.006) for a in np.arange(3)*2*pi/3]; s.cyl('metal',B,(0,0,0),(.05,.05,.04),.01,R=(90,0,0),r=.01); return s, (-.44,-.08,-.44),(.44,.08,.44), .008, 420, 256, dirt(1.)
def tankb():
    s = Sculpt(); s.box('olive',B,(0,0,.36),(.98,.42,.14),.03,r=.05); s.box('olive',B,(.86,0,.32),(.22,.42,.11),.04,R=(0,24,0),r=.03); s.box('olive2',B,(-.55,0,.51),(.36,.36,.03),.01,r=.015)
    for y in (-.52,.52):
        s.box('track',B,(0,y,.24),(.98,.13,.21),.01,r=.18); [s.cyl('olive2',B,(x,y*1.02,.20),(.135,.135,.13),.008,R=(90,0,0),r=.03) for x in (-.66,-.33,0,.33,.66)]; [s.box('track',B,(x,y,.455),(.026,.135,.016),.003,r=.004) for x in np.arange(-.8,.85,.13)]; s.box('olive',B,(-.05,y,.50),(.98,.15,.016),.006,r=.01); s.box('canvas',B,(-.70,y*.9,.56),(.18,.09,.06),.02,r=.03)
    [s.box('dark',B,(-.55+i*.10,0,.545),(.03,.28,.01),.002,r=.004) for i in range(-3,4)]; [s.ell('lens',B,(1.06,y,.38),(.03,.05,.05),.004) for y in (-.30,.30)]
    return s, (-1.18,-.72,-.02),(1.22,.72,.68), .0110, 4200, 1024, dirt(.9, low=.05)
def tankt():
    s = Sculpt(); s.box('olive',B,(-.04,0,.17),(.44,.34,.15),.06,r=.12); s.box('olive',B,(-.46,0,.18),(.16,.28,.10),.03,r=.04); s.cyl('olive2',B,(-.14,.13,.33),(.13,.13,.05),.01,r=.02); s.box('olive2',B,(.40,0,.17),(.10,.13,.10),.03,r=.04); s.cone('black',B,(-.35,-.22,.3),(-.42,-.24,.95),.008,k=.003); s.ell('red',B,(-.42,-.24,.96),(.022,)*3,.002); s.box('black',B,(.16,-.22,.33),(.08,.06,.05),.01,r=.015); s.ell('red',B,(.245,-.22,.335),(.012,.04,.03),.002)
    return s, (-.72,-.44,-.02),(.60,.44,1.02), .0095, 2200, 512, dirt(.8, low=-1)
def barrel():
    s = Sculpt(); s.cone('olive2',B,(0,0,0),(1.02,0,0),.052,.040,.01); s.cyl('olive',B,(.52,0,0),(.066,.066,.10),.02,R=(0,90,0),r=.02); s.cyl('black',B,(1.06,0,0),(.066,.066,.07),.006,R=(0,90,0),r=.012); s.cut((1.13,0,0),(.05,.032,.032),.004); return s, (-.10,-.10,-.10),(1.18,.10,.10), .0075, 520, 256, dirt(.8, low=-1)
def jet():
    s = Sculpt(); s.cone('steel',B,(1.35,0,.02),(2.05,0,-.03),.15,.012,.06,sq=(1,.9,.9)); s.cone('steel',B,(1.35,0,.02),(-1.35,0,.02),.19,.21,.10,sq=(1,1.15,.9)); s.ell('glass',B,(.86,0,.19),(.40,.115,.135),.008); [s.box('steel',B,(.12,y,.0),(.62,.10,.13),.04,r=.05) for y in (-.25,.25)]; [s.box('dark',B,(.74,y,.0),(.02,.075,.10),.004,r=.03) for y in (-.25,.25)]
    for y in (-1,1):
        for i in range(7): f = i/6; s.box('steel',B,(-.18-.52*f,y*(.26+.95*f),.0),(.60-.40*f,.095,.026-.012*f),.012,r=.010)
        for i in range(4): f = i/3; s.box('steel',B,(-1.28-.26*f,y*(.20+.42*f),.02),(.27-.12*f,.08,.018),.01,r=.008)
        s.cone('steel',B,(-.95,y*.17,.12),(-1.42,y*.30,.66),.10,.045,.02,sq=(1.9,.35,1)); s.cyl('white',B,(-.42,y*.86,-.09),(.034,.034,.36),.004,R=(0,90,0),r=.02); s.cone('olive2',B,(-.06,y*.86,-.09),(.04,y*.86,-.09),.032,.008,.004); s.cyl('black',B,(-1.42,y*.13,.02),(.13,.13,.14),.01,R=(0,90,0),r=.02); s.ell('lit',B,(-1.55,y*.13,.02),(.03,.095,.095),.004); s.ell('red',B,(-.92,y*1.27,0),(.04,.025,.025),.003)
    def art(name, p, g, c, ao):
        if name == 'steel': k = np.sin(p[:,0]*2.1+np.abs(p[:,1])*2.6+1.2*fbm(p,1.6,3,5)); c[k > .25] = H('#4f5f6c'); c[p[:,0] > 1.72] = H('#1d2124'); c[g[:,2] < -.5] *= 1.25
        return c
    return s, (-1.75,-1.40,-.26),(2.12,1.40,.86), .0125, 5200, 1024, dirt(1., art, low=-2)
def windows(s, xs, y, z, w=.075, h=.10, lit=(0,)):
    for i, x in enumerate(xs):
        s.box('white',B,(x,y,z),(w+.022,.018,h+.022),.003,r=.004); s.box('lit' if i in lit else 'dark',B,(x,y*1.012,z),(w,.018,h),.002,r=.004); s.box('white',B,(x,y*1.02,z),(.009,.018,h),.001,r=.002); s.box('white',B,(x,y*1.02,z),(w,.018,.009),.001,r=.002)
def gable(s, L, D, H_, top, m='roof', over=.10):
    a = np.degrees(np.arctan2(top, D+.02)); w = np.hypot(D+over, (D+over)*top/D)/2
    for y in (-1,1): s.box(m,B,(0,y*(D+over)/2,H_+top-(D+over)*top/D/2+.03),(L+over,w,.035),.01,R=(-y*a,0,0),r=.015)
def ends(s, m, L, D, H_, top, n=9):
    for i in range(n): f = (i+.5)/n; s.box(m,B,(0,0,H_+top*f),(L,D*(1-f),top/n/2+.012),.004,r=.006)
def farm():
    """The red house. Somebody has left the light on for you."""
    s = Sculpt(); s.box('stone',B,(0,0,.06),(1.32,.86,.10),.02,r=.03); s.box('wood',B,(0,0,.62),(1.26,.80,.50),.006,r=.012); ends(s,'wood',1.26,.80,1.12,.72); gable(s,1.26,.80,1.12,.72); [s.box('white',B,(x,y,.62),(.035,.035,.52),.004,r=.006) for x in (-1.26,1.26) for y in (-.80,.80)]
    for y in (-.81,.81): windows(s,(-.88,-.42,.86),y,.70,.10,.14,(0,2)); s.box('white',B,(.30,y,.46),(.15,.022,.32),.003,r=.006); s.box('plank',B,(.30,y*1.02,.45),(.115,.02,.28),.002,r=.006); s.box('stone',B,(.30,y*1.10,.08),(.24,.12,.05),.01,r=.015); s.box('roof',B,(.30,y*1.10,.90),(.26,.16,.02),.004,R=(np.sign(y)*-16,0,0),r=.008); s.ell('lit',B,(.52,y*1.04,.80),(.03,.03,.04),.003)
    s.box('stone',B,(-.55,.0,1.88),(.13,.13,.24),.01,r=.015); s.box('dark',B,(-.55,0,2.12),(.08,.08,.02),.004,r=.01); return s, (-1.50,-1.06,-.06),(1.50,1.06,2.20), .0145, 4200, 1024, dirt(1.6)
def barn():
    """Grass on the roof and a goat somewhere inside."""
    s = Sculpt(); s.box('stone',B,(0,0,.10),(1.52,.86,.14),.03,r=.05)
    for i in range(7): [s.cone('plank',B,(-1.52,y,.30+i*.125),(1.52,y,.30+i*.125),.066,k=.008) for y in (-.80,.80)]; [s.cone('plank',B,(x,-.88,.36+i*.125),(x,.88,.36+i*.125),.066,k=.008) for x in (-1.42,1.42)]
    s.box('plank',B,(0,0,.65),(1.40,.76,.46),.01,r=.02); ends(s,'plank',1.42,.80,1.10,.56); gable(s,1.46,.82,1.10,.56,'turf',.14)
    for y in (-.86,.86): s.box('dark',B,(-.35,y,.60),(.30,.03,.40),.003,r=.01); s.box('wood',B,(-.88,y*1.05,.62),(.26,.025,.42),.004,r=.01); [s.box('plank',B,(-.88,y*1.09,z),(.25,.012,.03),.002,r=.004) for z in (.36,.88)]; windows(s,(.72,),y*1.0,.74,.12,.10,(0,)); s.ell('lit',B,(.10,y*1.06,1.00),(.03,.03,.04),.003)
    r = np.random.default_rng(4)
    for _ in range(90): x, y = r.uniform(-1.5,1.5), r.uniform(-.86,.86); s.ell('turf',B,(x,y,1.70-abs(y)*.70),(.07,.07,r.uniform(.04,.10)),.05)
    return s, (-1.80,-1.12,-.10),(1.80,1.12,1.92), .0150, 4200, 1024, dirt(1.6)
def church():
    s = Sculpt(); s.box('stone',B,(0,0,.08),(1.30,.66,.12),.02,r=.03); s.box('white',B,(-.18,0,.66),(1.02,.58,.52),.006,r=.012); ends(s,'white',1.02,.58,1.18,.74); s.P[-9:] = [ (setattr(q,'c',q.c+V(-.18,0,0)) or q) for q in s.P[-9:] ]; n0 = len(s.P); gable(s,1.02,.58,1.18,.74); [setattr(q,'c',q.c+V(-.18,0,0)) for q in s.P[n0:]]
    s.box('white',B,(.98,0,1.10),(.34,.34,1.0),.006,r=.012); s.box('roof',B,(.98,0,2.12),(.40,.40,.03),.006,r=.01); s.cone('roof',B,(.98,0,2.10),(.98,0,3.20),.36,.012,.01); s.cone('metal',B,(.98,0,3.18),(.98,0,3.46),.012,k=.003); s.cone('metal',B,(.90,0,3.36),(1.06,0,3.36),.012,k=.003)
    for y in (-.58,.58): windows(s,(-.92,-.48,-.04),y,.74,.07,.20,(0,1,2)); s.box('dark',B,(.98,np.sign(y)*.345,1.76),(.12,.012,.16),.003,r=.01); s.box('plank',B,(.98,np.sign(y)*.35,.44),(.15,.02,.30),.003,r=.01); s.ell('lit',B,(.98,np.sign(y)*.385,.88),(.035,.03,.045),.003)
    return s, (-1.44,-.80,-.06),(1.50,.80,3.52), .0155, 4400, 1024, dirt(1.6)
def tower():
    """Home. Coffee is on the second floor."""
    s = Sculpt(); s.box('concrete',B,(0,0,.62),(.52,.52,.62),.01,r=.02); s.box('concrete',B,(1.35,.10,.50),(.92,.60,.50),.01,r=.02); s.box('roof',B,(1.35,.10,1.03),(.98,.66,.035),.006,r=.01); s.cone('concrete',B,(0,0,1.2),(0,0,2.0),.40,.36,.02); s.cyl('white',B,(0,0,2.04),(.74,.74,.05),.01,r=.015); s.cyl('glass',B,(0,0,2.32),(.62,.62,.26),.004,r=.02); [s.cone('white',B,(.63*cos(t),.63*sin(t),2.08),(.66*cos(t),.66*sin(t),2.58),.024,k=.004) for t in np.arange(8)*pi/4+.2]; s.cyl('hull',B,(0,0,2.62),(.76,.76,.06),.01,r=.02); s.cyl('white',B,(0,0,2.72),(.34,.34,.05),.01,r=.02)
    s.cyl('lit',B,(0,0,2.14),(.625,.625,.03),.003,r=.01); s.cone('metal',B,(.1,0,2.7),(.1,0,3.35),.018,.010,.004); s.ell('red',B,(.1,0,3.38),(.045,)*3,.003); s.cone('metal',B,(-.3,.1,2.7),(-.3,.1,3.0),.012,k=.003); s.ell('white',B,(-.3,-.02,3.02),(.17,.04,.17),.004,R=(25,0,20))
    for y in (-.51,.70): s.box('dark',B,(1.55,y,.40),(.42,.02,.36),.003,r=.01); [s.box('metal',B,(1.55,y*1.02,.14+i*.10),(.41,.012,.036),.002,r=.004) for i in range(6)]; s.box('hull',B,(1.35,y*1.01,.93),(.92,.016,.045),.003,r=.004); s.ell('lit',B,(.98,y*1.05,.80),(.035,.03,.045),.003)
    for y in (-.53,.53): windows(s,(-.24,.20),y,.86,.10,.12,(1,)); s.box('plank',B,(0,y,.32),(.12,.015,.28),.003,r=.006)
    def art(name, p, g, c, ao): return c
    return s, (-.86,-.86,-.06),(2.40,.86,3.46), .0165, 5200, 1024, dirt(1.8)
def fuel():
    s = Sculpt(); s.box('black',B,(0,0,.26),(1.0,.26,.05),.01,r=.02); s.box('cream',B,(.76,0,.52),(.27,.30,.27),.03,r=.07); s.box('glass',B,(.95,0,.64),(.10,.25,.11),.006,r=.02); [s.box('glass',B,(.78,y,.64),(.14,.02,.10),.004,r=.02) for y in (-.30,.30)]; s.cyl('hull',B,(-.28,0,.58),(.27,.31,.68),.01,R=(0,90,0),r=.05); [s.cyl('metal',B,(x,0,.58),(.28,.32,.02),.004,R=(0,90,0),r=.01) for x in (-.7,-.28,.14)]
    [s.cyl('black',B,(x,y,.17),(.17,.17,.07),.006,R=(90,0,0),r=.03) for x in (-.70,-.34,.74) for y in (-.26,.26)]; [s.ell('lens',B,(1.04,y,.40),(.02,.045,.045),.003) for y in (-.18,.18)]; s.ell('lit',B,(.72,0,.83),(.05,.05,.045),.003); return s, (-1.08,-.40,-.02),(1.12,.40,.94), .0105, 2600, 512, dirt(.9)
def crate():
    s = Sculpt(); s.box('plank',B,(0,0,.17),(.24,.17,.17),.004,r=.01); [s.box('wood',B,(x,0,.17),(.02,.18,.18),.003,r=.005) for x in (-.18,.18)]; s.box('canvas',B,(.36,.02,.12),(.12,.14,.12),.03,r=.06); s.cyl('hull',B,(-.40,0,.17),(.12,.12,.17),.005,r=.015); [s.torus('hull',B,(-.40,0,z),(.121,.121,1),.010,.003) for z in (.11,.23)]; return s, (-.60,-.24,-.02),(.56,.24,.42), .0080, 900, 512, dirt(.6)
def hay():
    s = Sculpt(); s.cyl('hay',B,(0,0,.27),(.28,.28,.24),.02,R=(90,0,0),r=.06); s.cyl('hay',B,(.62,.06,.27),(.28,.28,.24),.02,R=(90,0,0),r=.06); s.folds = {'hay': lambda p,d: .02*fbm(p,9,3,3)+(.008*noise(p*V(1,4,1),40,7) if d else 0)}; return s, (-.36,-.32,-.04),(.98,.38,.64), .011, 1100, 512, dirt(.6)
def goat():
    """Not on any list. Comes along anyway."""
    s = Sculpt(); s.ell('fur',B,(0,0,.62),(.40,.19,.21),.06); s.cone('fur',B,(.30,0,.70),(.50,0,.98),.12,.09,.07); s.ell('fur',B,(.60,0,1.02),(.17,.085,.095),.04,R=(0,25,0)); s.cone('dkfur',B,(.70,0,.92),(.70,0,.74),.035,.008,.02); [s.cone('horn',B,(.52,y*.05,1.09),(.40,y*.09,1.28),.030,.010,.01) for y in (-1,1)]; [s.cone('fur',B,(.52,y*.07,1.03),(.46,y*.19,1.00),.032,.012,.015) for y in (-1,1)]; [s.ell('eye',B,(.64,y*.075,1.05),(.018,)*3,.002) for y in (-1,1)]
    [(s.cone('fur',B,(x,y,.52),(x+.01,y,.28),.060,.036,.03), s.cone('dkfur',B,(x+.01,y,.28),(x,y,.04),.034,.036,.01)) for x in (-.27,.25) for y in (-.10,.10)]; s.cone('fur',B,(-.38,0,.72),(-.48,0,.84),.045,.02,.03); s.torus('red',B,(.40,0,.85),(.115,.105,1),.014,.004,R=(0,38,0)); s.ell('brass',B,(.50,0,.74),(.035,.035,.045),.005)
    s.folds = {'fur': lambda p,d: .008*noise(p*V(1,1,.4),22,3)+(.004*noise(p*V(1,1,.3),70,5) if d else 0)}
    P2 = dict(fur=('#e6ddc8','#a8937a',.95,0,'flat'), dkfur=('#4a3a2e','#2a201a',.9,0,'flat'), horn=('#6a5c48','#3a3024',.6,0,'flat'), eye=('#0a0806','#0a0806',.1,0,'glass'), red=('#b8301f','#5a1810',.6,0,'flat'), brass=('#d0a04a','#5a4a2a',.3,1,'flat')); return s, (-.62,-.30,-.02),(.86,.30,1.36), .0095, 1900, 512, sea(P2,.5,.0)

# ── people ─────────────────────────────────────────────────────────────────
def person(kind):
    """Read from a long way off: big hands, big shoes, one clear silhouette each."""
    w = dict(farmer=1.12, granny=1.06, mechanic=1.0, crew=1.08)[kind]; J = joints(1.0, w, 1.02); s = Sculpt(); h, sp, c, hd = J['hips'], J['spine'], J['chest'], J['head']; coat = 'coat'
    s.ell('trous','hips',h+V(0,0,0),(.180*w,.145,.140),.05); s.cone(coat,'spine',sp+V(0,0,-.03),sp+V(0,-.005,.14),.170*w,.172*w,.06,sq=(1,.80,1)); s.ell(coat,'chest',c+V(0,0,.04),(.215*w,.150,.165),.06); s.cone('skin','neck',J['neck']-V(0,0,.05),J['neck']+V(0,0,.08),.065,k=.03)
    if kind == 'granny': s.cone('skirt',[('hips',.8),('thighL',.1),('thighR',.1)],h+V(0,0,.10),h+V(0,0,-.40),.165,.285,.04,sq=(1,.86,1)); s.box('apron',[('hips',.9),('spine',.1)],h+V(0,-.215,-.13),(.13,.02,.24),.03,R=(-10,0,0),r=.02)
    else: s.cone(coat,'hips',h+V(0,0,.12),h+V(0,0,-.03),.176*w,.195*w,.04,sq=(1,.80,1)); s.torus('belt','hips',h+V(0,0,.09),(.182*w,.146,1),.017,.004)
    for S in 'LR':
        x = 1 if S == 'L' else -1; sh, el, wr, hn = J['sh'+S], J['el'+S], J['wr'+S], J['hd'+S]; hp, kn, an = J['hp'+S], J['kn'+S], J['an'+S]; d = (hn-wr)/np.linalg.norm(hn-wr)
        s.cone(coat,[('uarm'+S,.75),('chest',.25)],sh+V(-x*.03,0,0),sh*.6+el*.4,.082,.074,.05); s.cone(coat,'uarm'+S,sh*.6+el*.4,el,.074,.066,.03); s.cone(coat,'farm'+S,el,wr,.066,.054,.03); s.ell('skin' if kind != 'crew' else 'glove','hand'+S,wr+d*.065,(.052,.042,.066),.02,R=(0,-x*45,0))
        s.cone('trous','thigh'+S,hp,kn,.110,.086,.05); s.cone('trous','shin'+S,kn,an+V(0,0,.05),.086,.066,.04); s.box('boot','foot'+S,V(an[0],-.045,.052),(.062,.135,.052),.02,r=.035)
    F = hd+V(0,-.005,.135); s.ell('skin','head',F,(.112,.125,.150),.03); s.ell('skin','head',F+V(0,-.125,-.012),(.026,.030,.030),.02); [s.ell('skin','head',F+V(x*.112,.005,-.01),(.020,.026,.036),.01) for x in (-1,1)]; [s.ell('eye','head',F+V(x*.042,-.112,.022),(.016,.012,.017),.002) for x in (-1,1)]
    if kind == 'farmer': s.ell('hair','head',F+V(0,-.095,-.085),(.082,.055,.066),.03); s.ell('hair','head',F+V(0,.03,.0),(.120,.115,.12),.03); s.ell('hat','head',F+V(0,.01,.095),(.135,.145,.075),.02); s.box('hat','head',F+V(0,-.135,.075),(.085,.065,.012),.02,R=(12,0,0),r=.012); [s.cone('belt','chest',c+V(x*.09,-.145,-.10),c+V(x*.085,-.13,.17),.017,k=.004) for x in (-1,1)]
    if kind == 'granny': s.ell('scarf','head',F+V(0,.022,.018),(.136,.135,.158),.02); s.cut(F+V(0,-.15,-.005),(.088,.09,.105),.03); s.ell('skin','head',F+V(0,-.028,-.005),(.092,.105,.115),.02); s.ell('skin','head',F+V(0,-.130,-.015),(.024,.028,.027),.015); [s.ell('eye','head',F+V(x*.038,-.126,.020),(.014,.010,.015),.002) for x in (-1,1)]; s.cone('scarf','chest',c+V(-.12,-.13,.13),c+V(0,-.18,-.02),.035,.02,.03); s.cone('scarf','chest',c+V(.12,-.13,.13),c+V(0,-.18,-.02),.035,.02,.03)
    if kind == 'mechanic': s.ell('hair','head',F+V(0,.028,.040),(.126,.122,.132),.03); s.ell('hair','head',F+V(0,.10,.13),(.062,.062,.058),.03); s.torus('scarf','head',F+V(0,.0,.055),(.122,.128,1),.016,.006); s.box('belt','chest',c+V(.07,-.150,.05),(.045,.015,.04),.006,r=.008)
    if kind == 'crew': s.ell('hat','head',F+V(0,.012,.03),(.148,.158,.158),.02); s.ell('visor','head',F+V(0,-.075,.045),(.118,.095,.062),.006); s.box('vest','chest',c+V(0,0,.02),(.19,.158,.14),.03,r=.05); [s.ell('hat','head',F+V(x*.138,.0,-.02),(.03,.05,.06),.01) for x in (-1,1)]
    s.folds = {k: cloth(.011, 6.4, seed=i+3) for i, k in enumerate(('coat','trous','skirt'))}
    C = dict(farmer=dict(coat='#5a7a94', trous='#4a3c30', hat='#6a5a3c', hair='#c8c0b0'), granny=dict(coat='#8a4a5e', trous='#4a3a34', skirt='#3e4a62', apron='#e2d8c0', scarf='#d8a63a', hair='#c8c0b0'), mechanic=dict(coat='#d07a2c', trous='#d07a2c', hair='#4a2414', scarf='#c03a2c'), crew=dict(coat='#3c4a3a', trous='#3c4a3a', hat='#ece4cc', vest='#e0762a'))[kind]
    q = lambda k, d: C.get(k, d); dk = lambda c_: c_
    pal = dict(coat=(q('coat','#666666'),'#2a2622',.92,0,'canvas'), trous=(q('trous','#444444'),'#241f1c',.92,0,'canvas'), skirt=(q('skirt','#444444'),'#242830',.92,0,'canvas'), apron=(q('apron','#dddddd'),'#a89c84',.9,0,'canvas'), scarf=(q('scarf','#cc9933'),'#8a5a1c',.9,0,'canvas'), belt=('#3a2a1c','#1c140e',.6,0,'canvas'), boot=('#33261c','#1a130e',.7,0,'canvas'), skin=('#e0a582','#c07a5a',.6,0,'flat'), eye=('#120c0a','#120c0a',.1,0,'glass'), hair=(q('hair','#5a4030'),'#3a2a20',.9,0,'flat'), hat=(q('hat','#666655'),'#3a342a',.7,0,'flat'), visor=('#0e1a20','#0e1a20',.06,.3,'glass'), glove=('#2c2a26','#161412',.7,0,'canvas'), vest=(q('vest','#dd7722'),'#8a4414',.8,0,'canvas'))
    return J, s, sea(pal, .6, .0)
def moves(rig, J):
    s2 = lambda t: sin(2*pi*t); c2 = lambda t: cos(2*pi*t); stand = lambda P: (P.feet('L',(.12,.0,.09)), P.feet('R',(-.12,.0,.09)))
    def wave(P, t):                                                          # here! here!
        a = s2(t*2); k = abs(s2(t)); P.torso((0,0,.05*k), hips=(0,0,3*s2(t)), spine=(-3,0,0), chest=(-4,0,5*s2(t)), neck=(-4,0,0), head=(-12,0,0)); P.chain('L','arm',(.55+.25*a,-.1,.9),(.25+.75*a,-.1,.9)); P.chain('R','arm',(-.55+.25*a,-.1,.9),(-.25+.75*a,-.1,.9)); P.feet('L',(.13,.0,.09+.05*k)); P.feet('R',(-.13,.0,.09+.05*k))
    def idle(P, t):                                                          # cold, and looking up
        k = s2(t); P.torso((0,0,-.012+.008*k), hips=(2,0,0), spine=(4+k,0,0), chest=(5,0,0), neck=(-4,0,0), head=(-10,0,16*s2(t))); P.chain('L','arm',(.35,-.35,-1),(-.75,-.75,.10)); P.chain('R','arm',(-.35,-.35,-1),(.75,-.75,.25)); stand(P)
    def run(P, t):                                                           # bent double under the blades, one hand on the hat
        a = s2(t); b = c2(t); P.torso((0,0,-.10+.03*abs(a)), hips=(22,0,8*a), spine=(10,0,-4*a), chest=(10,0,-8*a), neck=(-14,0,0), head=(-14,0,0)); P.chain('R','arm',(-.8,-.35,.55),(.55,-.25,.75)); P.chain('L','arm',(.30,.7*a,-1),(.05,-.9,-.2+.5*a))
        P.chain('L','leg',(.05,-.95*a-.1,-1),(.0,.55+.75*b*(b > 0)+.1,-1),(0,-1,-.3)); P.chain('R','leg',(-.05,.95*a-.1,-1),(.0,.55+.75*-b*(b < 0)+.1,-1),(0,-1,-.3))
    def sit(P, t):                                                           # feet out of the door
        k = s2(t); P.torso((0,0,-.40), hips=(-4,0,0), spine=(8+k,0,0), chest=(8+k,0,0), neck=(0,0,0), head=(6,0,9*k)); P.chain('L','arm',(.35,-.35,-1),(-.10,-1,-.15)); P.chain('R','arm',(-.35,-.35,-1),(.10,-1,-.15)); P.chain('L','leg',(.16,-1,-.10),(.02,-.12-.10*k,-1),(0,-1,-.2)); P.chain('R','leg',(-.16,-1,-.10),(-.02,-.12+.10*k,-1),(0,-1,-.2))
    def cheer(P, t):
        k = abs(s2(t)); P.torso((0,0,.16*k-.03), hips=(0,0,0), spine=(-4,0,0), chest=(-6,0,0), neck=(-4,0,0), head=(-14,0,0)); P.chain('L','arm',(.45,-.1,.5+.6*k),(.15,-.1,1)); P.chain('R','arm',(-.45,-.1,.5+.6*k),(-.15,-.1,1)); P.feet('L',(.13,0,.09+.14*k)); P.feet('R',(-.13,0,.09+.14*k))
    def duck(P, t):                                                          # down, hands over the head
        k = s2(t*2)*.5; P.torso((0,.06,-.46), hips=(38,0,0), spine=(20,0,0), chest=(16+k,0,0), neck=(12,0,0), head=(14,0,0)); P.chain('L','arm',(.75,-.6,.35),(-.65,.05,.75)); P.chain('R','arm',(-.75,-.6,.35),(.65,.05,.75)); P.feet('L',(.15,-.10,.09)); P.feet('R',(-.15,.12,.09))
    def stand_(P, t):                                                        # home, with something warm in both hands
        k = s2(t); P.torso((0,0,.006*k), hips=(0,0,0), spine=(2,0,0), chest=(2+k,0,0), neck=(2,0,0), head=(3+3*k,0,8*s2(t))); P.chain('L','arm',(.30,-.20,-1),(-.42,-.85,.30)); P.chain('R','arm',(-.30,-.20,-1),(.42,-.85,.30)); stand(P)
    for n, fn, dur, k in (('wave',wave,1.1,16),('idle',idle,3.4,10),('run',run,.52,10),('sit',sit,2.8,8),('cheer',cheer,.9,10),('duck',duck,.8,6),('stand',stand_,3.6,8)): action(rig, J, n, fn, dur, k, True)
def shrink(ob, tris):
    for _ in range(6):
        was = len(ob.data.polygons)
        if was <= tris*3: break
        m = ob.modifiers.new('e','DECIMATE'); m.ratio = max(.12, tris*1.5/was); activate(ob); bpy.ops.object.modifier_apply(modifier='e')
        if len(ob.data.polygons) > was*.97: break
PEOPLE = ('farmer','granny','mechanic','crew')
PROPS = dict(heli=heli, rotor=rotor, tail=tail, tankb=tankb, tankt=tankt, barrel=barrel, jet=jet, farm=farm, barn=barn, church=church, tower=tower, fuel=fuel, crate=crate, hay=hay, goat=goat)
if __name__ == '__main__':
    for n in sys.argv[1:] or [*PROPS, *PEOPLE]:
        t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30
        if n in PEOPLE:
            J, s, paint = person(n); pts = np.array(list(J.values())); v, t = mesh_from(s, pts.min(0)-V(.22,.32,.06), pts.max(0)+V(.22,.30,.16), .0085); ob = bl_mesh(n, v, t); shrink(ob, 3000); reduce_unwrap(ob, 3000, face=(J['head']+V(0,0,.13), .22, 1.6)); em = bake(s, ob, 512, paint, f'{OUT}/{n}'); ob.data.materials.append(material(n, f'{OUT}/{n}', em, 2.)); rig = build_rig(n+'_rig', J); skin(ob, rig, s); moves(rig, J)
        else:
            s, lo, hi, vox, tris, N, paint = PROPS[n](); v, t = mesh_from(s, np.array(lo,float)-vox*V(.371,.283,.417), np.array(hi,float), vox); ob = bl_mesh(n, v, t); shrink(ob, tris); reduce_unwrap(ob, tris, margin=.003); em = bake(s, ob, N, paint, f'{OUT}/{n}'); ob.data.materials.append(material(n, f'{OUT}/{n}', em, 2.0))
        export(f'{OUT}/{n}.glb'); print('DONE', n, len(ob.data.polygons), 'tris', os.path.getsize(f'{OUT}/{n}.glb')//1024, 'KB', round(time.time()-t0), 's', flush=True)
