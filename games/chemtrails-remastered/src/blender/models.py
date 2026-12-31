"""Models for Chemtrails Remastered: a very normal town. People and sheep at 1 unit = 1 m, the plane at 1 unit = 1.3 m, houses at 1 unit = 2.4 m. People face -y, everything else +x or -y.
Uses the sculpting kit of Flock Remastered and the paint of Kraken Remastered. CHEM_WORK=<scratch> python3 models.py [names]"""
import os, sys, time, importlib.util, numpy as np, bpy
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ['KRAKEN_WORK'] = os.environ.get('CHEM_WORK', '/home/claude/w/ct')
_s = importlib.util.spec_from_file_location('kraken_models', os.path.join(HERE, '..', '..', '..', 'kraken-remastered', 'src', 'blender', 'models.py')); K = importlib.util.module_from_spec(_s); sys.modules['kraken_models'] = K; _s.loader.exec_module(K)
from kraken_models import *
B = 'x'; f_ = 'flat'
PAL = dict(white=('#f4f1e6','#d8d2c0',.42,0,f_), cream=('#f3e3bd','#cdb98c',.6,0,f_), mint=('#7fcdb4','#4f9a84',.45,0,f_), pink=('#f29aa6','#c96a78',.5,0,f_), red=('#dc4a3a','#8e2a1e',.42,0,f_), sky=('#8cc4e6','#5a92b8',.45,0,f_), yellow=('#f6c84c','#b88a22',.5,0,f_), tint=('#f2f0ea','#cfcabd',.7,0,f_), brick=('#c9745a','#9a5440',.85,0,f_), roof=('#5c6272','#3e4250',.8,0,f_), wood=('#a9794e','#6f4c2e',.8,0,'wood'), grass=('#7fb24a','#5a8a34',.95,0,f_), stone=('#c9c4b6','#9c978a',.85,0,f_),
    glass=('#24404e','#182c38',.08,.3,'glass'), dark=('#22262a','#141618',.6,0,f_), chrome=('#c8d2d8','#8a969e',.22,.9,f_), brass=('#d6a94c','#8a6a2a',.3,.8,f_), rubber=('#24262a','#141518',.8,0,f_), lit=('#ffdf9a','#ffdf9a',.3,0,'glow'), redl=('#ff2a16','#ff2a16',.3,0,'glow'), foil=('#dfe6ea','#9aa6ae',.18,.95,f_), leather=('#8a5230','#5a3018',.5,0,f_), skin=('#f2b48e','#d88a66',.55,0,f_), hair=('#5a3a24','#3a2414',.8,0,f_), eye=('#fbfaf4','#e8e4d8',.15,0,f_), pupil=('#1a1412','#1a1412',.1,0,'glass'), mouth=('#7a2420','#4a1410',.5,0,f_), wool=('#f6f0e2','#d6c8a8',.95,0,f_), face=('#e9d2b0','#c8a880',.7,0,f_), hoof=('#4a3a30','#2e2420',.6,0,f_), grey=('#7b8794','#555f6a',.6,0,f_))
def tidy(q=1.0, art=None, pal=None):
    """Everything here was washed this morning."""
    return sea(pal or PAL, q, .0, art)
def plane():
    """She is only carrying water. It says so on the side."""
    s = Sculpt(); s.ell('white',B,(.10,0,0),(2.35,.66,.66),.05); s.cone('white',B,(-.9,0,.06),(-2.55,0,.34),.52,.10,.20); s.ell('white',B,(1.6,0,-.04),(.92,.60,.58),.12)
    s.ell('dark',B,(2.44,0,-.08),(.12,.16,.15),.01); 
    for y in (-1,1):
        s.ell('glass',B,(1.86,y*.25,.30),(.30,.20,.17),.006,R=(0,18,y*18)); [s.ell('glass',B,(1.05-.30*i,y*.605,.16),(.075,.05,.095),.004) for i in range(8)]
        for i in range(6): f = i/5; s.box('white' if i < 5 else 'mint',B,(.10-.62*f,y*(.55+1.55*f),-.22+.16*f),(.52-.24*f,.19,.065-.03*f),.03,r=.03)
        for i in range(4): f = i/3; s.box('white',B,(-2.18-.24*f,y*(.14+.62*f),.42+.04*f),(.30-.12*f,.13,.034),.02,r=.02)
        s.cyl('mint',B,(.30,y*1.18,-.40),(.235,.235,.44),.02,R=(0,90,0),r=.09); s.cyl('chrome',B,(.72,y*1.18,-.40),(.225,.225,.045),.006,R=(0,90,0),r=.02); s.cyl('dark',B,(.76,y*1.18,-.40),(.165,.165,.03),.004,R=(0,90,0),r=.01); s.ell('chrome',B,(.78,y*1.18,-.40),(.09,.06,.06),.004); s.cone('dark',B,(-.12,y*1.18,-.40),(-.24,y*1.18,-.40),.16,.10,.01)
        s.cone('brass',B,(-.55,y*.55,-.42),(-.55,y*1.95,-.20),.040,k=.01); [(s.cone('brass',B,(-.55,y*w,-.44+.13*(w-.5)),(-.74,y*w,-.62+.13*(w-.5)),.05,.085,.006), s.cut((-.77,y*w,-.65+.13*(w-.5)),(.05,.05,.05),.004)) for w in (.75,1.2,1.65)]
    for i in range(6): f = i/5; s.box('mint',B,(-2.05-.52*f,0,.45+.92*f),(.46-.24*f,.055-.02*f,.13),.03,r=.02)
    s.cyl('brass',B,(-.1,0,-.62),(.24,.24,.62),.02,R=(0,90,0),r=.12); s.ell('redl',B,(.1,0,.69),(.07,.07,.05),.004)
    def art(name, p, g, c, ao):
        if name == 'white': z = p[:,2]; b = (z < -.10+.12*np.clip(-p[:,0]-.6,0,3))&(z > -.20+.12*np.clip(-p[:,0]-.6,0,3))&(np.abs(p[:,1]) < .8); c[b] = H('#7fcdb4'); c[(z < -.24)&(np.abs(p[:,1]) < .62)&(p[:,0] > -.9)] = H('#e9e2cd')
        return c
    return s, (-2.95,-2.35,-.86),(2.70,2.35,1.62), .0175, 9500, 1024, tidy(1.2, art)
