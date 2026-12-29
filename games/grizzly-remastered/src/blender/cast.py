"""The card for tonight: Grizzly, the skin he comes in wearing, and the five who think they can take him. Uses the anatomy, rig and paint of Flock Remastered.
GRIZ_WORK=<scratch> python3 cast.py [names]"""
import os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get('GRIZ_WORK', '/home/claude/w/gz'); os.environ['FLOCK_WORK'] = OUT; sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'flock-remastered', 'src', 'blender'))
import characters as C; from characters import *; from animate import keys
from PIL import Image as Im, ImageDraw, ImageFont
FONT = os.environ.get('GRIZ_FONT', OUT+'/anton.ttf')
def stencil(txt, size=400):
    """A word as a mask, to paint on somebody."""
    f = ImageFont.truetype(FONT, size); b = f.getbbox(txt); w, h = b[2]-b[0], b[3]-b[1]; m = Im.new('L', (w+8, h+8), 0); ImageDraw.Draw(m).text((4-b[0], 4-b[1]), txt, font=f, fill=255); return np.asarray(m)/255.
def on_(mask, u, v, w):
    """u, v: metres from the middle of the word, v upwards. w: width in metres."""
    h = w*mask.shape[0]/mask.shape[1]; i = ((.5-v/h)*mask.shape[0]).astype(int); j = ((.5+u/w)*mask.shape[1]).astype(int); ok = (i >= 0)&(i < mask.shape[0])&(j >= 0)&(j < mask.shape[1]); o = np.zeros(len(u)); o[ok] = mask[i[ok], j[ok]]; return o
def dressed(paint, art):
    """The painter, with something of its own on top."""
    def fn(name, p, g, ao): c, r, m, e = paint(name, p, g, ao); return art(name, p, g, c, r, m, e)
    fn.eyes = []; fn.pal = paint.pal; fn.base = paint; return fn
def star(u, v, R):
    a = np.arctan2(v, u)-pi/2; r = np.hypot(u, v); k = np.abs(((a/(2*pi/5))%1)-.5)*2; return r < R*(.42+.58*k**1.6)

def muscle(sc, J, r=1.0, m='skin', pec=None):
    """Shoulders, chest and arms of somebody who lifts things for a living."""
    c = J['chest']; k = J['top'][2]/1.8
    for S, x in (('L',1),('R',-1)):
        sc.ell(m, [('chest',.45),('uarm'+S,.55)], J['sh'+S]+V(-x*.012,.0,.012), (.092*r,.090*r,.098*r), .045); sc.ell(pec or m, 'chest', c+V(x*.082*r,-.070*r,.100)*k, (.100*r,.046*r,.070*r), .06, R=(-8,0,x*-10)); sc.ell(m, 'uarm'+S, J['sh'+S]*.48+J['el'+S]*.52+V(0,-.020,0), (.070*r,.066*r,.078*r), .04, R=(0,x*45,0)); sc.ell(m, 'farm'+S, J['el'+S]*.72+J['wr'+S]*.28, (.060*r,.060*r,.078*r), .035, R=(0,x*45,0))
        sc.cone(m, [('chest',.5),('neck',.5)], c+V(x*.10*r,.03,.20)*k, J['neck']+V(x*.03,.02,.05), .068*r, .050*r, .05)
def boots(sc, J, S, m, r=1.2, top=.55):
    a, k, n = J['kn'+S], J['an'+S], J['an'+S]; e = n+(J['kn'+S]-n)*top; sc.cone(m, 'shin'+S, n+V(0,.005,.0), e, .058*r, .070*r, .012); [sc.box('lace', 'shin'+S, n+(e-n)*t+V(0,-(.060+.012*t)*r-.004,0), (.026,.006,.005), .002, r=.003) for t in np.linspace(.18,.92,7)]

