"""Small props added after the street kit: the flare gun and the knife. Run after world.py: python3 extra.py"""
import os, sys, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import world; from world import *
from math import pi, sin, cos
world.PLAIN.update(orange=('#ff5a14',.42,0,.12), flaretip=('#ff4030',.5,0,.9))
bpy.ops.wm.read_factory_settings(use_empty=True)
k = Kit('flaregun')                                                          # barrel along z, sights at -y, like the other guns
k.tube((0,-.02,.02),(0,-.02,.40),.040,'orange',n=16); k.tube((0,-.02,.36),(0,-.02,.42),.047,'orange',.045,n=16); k.tube((0,-.02,.405),(0,-.02,.424),.034,'black',n=14); k.tube((0,-.02,-.02),(0,-.02,.05),.046,'gun',n=16)
k.box((0,.012,.05), (.052,.075,.17), 'orange', b=.012); k.box((0,-.07,.38), (.010,.022,.03), 'black', b=.003); k.box((0,-.072,.03), (.026,.018,.03), 'black', b=.004)
k.M = Matrix.Rotation(.30,4,'X'); k.box((0,.115,-.005), (.044,.17,.075), 'black', b=.016); [k.box((0,.075+.03*i,-.044), (.047,.008,.006), 'gun') for i in range(4)]; k.M = Matrix()
k.ring((0,.062,.075),.030,.0045,'gun',n=12,k=5); k.box((0,.05,.07), (.008,.034,.010), 'black', b=.002); k.box((0,-.045,-.035), (.018,.03,.03), 'gun', b=.004); [k.tube((s*.048,-.03+.0*s,.10+i*.055),(s*.048,.03,.10+i*.055),.016,'flaretip',n=10) for s in (1,) for i in range(3)]
world.PLAIN.update(blade=('#cfd8de',.24,.55,.10), edge=('#f4f8fa',.16,.4,.22), grip=('#2a1c14',.55,0,0), rivet=('#c9a24a',.35,.7,0), collar=('#7d858c',.35,.6,0), block=('#8a5a30',.8,0,0), blocktop=('#a8774a',.75,0,0))
def knife(k, z0=0):                                                           # blade along z, edge at -y
    k.box((0,0,.045), (.026,.034,.17), 'grip', b=.009); [k.tube((-.0145,0,z),(.0145,0,z),.005,'rivet',n=8) for z in (-.005,.045,.095)]; k.box((0,-.004,.135), (.030,.046,.018), 'collar', b=.004)
    O = [(.022,.142),(.022,.36),(.010,.455),(-.014,.40),(-.034,.30),(-.040,.142)]
    for x in (-1,1): p = [(x*.0045,y,z) for y,z in O]; k.face(p if x > 0 else p[::-1], 'blade'); e = [(x*.0052,-.027,.142),(x*.0052,-.022,.30),(x*.0052,-.004,.40),(x*.0052,.008,.447),(x*.0052,-.014,.40),(x*.0052,-.034,.30),(x*.0052,-.040,.142)]; k.face(e if x > 0 else e[::-1], 'edge')
    for (y0,z0_),(y1,z1) in zip(O, O[1:]): k.face([(-.0045,y0,z0_),(.0045,y0,z0_),(.0045,y1,z1),(-.0045,y1,z1)], 'blade')
