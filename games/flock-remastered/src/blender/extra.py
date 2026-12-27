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
k = Kit('molotov'); k.lathe([(0,-.10),(.038,-.10),(.041,-.095),(.041,.03),(.034,.055),(.015,.085),(.014,.13),(.017,.135),(.017,.145),(0,.145)],'glass',n=16); k.tube((0,0,.135),(.012,.006,.19),.010,'rag',.016,n=7); k.tube((.012,.006,.185),(.016,.010,.25),.020,'flame',.003,n=7); k.done()
# The minigun: body, and the barrels on their own so they can spin. Barrel along z, sights at -y. The camera. The case it comes in.
world.PLAIN.update(brassy=('#d8a63a',.3,.85,.05), olive=('#4a5a34',.6,.1,0), hot=('#ff8a3a',.5,0,.8), lensy=('#2a3f66',.08,.2,.10), silver=('#cfd4d8',.3,.6,0), belt=('#c89a3a',.35,.7,0))
k = Kit('mini'); k.tube((0,0,-.20),(0,0,.02),.058,'black',n=18); k.tube((0,0,.02),(0,0,.12),.066,'gun',.060,n=18); k.tube((0,0,-.255),(0,0,-.20),.040,'gun',.058,n=16); k.box((0,.075,-.06), (.060,.060,.20), 'gun', b=.010); k.box((.0,.165,.02), (.120,.130,.17), 'olive', b=.012); k.box((0,.165,.108), (.085,.080,.006), 'brassy', b=.002)
[k.box((-.068-.004*abs(i-3),.045+.022*i,.02), (.012,.013,.055), 'belt', b=.003) for i in range(6)]; k.M = Matrix.Rotation(.25,4,'X'); k.box((0,.135,-.155), (.032,.15,.045), 'black', b=.010); k.M = Matrix(); k.box((0,-.105,-.03), (.022,.022,.20), 'black', b=.007); [k.box((0,-.078,z), (.018,.045,.022), 'black', b=.004) for z in (-.12,.06)]; k.ring((0,0,.115),.060,.007,'brassy',n=20,k=5); k.done()
k = Kit('mini_b'); [k.tube((.036*cos(a),.036*sin(a),.10),(.036*cos(a),.036*sin(a),.62),.0125,'gun',n=8) for a in np.linspace(0,2*pi,7)[:6]]; [k.tube((.036*cos(a),.036*sin(a),.612),(.036*cos(a),.036*sin(a),.624),.0075,'black',n=8) for a in np.linspace(0,2*pi,7)[:6]]; [k.tube((0,0,z),(0,0,z+w),.054,m,n=18) for z, w, m in ((.24,.018,'black'),(.42,.018,'black'),(.565,.026,'brassy'))]; k.tube((0,0,.10),(0,0,.60),.012,'black',n=8); k.done()
k = Kit('p_mini'); k.box((0,0,.18), (.80,.40,.36), 'olive', b=.03); k.box((0,0,.355), (.83,.43,.05), 'olive', b=.015); [k.box((x,0,.19), (.05,.415,.375), 'brassy', b=.008) for x in (-.27,.27)]; k.box((0,-.206,.17), (.34,.012,.10), 'brassy', b=.003); k.done()
k = Kit('camera'); k.box((0,0,0), (.150,.060,.095), 'black', b=.010); k.box((0,0,-.052), (.146,.056,.016), 'silver', b=.004); k.tube((0,-.028,.004),(0,-.085,.004),.036,'gun',.033,n=18); k.tube((0,-.084,.004),(0,-.088,.004),.026,'lensy',n=18); k.box((0,-.012,-.075), (.052,.040,.034), 'silver', b=.006); k.box((0,-.034,-.076), (.040,.004,.022), 'blocktop'); k.tube((.052,0,-.066),(.052,0,-.058),.011,'brassy',n=10); k.done()
bpy.ops.export_scene.gltf(filepath=f'{ASSETS}/extra.glb', export_format='GLB', export_yup=True); print('KB', os.path.getsize(f'{ASSETS}/extra.glb')//1024)