def grizzly():
    J = joints(1.13, 1.46, 1.08); sc = Sculpt(); hd = J['head']; c = J['chest']; h = J['hips']; J['neck'] += V(0,-.02,0); torso(sc, J, 'singlet', 1.40, belly=.42, chest=1.30, k=.07); muscle(sc, J, 1.42, pec='singlet'); head(sc, J, s=1.16, jaw=1.22, brow=1.16, nose=1.10, hairy='beard')
    for S, x in (('L',1),('R',-1)):
        arm(sc, J, S, 'skin', 'skin', 1.62, k=.04, rl=1.62); hand(sc, J, S, s=1.42, fist=True); leg(sc, J, S, 'skin', 'boot', 1.46); boots(sc, J, S, 'boot', 1.40, .60); sc.cone('trunks', 'thigh'+S, J['hp'+S]+V(0,0,.0), J['hp'+S]*.50+J['kn'+S]*.50, .150, .140, .03); sc.ell('pad', [('thigh'+S,.5),('shin'+S,.5)], J['kn'+S]+V(0,-.020,0), (.098,.092,.110), .012)
        d = J['wr'+S]-J['el'+S]; [sc.torus('tape', 'farm'+S, J['el'+S]+d*t, (.084-.012*t,.084-.012*t,1), .017, .010, R=(0,x*45,0)) for t in (.62,.74,.86,.97)]; sc.torus('fur', 'shin'+S, J['an'+S]*.40+J['kn'+S]*.60, (.092,.092,1), .040, .02)
        sc.cone('singlet', 'chest', c+V(x*.150,.10,.10), c+V(x*.165,-.02,.268), .044, .040, .02, sq=(1,.8,1))
    sc.ell('trunks', 'hips', h+V(0,.0,-.035), (.250,.215,.135), .02); sc.torus('belt', [('hips',.6),('spine',.4)], h+V(0,-.012,.085), (.245,.222,1), .024, .006); sc.box('gold', [('hips',.6),('spine',.4)], h+V(0,-.250,.085), (.060,.014,.040), .004, r=.012)
    q = lambda x,y,z: hd+V(x,y,z)*1.16                                          # a beard you could lose a flute in, one braid with rings on
    sc.ell('beard', 'head', q(0,-.050,.012), (.088,.066,.066), .02); sc.ell('beard', 'head', q(0,-.074,-.050), (.070,.052,.066), .03); [sc.ell('beard', 'head', q(x*.066,-.020,.040), (.026,.044,.062), .02) for x in (-1,1)]; [sc.cone('beard', 'head', q(0,-.104,.052), q(x*.044,-.092,.018), .0135, .0085, .010) for x in (-1,1)]
    b = [hd+V(0,-.112,-.112), hd+V(.004,-.172,-.150), hd+V(-.002,-.205,-.185)]
    for i in range(2): sc.cone('beard', 'head', b[i], b[i+1], .044-.012*i, .032-.012*i, .014)
    sc.torus('gold', 'head', b[1]+V(0,-.004,.004), (.034,.034,1), .0085, .002, R=(48,0,0))
    sc.ell('hair', 'head', q(0,.032,.142), (.097,.106,.112), .012); sc.ell('hair', 'head', q(0,-.014,.196), (.084,.078,.058), .03)
    for x in (-1,1):                                                          # a mane down over the shoulders
        for y, r_, L_ in ((.012,.034,.20),(.050,.038,.27),(.088,.036,.30)): a = q(x*.078,y,.110); e = a+V(x*.028,.035,-.13); f = a+V(x*.055,.045+.3*y,-L_); sc.cone('hair', 'head', a, e, r_, r_*.95, .03); sc.cone('hair', [('head',.55),('chest',.45)], e, f, r_*.95, .014, .02)
    for y in (.10,.118): sc.cone('hair', [('head',.6),('chest',.4)], q(0,y,.10), q(0,y+.045,-.22), .050, .020, .04)
    sc.cone('band', 'head', q(-.098,-.028,.150), q(.098,-.028,.150), .001, k=.001); sc.torus('band', 'head', q(0,.004,.148), (.106,.110,1), .013, .003, R=(-7,0,0))
    sc.folds = {'singlet': lambda p,d: .0014*fbm(p,16,3,3)+(.0006*noise(p,200,5) if d else 0), 'skin': fleshy(.0022), 'beard': lambda p,d: .006*noise(p*V(1,1,.22),80,2)+.004*ridge(p*V(1,1,.35),40,3), 'hair': lambda p,d: .006*noise(p*V(1,1,.18),70,4)+.004*ridge(p*V(1,1,.25),36,5), 'fur': lambda p,d: .012*noise(p*V(1,1,.5),70,6)+.006*noise(p*V(1,1,.4),150,7), 'trunks': cloth(.0035,9), 'pad': cloth(.002,12)}
    pal = dict(skin=('#c68f6c','#a86f50',.50,0,'skin'), lip=('#8d5546','#7d4a3e',.5,0,'skin'), eye=('#efeadf','#ddd6c8',.2,0,'eye'), singlet=('#131318','#0b0b0f',.46,0,'x'), trunks=('#173c81','#122f66',.55,0,'weave'), boot=('#17151a','#0d0c0f',.34,0,'leather'), sole=('#15120f','#0f0d0b',.9,0,'x'), lace=('#e0b04a','#b98a30',.6,0,'x'), pad=('#16161a','#0e0e12',.55,0,'leather'), tape=('#e8e2d4','#c9c1b0',.85,0,'weave'),
        belt=('#2a1b12','#1a110b',.5,0,'leather'), gold=('#e8b650','#b07f2c',.24,1,'metal'), beard=('#6a4229','#3c2415',.80,0,'hair'), hair=('#5a3823','#301d11',.78,0,'hair'), fur=('#7a5636','#3f2a19',.95,0,'hair'), band=('#a3202a','#7d1a20',.7,0,'weave'))
    G = stencil('G'); PAW = None
    def art(name, p, g, c, r, m, e):
        x, y, z = p.T
        if name == 'singlet':
            k = on_(G, x, z-1.345, .245)*(y < -.02); edge = np.zeros(len(x)); [np.maximum(edge, on_(G, x+dx, z-1.345+dz, .245), out=edge) for dx, dz in ((.007,0),(-.007,0),(0,.007),(0,-.007))]; edge *= (y < -.02); c = mix(c, H('#7a1216'), edge*(1-k)); c = mix(c, H('#f0c45a')*(1+.12*fbm(p,30,2,3))[:,None], k); r = r*(1-k)+.30*k; m = np.maximum(m, k*.85)
            t = step(-np.abs(z-1.095-.035*np.abs(((x*14)%1)-.5)*2), -.010, -.006); c = mix(c, H('#e0b04a'), t)
        elif name == 'trunks':                                                 # stars to one side, stripes to the other, the way he has always worn them
            st = x < 0; f = np.abs(((z*13.5)%1)-.5)*2 < .5; sc_ = np.where(f[:,None], H('#c4242c'), H('#f0ece2')); c = np.where(st[:,None], c*1.25, sc_*(1+.10*fbm(p,30,2,5))[:,None]); th = np.arctan2(x, -y)*.24; u, v = th/.062, z/.062; o = (np.floor(v)%2)*.5; du = ((u+o)%1-.5)*.062; dv = (v%1-.5)*.062; c = np.where((st&star(du, dv, .0225))[:,None], H('#f6f2e8'), c)
        elif name == 'skin':                                                   # ink: rings on the left arm, claw marks on the right
            for s_, S in ((1,'L'),(-1,'R')):
                a, b_ = J['sh'+S], J['el'+S]; d = b_-a; L = np.linalg.norm(d); t = ((p-a)@d)/L/L; near = np.linalg.norm(p-(a+np.outer(t,d)), axis=1) < .16
                if S == 'L': w = np.zeros(len(x)); ang = np.arctan2(y, (p-a)@V(d[2],0,-d[0])/L); [np.maximum(w, step(-np.abs(t-t0-am*np.abs(((ang*fr/pi)%1)-.5)), -wd, -wd*.6), out=w) for t0, wd, am, fr in ((.44,.018,0,1),(.62,.016,.10,5),(.70,.016,-.10,5),(.86,.018,0,1))]; c = mix(c, H('#1d2a33'), w*near*.86)
                else: w = np.zeros(len(x)); [np.maximum(w, step(-np.abs((t-.55)*.9+(y+.02)*2.2+o)-.02*np.abs(t-.55), -.030, -.016)*step(-np.abs(t-.56), -.24, -.12)*(x < a[0]+.02), out=w) for o in (-.12,0,.12)]; c = mix(c, H('#26191c'), w*near*.80)
            hair_ = step(fbm(p*V(1,1,.6),60,3,9), .12, .4)*step(-np.abs(x), -.13, -.03)*step(-np.abs(z-1.52), -.09, -.02)*(y < -.05); c = mix(c, H('#4a2d1c'), hair_*.55); r = np.clip(r-.10*step(fbm(p,26,3,12),.0,.5), .2, 1)
        return c, r, m, e
    return J, sc, dressed(painter(pal, dirt=.06, feet=.10), art), 15000, 1536