k.done(); k = Kit('knife'); knife(k); k.done()
k = Kit('p_kniv'); k.box((0,0,.12), (.56,.40,.22), 'block', b=.03); k.box((0,0,.235), (.50,.34,.012), 'blocktop', b=.004)      # stuck in a chopping block
k.M = Matrix.Translation((.02,0,.92)) @ Matrix.Rotation(-.20,4,'Y') @ Matrix.Rotation(pi,4,'X') @ Matrix.Rotation(pi/2,4,'Z') @ Matrix.Scale(1.65,4); knife(k); k.M = Matrix(); k.done()
k = Kit('cleaver'); k.box((0,0,.045), (.030,.038,.18), 'grip', b=.010); [k.tube((-.0165,0,z),(.0165,0,z),.005,'rivet',n=8) for z in (0,.09)]; k.box((0,-.045,.27), (.010,.155,.27), 'blade', b=.003); k.box((0,-.125,.27), (.006,.012,.268), 'edge', b=.002); k.tube((-.007,.005,.375),(.007,.005,.375),.012,'grip',n=12); k.done()
k = Kit('pistol'); k.box((0,-.03,.07), (.030,.040,.215), 'black', b=.007); k.box((0,-.005,.05), (.026,.022,.16), 'gun', b=.004); k.M = Matrix.Rotation(.22,4,'X'); k.box((0,.055,-.005), (.028,.12,.052), 'black', b=.008); k.M = Matrix(); k.ring((0,.022,.045),.020,.004,'gun',n=10,k=5); k.box((0,-.053,.165), (.006,.010,.012), 'gun', b=.001); k.done()
# The ronin's sword along z, edge at -y, and the scabbard it lives in (same origin, so one drops into the other). The molotov.
world.PLAIN.update(steel2=('#dfe7ec',.14,.7,.18), hamon=('#ffffff',.22,.3,.30), wrapg=('#1b1626',.7,0,0), gold=('#d9a63c',.3,.9,.05), lacquer=('#8e1820',.22,.1,0), glass=('#5a7f3c',.12,0,.10), rag=('#e6dcc6',.9,0,0), flame=('#ffb040',.6,0,2.2))
def katana(k, blade=True):
    k.tube((0,.0,-.13),(0,.004,.13),.0155,'wrapg',n=10); [k.ring((0,.002,z),.0165,.0028,'gold',n=8,k=4) for z in np.linspace(-.10,.10,6)]; k.tube((0,0,-.142),(0,0,-.128),.0175,'gold',n=10); k.lathe([(0,.132),(.040,.132),(.043,.137),(.040,.142),(0,.142)],'gold',n=18)
    if not blade: return
    Z = np.linspace(.142,.92,12); y = lambda z: .052*((z-.142)/.78)**2
    for a, b in zip(Z, Z[1:]):
        last = b == Z[-1]; wa, wb = .030, (.004 if last else .030)
        for x in (-1,1):
            f = [(x*.0042,y(a)+.002,a),(x*.0042,y(b)+.002,b),(x*.0042,y(b)-wb*.60,b),(x*.0042,y(a)-wa*.60,a)]; k.face(f if x < 0 else f[::-1], 'steel2'); e = [(x*.0042,y(a)-wa*.60,a),(x*.0042,y(b)-wb*.60,b),(0,y(b)-wb,b),(0,y(a)-wa,a)]; k.face(e if x < 0 else e[::-1], 'hamon')
        k.face([(-.0042,y(a)+.002,a),(-.0042,y(b)+.002,b),(.0042,y(b)+.002,b),(.0042,y(a)+.002,a)], 'steel2')
k = Kit('katana'); katana(k); k.done(); k = Kit('katana_in'); katana(k, False); k.done()
k = Kit('saya'); Z = np.linspace(.146,.95,10); [k.tube((0,.050*((a-.142)/.78)**2-.012,a),(0,.050*((b-.142)/.78)**2-.012,b+.004),.0225,'lacquer',n=10) for a, b in zip(Z, Z[1:])]; k.ring((0,-.012,.152),.0235,.004,'gold',n=12,k=5); k.ring((0,-.006,.30),.0245,.007,'rag',n=12,k=5); k.done()
# The ninja's: a straight blade, the scabbard for his back, and a star with six points.
def ninjato(k, blade=True):
    k.tube((0,0,-.13),(0,0,.13),.0160,'wrapg',n=8); [k.ring((0,0,z),.0170,.0028,'steel2',n=8,k=4) for z in np.linspace(-.10,.10,5)]; k.box((0,0,.137), (.072,.072,.010), 'gun', b=.002)
    if not blade: return
    for x in (-1,1):
        f = [(x*.0045,.017,.142),(x*.0045,.017,.80),(x*.0045,-.006,.77),(x*.0045,-.010,.142)]; k.face(f if x < 0 else f[::-1], 'steel2'); e = [(x*.0045,-.010,.142),(x*.0045,-.006,.77),(0,-.016,.755),(0,-.021,.142)]; k.face(e if x < 0 else e[::-1], 'hamon'); t = [(x*.0045,.017,.80),(0,.017,.865),(0,-.016,.755),(x*.0045,-.006,.77)]; k.face(t if x < 0 else t[::-1], 'steel2')
    k.face([(-.0045,.017,.142),(-.0045,.017,.80),(.0045,.017,.80),(.0045,.017,.142)], 'steel2')
