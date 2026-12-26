"""The passengers' knife clips, one small file each: skeleton and motion only, played on the models from characters.py. python3 knife.py"""
import os, sys, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from characters import *
from animate import stab
for name in ('oldman', 'raincoat', 'nurse'):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30
    J, sc = CAST[name]()[:2]; enlarge(sc, J); rig = build_rig(name + '_rig', J); stab(name, rig, J); f = f'{ASSETS}/stab_{name}.glb'
    bpy.ops.export_scene.gltf(filepath=f, export_format='GLB', export_animation_mode='NLA_TRACKS', export_optimize_animation_size=True, export_def_bones=False, export_yup=True, export_force_sampling=True); print('KB', name, os.path.getsize(f)//1024)