def coat(J):
    """The bear. It lost, he says."""
    sc = Sculpt(); hd = J['head']; c = J['chest']; h = J['hips']; q = lambda x,y,z: hd+V(x,y,z)*1.16; F = 'fur'; tw = [('chest',.6),('head',.4)]
    sc.ell(F, 'head', q(0,.034,.200), (.135,.150,.105), .03); sc.ell(F, 'head', q(0,-.085,.228), (.082,.105,.060), .035); sc.ell('muzzle', 'head', q(0,-.165,.222), (.056,.066,.044), .025); sc.ell('nose', 'head', q(0,-.224,.236), (.026,.016,.019), .006)
    for x in (-1,1):
        sc.ell(F, 'head', q(x*.112,.030,.300), (.046,.026,.048), .012); sc.ell('muzzle', 'head', q(x*.112,.008,.300), (.026,.012,.028), .004); sc.ell('glass', 'head', q(x*.054,-.135,.262), (.0145,)*3, .002); sc.cone('tooth', 'head', q(x*.036,-.190,.198), q(x*.034,-.196,.145), .0115, .002, .003); [sc.cone('tooth', 'head', q(x*.045,-.150+.035*i,.196), q(x*.046,-.150+.035*i,.172), .0075, .002, .002) for i in range(3)]
        sc.cone(F, tw, q(x*.110,.050,.170), c+V(x*.215,.050,.215), .085, .105, .05); sc.ell(F, [('chest',.6),('uarm'+('L' if x > 0 else 'R'),.4)], c+V(x*.250,.02,.195), (.165,.150,.105), .05)
        a = c+V(x*.250,-.10,.155); b = c+V(x*.165,-.262,-.03); e = c+V(x*.135,-.315,-.27); sc.cone(F, 'chest', a, b, .092, .066, .03); sc.cone(F, [('chest',.6),('spine',.4)], b, e, .066, .058, .03); sc.ell(F, [('chest',.4),('spine',.6)], e+V(0,-.008,-.035), (.066,.048,.064), .02); [sc.cone('claw', [('chest',.4),('spine',.6)], e+V(i*.026,-.030,-.085), e+V(i*.031,-.046,-.150), .0125, .003, .004) for i in (-1.5,-.5,.5,1.5)]
    for i, (z, w, y, bn) in enumerate(((.16,.27,.175,'chest'),(-.05,.265,.205,'chest'),(-.26,.27,.225,'spine'),(-.47,.285,.235,'hips'),(-.68,.30,.245,'hips'),(-.86,.29,.25,'hips'))): sc.ell(F, bn, c+V(0,y,z), (w,.070,.165), .06)
    sc.cone('claw', tw, q(0,.09,.26), q(0,.10,.25), .001, k=.001); sc.cone('gold', 'chest', c+V(-.10,-.255,.075), c+V(.10,-.255,.075), .014, k=.004); [sc.ell('gold', 'chest', c+V(x*.115,-.250,.078), (.028,.014,.028), .003) for x in (-1,1)]
    sc.folds = {F: lambda p,d: .020*noise(p*V(1,1,.45),34,2)+.012*ridge(p*V(1,1,.40),58,3)+.006*noise(p*V(1,1,.35),140,4), 'muzzle': lambda p,d: .003*noise(p,120,5)}
    pal = dict(fur=('#5e3f27','#2a1a0f',.96,0,'hair'), muzzle=('#9a7450','#6f4f33',.9,0,'hair'), nose=('#0e0b0b','#080606',.25,0,'x'), glass=('#ffb43a','#d6801a',.08,0,'x'), tooth=('#efe6cc','#cdbf98',.35,0,'x'), claw=('#1c1613','#0e0b09',.3,0,'x'), gold=('#e8b650','#b07f2c',.24,1,'metal'))
    def art(name, p, g, c_, r, m, e):
        if name == 'fur': c_ = mix(c_, H('#8a6340')*(1+.3*noise(p*V(1,1,.12),160,8))[:,None], step(g[:,2],.35,.95)*.55); c_ = mix(c_, H('#1c110a'), step(fbm(p*V(1,1,.3),9,3,9),.1,.5)*.5)
        if name == 'glass': e = np.tile(H('#ff9a20')*.8, (len(p),1))
        return c_, r, m, e
    return sc, dressed(painter(pal, dirt=.12, feet=0), art), 6500, 1024

BASE = dict(skin=('#cf9a78','#b07a5a',.48,0,'skin'), lip=('#96594a','#834c40',.5,0,'skin'), eye=('#efeadf','#ddd6c8',.2,0,'eye'), sole=('#15120f','#0f0d0b',.9,0,'x'), tape=('#e8e2d4','#c9c1b0',.85,0,'weave'), gold=('#e8b650','#b07f2c',.24,1,'metal'), lace=('#e8e2d4','#c9c1b0',.7,0,'x'))
def fighter(h, w, arm_=1.0, r=1.2, belly=.3, chest=1.15, top='skin', legs='skin', boot='boot', s=1.10, jaw=1.1, mus=1.1, lr=1.25, br='hair', nose=1.0, bust=0, brow=1.0, ar=None):
    J = joints(h, w, arm_); sc = Sculpt(); torso(sc, J, top, r, belly=belly, chest=chest, k=.055, bust=bust); muscle(sc, J, mus, pec=top); (head)(sc, J, s=s, jaw=jaw, nose=nose, brow=brow, hairy=br); a_ = ar or mus*1.22
    for S in 'LR': arm(sc, J, S, 'skin', 'skin', a_, k=.04, rl=a_); hand(sc, J, S, s=1.12*mus, fist=True); leg(sc, J, S, legs, boot, lr); boots(sc, J, S, boot, lr*.98)
    sc.ell('trunks', 'hips', J['hips']+V(0,.004,-.03), (.158*r+.022,.122*r+.028,.115), .015); [sc.cone('trunks', 'thigh'+S, J['hp'+S], J['hp'+S]*.72+J['kn'+S]*.28, .100*lr, .096*lr, .02) for S in 'LR']; sc.torus('belt', [('hips',.6),('spine',.4)], J['hips']+V(0,-.012*belly*3,.072), (.158*r+.020,.122*r+.030+.02*belly,1), .017, .005); sc.folds = {'skin': fleshy(.0018), 'trunks': cloth(.003,10), 'hair': lambda p,d: .005*noise(p*V(1,1,.2),70,4)+.003*ridge(p*V(1,1,.3),40,5)}; return J, sc
def kjell():
    """Kjekke Kjell. Has a mirror in his bag."""
    J, sc = fighter(1.06, 1.22, r=1.10, belly=-.2, chest=1.24, mus=1.12, lr=1.16, jaw=1.02, s=1.08); q = lambda x,y,z: J['head']+V(x,y,z)*1.08; sc.ell('hair','head',q(0,.026,.140),(.092,.100,.080),.012); [sc.ell('hair','head',q(x,-.062+.02*abs(x)*10,.205),(.036,.050,.044),.025,R=(-20,0,0)) for x in (-.040,0,.040)]; sc.ell('hair','head',q(0,-.030,.232),(.074,.070,.042),.03); [sc.cone('hair','head',q(x*.085,.02,.12),q(x*.080,.01,.055),.016,.008,.01) for x in (-1,1)]; [sc.cone('hair',[('head',.6),('chest',.4)],q(x*.045,.10,.10),q(x*.055,.13,-.10),.040,.016,.03) for x in (-1,0,1)]
    [sc.ell('shade','head',q(x*.034,-.092,.099),(.030,.012,.021),.004,R=(0,0,x*14)) for x in (-1,1)]; sc.cone('shade','head',q(-.02,-.100,.106),q(.02,-.100,.106),.004,k=.002); sc.torus('gold',[('neck',.5),('chest',.5)],J['neck']+V(0,-.02,-.03),(.082,.092,1),.008,.002,R=(28,0,0)); [sc.cone('tassel','uarm'+S,J['sh'+S]*.45+J['el'+S]*.55+V(0,.05*cos(a),0)+V(0,0,-.02),J['sh'+S]*.45+J['el'+S]*.55+V(0,.05*cos(a),-.17),.010,.006,.004) for S in 'LR' for a in np.arange(5)*pi/2.5]
    pal = dict(BASE, skin=('#c97f4f','#a85f36',.34,0,'skin'), trunks=('#ff4fa0','#e02f84',.4,0,'x'), boot=('#fff2f8','#e6cfdc',.35,0,'leather'), belt=('#ffffff','#e0d4da',.4,0,'leather'), hair=('#f2cf6a','#b98a34',.6,0,'hair'), shade=('#14101a','#0a080e',.08,0,'x'), tassel=('#ff4fa0','#ffd1e6',.8,0,'weave'), lace=('#ff4fa0','#e02f84',.6,0,'x'))
    def art(name,p,g,c,r,m,e):
        if name == 'trunks': f = noise(p,34,7); ring_ = (np.abs(f-.45) < .13); c = mix(c, H('#3a0f28'), ring_*1.); c = mix(c, H('#ffd23f'), (f > .62)*1.)
        return c,r,m,e
    return J, sc, dressed(painter(pal, dirt=.03, feet=.05), art), 9000, 1024