k = Kit('ninjato'); ninjato(k); k.done(); k = Kit('ninjato_in'); ninjato(k, False); k.box((0,0,.50), (.034,.058,.70), 'black', b=.010); [k.box((0,0,z), (.040,.064,.030), m, b=.006) for z, m in ((.165,'gun'),(.34,'rag'),(.84,'gun'))]; k.done()
k = Kit('star6')
for i in range(6):
    a = i*pi/3; P = lambda r, o, y=0: (r*cos(a+o), y, r*sin(a+o)); tip, l, r_ = P(.105,0), P(.040,-pi/6), P(.040,pi/6)
    for y in (-.007,.007): m = P(.034,0,y); m0 = (0,y,0); L_, R_ = P(.040,-pi/6), P(.040,pi/6); [k.face(f if y > 0 else f[::-1], g) for f, g in (([m,tip,R_],'steel2'),([m,L_,tip],'hamon'),([m0,m,R_],'gun'),([m0,L_,m],'gun'))]
k.ring((0,0,0),.014,.004,'black',n=10,k=5); k.done()
k = Kit('molotov'); k.lathe([(0,-.10),(.038,-.10),(.041,-.095),(.041,.03),(.034,.055),(.015,.085),(.014,.13),(.017,.135),(.017,.145),(0,.145)],'glass',n=16); k.tube((0,0,.135),(.012,.006,.19),.010,'rag',.016,n=7); k.tube((.012,.006,.185),(.016,.010,.25),.020,'flame',.003,n=7); k.done()
# The minigun: body, and the barrels on their own so they can spin. Barrel along z, sights at -y. The camera. The case it comes in.
world.PLAIN.update(brassy=('#d8a63a',.3,.85,.05), olive=('#4a5a34',.6,.1,0), hot=('#ff8a3a',.5,0,.8), lensy=('#2a3f66',.08,.2,.10), silver=('#cfd4d8',.3,.6,0), belt=('#c89a3a',.35,.7,0))
k = Kit('mini'); k.tube((0,0,-.20),(0,0,.02),.058,'black',n=18); k.tube((0,0,.02),(0,0,.12),.066,'gun',.060,n=18); k.tube((0,0,-.255),(0,0,-.20),.040,'gun',.058,n=16); k.box((0,.075,-.06), (.060,.060,.20), 'gun', b=.010); k.box((.0,.165,.02), (.120,.130,.17), 'olive', b=.012); k.box((0,.165,.108), (.085,.080,.006), 'brassy', b=.002)
[k.box((-.068-.004*abs(i-3),.045+.022*i,.02), (.012,.013,.055), 'belt', b=.003) for i in range(6)]; k.M = Matrix.Rotation(.25,4,'X'); k.box((0,.135,-.155), (.032,.15,.045), 'black', b=.010); k.M = Matrix(); k.box((0,-.105,-.03), (.022,.022,.20), 'black', b=.007); [k.box((0,-.078,z), (.018,.045,.022), 'black', b=.004) for z in (-.12,.06)]; k.ring((0,0,.115),.060,.007,'brassy',n=20,k=5); k.done()
k = Kit('mini_b'); [k.tube((.036*cos(a),.036*sin(a),.10),(.036*cos(a),.036*sin(a),.62),.0125,'gun',n=8) for a in np.linspace(0,2*pi,7)[:6]]; [k.tube((.036*cos(a),.036*sin(a),.612),(.036*cos(a),.036*sin(a),.624),.0075,'black',n=8) for a in np.linspace(0,2*pi,7)[:6]]; [k.tube((0,0,z),(0,0,z+w),.054,m,n=18) for z, w, m in ((.24,.018,'black'),(.42,.018,'black'),(.565,.026,'brassy'))]; k.tube((0,0,.10),(0,0,.60),.012,'black',n=8); k.done()
k = Kit('p_mini'); k.box((0,0,.18), (.80,.40,.36), 'olive', b=.03); k.box((0,0,.355), (.83,.43,.05), 'olive', b=.015); [k.box((x,0,.19), (.05,.415,.375), 'brassy', b=.008) for x in (-.27,.27)]; k.box((0,-.206,.17), (.34,.012,.10), 'brassy', b=.003); k.done()
k = Kit('camera'); k.box((0,0,0), (.150,.060,.095), 'black', b=.010); k.box((0,0,-.052), (.146,.056,.016), 'silver', b=.004); k.tube((0,-.028,.004),(0,-.085,.004),.036,'gun',.033,n=18); k.tube((0,-.084,.004),(0,-.088,.004),.026,'lensy',n=18); k.box((0,-.012,-.075), (.052,.040,.034), 'silver', b=.006); k.box((0,-.034,-.076), (.040,.004,.022), 'blocktop'); k.tube((.052,0,-.066),(.052,0,-.058),.011,'brassy',n=10); k.done()
# The tazer: a fat yellow pistol with two prongs. The bus stop sign, torn up with its pole and its lump of concrete still on. And what they lie in.
world.PLAIN.update(taz=('#f2c21a',.38,0,.08), volt=('#8fe6ff',.3,0,2.6), signb=('#1f5fae',.4,.1,.10), signw=('#eef2f4',.45,0,.12), signy=('#f0bb1e',.45,0,.10), pole=('#9aa2a8',.38,.8,0), rustp=('#6b3a22',.85,.1,0), conc=('#6d6f6e',.95,0,0), gorep=('#6a0d10',.25,0,0))
k = Kit('tazer'); k.box((0,-.03,.10), (.070,.075,.26), 'taz', b=.014); k.box((0,-.03,.10), (.074,.030,.20), 'black', b=.006); k.box((0,-.03,.245), (.060,.066,.04), 'black', b=.008); [k.tube((s*.018,-.035,.26),(s*.018,-.035,.325),.0065,'pole',.0035,n=8) for s in (-1,1)]; k.tube((-.018,-.035,.322),(.018,-.035,.322),.0045,'volt',n=6); k.box((0,-.071,.05), (.030,.010,.07), 'volt', b=.002)
k.M = Matrix.Rotation(.24,4,'X'); k.box((0,.085,.02), (.050,.17,.072), 'black', b=.015); [k.box((0,.05+.03*i,-.018), (.053,.008,.006), 'taz') for i in range(4)]; k.M = Matrix(); k.ring((0,.030,.105),.026,.0045,'black',n=12,k=5); k.box((0,.024,.10), (.009,.030,.012), 'taz', b=.002); k.done()
def sign(k):
    k.tube((0,0,-.30),(0,0,.84),.0155,'pole',n=10); [k.tube((0,0,z),(0,0,z+w),.0172,'rustp',n=10) for z, w in ((-.30,.05),(.32,.10),(.70,.05))]; k.tube((0,0,-.10),(0,0,.12),.020,'black',n=10)
    k.lathe([(0,-.37),(.040,-.36),(.058,-.325),(.050,-.285),(.018,-.27)],'conc',n=8)
    def plate(z0, z1, w, th, m, y=0): k.box((0,y,(z0+z1)/2), (w,th,z1-z0), m, b=.004)
    plate(.86,1.30,.42,.014,'signb'); plate(.875,1.285,.390,.017,'signw'); plate(.888,1.272,.364,.019,'signb'); plate(.80,.855,.34,.014,'signy')
    for s in (-1,1):                                                     # the bus on it, both sides
        y = s*.0105; b = lambda x, z, w, h, m: k.box((x,y,z), (w,.004 if m == 'signw' else .008,h), m); b(0,1.095,.236,.175,'signw'); [b(x,1.125,.052,.058,'signb') for x in (-.078,-.012,.054)]; b(.100,1.118,.018,.075,'signb'); [k.tube((x,y-.003,1.005),(x,y+.003,1.005),.025,'signw',n=14) for x in (-.066,.066)]; [k.tube((x,y-.0045,1.005),(x,y+.0045,1.005),.012,'signb',n=12) for x in (-.066,.066)]; [b(-.12+i*.048,.828,.030,.020,'black') for i in range(6)]
        for q, (x0, z0, r0) in enumerate(((.125,1.215,.050),(.060,1.245,.022),(.150,1.120,.020),(.095,1.165,.013),(-.150,.930,.030),(-.105,.955,.012),(.02,.93,.010))):   # what is left of the last ones
            f = [(x0+cos(a)*r0*(1+.38*sin(a*3+q*2.1)+.22*sin(a*5+q)), s*.0152, z0+sin(a)*r0*(1+.38*sin(a*3+q*2.1)+.22*sin(a*5+q))) for a in np.linspace(0,2*pi,19)[:18]]; c = (x0, s*.0152, z0); [k.face([c,f[n],f[(n+1)%18]][::s], 'gorep') for n in range(18)]