def fan():
    s = Sculpt(); [s.box('chrome',B,(0,.085*cos(a),.085*sin(a)),(.008,.075,.022),.003,R=(np.degrees(a),0,0),r=.004) for a in np.arange(5)*2*pi/5]; return s, (-.05,-.18,-.18),(.05,.18,.18), .006, 200, 128, tidy(.5)
def sheep():
    """Content."""
    s = Sculpt(); r = np.random.default_rng(3); s.ell('wool',B,(-.02,0,.62),(.46,.31,.31),.08)
    for i in range(74): u = r.normal(size=3); u /= np.linalg.norm(u); s.ell('wool',B,V(-.02,0,.62)+u*V(.43,.29,.29),(.105,.105,.105),.035)
    s.ell('wool',B,(-.50,0,.72),(.10,.09,.09),.03); s.cone('face',B,(.34,0,.74),(.54,0,.92),.13,.12,.05); s.ell('face',B,(.62,0,.96),(.185,.135,.150),.04,R=(0,22,0)); s.ell('face',B,(.75,0,.89),(.105,.105,.085),.05); [s.ell('wool',B,(.50+.03*i,y,1.09-.012*i),(.085,.08,.07),.03) for i in (-1,0,1,2) for y in (-.05,.05)]
    for y in (-1,1): s.ell('face',B,(.52,y*.21,.98),(.055,.115,.035),.015,R=(y*-24,0,0)); s.ell('eye',B,(.70,y*.088,1.025),(.054,.050,.060),.002); s.ell('pupil',B,(.742,y*(.100+.014*y),1.018+.010*y),(.018,.022,.024),.002); s.ell('mouth',B,(.838,y*.032,.912),(.012,.012,.009),.002)
    s.cone('mouth',B,(.835,-.045,.865),(.835,.045,.865),.009,k=.004)
    s.folds = {'wool': lambda p,d: .012*fbm(p,9,3,3)+(.007*noise(p,34,7) if d else 0)}
    return s, (-.72,-.46,.18),(.96,.46,1.24), .0095, 3400, 512, tidy(.6)
def leg():
    s = Sculpt(); s.cone('face',B,(0,0,0),(0,0,-.26),.050,.040,.01); s.cyl('hoof',B,(.008,0,-.31),(.052,.048,.05),.01,r=.015); return s, (-.08,-.08,-.40),(.10,.08,.08), .007, 160, 128, tidy(.4)
# hats and things: the origin is the crown of the head
def bowler(): s = Sculpt(); s.ell('dark',B,(0,0,.00),(.170,.180,.150),.02); s.cut((0,0,-.13),(.3,.3,.13),.004,kind='box'); s.cyl('dark',B,(0,0,.004),(.245,.255,.014),.02,r=.012); s.cyl('red',B,(0,0,.032),(.174,.184,.018),.003,r=.006); return s, (-.28,-.28,-.03),(.28,.28,.18), .0075, 460, 256, tidy(.4)
def ladyhat(): s = Sculpt(); s.cyl('pink',B,(0,0,.045),(.150,.150,.06),.01,r=.02); s.cyl('white',B,(0,0,.0),(.156,.156,.015),.004,r=.006); [s.ell('yellow',B,V(.10,-.11,.07)+.04*V(cos(a),0,sin(a)),(.026,.018,.026),.006) for a in np.arange(5)*2*pi/5]; s.ell('red',B,(.10,-.128,.07),(.018,.012,.018),.002); return s, (-.18,-.18,-.03),(.18,.18,.14), .006, 420, 256, tidy(.4)
def band(): s = Sculpt(); s.torus('yellow',B,(0,0,-.045),(.176,.182,1),.030,.004); return s, (-.24,-.24,-.10),(.24,.24,.02), .0075, 260, 128, tidy(.4)
def bonnet(): s = Sculpt(); s.ell('sky',B,(0,.03,-.05),(.195,.185,.165),.02); s.cut((0,-.16,-.13),(.17,.12,.12),.02); s.cut((0,0,-.24),(.3,.3,.10),.01,kind='box'); [s.ell('white',B,(.13*cos(a),.03+.13*sin(a),.045),(.022,.022,.012),.004) for a in np.arange(6)*pi/3]; s.ell('white',B,(0,.03,.112),(.03,.03,.014),.004); return s, (-.22,-.22,-.16),(.22,.24,.15), .0070, 460, 256, tidy(.4)
def beanie(): s = Sculpt(); s.ell('red',B,(0,.01,-.03),(.186,.188,.175),.02); s.cut((0,0,-.18),(.3,.3,.13),.01,kind='box'); s.torus('white',B,(0,.01,-.045),(.180,.184,1),.028,.006); s.ell('white',B,(0,.01,.165),(.055,.055,.055),.02); s.folds = {'red': lambda p,d: .004*np.sin(np.arctan2(p[:,1],p[:,0])*22)}; return s, (-.24,-.24,-.10),(.24,.24,.24), .0070, 460, 256, tidy(.4)
def foil():
    """Shiny side out. He looked it up."""
    s = Sculpt(); s.ell('foil',B,(0,.01,-.03),(.200,.200,.170),.03); s.cone('foil',B,(0,0,.08),(.03,.0,.34),.120,.022,.06); s.cut((0,0,-.20),(.3,.3,.13),.01,kind='box'); s.torus('foil',B,(0,.01,-.06),(.205,.205,1),.030,.02); s.cone('foil',B,(.17,0,.02),(.24,0,.25),.026,.022,.010); s.ell('foil',B,(.245,0,.28),(.042,)*3,.010); s.folds = {'foil': lambda p,d: .020*(ridge(p,11,3)-.4)+.010*(ridge(p,25,5)-.4)}; return s, (-.29,-.29,-.12),(.32,.29,.40), .0068, 900, 256, tidy(.4)