def berit():
    """Betong-Berit. Carries both ends of the piano."""
    J, sc = fighter(1.05, 1.36, r=1.26, belly=.35, chest=1.14, top='suit', legs='suit', mus=1.24, lr=1.42, jaw=1.02, s=1.06, bust=1, brow=.8); q = lambda x,y,z: J['head']+V(x,y,z)*1.06; c = J['chest']; sc.ell('hair','head',q(0,.022,.128),(.093,.098,.090),.012); sc.cut(q(0,-.105,.085),(.075,.05,.05),.02); C.head(sc, J, s=1.06, jaw=1.02, brow=.8, hairy='hair'); [sc.cone('hair',[('head',.6),('chest',.4)],q(x*.070,.055,.08),q(x*.115,.04,-.10),.036,.026,.02) for x in (-1,1)]; [sc.torus('red',[('head',.6),('chest',.4)],q(x*.105,.046,-.06),(.030,.030,1),.009,.003,R=(20,x*-20,0)) for x in (-1,1)]; [sc.cone('hair',[('head',.4),('chest',.6)],q(x*.115,.04,-.10),q(x*.125,.02,-.20),.030,.012,.02) for x in (-1,1)]
    [sc.cone('suit','chest',c+V(x*.10,-.12,.06),c+V(x*.125,-.01,.235),.036,.034,.02,sq=(1,.8,1)) for x in (-1,1)]; sc.cyl('hat','head',q(0,.018,.185),(.112,.128,.026),.02,r=.02); sc.ell('hat','head',q(0,.018,.200),(.106,.120,.078),.01); sc.ell('hat','head',q(0,-.108,.178),(.080,.046,.009),.01,R=(10,0,0)); sc.cone('hat','head',q(0,-.08,.255),q(0,.12,.255),.012,k=.012); [sc.cyl('iron','farm'+S,J['el'+S]*.30+J['wr'+S]*.70,(.094,.094,.036),.004,R=(0,x*45,0),r=.008) for S, x in (('L',1),('R',-1))]
    pal = dict(BASE, skin=('#dba98a','#c08768',.5,0,'skin'), suit=('#8b9197','#6c7278',.62,0,'x'), trunks=('#f08a1d','#d9700f',.55,0,'x'), boot=('#8a6236','#5f4122',.6,0,'leather'), belt=('#2a2420','#1a1613',.55,0,'leather'), hair=('#8e3b1e','#5a2210',.75,0,'hair'), hat=('#ffcf2e','#e0ac14',.35,0,'x'), red=('#d0242c','#a31a22',.6,0,'x'), iron=('#7d8288','#54585d',.4,1,'metal'))
    T_ = stencil('25 KG')
    def art(name,p,g,c,r,m,e):
        if name == 'suit': c = c*(1+.35*fbm(p,30,4,5)+.10*fbm(p,90,2,6))[:,None]; k = on_(T_,p[:,0],p[:,2]-1.29,.20)*(p[:,1] < -.02); c = mix(c, H('#1d1f22'), k*.9)
        if name == 'trunks': c = mix(c, H('#15130f'), (np.abs((((p[:,0]+p[:,2])*11)%1)-.5) < .24)*1.)
        return c,r,m,e
    return J, sc, dressed(painter(pal, dirt=.10, feet=.10), art), 9000, 1024
def vondt():
    """Doktor Vondt. Not that kind of doctor. Not any kind."""
    J, sc = fighter(1.12, 1.14, 1.08, r=1.06, belly=-.1, chest=1.14, mus=1.04, lr=1.08, jaw=1.0, s=1.08, legs='tights', br=None); hd = J['head']; q = lambda x,y,z: hd+V(x,y,z)*1.08; c = J['chest']; sc.ell('mask','head',q(0,.012,.138),(.094,.110,.118),.02); sc.ell('mask','head',q(0,-.034,.045),(.068,.074,.066),.03); sc.cone('mask',[('head',.6),('neck',.4)],q(0,.01,.05),J['neck']+V(0,0,.01),.076,.082,.02)
    for x in (-1,1): sc.cut(q(x*.036,-.112,.100),(.024,.034,.017),.004,R=(0,x*-18,0)); sc.ell('eye','head',q(x*.034,-.080,.099),(.0155,)*3,.002); sc.torus('red','head',q(x*.036,-.098,.100),(.026,.019,1),.0045,.002,R=(90,0,x*16))
    sc.cut(q(0,-.110,.022),(.034,.030,.014),.004); sc.ell('teeth','head',q(0,-.080,.022),(.034,.018,.014),.002); sc.torus('red','head',q(0,-.098,.022),(.037,.016,1),.0045,.002,R=(90,0,0)); sc.torus('steel','head',q(0,.0,.190),(.098,.112,1),.010,.003,R=(-10,0,0)); sc.cyl('steel','head',q(0,-.118,.205),(.036,.036,.008),.003,R=(80,0,0),r=.004)
    for S, x in (('L',1),('R',-1)): sc.cone('coat',[('chest',.6),('uarm'+S,.4)],J['sh'+S]+V(-x*.10,.01,.05),J['sh'+S]*.62+J['el'+S]*.38,.112,.100,.03); sc.box('coat',[('chest',.8),('spine',.2)],c+V(x*.155,-.060,-.02),(.050,.110,.190),.03,R=(0,x*4,0),r=.02); sc.cone('coat',[('hips',.6),('thigh'+S,.4)],J['hips']+V(x*.15,.05,.10),J['hips']+V(x*.20,.09,-.34),.090,.075,.04,sq=(1,.7,1)); sc.cone('glove','farm'+S,J['wr'+S],J['wr'+S]*.72+J['el'+S]*.28,.052,.060,.006)
    sc.ell('coat','chest',c+V(0,.075,.02),(.205,.085,.230),.04); sc.ell('coat','hips',J['hips']+V(0,.115,-.10),(.20,.060,.28),.04); sc.torus('rubber',[('neck',.4),('chest',.6)],c+V(0,-.02,.215),(.108,.120,1),.009,.003,R=(24,0,0)); sc.cone('rubber','chest',c+V(0,-.150,.165),c+V(.012,-.170,.02),.009,k=.003); sc.cyl('steel','chest',c+V(.012,-.178,.0),(.026,.026,.010),.003,R=(90,0,0),r=.004)
    pal = dict(BASE, mask=('#f2f0ea','#d8d4c8',.42,0,'x'), red=('#d0202a','#a3161f',.4,0,'x'), steel=('#c9ced4','#8f959c',.2,1,'metal'), tights=('#0f766e','#0a5751',.5,0,'x'), trunks=('#0f766e','#0a5751',.5,0,'x'), boot=('#e9e6de','#cfcabc',.4,0,'leather'), belt=('#d0202a','#a3161f',.5,0,'leather'), coat=('#f4f2ec','#dcd8cd',.8,0,'weave'), glove=('#2fb3a4','#1f8f83',.35,0,'x'), rubber=('#17181b','#0e0f11',.5,0,'x'), teeth=('#e8dfc4','#cbbf98',.35,0,'teeth'), hair=('#111111','#080808',.8,0,'hair')); sc.folds['coat'] = cloth(.006,9)
    def art(name,p,g,c,r,m,e):
        if name == 'mask': x, z = p[:,0], p[:,2]-hd[2]-.215; k = ((np.abs(x) < .0105)&(np.abs(z) < .032))|((np.abs(z) < .0105)&(np.abs(x) < .032)); c = mix(c, H('#d0202a'), k*(p[:,1] < 0)*1.); c = mix(c, H('#1a1a1e'), step(-np.abs(np.abs(x)-.071-.01*np.sin(z*40)), -.003, -.0015)*(p[:,1] < .03))
        if name == 'coat': s_ = step(fbm(p,8,4,5), .30, .36); c = mix(c, H('#8f1f22'), s_*.85)
        return c,r,m,e
    return J, sc, dressed(painter(pal, dirt=.06, feet=.10), art), 9500, 1024