k = Kit('bussign'); sign(k); k.done()
k = Kit('p_tazer'); k.box((0,0,.15), (.66,.38,.28), 'black', b=.03); k.box((0,0,.305), (.69,.41,.05), 'taz', b=.015); [k.box((x,0,.16), (.05,.395,.29), 'taz', b=.006) for x in (-.23,.23)]; [k.face(p, 'volt') for p in ([(.03,-.196,.24),(-.06,-.196,.145),(-.005,-.196,.145),(-.03,-.196,.05),(.06,-.196,.155),(.005,-.196,.155)],)]
k.M = Matrix.Translation((.16,.03,.385)) @ Matrix.Rotation(-pi/2,4,'Y') @ Matrix.Rotation(pi,4,'Z') @ Matrix.Scale(1.45,4); 
k.box((0,-.03,.10), (.070,.075,.26), 'taz', b=.014); k.box((0,-.03,.10), (.074,.030,.20), 'black', b=.006); k.box((0,-.03,.245), (.060,.066,.04), 'black', b=.008); [k.tube((s*.018,-.035,.26),(s*.018,-.035,.325),.0065,'pole',.0035,n=8) for s in (-1,1)]; k.box((0,.085,.0), (.050,.13,.072), 'black', b=.015); k.M = Matrix(); k.done()
k = Kit('p_skilt'); k.lathe([(0,0),(.27,0),(.30,.04),(.27,.13),(.12,.18),(0,.18)],'conc',n=9); k.M = Matrix.Translation((0,0,.32)) @ Matrix.Rotation(.10,4,'Y') @ Matrix.Rotation(.35,4,'Z') @ Matrix.Scale(.98,4); sign(k); k.M = Matrix(); k.done()
# The last weapon: a repeating crossbow with a magazine on top, and its bolt with a charge behind the barbs. And the case.
world.PLAIN.update(charge=('#c4261c',.35,.2,.10), hotled=('#ff5a3a',.4,0,2.8), str_=('#e9e2d0',.7,0,.10), oak=('#6d4526',.62,0,0), carbon=('#23262c',.45,.4,0))
def xbolt(k, z0=0):
    k.tube((0,0,z0-.40),(0,0,z0+.40),.0115,'carbon',n=8); k.lathe([(0,.40),(.021,.40),(.027,.43),(.010,.50),(0,.56)],'steel2',n=8) if not z0 else k.tube((0,0,z0+.40),(0,0,z0+.50),.018,'steel2',.002,n=8)
    [k.face(f, 'steel2') for s in (0,1,2) for c, d in ((cos(s*2.094),sin(s*2.094)),) for f in ([(c*.010,d*.010,z0+.46),(c*.052,d*.052,z0+.355),(c*.012,d*.012,z0+.39)],[(c*.012,d*.012,z0+.39),(c*.052,d*.052,z0+.355),(c*.010,d*.010,z0+.46)])]
    k.tube((0,0,z0+.12),(0,0,z0+.33),.027,'charge',n=12); [k.ring((0,0,z0+z),.028,.004,'brassy',n=12,k=4) for z in (.135,.315)]; k.ring((0,0,z0+.225),.028,.0055,'hotled',n=12,k=4)
    for s in range(3): c, d = cos(s*2.094+.5), sin(s*2.094+.5); [k.face(f, 'charge') for f in ([(c*.01,d*.01,z0-.39),(c*.046,d*.046,z0-.38),(c*.040,d*.040,z0-.26),(c*.01,d*.01,z0-.22)],[(c*.01,d*.01,z0-.22),(c*.040,d*.040,z0-.26),(c*.046,d*.046,z0-.38),(c*.01,d*.01,z0-.39)])]