def case(): s = Sculpt(); s.box('leather',B,(0,0,-.20),(.20,.055,.135),.01,r=.025); s.torus('leather',B,(0,0,-.055),(.055,.045,1),.014,.004,R=(90,0,0)); [s.box('brass',B,(x,-.058,-.11),(.022,.008,.018),.002,r=.004) for x in (-.11,.11)]; return s, (-.24,-.09,-.36),(.24,.09,.03), .007, 380, 256, tidy(.4)
def mega(): s = Sculpt(); s.cone('white',B,(0,.05,0),(0,-.26,0),.045,.135,.01); s.cut((0,-.40,0),(.115,.12,.115),.004); s.cyl('red',B,(0,-.285,0),(.150,.150,.022),.006,R=(90,0,0),r=.01); s.cyl('red',B,(0,.07,0),(.050,.050,.03),.006,R=(90,0,0),r=.01); s.box('dark',B,(0,.0,-.09),(.018,.022,.06),.006,r=.01); s.cut((0,-.34,0),(.13,.05,.13),.004); return s, (-.18,-.34,-.18),(.18,.13,.18), .0068, 520, 256, tidy(.4)
def bag(): s = Sculpt(); s.ell('red',B,(0,0,-.22),(.135,.055,.105),.02); s.torus('red',B,(0,0,-.10),(.075,.095,1),.011,.004,R=(90,0,0)); s.ell('brass',B,(0,-.05,-.15),(.02,.012,.02),.002); return s, (-.17,-.09,-.35),(.17,.09,.03), .007, 340, 256, tidy(.4)
# ── town ───────────────────────────────────────────────────────────────────
def win(s, x, y, z, w, h, m='white', lit=False): s.box(m,B,(x,y,z),(w+.028,.022,h+.028),.003,r=.006); s.box('lit' if lit else 'glass',B,(x,y-.010,z),(w,.022,h),.002,r=.004); s.box(m,B,(x,y-.022,z),(.010,.014,h),.001,r=.003); s.box(m,B,(x,y-.022,z),(w,.014,.010),.001,r=.003)
def awning(s, x, y, z, w, d, m='red', n=8):
    for i in range(n): xx = x-w+2*w*(i+.5)/n; s.box(m if i%2 == 0 else 'white',B,(xx,y-d/2,z-.05),(w/n+.002,d/2,.020),.002,R=(24,0,0),r=.006); s.ell(m if i%2 == 0 else 'white',B,(xx,y-d*.96,z-.155),(w/n,.016,.045),.002)
def shop():
    s = Sculpt(); s.box('stone',B,(0,0,.05),(1.42,.72,.07),.01,r=.02); s.box('tint',B,(0,0,.98),(1.38,.66,.92),.008,r=.02); s.box('white',B,(0,0,1.92),(1.46,.74,.055),.01,r=.02); s.box('tint',B,(0,-.60,2.10),(1.0,.05,.16),.01,r=.03); s.box('white',B,(0,-.60,2.27),(1.05,.07,.028),.006,r=.01); y = -.665
    for x in (-.80,.02): s.box('white',B,(x,y,.62),(.37,.03,.42),.004,r=.01); s.box('glass',B,(x,y-.014,.62),(.335,.03,.385),.002,r=.006)
    s.box('red',B,(.86,y,.54),(.25,.03,.46),.004,r=.01); s.box('glass',B,(.86,y-.016,.70),(.17,.03,.23),.002,r=.006); s.ell('brass',B,(1.03,y-.05,.50),(.025,)*3,.002); awning(s,0,y,1.30,1.30,.50); [win(s,x,y,1.62,.17,.18) for x in (-.88,-.29,.29,.88)]
    s.box('chrome',B,(.6,.15,2.06),(.20,.20,.12),.01,r=.02); s.cyl('stone',B,(-.7,.2,2.1),(.09,.09,.18),.01,r=.01); return s, (-1.56,-1.24,-.06),(1.56,.80,2.40), .0165, 4600, 1024, tidy(1.6)
def bank():
    s = Sculpt(); [s.box('stone',B,(0,-.10-.10*(2-i),.05+.09*i),(1.50,.86,.05),.004,r=.01) for i in range(3)]; s.box('cream',B,(0,.05,1.12),(1.40,.62,.92),.006,r=.02); [s.cyl('white',B,(x,-.78,1.06),(.115,.115,.78),.01,r=.02) for x in (-1.18,-.60,.60,1.18)]; [s.box('white',B,(x,-.78,z),(.17,.17,.045),.01,r=.012) for x in (-1.18,-.60,.60,1.18) for z in (.32,1.82)]
    s.box('white',B,(0,-.38,1.98),(1.50,.60,.12),.006,r=.02); [s.box('white',B,(0,-.38,2.10+.42*(i+.5)/8),(1.50*(1-i/8),.58,.030),.004,r=.006) for i in range(8)]; s.cyl('brass',B,(0,-.97,2.24),(.12,.12,.025),.004,R=(90,0,0),r=.01); s.box('wood',B,(0,-.58,.76),(.27,.03,.50),.004,r=.01); s.box('dark',B,(0,-.60,.76),(.008,.03,.48),.001); [win(s,x,-.58,.98,.16,.30) for x in (-.89,.89)]
    return s, (-1.64,-1.24,-.06),(1.64,.74,2.62), .0165, 4600, 1024, tidy(1.6)
def diner():
    s = Sculpt(); s.box('chrome',B,(0,0,.18),(1.60,.62,.18),.02,r=.08); s.box('tint',B,(0,0,.66),(1.60,.62,.42),.02,r=.16); s.box('red',B,(0,0,.44),(1.63,.65,.035),.004,r=.03); s.box('red',B,(0,0,1.10),(1.63,.65,.035),.004,r=.03); s.box('chrome',B,(0,0,1.22),(1.62,.64,.12),.03,r=.11); s.box('white',B,(0,0,1.36),(1.40,.46,.08),.03,r=.07)
    [win(s,x,-.625,.80,.20,.20,'chrome',True) for x in (-1.22,-.74,.74,1.22)]; s.box('red',B,(0,-.64,.60),(.26,.03,.50),.004,r=.01); s.box('lit',B,(0,-.665,.78),(.18,.02,.24),.002,r=.006); s.box('stone',B,(0,-.80,.05),(.40,.20,.05),.01,r=.02); [s.cyl('chrome',B,(x,-.1,1.62),(.03,.03,.24),.004,r=.006) for x in (-.62,.62)]; s.box('red',B,(0,-.1,1.96),(.98,.06,.20),.01,r=.05); [s.ell('lit',B,(-.90+.2*i,-.165,z),(.026,.018,.026),.002) for i in range(10) for z in (1.80,2.12)]
    return s, (-1.74,-1.04,-.04),(1.74,.74,2.22), .0170, 4600, 1024, tidy(1.6)
