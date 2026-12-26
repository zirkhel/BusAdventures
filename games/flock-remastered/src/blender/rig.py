"""Shared skeleton, weights and animation solver. Characters face -Y, Z up, metres."""
import numpy as np, bpy
from mathutils import Vector, Quaternion, Matrix, Euler
from math import sin, cos, pi, radians

def joints(h=1.0, w=1.0, arm=1.0):
    J = {'hips': (0,0,.96), 'spine': (0,0,1.08), 'chest': (0,0,1.26), 'neck': (0,.005,1.46), 'head': (0,-.015,1.525), 'top': (0,-.01,1.80)}
    for s, x in (('L', 1), ('R', -1)):
        J.update({'sh'+s: (x*.205*w,0,1.41), 'el'+s: (x*(.205*w+.20*arm),.01,1.41-.20*arm), 'wr'+s: (x*(.205*w+.385*arm),-.02,1.41-.385*arm), 'hd'+s: (x*(.205*w+.455*arm),-.03,1.41-.455*arm),
                  'hp'+s: (x*.095*w,0,.93), 'kn'+s: (x*.105*w,-.012,.51), 'an'+s: (x*.11*w,.02,.09), 'to'+s: (x*.115*w,-.13,.03)})
    return {k: np.array(v, float) * h for k, v in J.items()}

BONES = [('hips','hips','spine',None),('spine','spine','chest','hips'),('chest','chest','neck','spine'),('neck','neck','head','chest'),('head','head','top','neck')]
for S in 'LR': BONES += [('uarm'+S,'sh'+S,'el'+S,'chest'),('farm'+S,'el'+S,'wr'+S,'uarm'+S),('hand'+S,'wr'+S,'hd'+S,'farm'+S),
                         ('thigh'+S,'hp'+S,'kn'+S,'hips'),('shin'+S,'kn'+S,'an'+S,'thigh'+S),('foot'+S,'an'+S,'to'+S,'shin'+S)]

def build_rig(name, J):
    arm = bpy.data.armatures.new(name); ob = bpy.data.objects.new(name, arm); bpy.context.collection.objects.link(ob)
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob; bpy.ops.object.mode_set(mode='EDIT')
    for b, a, c, p in BONES:
        e = arm.edit_bones.new(b); e.head = J[a]; e.tail = J[c]; e.roll = 0
        if p: e.parent = arm.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT'); return ob

def skin(ob, rig, sc, tau=.022):
    co = np.array([v.co[:] for v in ob.data.vertices]); D = sc.raw(co); names = [b[0] for b in BONES]; W = np.zeros((len(co), len(names)))
    free = np.array([q.bone == 'auto' for q in sc.P]); D[:, free] = 9      # 'auto' parts follow whatever they sit on
    E = np.exp(-np.clip(D - D.min(1, keepdims=True), 0, .3) / tau)
    for i, q in enumerate(sc.P):
        if free[i]: continue
        for bn, w in ([(q.bone, 1)] if isinstance(q.bone, str) else q.bone): W[:, names.index(bn)] += E[:, i] * w
    me = ob.data; ed = np.array([e.vertices[:] for e in me.edges]); W /= W.sum(1, keepdims=True)
    deg = np.bincount(ed.ravel(), minlength=len(co))[:, None]
    for _ in range(4):
        A = np.zeros_like(W); np.add.at(A, ed[:, 0], W[ed[:, 1]]); np.add.at(A, ed[:, 1], W[ed[:, 0]]); W = .5 * W + .5 * A / np.maximum(deg, 1)
    lim = np.sort(W, 1)[:, -4][:, None]; W[W < lim] = 0; W[W < .02] = 0; W /= W.sum(1, keepdims=True)
    for j, n in enumerate(names):
        g = ob.vertex_groups.new(name=n)
        for i in np.nonzero(W[:, j])[0]: g.add([int(i)], float(W[i, j]), 'REPLACE')
    ob.parent = rig; m = ob.modifiers.new('rig', 'ARMATURE'); m.object = rig

def E3(x=0, y=0, z=0): return Euler((radians(x), radians(y), radians(z)), 'XYZ').to_quaternion()