def toller():
    """Toller'n fra Svinesund. Counted your beer. Twice."""
    J, sc = fighter(1.10, 1.34, r=1.32, belly=1.0, chest=1.06, top='shirt', legs='slacks', mus=1.10, lr=1.34, jaw=1.25, s=1.10, nose=1.25); q = lambda x,y,z: J['head']+V(x,y,z)*1.10; c = J['chest']; h = J['hips']; sc.ell('hair','head',q(0,.026,.105),(.092,.094,.078),.01); C.cap(sc, J, s=1.12); [sc.cone('tash','head',q(0,-.106,.052),q(x*.056,-.090,.030),.017,.007,.008) for x in (-1,1)]
    for S, x in (('L',1),('R',-1)): sc.cone('shirt',[('chest',.4),('uarm'+S,.6)],J['sh'+S]+V(-x*.02,0,.02),J['sh'+S]*.50+J['el'+S]*.50,.112,.106,.03); sc.box('mark',[('chest',.6),('uarm'+S,.4)],J['sh'+S]+V(-x*.03,0,.108),(.055,.040,.010),.004,R=(0,x*14,0),r=.006); sc.box('shirt','chest',c+V(x*.10,-.160,.10),(.045,.018,.040),.012,r=.01)
    sc.cone('tie','chest',c+V(0,-.150,.205),c+V(0,-.235,-.06),.018,.030,.003,sq=(1,.45,1)); sc.box('gold','chest',c+V(.10,-.182,.125),(.024,.006,.028),.003,r=.01); sc.box('gold','hips',h+V(0,-.250,.072),(.034,.012,.026),.003,r=.006); sc.box('radio',[('hips',.8),('spine',.2)],h+V(-.225,-.09,.08),(.030,.026,.060),.004,r=.008); sc.cone('radio',[('hips',.8),('spine',.2)],h+V(-.225,-.09,.13),h+V(-.230,-.09,.22),.006,k=.002)
    pal = dict(BASE, skin=('#d99c80','#c07a60',.52,0,'skin'), shirt=('#8fb4d6','#769cc0',.85,0,'weave'), slacks=('#1c2536','#141b28',.9,0,'weave'), trunks=('#1c2536','#141b28',.9,0,'weave'), boot=('#141316','#0b0a0c',.3,0,'leather'), belt=('#17130f','#0e0b09',.5,0,'leather'), hair=('#4a4038','#2c2520',.85,0,'hair'), tash=('#5a4a3c','#372c22',.85,0,'hair'), cap=('#1b2740','#131c2f',.85,0,'weave'), band=('#e8b650','#b07f2c',.4,1,'metal'), visor=('#0c0c10','#08080a',.2,0,'x'), brass=('#e8b650','#b07f2c',.25,1,'metal'), mark=('#1b2740','#e8b650',.7,0,'weave'), tie=('#16203a','#0f1729',.7,0,'weave'), radio=('#17181a','#0d0e0f',.5,0,'x')); sc.folds['shirt'] = cloth(.006,8); sc.folds['slacks'] = cloth(.006,9); T_ = stencil('TOLL')
    def art(name,p,g,c,r,m,e):
        if name == 'shirt': k = on_(T_,-p[:,0],p[:,2]-1.40,.24)*(p[:,1] > .05); c = mix(c, H('#14203a'), k); w = step(fbm(p,7,3,8)+.6*step(-np.linalg.norm(p-(c*0+c.mean(0)*0+J['shL']+V(0,0,-.12)),axis=1),-.2,-.08),.45,.75); c = c*(1-.18*w)[:,None]
        return c,r,m,e
    return J, sc, dressed(painter(pal, dirt=.05, feet=.10), art), 9000, 1024
def kongen():
    """Kong Knut. Champion since before anybody counted."""
    J, sc = fighter(1.20, 1.52, 1.06, r=1.50, belly=.55, chest=1.20, mus=1.42, lr=1.56, jaw=1.35, s=1.14, brow=1.35, br='hair'); hd = J['head']; q = lambda x,y,z: hd+V(x,y,z)*1.14; c = J['chest']; h = J['hips']; sc.ell('beard','head',q(0,-.052,.004),(.076,.060,.050),.02); [sc.cone('beard','head',q(0,-.102,.050),q(x*.050,-.088,.030),.013,.006,.008) for x in (-1,1)]; sc.ell('hair','head',q(0,.026,.142),(.096,.106,.110),.012)
    sc.torus('gold','head',q(0,.010,.176),(.108,.116,1),.020,.004); [sc.cone('gold','head',q(.108*sin(a),.010-.116*cos(a),.18),q(.122*sin(a),.010-.130*cos(a),.262),.024,.007,.006) for a in np.arange(8)*pi/4]; [sc.ell('ruby','head',q(.124*sin(a),.010-.132*cos(a),.268),(.013,)*3,.002) for a in np.arange(8)*pi/4]; [sc.ell('ruby','head',q(.127*sin(a),.010-.135*cos(a),.178),(.012,.012,.014),.002) for a in np.arange(8)*pi/4+pi/8]
    for S, x in (('L',1),('R',-1)): sc.ell('ermine',[('chest',.5),('uarm'+S,.5)],J['sh'+S]+V(-x*.02,.0,.055),(.155,.140,.080),.03); sc.cone('gold','farm'+S,J['wr'+S],J['wr'+S]*.45+J['el'+S]*.55,.082,.100,.006); [sc.ell('ruby','farm'+S,J['wr'+S]*(1-t)+J['el'+S]*t+V(x*.05,-.075,.03),(.016,)*3,.002) for t in (.15,.38)]
    sc.torus('ermine',[('chest',.7),('neck',.3)],c+V(0,.02,.250),(.175,.150,1),.052,.02,R=(-10,0,0)); [sc.ell('cape',b_,c+V(0,y,z),(w,.045,.17),.05) for z, y, w, b_ in ((.10,.205,.26,'chest'),(-.12,.235,.28,'chest'),(-.34,.255,.30,'spine'),(-.56,.270,.32,'hips'),(-.78,.280,.33,'hips'))]; sc.box('gold',[('hips',.6),('spine',.4)],h+V(0,-.258,.078),(.125,.018,.070),.006,r=.03); sc.ell('ruby',[('hips',.6),('spine',.4)],h+V(0,-.278,.078),(.030,.012,.030),.003); [sc.ell('gold',[('hips',.6),('spine',.4)],h+V(x*.185,-.215,.078),(.044,.020,.044),.004) for x in (-1,1)]
    pal = dict(BASE, skin=('#b98160','#99624a',.45,0,'skin'), trunks=('#5a1f8c','#43156b',.4,0,'x'), boot=('#e8b650','#b07f2c',.28,1,'metal'), belt=('#1a1412','#0f0b0a',.5,0,'leather'), hair=('#1a1614','#0e0b0a',.8,0,'hair'), beard=('#1f1a17','#100d0b',.8,0,'hair'), ruby=('#e0182c','#9a0f1c',.08,0,'x'), ermine=('#f4f0e6','#ddd6c6',.95,0,'hair'), cape=('#7a1230','#560b20',.8,0,'weave'), lace=('#5a1f8c','#43156b',.6,0,'x')); sc.folds['cape'] = cloth(.010,6); sc.folds['ermine'] = lambda p,d: .010*noise(p,60,3)
    def art(name,p,g,c,r,m,e):
        if name == 'ermine': c = mix(c, H('#15110f'), step(noise(p*V(1,1,.6),24,9), .62, .70)*.95)
        return c,r,m,e
    return J, sc, dressed(painter(pal, dirt=.05, feet=.04), art), 11000, 1024