k = Kit('xbolt'); xbolt(k); k.done()
k = Kit('xbow'); k.box((0,.022,.13), (.046,.050,.62), 'oak', b=.012); k.box((0,.050,-.24), (.042,.105,.16), 'oak', b=.016); k.box((0,.050,-.325), (.046,.125,.020), 'black', b=.006); k.box((0,-.010,.16), (.030,.014,.56), 'pole', b=.004)
k.M = Matrix.Rotation(.24,4,'X'); k.box((0,.115,-.055), (.034,.13,.050), 'black', b=.012); k.M = Matrix(); k.ring((0,.066,.01),.024,.004,'gun',n=12,k=5)
k.box((0,-.085,.10), (.058,.130,.26), 'carbon', b=.010); k.box((0,-.155,.10), (.064,.016,.27), 'brassy', b=.004); [k.box((s*.030,-.085,.10+.052*i), (.004,.085,.014), 'hotled' if i == 1 else 'pole', b=.001) for s in (-1,1) for i in (-1,0,1)]; k.box((0,-.030,-.045), (.022,.022,.12), 'pole', b=.006); k.tube((.0,-.05,-.10),(.0,-.14,-.12),.010,'pole',n=8); k.tube((-.05,-.14,-.12),(.05,-.14,-.12),.013,'black',n=8)
k.box((0,.006,.42), (.085,.062,.075), 'gun', b=.012)
for s in (-1,1):
    P = [(.035*s,.0,.425),(.13*s,.0,.435),(.23*s,.0,.405),(.315*s,.0,.335)]
    for i,(a,b) in enumerate(zip(P, P[1:])): k.tube(a, b, .017-.003*i, 'pole', .014-.003*i, n=8); k.tube((a[0],a[1]-.016,a[2]-.006), (b[0],b[1]-.016,b[2]-.006), .009-.0015*i, 'charge', .0075-.0015*i, n=6)
    k.tube((.315*s,-.020,.330),(.315*s,.020,.330),.028,'brassy',n=14); k.tube((.315*s,-.024,.330),(.315*s,.024,.330),.010,'black',n=8); k.tube((.315*s,-.006,.318),(0,-.018,.085),.0045,'str_',n=6); k.tube((.315*s,.010,.318),(.045*s,.010,.38),.0035,'str_',n=5)
k.M = Matrix.Translation((0,-.026,.10)) @ Matrix.Scale(.62,4); xbolt(k, .30); k.M = Matrix(); k.done()
k = Kit('p_xbow'); k.box((0,0,.16), (.78,.40,.30), 'carbon', b=.03); k.box((0,0,.325), (.81,.43,.05), 'charge', b=.015); [k.box((x,0,.17), (.05,.415,.31), 'brassy', b=.008) for x in (-.27,.27)]; k.box((0,-.206,.16), (.30,.010,.09), 'hotled', b=.003); k.done()
bpy.ops.export_scene.gltf(filepath=f'{ASSETS}/extra.glb', export_format='GLB', export_yup=True); print('KB', os.path.getsize(f'{ASSETS}/extra.glb')//1024)