def home():
    s = Sculpt(); s.box('stone',B,(0,0,.06),(1.26,.80,.08),.01,r=.02); [s.box('tint',B,(0,0,.17+.125*i),(1.20,.74,.066),.004,R=(0,0,0),r=.012) for i in range(8)]; s.box('tint',B,(0,0,.64),(1.17,.71,.5),.004,r=.01)
    for i in range(9): f = (i+.5)/9; s.box('tint',B,(0,0,1.14+.72*f),(1.18*(1-f),.72,.045),.004,r=.008)
    for x in (-1,1): a = np.degrees(np.arctan2(.72,1.2)); s.box('roof',B,(x*.665,0,1.52),(.80,.86,.035),.01,R=(0,x*a,0),r=.012)
    y = -.745; s.box('red',B,(0,y,.52),(.17,.03,.36),.004,r=.01); s.ell('brass',B,(.12,y-.04,.50),(.02,)*3,.002); [win(s,x,y,.68,.19,.20) for x in (-.72,.72)]; [s.box('mint',B,(x+d,y-.01,.68),(.055,.022,.23),.003,r=.006) for x in (-.72,.72) for d in (-.29,.29)]; win(s,0,y,1.36,.15,.15); s.box('white',B,(0,y-.20,.98),(.36,.24,.03),.006,r=.01); [s.cone('white',B,(x,y-.38,.08),(x,y-.38,.97),.026,k=.006) for x in (-.30,.30)]; s.box('stone',B,(0,y-.22,.07),(.38,.26,.06),.01,r=.01)
    [s.ell('grass',B,(x,y-.13,.20),(.24,.13,.16),.06) for x in (-.86,-.56,.56,.86)]; [s.ell('pink',B,(x,y-.25,.24+.05*(i%2)),(.03,.02,.03),.004) for i, x in enumerate(np.arange(-1.0,1.05,.10)) if abs(x) > .42]; s.box('brick',B,(.62,.25,1.95),(.12,.12,.30),.006,r=.012); return s, (-1.54,-1.18,-.05),(1.54,.94,2.32), .0165, 4600, 1024, tidy(1.6)
def tank():
    """The water tower. Do not ask."""
    s = Sculpt(); [s.cone('white',B,(.62*cos(a),.62*sin(a),0),(.40*cos(a),.40*sin(a),2.6),.045,k=.01) for a in np.arange(4)*pi/2+pi/4]; [s.torus('white',B,(0,0,z),(r_,r_,1),.018,.006) for z, r_ in ((.9,.55),(1.8,.47))]; s.cone('white',B,(0,0,.1),(0,0,2.7),.07,k=.01); s.cyl('mint',B,(0,0,3.12),(.92,.92,.50),.02,r=.12); s.cone('white',B,(0,0,3.60),(0,0,4.10),.90,.05,.02); s.cone('mint',B,(0,0,2.68),(0,0,2.42),.72,.22,.05); s.torus('white',B,(0,0,2.70),(.98,.98,1),.030,.006); s.ell('redl',B,(0,0,4.18),(.05,)*3,.003); return s, (-1.12,-1.12,-.02),(1.12,1.12,4.30), .021, 2400, 512, tidy(1.4)
def car():
    s = Sculpt(); s.box('tint',B,(0,0,.44),(1.55,.56,.20),.06,r=.15); s.ell('tint',B,(1.0,0,.52),(.72,.50,.20),.06); s.box('tint',B,(-.18,0,.76),(.62,.46,.20),.08,r=.14); s.box('white',B,(-.18,0,.95),(.54,.42,.03),.02,r=.03); [s.box('glass',B,(x,y*.455,.77),(.24,.03,.13),.004,r=.04) for x in (-.44,.10) for y in (-1,1)]; s.box('glass',B,(.47,0,.76),(.05,.38,.13),.01,R=(0,-24,0),r=.03); s.box('glass',B,(-.82,0,.76),(.04,.38,.13),.01,R=(0,20,0),r=.03)
    for y in (-1,1): s.cone('tint',B,(-.9,y*.46,.60),(-1.62,y*.50,.76),.09,.045,.05); s.ell('redl',B,(-1.64,y*.50,.70),(.045,.045,.07),.004); s.ell('lit',B,(1.62,y*.36,.52),(.05,.09,.09),.004); s.torus('chrome',B,(1.62,y*.36,.52),(.095,.095,1),.016,.004,R=(0,90,0)); s.box('chrome',B,(0,y*.565,.44),(1.35,.014,.018),.002,r=.006); [(s.cyl('rubber',B,(x,y*.50,.24),(.24,.24,.10),.01,R=(90,0,0),r=.04), s.cyl('white',B,(x,y*.585,.24),(.16,.16,.02),.003,R=(90,0,0),r=.006), s.cyl('chrome',B,(x,y*.60,.24),(.09,.09,.022),.003,R=(90,0,0),r=.01)) for x in (-1.0,1.0)]
    [s.cone('chrome',B,(x,-.56,.30),(x,.56,.30),.055,k=.01) for x in (-1.66,1.70)]; s.box('chrome',B,(1.68,0,.44),(.03,.24,.06),.006,r=.015); return s, (-1.86,-.74,-.03),(1.88,.74,1.06), .0140, 3800, 512, tidy(1.0)
