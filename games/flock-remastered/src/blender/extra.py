"""Small props added after the street kit: the flare gun and the knife. Run after world.py: python3 extra.py"""
import os, sys, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import world; from world import *
from math import pi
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
bpy.ops.export_scene.gltf(filepath=f'{ASSETS}/extra.glb', export_format='GLB', export_yup=True); print('KB', os.path.getsize(f'{ASSETS}/extra.glb')//1024)
