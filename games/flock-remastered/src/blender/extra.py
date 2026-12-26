"""Small props added after the street kit: the flare gun. Run after world.py: python3 extra.py"""
import os, sys, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import world; from world import *
world.PLAIN.update(orange=('#ff5a14',.42,0,.12), flaretip=('#ff4030',.5,0,.9))
bpy.ops.wm.read_factory_settings(use_empty=True)
k = Kit('flaregun')                                                          # barrel along z, sights at -y, like the other guns
k.tube((0,-.02,.02),(0,-.02,.40),.040,'orange',n=16); k.tube((0,-.02,.36),(0,-.02,.42),.047,'orange',.045,n=16); k.tube((0,-.02,.405),(0,-.02,.424),.034,'black',n=14); k.tube((0,-.02,-.02),(0,-.02,.05),.046,'gun',n=16)
k.box((0,.012,.05), (.052,.075,.17), 'orange', b=.012); k.box((0,-.07,.38), (.010,.022,.03), 'black', b=.003); k.box((0,-.072,.03), (.026,.018,.03), 'black', b=.004)
k.M = Matrix.Rotation(.30,4,'X'); k.box((0,.115,-.005), (.044,.17,.075), 'black', b=.016); [k.box((0,.075+.03*i,-.044), (.047,.008,.006), 'gun') for i in range(4)]; k.M = Matrix()
k.ring((0,.062,.075),.030,.0045,'gun',n=12,k=5); k.box((0,.05,.07), (.008,.034,.010), 'black', b=.002); k.box((0,-.045,-.035), (.018,.03,.03), 'gun', b=.004); [k.tube((s*.048,-.03+.0*s,.10+i*.055),(s*.048,.03,.10+i*.055),.016,'flaretip',n=10) for s in (1,) for i in range(3)]
k.done(); bpy.ops.export_scene.gltf(filepath=f'{ASSETS}/extra.glb', export_format='GLB', export_yup=True); print('KB', os.path.getsize(f'{ASSETS}/extra.glb')//1024)