def lamp(): s = Sculpt(); s.cyl('mint',B,(0,0,.08),(.11,.11,.08),.02,r=.02); s.cone('mint',B,(0,0,.1),(0,0,2.5),.045,.032,.02); s.torus('mint',B,(0,0,1.75),(.05,.05,1),.02,.01); s.cone('mint',B,(0,0,2.45),(0,0,2.58),.05,.12,.02); s.ell('lit',B,(0,0,2.76),(.17,.17,.19),.004); s.cone('mint',B,(0,0,2.93),(0,0,3.04),.13,.02,.02); s.cone('white',B,(-.35,0,2.16),(.35,0,2.16),.018,k=.01); return s, (-.42,-.22,-.02),(.42,.22,3.10), .0125, 700, 256, tidy(.8)
def hydrant(): s = Sculpt(); s.cyl('red',B,(0,0,.04),(.15,.15,.04),.01,r=.01); s.cyl('red',B,(0,0,.30),(.105,.105,.26),.01,r=.02); s.ell('red',B,(0,0,.57),(.125,.125,.09),.02); s.cyl('yellow',B,(0,0,.67),(.03,.03,.03),.006,r=.006); [s.cyl('yellow',B,(x,0,.40),(.055,.055,.05),.01,R=(0,90,0),r=.01) for x in (-.13,.13)]; s.cyl('yellow',B,(0,-.13,.36),(.065,.065,.04),.01,R=(90,0,0),r=.01); return s, (-.20,-.20,-.02),(.20,.18,.73), .0075, 700, 256, tidy(.5)
def bench(): s = Sculpt(); [s.box('wood',B,(0,-.05-.11*i,.44),(.80,.045,.022),.003,r=.01) for i in range(3)]; [s.box('wood',B,(0,.10,.62+.13*i),(.80,.022,.05),.003,R=(-10,0,0),r=.01) for i in range(2)]; [(s.cone('mint',B,(x,-.26,0),(x,-.26,.42),.026,k=.01), s.cone('mint',B,(x,.08,0),(x,.13,.80),.026,k=.01), s.cone('mint',B,(x,-.28,.41),(x,.09,.41),.024,k=.01)) for x in (-.66,.66)]; return s, (-.86,-.34,-.02),(.86,.22,.88), .0105, 800, 256, tidy(.6)
def pigeon():
    """Recharging."""
    s = Sculpt(); s.ell('grey',B,(0,0,.13),(.15,.085,.085),.02,R=(0,-14,0)); s.cone('grey',B,(-.10,0,.12),(-.26,0,.09),.055,.022,.03,sq=(1,1.4,.6)); s.ell('mint',B,(.10,0,.19),(.06,.055,.075),.03); s.ell('grey',B,(.135,0,.275),(.058,.052,.055),.02); s.cone('yellow',B,(.185,0,.268),(.225,0,.258),.014,.004,.004); s.ell('redl',B,(.158,-.044,.285),(.017,.010,.017),.001); s.ell('pupil',B,(.158,.044,.285),(.015,.010,.015),.001); [s.cone('pink',B,(0,y,.07),(.01,y,.0),.010,k=.002) for y in (-.03,.03)]; s.cone('dark',B,(.11,0,.32),(.09,0,.40),.005,k=.001); return s, (-.30,-.12,-.02),(.25,.12,.42), .0055, 700, 256, tidy(.3)