class Pose:
    """Global-space posing: torso as Euler angles, limbs by two-bone IK or directions."""
    def __init__(s, J): s.J = {k: Vector(v) for k, v in J.items()}; s.Q = {}; s.P = {}
    def torso(s, off=(0,0,0), hips=(0,0,0), spine=(0,0,0), chest=(0,0,0), neck=(0,0,0), head=(0,0,0)):
        J = s.J; s.P['hips'] = J['hips'] + Vector(off); prev = Quaternion()
        for b, r, par, a in (('hips',hips,None,'hips'),('spine',spine,'hips','spine'),('chest',chest,'spine','chest'),('neck',neck,'chest','neck'),('head',head,'neck','head')):
            q = E3(*r); s.Q[b] = q if par is None else s.Q[par] @ q
            if par: s.P[b] = s.P[par] + s.Q[par] @ (J[a] - J[{'hips':'hips','spine':'spine','chest':'chest','neck':'neck'}[par]])
    def root(s, S, kind):
        par, j = ('chest', 'sh'+S) if kind == 'arm' else ('hips', 'hp'+S)
        return par, s.P[par] + s.Q[par] @ (s.J[j] - s.J[par])
    def _aim(s, b, a, c, d, parq): r = (parq @ (s.J[c] - s.J[a])).normalized(); s.Q[b] = r.rotation_difference(Vector(d).normalized()) @ parq
    def chain(s, S, kind, d1, d2, d3=None, twist=0):
        up, lo, en, a, m, w, e = ('uarm'+S,'farm'+S,'hand'+S,'sh'+S,'el'+S,'wr'+S,'hd'+S) if kind == 'arm' else ('thigh'+S,'shin'+S,'foot'+S,'hp'+S,'kn'+S,'an'+S,'to'+S)
        par, r = s.root(S, kind); s.P[up] = r; s._aim(up, a, m, d1, s.Q[par]); s.P[lo] = r + s.Q[up] @ (s.J[m] - s.J[a])
        s._aim(lo, m, w, d2, s.Q[up]); s.P[en] = s.P[lo] + s.Q[lo] @ (s.J[w] - s.J[m])
        if d3 is None: s.Q[en] = s.Q[lo].copy()
        else: s._aim(en, w, e, d3, s.Q[lo])
        if twist: s.Q[en] = Quaternion(s.Q[en] @ (s.J[e] - s.J[w]).normalized(), radians(twist)) @ s.Q[en]
    def ik(s, S, kind, tgt, pole, d3=None, twist=0):
        a, m, w = ('sh'+S,'el'+S,'wr'+S) if kind == 'arm' else ('hp'+S,'kn'+S,'an'+S)
        _, r = s.root(S, kind); l1 = (s.J[m]-s.J[a]).length; l2 = (s.J[w]-s.J[m]).length; v = Vector(tgt) - r; L = min(max(v.length, abs(l1-l2)+.01), (l1+l2)*.998); u = v.normalized()
        x = (l1*l1 - l2*l2 + L*L) / (2*L); h = max(l1*l1 - x*x, 0) ** .5; p = Vector(pole); p = (p - u * p.dot(u)).normalized()
        k = r + u*x + p*h; s.chain(S, kind, k - r, r + u*L - k, d3, twist)
    def feet(s, S, tgt, pitch=0, pole=(0,-1,0)):
        t = s.J['to'+S] - s.J['an'+S]; d = E3(pitch) @ t; s.ik(S, 'leg', tgt, pole, d)

def action(rig, J, name, fn, dur, n, loop=True, fps=30):
    act = bpy.data.actions.new(name); rig.animation_data_create(); rig.animation_data.action = act
    pb = rig.pose.bones; rest = {b.name: b.bone.matrix_local.to_quaternion() for b in pb}; prev = {}
    for i in range(n + 1):
        ph = i / n; P = Pose(J); fn(P, (ph % 1.0) if loop else ph); f = ph * dur * fps
        for b, _, _, par in BONES:
            loc = P.Q[b] if par is None else P.Q[par].inverted() @ P.Q[b]      # rotation in armature axes
            q = rest[b].inverted() @ loc @ rest[b]
            if b in prev and prev[b].dot(q) < 0: q.negate()
            prev[b] = q; pb[b].rotation_mode = 'QUATERNION'; pb[b].rotation_quaternion = q; pb[b].keyframe_insert('rotation_quaternion', frame=f)
        pb['hips'].location = rest['hips'].inverted() @ (P.P['hips'] - Vector(J['hips'])); pb['hips'].keyframe_insert('location', frame=f)
    tr = rig.animation_data.nla_tracks.new(); tr.name = name; st = tr.strips.new(name, 0, act); rig.animation_data.action = None
    for b in pb: b.rotation_quaternion = (1,0,0,0); b.location = (0,0,0)