# ── how they move ──────────────────────────────────────────────────────────
s2 = lambda t: sin(2*pi*t); c2 = lambda t: cos(2*pi*t); K = keys
def common(J): return J['top'][2]/1.8
def stand(P, J, k, wide=1.0, st=.16, dip=0, lift=(0,0)):
    P.feet('L', (J['anL'][0]*1.35*wide, J['anL'][1]-st*k, J['anL'][2]+lift[0]), 0); P.feet('R', (J['anR'][0]*1.45*wide, J['anR'][1]+st*k, J['anR'][2]+lift[1]), 10+18*dip)
def hands(P, k, r, l, pr=(-.55,.45,-1), pl=(.55,.45,-1), dr=None, dl=None): P.ik('R','arm',V(*r)*k,pr,dr); P.ik('L','arm',V(*l)*k,pl,dl)
G_R, G_L = (-.24,-.44,1.30), (.24,-.50,1.36)
def shared(rig, J, hero):
    k = common(J)
    def idle(P, t): b = abs(s2(t)); P.torso((.02*s2(t),-.02,-.055*k-.022*b),(7,0,14+4*s2(t)),(5,0,-3),(4,0,-4),(-6,0,-3),(-4,0,-5-3*s2(t))); stand(P,J,k); hands(P,k,V(*G_R)+V(.0,.02*s2(t),.03*b),V(*G_L)+V(0,-.02*s2(t),.03*b))
    def walk(P, t):
        a = s2(t); P.torso((.03*a,0,-.03*k+.025*abs(c2(t))),(3,4*a,9*a),(0,-3*a,-6*a),(-3,-3*a,-8*a),(0,0,3*a),(-3,0,2*a))
        for S, o in (('L',0),('R',.5)):
            u = (t+o)%1; y = (-.30+u/.6*.60) if u < .6 else (.30-(u-.6)/.4*.60); z = 0 if u < .6 else .13*sin(pi*(u-.6)/.4); P.feet(S,(J['an'+S][0]*1.15,J['an'+S][1]+y*k,J['an'+S][2]+z*k),(-14 if u < .1 else 0) if u < .45 else 24*sin(pi*min(1,(u-.45)/.4)))
        x = 1.0; P.chain('L','arm',(.42,-.45*a,-1),(.22,-.45-.5*max(0,a),-1+.3*max(0,a))); P.chain('R','arm',(-.42,.45*a,-1),(-.22,-.45-.5*max(0,-a),-1+.3*max(0,-a)))
    def hurt(P, ph): u = K(ph,[(0,0.),(.18,1.),(.45,.7),(1,0.)]); P.torso((0,.16*u*k,-.055*k-.04*u),(7-22*u,0,14+18*u),(5-10*u,0,0),(4-10*u,0,12*u),(-6,0,0),(-4-22*u,14*u,20*u)); stand(P,J,k,dip=u); hands(P,k,V(*G_R)+V(-.22,.10,.06)*u,V(*G_L)+V(.24,.12,-.10)*u)
    action(rig,J,'idle',idle,1.1,16); action(rig,J,'walk',walk,1.02,20); action(rig,J,'hurt',hurt,.55,12,False)
