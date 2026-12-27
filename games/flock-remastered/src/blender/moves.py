"""Two more ways to use the club: over the head, and back the other way. Skeleton and motion only, played on hero.glb. python3 moves.py"""
import os, sys, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from characters import *
from animate import keys
def moves(rig, J):
    def stand(P, dip, step=.30): P.feet('L', (J['anL'][0]*1.15, J['anL'][1]-step*dip-.05, J['anL'][2])); P.feet('R', (J['anR'][0]*1.2, J['anR'][1]+.26*dip+.04, J['anR'][2]+.03*dip), 24*dip)
    def both(P, h, d, ph, a, b):
        P.ik('R', 'arm', h, (-1,.5,-.8), d); off = V(.09,.02,-.03); rest = (.38,-.08,.98); t = keys(ph, [(0,0.),(a,1.),(b,1.),(min(1,b+.22),0.),(1,0.)]); g = tuple(V(*rest)*(1-t)+(V(*h)+off)*t); P.ik('L', 'arm', g, (1,.6,-1), d if t > .5 else (.1,-.3,-1))
    def smash(P, ph):            # up on his toes, and everything he has straight down
        k = keys(ph, [(0,0.),(.16,-.8),(.30,.8),(.40,1.),(.58,.95),(1,0.)]); u = max(k,0); P.torso((0,-.16*u+.05*min(k,0),-.05-.17*u-.05*min(k,0)), (5+20*k,0,4*k), (8*k+8*u,0,0), (8*k+6*u,0,-3*k), (0,0,0), (-16*u,0,0)); stand(P, .25+.85*u, .36)
        both(P, keys(ph, [(0,(-.36,-.27,1.27)),(.16,(-.12,.06,1.92)),(.24,(-.06,-.42,1.86)),(.31,(-.02,-.66,1.10)),(.40,(-.02,-.60,.72)),(.58,(-.02,-.58,.74)),(1,(-.36,-.27,1.27))]), keys(ph, [(0,(-.42,-.38,.83)),(.16,(.05,.75,.55)),(.24,(.02,-.35,1)),(.31,(0,-1,-.05)),(.40,(0,-.85,-.55)),(.58,(0,-.85,-.5)),(1,(-.42,-.38,.83))]), ph, .10, .60)
    def back(P, ph):             # from the left hip, up and through to the right
        yaw = keys(ph, [(0,0.),(.16,46.),(.38,-52.),(.58,-60.),(1,0.)]); u = keys(ph, [(0,0.),(.36,1.),(.56,.8),(1,0.)]); P.torso((0,-.10*u,-.05-.07*u), (4+8*u,0,yaw*.35), (4*u,0,yaw*.3), (3*u,0,yaw*.4), (0,0,-yaw*.4), (-6*u,0,-yaw*.4)); stand(P, u)
        both(P, keys(ph, [(0,(-.36,-.27,1.27)),(.16,(.34,-.22,1.02)),(.26,(.12,-.62,1.16)),(.36,(-.40,-.56,1.40)),(.56,(-.58,-.20,1.52)),(1,(-.36,-.27,1.27))]), keys(ph, [(0,(-.42,-.38,.83)),(.16,(.80,.45,-.15)),(.26,(.45,-1,.05)),(.36,(-.85,-.6,.30)),(.56,(-.85,.45,.5)),(1,(-.42,-.38,.83))]), ph, .10, .50)
    action(rig, J, 'smash', smash, .50, 16, False); action(rig, J, 'back', back, .44, 15, False)
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30
J, sc = CAST['hero']()[:2]; enlarge(sc, J); rig = build_rig('hero_rig', J); moves(rig, J); f = f'{ASSETS}/hero_moves.glb'
bpy.ops.export_scene.gltf(filepath=f, export_format='GLB', export_animation_mode='NLA_TRACKS', export_optimize_animation_size=True, export_def_bones=False, export_yup=True, export_force_sampling=True); print('KB', os.path.getsize(f)//1024)