# ── the public ─────────────────────────────────────────────────────────────
WHO = dict(suit=dict(top='#5d6c84', bot='#465268', hair='#4a3020', w=1.04), lady=dict(top='#ef8fa2', bot='#ef8fa2', hair='#c98a3a', w=.92), jogger=dict(top='#3fb0a0', bot='#2f5f8a', hair='#2a1c16', w=.98), granny=dict(top='#a98ac8', bot='#6d7f9c', hair='#dcd8d2', w=1.02), talk=dict(top='#d8402f', bot='#3c4252', hair='#8a4420', w=1.10), foil=dict(top='#e6e2d6', bot='#8fb4d8', hair='#7a6a58', w=1.12))
def person(kind):
    """Big heads, so that you can see what they are thinking. Mostly nothing."""
    C = WHO[kind]; w = C['w']; J = joints(1.0, w, 1.0); s = Sculpt(); h, sp, c, hd = J['hips'], J['spine'], J['chest'], J['head']; woman = kind in ('lady','granny'); belly = .03 if kind in ('foil','talk') else 0
    s.ell('bot','hips',h,(.170*w,.140,.135),.05); s.cone('top','spine',sp+V(0,-belly,-.05),sp+V(0,-.005,.14),.158*w+belly,.165*w,.06,sq=(1,.84,1)); s.ell('top','chest',c+V(0,0,.04),(.205*w,.148,.165),.06); s.cone('skin','neck',J['neck']-V(0,0,.05),J['neck']+V(0,0,.10),.062,k=.03)
    if woman: s.cone('skirt',[('hips',.7),('thighL',.15),('thighR',.15)],h+V(0,0,.12),h+V(0,0,-.36),.150,.315 if kind == 'lady' else .24,.03,sq=(1,.88,1)); s.torus('belt','spine',sp+V(0,0,-.02),(.160*w,.136,1),.020,.006)
    elif kind == 'foil': s.cone('top',[('hips',.7),('thighL',.15),('thighR',.15)],h+V(0,0,.12),h+V(0,0,-.34),.19,.235,.03,sq=(1,.84,1)); s.torus('belt','spine',sp+V(0,-.02,-.03),(.196*w,.170,1),.018,.006); [s.cone('belt','hips',h+V(x*.03,-.19,.08),h+V(x*.07,-.215,-.12),.014,k=.004) for x in (-1,1)]
    else: s.cyl('top',[('hips',.8),('spine',.2)],h+V(0,-belly*.4,.075),(.186*w+belly*.8,.158+belly,.105),.03,r=.025)
    if kind == 'suit': [s.box('shirt','chest',c+V(0,-.142,.06),(.045,.018,.10),.01,r=.01), s.cone('tie','chest',c+V(0,-.165,.13),c+V(0,-.172,-.10),.017,.028,.004)]
    if kind == 'jogger': [s.cone('shirt',[('uarm'+S,.6),('chest',.4)],J['sh'+S]+V(0,-.05,.055),J['el'+S]+V(0,-.06,.02),.014,k=.004) for S in 'LR']
    if kind == 'talk': s.cone('shirt','chest',c+V(0,-.150,.14),c+V(0,-.155,-.16),.013,k=.004); s.torus('top','neck',J['neck']+V(0,.02,.0),(.105,.095,1),.040,.02)
    for S in 'LR':
        x = 1 if S == 'L' else -1; sh, el, wr, hn = J['sh'+S], J['el'+S], J['wr'+S], J['hd'+S]; hp, kn, an = J['hp'+S], J['kn'+S], J['an'+S]; d = (hn-wr)/np.linalg.norm(hn-wr); bare = kind == 'lady'
        s.cone('top',[('uarm'+S,.75),('chest',.25)],sh+V(-x*.03,0,0),sh*.6+el*.4,.078,.072,.05); s.cone('skin' if bare else 'top','uarm'+S,sh*.6+el*.4,el,.050 if bare else .072,.047 if bare else .064,.03); s.cone('skin' if bare else 'top','farm'+S,el,wr,.047 if bare else .064,.040 if bare else .056,.03); s.ell('skin','hand'+S,wr+d*.07,(.056,.046,.070),.02,R=(0,-x*45,0)); s.cone('skin','hand'+S,wr+d*.05+V(0,-.03,0),wr+d*.09+V(-x*.02,-.066,0),.020,.017,.012)
        leg_ = 'skin' if woman or kind == 'foil' else 'bot'; q = .75 if leg_ == 'skin' else 1; s.cone(leg_ if kind != 'foil' else 'bot','thigh'+S,hp,kn,.104*q+.01,.080*q,.05); s.cone(leg_,'shin'+S,kn,an+V(0,0,.05),.080*q,.060*q,.04)
        s.box('shoe','foot'+S,V(an[0],-.050,.054),(.066,.140,.052),.02,r=.04)
        if kind == 'foil': [s.ell('shoe','foot'+S,V(an[0]+a*.035,-.13,.12),(.016,.016,.055),.01,R=(12,a*14,0)) for a in (-1,1)]; [s.ell('pupil','foot'+S,V(an[0]+a*.025,-.185,.065),(.009,.007,.009),.001) for a in (-1,1)]
        if kind == 'jogger': s.box('shirt','foot'+S,V(an[0],-.05,.018),(.070,.146,.018),.01,r=.016)
    F = hd+V(0,-.012,.165); s.ell('skin','head',F,(.162,.160,.180),.03); s.ell('skin','head',F+V(0,-.05,-.075),(.122,.112,.095),.05); s.ell('skin','head',F+V(0,-.172,-.020),(.036,.040,.034),.02); [s.ell('skin','head',F+V(x*.163,.005,-.01),(.022,.034,.046),.012) for x in (-1,1)]; brow = dict(suit=(0,.0),lady=(0,.012),jogger=(-6,.006),granny=(-10,.005),talk=(26,-.012),foil=(-24,.014))[kind]; big = 1.22 if kind == 'foil' else 1
    for x in (-1,1): s.ell('eye','head',F+V(x*.060,-.142,.032),(.042*big,.030,.048*big),.003); s.ell('pupil','head',F+V(x*(.056 if kind != 'foil' else .064),-.171,.030+(.012 if kind == 'foil' else 0)),(.017,.009,.020),.002); s.cone('hair','head',F+V(x*.028,-.160,.098+brow[1]-.0009*brow[0]),F+V(x*.098,-.138,.098+brow[1]+.0009*brow[0]),.013,.010,.004)
    if kind == 'talk': s.ell('hair','head',F+V(0,-.075,-.110),(.128,.095,.088),.03); s.ell('mouth','head',F+V(0,-.165,-.092),(.052,.030,.038),.004); s.box('eye','head',F+V(0,-.188,-.070),(.036,.010,.010),.002,r=.005)
    elif kind == 'foil': s.ell('mouth','head',F+V(0,-.158,-.098),(.030,.020,.022),.004); [s.ell('stub','head',F+V(0,-.070,-.090),(.120,.095,.072),.02)]
    else: a = dict(suit=.0,lady=.016,jogger=.012,granny=.010)[kind]; [s.cone('mouth','head',F+V(-.040+.02*i,-.156-.006*(2-abs(i-2)),-.092+a*((i-2)**2/4-.5)),F+V(-.020+.02*i,-.156-.006*(2-abs(i-1)),-.092+a*((i-1)**2/4-.5)),.0085,k=.003) for i in range(4)]
    if kind == 'suit': s.cone('hair','head',F+V(-.055,-.176,-.055),F+V(.055,-.176,-.055),.018,k=.01); s.ell('hair','head',F+V(0,.035,.050),(.168,.150,.145),.02); s.cut(F+V(0,-.17,-.0),(.13,.10,.13),.02) if False else None
    if kind == 'lady': s.ell('hair','head',F+V(0,.045,.035),(.185,.150,.175),.03); [s.ell('hair','head',F+V(x*.165,.02,-.10),(.060,.070,.080),.03) for x in (-1,1)]; [s.ell('hair','head',F+V(-.09+.06*i,-.095,.140),(.050,.050,.040),.03) for i in range(4)]; [s.ell('pinkc','head',F+V(x*.100,-.128,-.040),(.030,.014,.022),.006) for x in (-1,1)]
    if kind == 'jogger': s.ell('hair','head',F+V(0,.035,.055),(.170,.150,.150),.02); s.cone('hair','head',F+V(0,.17,.08),F+V(0,.27,-.06),.045,.022,.02)
    if kind == 'granny': s.ell('hair','head',F+V(0,.040,.050),(.178,.150,.150),.03); [s.torus('gold','head',F+V(x*.060,-.176,.030),(.050,.054,1),.007,.002,R=(90,0,0)) for x in (-1,1)]; s.cone('gold','head',F+V(-.012,-.180,.034),F+V(.012,-.180,.034),.006,k=.002)
    if kind == 'talk': s.ell('hair','head',F+V(0,.040,.035),(.170,.150,.150),.02)
    if kind == 'foil': s.ell('hair','head',F+V(0,.055,.000),(.182,.130,.130),.03); [s.cone('hair','head',F+V(x*.15,.03,-.04),F+V(x*.225,.05,-.09+.05*i),.030,.010,.02) for x in (-1,1) for i in (0,1)]
    s.folds = {k: cloth(.0065, 5.4, seed=i+3) for i, k in enumerate(('top','bot','skirt'))}
    d = lambda c_: (c_, c_); fl = 'flat'; pal = dict(PAL, top=(C['top'],'#3a3a40',.85,0,fl), bot=(C['bot'],'#2a2c34',.85,0,fl), skirt=(C['bot'],'#3a3a40',.85,0,fl), shirt=('#f6f2e6','#d8d2c0',.8,0,fl), tie=('#c8402f','#8a2418',.6,0,fl), belt=(dict(lady='#f6f2e6',granny='#7a5a9a',foil='#8fb4d8').get(kind,'#3a2a1c'),'#444',.7,0,fl) if False else (dict(lady='#f6f2e6',granny='#7a5a9a',foil='#8fb4d8').get(kind,'#3a2a1c'),'#444444',.7,0,fl), shoe=(dict(foil='#f0a8b8',lady='#dc4a3a',jogger='#f6c84c',granny='#5a4a5a').get(kind,'#3a2a22'),'#2a201a',.6,0,fl), hair=(C['hair'],'#2a1c14',.8,0,fl), stub=('#c89a7c','#a87a5c',.8,0,fl), gold=('#d6a94c','#8a6a2a',.3,.8,fl), pinkc=('#ee8a86','#ee8a86',.6,0,fl))
    def art(name, p, g, c_, ao):
        if name in ('skirt','top') and kind == 'lady': q = np.sin(p[:,0]*46)*np.sin(p[:,2]*46); c_[q > .72] = H('#fbf6ea')
        if name in ('top','skirt') and kind == 'granny': q = np.sin(p[:,0]*38+1)*np.sin(p[:,2]*38); c_[q > .78] = H('#f3e3bd')
        if name == 'top' and kind == 'suit': c_ *= (1+.10*np.sin(p[:,0]*150))[:,None]
        if name == 'bot' and kind == 'foil': c_[np.sin(p[:,0]*95) > .4] = H('#e9eef2')
        return c_
    return J, s, sea(pal, .8, .0, art)