def griz(rig, J):
    k = common(J); shared(rig, J, True)
    def swing(P, ph, y0, y1, hr, hl=G_L, lean=10, step_=.34): u = K(ph,[(0,0.),(.20,-.35),(.42,1.),(.62,.9),(1,0.)]); yaw = K(ph,[(0,14.),(.22,y0),(.44,y1),(.62,y1*.9),(1,14.)]); P.torso((0,(-.30*max(u,0)+.08*min(u,0))*k*step_/.34,-.055*k-.05*max(u,0)),(7+lean*u,0,yaw*.4),(5+4*u,0,yaw*.3),(4+3*u,0,yaw*.35),(-6,0,-yaw*.4),(-4-6*u,0,-yaw*.45)); stand(P,J,k,st=.16+.22*max(u,0),dip=max(u,0)); hands(P,k,hr,hl)
    def deng(P, ph): swing(P,ph,46,-44,K(ph,[(0,G_R),(.22,(-.52,.06,1.42)),(.36,(-.34,-.62,1.46)),(.44,(.06,-.82,1.42)),(.62,(.20,-.70,1.34)),(1,G_R)]))
    def lariat(P, ph): u = K(ph,[(0,0.),(.25,-.5),(.45,1.),(.65,1.),(1,0.)]); yaw = K(ph,[(0,14.),(.28,70.),(.50,-70.),(.66,-78.),(1,14.)]); P.torso((0,-.42*max(u,0)*k,-.06*k-.06*max(u,0)),(9+6*u,0,yaw*.45),(4,0,yaw*.3),(2,0,yaw*.3),(0,0,-yaw*.3),(-6,0,-yaw*.4)); stand(P,J,k,st=.16+.30*max(u,0),dip=max(u,0)); q = K(ph,[(0,(-.3,-.5,-.3)),(.28,(-1,.55,.12)),(.42,(-.75,-1,.16)),(.52,(.55,-1,.14)),(.66,(1,-.3,.05)),(1,(-.3,-.5,-.3))]); P.chain('R','arm',q,V(*q)+V(0,-.12,.02)); P.ik('L','arm',V(*K(ph,[(0,G_L),(.4,(.45,.05,1.15)),(1,G_L)]))*k,(1,.6,-.7))
    def butt(P, ph): u = K(ph,[(0,0.),(.26,-1.),(.42,1.),(.60,.85),(1,0.)]); P.torso((0,-.30*max(u,0)*k,-.055*k-.05*abs(u)),(7+16*u,0,6),(5+12*u,0,0),(4+14*u,0,0),(-6+16*u,0,0),(-4+22*u,0,0)); stand(P,J,k,st=.18+.18*max(u,0)); hands(P,k,V(-.26,-.30,1.25)+V(0,-.30,.08)*max(u,0),V(.26,-.32,1.25)+V(0,-.30,.08)*max(u,0))
    def upper(P, ph): yaw = K(ph,[(0,14.),(.26,48.),(.46,-36.),(.64,-40.),(1,14.)]); u = K(ph,[(0,0.),(.26,-1.),(.46,1.),(.64,.9),(1,0.)]); P.torso((0,-.20*max(u,0)*k,-.055*k+.14*u*k*(1 if u < 0 else .55)),(9-12*max(u,0),0,yaw*.4),(5-8*max(u,0),0,yaw*.3),(4-10*max(u,0),0,yaw*.3),(-6,0,-yaw*.3),(-4-12*max(u,0),0,-yaw*.35)); stand(P,J,k,st=.20,dip=max(u,0)); hands(P,k,K(ph,[(0,G_R),(.26,(-.34,-.10,.82)),(.38,(-.10,-.60,1.20)),(.46,(-.04,-.52,1.92)),(.64,(-.06,-.44,1.98)),(1,G_R)]),G_L)
    def roar(P, ph): u = K(ph,[(0,0.),(.20,1.),(.80,1.),(1,0.)]); sh = s2(ph*9)*.6*u; P.torso((0,.02*u,-.055*k),(7-10*u,0,14*(1-u)),(5-9*u,0,0),(4-12*u,sh,0),(-6-6*u,0,0),(-4-22*u,sh*2,0)); stand(P,J,k,wide=1+.35*u); hands(P,k,V(*G_R)*(1-u)+V(-.80,-.18,1.58)*u,V(*G_L)*(1-u)+V(.80,-.18,1.58)*u,(-.4,.6,-1),(.4,.6,-1))
    def flute(P, t):                                                          # held out to his right, head a little to one side, swaying
        a = s2(t); f = s2(t*4)*.008; P.torso((.03*a,0,-.03*k+.012*c2(t*2)),(2,3*a,10+5*a),(0,2*a,2),(-2,2*a,2*a),(4,0,-4),(4,-8+3*a,-10)); stand(P,J,k,st=.10); hm = P.P['head']+P.Q['head']@Vector(V(0,-.120,.055)*k); dx = (P.Q['head']@Vector((-1,0,0))).normalized(); r = hm+dx*.44*k; l = hm+dx*.20*k; P.ik('R','arm',(r.x,r.y+.03,r.z-.03+f),(-1,.4,-1),(.5,-.7,.4)); P.ik('L','arm',(l.x,l.y-.05,l.z-.035-f),(1,-.5,-1),(-.8,.1,.5))
    def perch(P, ph): u = K(ph,[(0,0.),(.45,.25),(1,1.)]); w = s2(ph*3)*.02*(1-u); P.torso((w,0,-.22*k*(1-u)),(24*(1-u)-4*u,0,0),(14*(1-u)-6*u,0,0),(8*(1-u)-10*u,0,0),(-10,0,0),(-14-10*u,0,0)); P.feet('L',(J['anL'][0]*.9,J['anL'][1],J['anL'][2])); P.feet('R',(J['anR'][0]*.9,J['anR'][1],J['anR'][2])); a = V(-.55,-.22,1.0)*(1-u)+V(-.86,-.10,1.72)*u; hands(P,k,a,a*V(-1,1,1),(-.3,.8,-1),(.3,.8,-1))
    def fly(P, t): a = s2(t)*.05; P.torso((0,0,0),(0,0,0),(-8,0,0),(-10,0,0),(-14,0,0),(-30,0,0)); P.chain('L','arm',(1,-.15,.55+a),(.8,-.2,.8)); P.chain('R','arm',(-1,-.15,.55-a),(-.8,-.2,.8)); P.chain('L','leg',(.34,.12+a,-1),(.25,.35,-1),(0,.3,-1)); P.chain('R','leg',(-.34,.12-a,-1),(-.25,.35,-1),(0,.3,-1))
    def up(P, ph):                                                            # off the mat again
        u = K(ph,[(0,0.),(.35,.35),(.7,.8),(1,1.)]); P.torso((0,.10*(1-u),(-.62*(1-u)-.055*u)*k),(62*(1-u)+7*u,0,14*u),(12*(1-u)+5*u,0,0),(4,0,0),(-14*(1-u)-6*u,0,0),(-24*(1-u)-4*u,0,0)); P.feet('L',(J['anL'][0]*1.35,J['anL'][1]-.16*k*u-.05*(1-u),J['anL'][2])); P.feet('R',(J['anR'][0]*1.45,J['anR'][1]+(.16*u+.42*(1-u))*k,J['anR'][2]+.02),10+40*(1-u)); hands(P,k,V(-.30,-.55,.12)*(1-u)+V(*G_R)*u,V(.30,-.55,.12)*(1-u)+V(*G_L)*u)
    def press(P, ph):                                                         # picks him up, shows him the roof, and lets go
        z = K(ph,[(0,0.),(.18,-1.),(.40,1.),(.66,1.),(.76,.9),(.86,.0),(1,0.)]); f = K(ph,[(0,0.),(.70,0.),(.84,1.),(1,0.)]); P.torso((0,-.10*f*k,-.055*k-.24*k*max(0,-z)),(7+22*max(0,-z)+18*f,0,14*(1-abs(z))),(5+8*max(0,-z)-6*max(0,z)+10*f,0,0),(4-6*max(0,z),0,0),(-6,0,0),(-4-20*max(0,z)*(1-f),0,0)); stand(P,J,k,wide=1.25,st=.10); y = K(ph,[(0,1.28),(.18,.80),(.28,1.30),(.40,2.10),(.66,2.14),(.80,1.80),(.88,1.10),(1,1.30)]); q = K(ph,[(0,-.36),(.18,-.55),(.28,-.45),(.40,-.10),(.66,-.06),(.80,-.60),(1,-.36)]); w = K(ph,[(0,.29),(.3,.36),(.7,.36),(1,.29)]); hands(P,k,(-w,q,y),(w,q,y),(-1,.5,-.5),(1,.5,-.5))
    def belt(P, t): a = s2(t); P.torso((.03*a,0,-.02*k),(-2,2*a,0),(-5,0,0),(-8,3*a,0),(-8,0,0),(-20,3*a,0)); stand(P,J,k,wide=1.2,st=.05); hands(P,k,(-.34,-.12,2.02+.05*a),(.34,-.12,2.02-.05*a),(-1,.3,-.3),(1,.3,-.3))
    def kneel(P, ph): u = K(ph,[(0,0.),(.35,.6),(.7,1.),(1,1.)]); P.torso((0,.02,(-.055-.44*u)*k),(7+16*u,0,14*(1-u)),(5+16*u,0,0),(4+14*u,0,0),(-6+16*u,0,0),(-4+22*u,0,0)); P.feet('L',(J['anL'][0]*1.35,J['anL'][1]-.16*k-.10*u,J['anL'][2])); P.feet('R',(J['anR'][0]*1.35,J['anR'][1]+(.16+.30*u)*k,J['anR'][2]+.03),10+50*u); hands(P,k,V(*G_R)*(1-u)+V(-.20,-.42,.60)*u,V(*G_L)*(1-u)+V(.16,-.40,.66)*u)
    for n, f, d, s, lp in (('deng',deng,.56,18,False),('lariat',lariat,.80,22,False),('butt',butt,.60,18,False),('upper',upper,.66,20,False),('roar',roar,1.7,30,False),('flute',flute,2.4,24,True),('perch',perch,2.2,24,False),('fly',fly,1.0,12,True),('up',up,.95,18,False),('press',press,1.9,40,False),('belt',belt,2.0,16,True),('kneel',kneel,1.5,20,False)): action(rig,J,n,f,d,s,lp)
def foe(rig, J):
    k = common(J); shared(rig, J, False)
    def attack(P, ph):                                                        # wound up slowly, so that it can be seen, and then very fast. scrubbed by the game
        u = K(ph,[(0,0.),(.14,.35),(.80,1.),(.86,1.08),(.93,-1.),(1,-.75)]); w = max(u,0); f = max(-u,0); yaw = 14+52*w-70*f; tr = s2(ph*22)*.8*w*w; P.torso((0,(.10*w-.40*f)*k,(-.055-.09*w)*k),(7-4*w+16*f,0,yaw*.4+tr),(5,0,yaw*.3),(4-4*w+6*f,0,yaw*.3),(-6,0,-yaw*.3),(-4,0,-yaw*.4)); stand(P,J,k,st=.16+.16*f+.06*w,dip=f); hands(P,k,V(*G_R)*(1-w-f)+V(-.62,.26,1.62)*w+V(.20,-.80,1.40)*f,V(*G_L)*(1-w)+V(.22,-.62,1.36)*w)
    def stagger(P, ph): u = K(ph,[(0,0.),(.14,1.),(.5,.65),(1,0.)]); a = s2(ph*2); P.torso((.10*a*u,.34*u*k,-.055*k-.06*u),(7-26*u,8*a*u,14+20*u),(5-12*u,0,0),(4-12*u,0,20*u),(-6,0,0),(-4-26*u,18*u,24*u)); P.feet('L',(J['anL'][0]*1.35,J['anL'][1]-.16*k+.30*u,J['anL'][2]+.06*u)); P.feet('R',(J['anR'][0]*1.45+.08*a*u,J['anR'][1]+.16*k+.36*u,J['anR'][2])); hands(P,k,V(*G_R)+V(-.40,.10,.24)*u,V(*G_L)+V(.42,.10,.10)*u)
    def flat(P, u, t=0):                                                      # u 0 standing, 1 on his back
        P.torso((0,.50*u*k,-.80*u*k-.055*k*(1-u)),(-88*u+7*(1-u),0,14*(1-u)),(4*(1-u)-2*u,0,0),(4*(1-u),0,0),(-6*(1-u)+4*u,0,0),(-4*(1-u)+6*u,18*u,20*u))
        a, b = V(.10,-.16,-1), V(.14,-1,-.12); P.chain('L','leg',a*(1-u)+(b+V(0,0,.40))*u,V(.0,.25,-1)*(1-u)+V(.10,-1,-.62)*u,V(0,-1,-.4)*(1-u)+V(.2,-.5,1)*u); P.chain('R','leg',a*V(-1,-1,1)*(1-u)+(b*V(-1,1,1)+V(0,0,.05))*u,V(0,.25,-1)*(1-u)+V(-.10,-1,-.05)*u,V(0,-1,-.4)*(1-u)+V(-.3,-.4,1)*u)
        P.chain('L','arm',V(.4,-.5,-.6)*(1-u)+V(1,.30,-.04)*u,V(-.1,-.8,.6)*(1-u)+V(.7,.8,-.02)*u); P.chain('R','arm',V(-.4,-.5,-.6)*(1-u)+V(-1,.15,-.04)*u,V(.1,-.8,.6)*(1-u)+V(-.9,-.3,-.02)*u)
    def fall(P, ph): flat(P, K(ph,[(0,0.),(.30,.40),(.52,1.),(.62,.93),(.72,1.),(1,1.)]))
    def getup(P, ph):
        u = K(ph,[(0,0.),(.45,.45),(1,1.)]); 
        if ph < .30: flat(P, 1-ph*.9)
        else: v = K(ph,[(.30,0.),(.65,.55),(1,1.)]); P.torso((0,.20*(1-v)*k,(-.50*(1-v)-.055*v)*k),(34*(1-v)+7*v,0,14*v),(16*(1-v)+5*v,0,0),(4,0,0),(-6,0,0),(-14*(1-v)-4*v,8*s2(ph*2)*(1-v),0)); P.feet('L',(J['anL'][0]*1.35,J['anL'][1]-.16*k*v-.12*(1-v),J['anL'][2])); P.feet('R',(J['anR'][0]*1.45,J['anR'][1]+(.16*v+.44*(1-v))*k,J['anR'][2]+.03),10+44*(1-v)); hands(P,k,V(-.30,-.40,.45)*(1-v)+V(*G_R)*v,V(.22,-.42,.62)*(1-v)+V(*G_L)*v)
    def taunt(P, ph): u = K(ph,[(0,0.),(.18,1.),(.85,1.),(1,0.)]); b = s2(ph*3); P.torso((0,0,-.055*k*(1-u)),(7-8*u,0,14*(1-u)),(5-6*u,0,0),(4-10*u,0,6*b*u),(-6,0,0),(-4-8*u,8*b*u,0)); stand(P,J,k,wide=1+.2*u); hands(P,k,V(*G_R)*(1-u)+(V(-.50,-.42,1.42)+V(0,.14*b,.10*b))*u,V(*G_L)*(1-u)+(V(.50,-.42,1.42)+V(0,.14*b,.10*b))*u,(-1,.4,-1),(1,.4,-1))
    def dizzy(P, t): a, b = s2(t), c2(t); P.torso((.10*a,.06*b,-.08*k),(4+8*b,9*a,14+8*a),(6,5*a,0),(8,4*a,8*b),(4,0,0),(12,14*a,18*b)); stand(P,J,k,wide=1.15,lift=(.03*max(0,a),.03*max(0,-a))); P.chain('L','arm',(.35,-.1+.2*b,-1),(.1,-.4,-1)); P.chain('R','arm',(-.35,-.1-.2*b,-1),(-.1,-.4,-1))
    def held(P, t): a = s2(t); P.torso((0,0,0),(0,4*a,0),(-6,0,0),(-6,0,0),(-6,0,0),(-14,10*a,0)); P.chain('L','arm',(1,.1,.3+.5*a),(.7,-.5,.6*a)); P.chain('R','arm',(-1,.1,.3-.5*a),(-.7,-.5,-.6*a)); P.chain('L','leg',(.16,-.25-.3*a,-1),(.1,.35,-1)); P.chain('R','leg',(-.16,-.25+.3*a,-1),(-.1,.35,-1))
    for n, f, d, s, lp in (('attack',attack,1.0,44,False),('stagger',stagger,.62,16,False),('fall',fall,.82,20,False),('getup',getup,1.0,22,False),('taunt',taunt,1.5,26,False),('dizzy',dizzy,1.5,18,True),('held',held,.55,10,True)): action(rig,J,n,f,d,s,lp)

CARD = dict(grizzly=grizzly, kjell=kjell, berit=berit, vondt=vondt, toller=toller, kongen=kongen)
if __name__ == '__main__':
    for name in sys.argv[1:] or CARD:
        t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30; C.EYES.clear(); C.CARDS['v'] = False; C.SOFT['v'] = name == 'berit'; globals()['head'] = C.head = C.face
        J, sc, paint, tris, N = CARD[name](); paint.base.pal['lash'] = ('#120d0b','#0c0908',.6,0,'x'); enlarge(sc, J, 1.10); paint.base.eyes = [q.c for q in sc.P if sc.mats[q.mat] == 'eye']; paint.base.mouth = J['head']+V(0,-.09,.015); pts = np.array(list(J.values())); lo, hi = pts.min(0)-V(.30,.46,.06), pts.max(0)+V(.30,.42,.30); rig = build_rig(name+'_rig', J); parts = [(name, sc, paint, tris, N, .0062)]
        if name == 'grizzly': q = coat(J); enlarge(q[0], J, 1.10) if 0 else None; parts.append(('coat', *q, .0085))
        for n, s, pt, tr, N_, vox in parts:
            v, t = mesh_from(s, lo, hi, vox); ob = bl_mesh(n, v, t); reduce_unwrap(ob, tr, face=(J['head']+(J['top']-J['head'])*.36, np.linalg.norm(J['top']-J['head'])*.72, 1.75) if n != 'coat' else None, spare=.35 if n != 'coat' else 1); em = bake(s, ob, N_, pt, f'{OUT}/{n}'); ob.data.materials.append(material(n, f'{OUT}/{n}', em, 1.4)); skin(ob, rig, s); print(n, len(ob.data.polygons), 'tris', flush=True)
        (griz if name == 'grizzly' else foe)(rig, J); f = f'{OUT}/{name}.glb'; bpy.ops.export_scene.gltf(filepath=f, export_format='GLB', export_animation_mode='NLA_TRACKS', export_image_format='WEBP', export_image_quality=84, export_optimize_animation_size=True, export_def_bones=False, export_yup=True, export_force_sampling=True); print('DONE', name, os.path.getsize(f)//1024, 'KB', round(time.time()-t0), 's', flush=True)