def moves(rig, J):
    s2 = lambda t: sin(2*pi*t); c2 = lambda t: cos(2*pi*t); legs = lambda P, a, b, k=.55, q=.55: (P.chain('L','leg',(.03,-k*a,-1),(.0,k*.5*(1-a)*.5+q*max(0,b),-1),(0,-1,-.25)), P.chain('R','leg',(-.03,k*a,-1),(.0,k*.5*(1+a)*.5+q*max(0,-b),-1),(0,-1,-.25)))
    def walk(P, t): a, b = s2(t), c2(t); P.torso((0,0,-.025+.022*abs(a)), hips=(1,0,5*a), spine=(1,3*b,-4*a), chest=(1,0,-5*a), neck=(0,0,0), head=(1,3*b,3*a)); P.chain('L','arm',(.16,.50*a,-1),(.06,-.30+.45*a,-1)); P.chain('R','arm',(-.16,-.50*a,-1),(-.06,-.30-.45*a,-1)); legs(P, a, b)
    def run(P, t): a, b = s2(t), c2(t); P.torso((0,0,-.05+.05*abs(a)), hips=(12,0,8*a), spine=(6,0,-6*a), chest=(4,0,-8*a), neck=(-8,0,0), head=(-10,0,0)); P.chain('L','arm',(.25,.85*a,-.9),(.05,-.9,.1+.6*a)); P.chain('R','arm',(-.25,-.85*a,-.9),(-.05,-.9,.1-.6*a)); legs(P, a, b, .95, .9)
    def shout(P, t): a, b = s2(t), c2(t); P.torso((0,0,-.02+.02*abs(a)), hips=(0,0,6*a), spine=(-4,0,0), chest=(-6,0,6*b), neck=(-4,0,0), head=(-8+4*s2(2*t),0,8*b)); P.chain('R','arm',(-.42,-.70,-.10),(.42,-.52,.72)); P.chain('L','arm',(.40,-.20,.85+.15*s2(2*t)),(.10,-.15,1)); legs(P, a, b, .42)
    def look(P, t): k = s2(t); P.torso((0,0,.01*k), hips=(-3,0,0), spine=(-6,0,0), chest=(-8,0,3*k), neck=(-10,0,0), head=(-22+2*k,0,5*k)); P.chain('L','arm',(.45,-.35,.85),(.12+.08*k,-.30,1)); P.chain('R','arm',(-.35,.10,-1),(.25,-.35,-.9)); P.feet('L',(.12,0,.09)); P.feet('R',(-.12,0,.09))
    def daze(P, t): a, b = s2(t), c2(t); P.torso((.05*a,0,-.03), hips=(0,6*a,10*b), spine=(6,6*b,0), chest=(6,-6*a,0), neck=(6,0,0), head=(8+8*b,16*a,12*b)); P.chain('L','arm',(.35+.2*a,-.55,-.6),(.1,-.7+.3*b,-.3)); P.chain('R','arm',(-.35+.2*a,-.55,-.6),(-.1,-.7-.3*b,-.3)); P.feet('L',(.14,.0,.09)); P.feet('R',(-.14,.0,.09))
    def rage(P, t): k = abs(s2(t)); P.torso((0,0,.10*k), hips=(0,0,0), spine=(2,0,0), chest=(-4,0,6*s2(t)), neck=(-6,0,0), head=(-14,0,0)); P.chain('L','arm',(.45,-.2,.7+.4*k),(.05,-.3,1)); P.chain('R','arm',(-.45,-.2,1.1-.4*k),(-.05,-.3,1)); P.feet('L',(.15,0,.09+.08*k)); P.feet('R',(-.15,0,.09+.08*k))
    for n, fn, dur, k in (('walk',walk,1.0,14),('run',run,.56,12),('shout',shout,1.2,16),('look',look,2.4,8),('daze',daze,.9,12),('rage',rage,.7,10)): action(rig, J, n, fn, dur, k, True)
# ── the tank room ──────────────────────────────────────────────────────────
def mixer():
    """Everything but the glass, which the game puts in itself. Origin in the middle of the glass."""
    s = Sculpt(); s.cyl('mint',B,(0,0,-1.42),(1.10,1.10,.16),.02,r=.05); s.cyl('brass',B,(0,0,-1.20),(1.02,1.02,.07),.01,r=.03); s.cyl('brass',B,(0,0,1.20),(1.02,1.02,.07),.01,r=.03); s.ell('mint',B,(0,0,1.26),(.96,.96,.36),.02); s.cut((0,0,.85),(1.3,1.3,.40),.004,kind='box'); s.cyl('brass',B,(0,0,1.64),(.20,.20,.10),.02,r=.03)
    for a in np.arange(6)*pi/3+pi/6: s.cone('brass',B,(.97*cos(a),.97*sin(a),-1.2),(.97*cos(a),.97*sin(a),1.2),.040,k=.01); [s.ell('chrome',B,(1.02*cos(a),1.02*sin(a),z),(.055,)*3,.006) for z in (-1.12,1.12)]
    for a in np.arange(12)*pi/6: s.ell('chrome',B,(1.05*cos(a),1.05*sin(a),-1.36),(.045,)*3,.006)
    for x in (-1,1): s.cone('chrome',B,(x*.55,0,1.45),(x*.55,0,1.86),.085,k=.02); s.torus('brass',B,(x*.55,0,1.66),(.10,.10,1),.026,.01); s.cone('chrome',B,(x*.55,0,1.86),(x*1.30,0,1.98),.085,k=.05); s.cone('chrome',B,(x*1.30,0,1.98),(x*1.30,0,2.40),.085,k=.05); s.torus('brass',B,(x*1.30,0,2.22),(.10,.10,1),.026,.01)
    s.cone('chrome',B,(0,-.95,-1.42),(0,-1.55,-1.95),.07,k=.03); s.box('mint',B,(0,-.2,-2.05),(.95,.55,.48),.02,r=.06); s.box('brass',B,(0,-.77,-1.72),(.62,.02,.05),.004,r=.01); return s, (-1.55,-1.72,-2.60),(1.55,1.20,2.56), .0165, 6500, 1024, tidy(1.0)
def drum():
    s = Sculpt(); s.cyl('tint',B,(0,0,.62),(.56,.56,.60),.02,r=.09); [s.torus('tint',B,(0,0,z),(.565,.565,1),.032,.02) for z in (.30,.62,.94)]; s.cone('chrome',B,(0,0,.10),(0,0,-.16),.16,.085,.02); s.cyl('chrome',B,(.25,-.1,1.23),(.09,.09,.03),.006,r=.01); return s, (-.66,-.66,-.30),(.66,.66,1.32), .0120, 1700, 512, tidy(.7)
def valve():
    """The small ones."""
    s = Sculpt(); s.torus('red',B,(0,0,0),(.20,.20,1),.042,.01,R=(90,0,0)); [s.cone('red',B,(0,0,0),(.19*cos(a),0,.19*sin(a)),.030,.024,.012) for a in np.arange(5)*2*pi/5]; s.ell('brass',B,(0,-.03,0),(.06,.05,.06),.01); s.cone('chrome',B,(0,.0,0),(0,.30,0),.045,k=.01); return s, (-.28,-.12,-.28),(.28,.34,.28), .0080, 900, 256, tidy(.4)
def wheel():
    """The big one."""
    s = Sculpt(); s.torus('red',B,(0,0,0),(.66,.66,1),.075,.01,R=(90,0,0)); [(s.cone('red',B,(0,0,0),(.64*cos(a),0,.64*sin(a)),.070,.050,.03), s.ell('red',B,(.70*cos(a),-.02,.70*sin(a)),(.10,.09,.10),.04)) for a in np.arange(6)*pi/3]; s.cyl('brass',B,(0,-.05,0),(.18,.18,.10),.02,R=(90,0,0),r=.04); s.ell('chrome',B,(0,-.15,0),(.08,.05,.08),.01); s.cone('chrome',B,(0,0,0),(0,.55,0),.09,k=.02); return s, (-.86,-.24,-.86),(.86,.60,.86), .0130, 2600, 512, tidy(.8)
def dial():
    s = Sculpt(); s.cyl('brass',B,(0,0,0),(.56,.56,.11),.01,R=(90,0,0),r=.04); s.cut((0,-.16,0),(.48,.10,.48),.006); s.cyl('white',B,(0,-.03,0),(.485,.485,.02),.002,R=(90,0,0),r=.004); s.cone('chrome',B,(0,.05,-.5),(0,.05,-1.0),.06,k=.02); return s, (-.62,-.20,-1.06),(.62,.16,.62), .0105, 1300, 256, tidy(.6)
def mug():
    s = Sculpt(); s.cyl('white',B,(0,0,.15),(.13,.13,.15),.01,r=.02); s.cut((0,0,.24),(.105,.105,.16),.006,kind='cyl'); s.torus('white',B,(.14,0,.15),(.075,.09,1),.022,.01,R=(90,0,0)); s.cyl('wood',B,(0,0,.22),(.108,.108,.01),.002,r=.003); return s, (-.18,-.18,-.02),(.28,.18,.34), .0062, 600, 256, tidy(.3)
PROPS = dict(mixer=mixer, drum=drum, valve=valve, wheel=wheel, dial=dial, mug=mug, plane=plane, fan=fan, sheep=sheep, leg=leg, bowler=bowler, ladyhat=ladyhat, band=band, bonnet=bonnet, beanie=beanie, foilhat=foil, case=case, mega=mega, bag=bag, shop=shop, bank=bank, diner=diner, home=home, tank=tank, car=car, lamp=lamp, hydrant=hydrant, bench=bench, pigeon=pigeon)
def shrink(ob, tris):
    for _ in range(6):
        was = len(ob.data.polygons)
        if was <= tris*3: break
        m = ob.modifiers.new('e','DECIMATE'); m.ratio = max(.12, tris*1.5/was); activate(ob); bpy.ops.object.modifier_apply(modifier='e')
        if len(ob.data.polygons) > was*.97: break
if __name__ == '__main__':
    for n in sys.argv[1:] or [*PROPS, *WHO]:
        t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30
        if n in WHO: J, s, paint = person(n); pts = np.array(list(J.values())); v, t = mesh_from(s, pts.min(0)-V(.22,.36,.06), pts.max(0)+V(.22,.34,.24), .0082); ob = bl_mesh(n, v, t); shrink(ob, 4200); reduce_unwrap(ob, 4200, face=(J['head']+V(0,-.02,.16), .25, 1.9)); em = bake(s, ob, 512, paint, f'{OUT}/{n}'); ob.data.materials.append(material(n, f'{OUT}/{n}', em, 2.)); rig = build_rig(n+'_rig', J); skin(ob, rig, s); moves(rig, J)
        else: s, lo, hi, vox, tris, N, paint = PROPS[n](); v, t = mesh_from(s, np.array(lo,float)-vox*V(.371,.283,.417), np.array(hi,float), vox); ob = bl_mesh(n, v, t); shrink(ob, tris); reduce_unwrap(ob, tris, margin=.003); em = bake(s, ob, N, paint, f'{OUT}/{n}'); ob.data.materials.append(material(n, f'{OUT}/{n}', em, 2.0))
        export(f'{OUT}/{n}.glb'); print('DONE', n, len(ob.data.polygons), 'tris', os.path.getsize(f'{OUT}/{n}.glb')//1024, 'KB', round(time.time()-t0), 's', flush=True)
