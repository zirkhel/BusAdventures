"""The pictures on the cards. Not screenshots: the full sculpts, at twice the detail the game can afford, lit and rendered in Cycles.
python3 portrait.py nurse walker ...   (writes $FLOCK_WORK/p_<name>.png)   SIZE=640 SAMPLES=96"""
import os, sys, bpy, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from math import sin, cos, pi, radians
from mathutils import Vector, Matrix, Quaternion, Euler
import characters as C, animate as AN, idles as ID, rig as RG
from characters import *
import heads as HD; from scipy.spatial import cKDTree
W_ = int(os.environ.get('SIZE', 640)); SPP = int(os.environ.get('SAMPLES', 96)); RAW = f'{OUT}/world_raw.glb'
FIX = Matrix.Rotation(-pi/2, 4, 'X')                                      # blender's prop axes as the game sees them
lin = lambda c: np.where(c <= .04045, c/12.92, ((np.clip(c,0,1)+.055)/1.055)**2.4)
KIND = dict(skin=(1,0,0), weave=(0,1,0), stripe=(0,1,0), plaid=(0,1,0), floral=(0,1,0), camo=(0,1,0), vest=(0,1,0), hair=(0,0,1))

def strands(sc, paint, p, t, D, J, rig, name):
    """Real hair on top of the sculpted lump, combed the way it lies."""
    rng = np.random.default_rng(3); X_ = rig.matrix_world @ rig.pose.bones['head'].matrix @ rig.pose.bones['head'].bone.matrix_local.inverted(); f = np.linalg.norm(J['top']-J['head'])/.275
    a, b, c = p[t[:,0]], p[t[:,1]], p[t[:,2]]; nn = np.cross(b-a, c-a); ar = np.linalg.norm(nn, axis=1); nn /= ar[:,None]+1e-12
    for k, mat in enumerate(sc.mats):
        q = paint.pal.get(mat)
        if not q or q[4] != 'hair': continue
        w = (D[t] == k).all(1)*(a[:,2] > J['neck'][2]-.35); area = (ar*w).sum()/2
        if area < 2e-5: continue
        n = int(min(34000, area*1.5e6)); i = rng.choice(len(t), n, p=ar*w/(ar*w).sum()); u, v = rng.random(n), rng.random(n); fl = u+v > 1; u[fl], v[fl] = 1-u[fl], 1-v[fl]; root = a[i]+(b-a)[i]*u[:,None]+(c-a)[i]*v[:,None]; N = nn[i]
        rel = (root-J['head'])/f; brow = (np.abs(rel[:,2]-.140) < .022)*(rel[:,1] < -.055)*(name not in HD.FACES_); beard = rel[:,2] < .075; L = np.where(brow, .010, np.where(beard*(rel[:,1] < .0), .030 if name not in ('cop','tourist','bouncer') else .006, np.where((rel[:,1] < -.045)*(rel[:,2] < .20), .020, .052)))*f*rng.uniform(.6,1.25,n)
        down = np.tile(V(0,.0,-1.), (n,1)); top = rel[:,2] > .185; down[top] = V(0,.9,-.25); down[brow] = np.stack([np.sign(rel[brow,0])*1., np.zeros(brow.sum()), np.full(brow.sum(), .25)], 1)
        if name == 'punk' : down = np.tile(V(0,.1,1.), (n,1))
        clump = np.stack([noise(root, 55, 3), noise(root, 55, 4), noise(root, 55, 5)], 1)*.45; d = down+clump; d -= N*(d*N).sum(1, keepdims=True); d /= np.linalg.norm(d, axis=1, keepdims=True)+1e-9; K = 8; rn = rng.random(n); pos = np.zeros((n,K,3)); cur = root-N*.0008; lift = np.where(brow, .30, np.where(beard, .16, .05))[:,None]
        for h in range(K):
            pos[:,h] = cur; z = d+N*(lift*(1-h/K)-.05)+V(0,0,-.10)*h/K*(name != 'punk'); z /= np.linalg.norm(z, axis=1, keepdims=True); cur = cur+z*(L/(K-1))[:,None]
            if name != 'punk':
                fd = sc.field(cur); g = np.stack([sc.field(cur+e)-sc.field(cur-e) for e in np.eye(3)*.003], 1); g /= np.linalg.norm(g, axis=1, keepdims=True)+1e-9; want = np.where(brow, .0016, np.where(beard, .0045, .0035))*(h+1)/K*(.5+rn); cur = cur+g*np.clip(want-fd, -.012, .012)[:,None]
        M = np.array(X_); pw = pos.reshape(-1,3)@M[:3,:3].T+M[:3,3]; hc = bpy.data.hair_curves.new('h'); hc.add_curves([K]*n); hc.position_data.foreach_set('vector', pw.astype(np.float32).ravel()); rad = hc.attributes.get('radius') or hc.attributes.new('radius','FLOAT','POINT'); rad.data.foreach_set('value', np.tile(np.linspace(1,.25,K)*.00042*f, n).astype(np.float32))
        o = bpy.data.objects.new('hair', hc); bpy.context.collection.objects.link(o); m = bpy.data.materials.new('hair'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); hb = nt.nodes.new('ShaderNodeBsdfHairPrincipled'); hb.parametrization = 'COLOR'; hb.inputs['Color'].default_value = (*lin((H(q[0])*.5+H(q[1])*.5)*.72),1); hb.inputs['Roughness'].default_value = .32; hb.inputs['Radial Roughness'].default_value = .45; ou = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(hb.outputs[0], ou.inputs[0]); hc.materials.append(m); o['turn'] = 1
def coats(h, eye, X_):
    """The hair of the new heads: every coat the game wears as a shell is grown here, strand by strand, out of the face."""
    rng = np.random.default_rng(5); T = cKDTree(h.v3); M = np.array(X_); tr = np.array([t for f in h.f1 for t in ((f[0],f[1],f[2]),(f[0],f[2],f[3]))]); v = h.v1; a, b, c = v[tr[:,0]], v[tr[:,1]], v[tr[:,2]]; ar = np.linalg.norm(np.cross(b-a,c-a), axis=1)/2; k = h.k; K = 9
    todo = h.coats(); size = abs(np.linalg.det(M[:3,:3]))**(1/3)
    if h.r['scalp'] == 'buzz' or (h.r['scalp'] == 'bald' and h.name == 'bouncer'): todo.append(('fuzz', h.scalp(h.v1, h.x1['ears']), None, None))
    if h.r['stub']: todo.append(('stub', h.beardy(h.v1, h.x1['lips'], 'full'), None, None))
    if h.r['brow'] and not h.r.get('browfur',1): todo.append(('brows', h.browm(h.v1), None, None))
    for nm, m, th, dn in todo:
        w = np.clip(m[tr].mean(1)*1.15-.12,0,1)*ar
        if w.sum() < 1e-7: continue
        n = int(min(60000, w.sum()*dict(hair=5.2e6,beard=5.5e6,brows=5e6,fuzz=2.2e6,stub=2.4e6)[nm]*(.5 if h.dead else 1))); i = rng.choice(len(tr), n, p=w/w.sum()); u, q = rng.random(n), rng.random(n); f = u+q > 1; u[f], q[f] = 1-u[f], 1-q[f]; P = a[i]+(b-a)[i]*u[:,None]+(c-a)[i]*q[:,None]; g = np.array(m)[tr[i]].mean(1)
        def surf(x): d, j = T.query(x); N = h.n3[j]; return ((x-h.v3[j])*N).sum(1), N
        _, N = surf(P); cl = np.stack([noise(P/k,60,s) for s in (3,4,5)],1)*.45+np.stack([noise(P/k,260,s) for s in (6,7,8)],1)*.30; z = P[:,2]/h.top; down = np.tile(V(0,.15,-1.),(n,1)); rad = .00036*k*size
        if nm == 'hair': L = (.010+.016*h.r.get('hlen',1.))*(.65+.35*g); up = z > .55; down[up] = V(0,-.9,.05) if h.name in ('raincoat','ronin') else V(.35,.9,.1); want = .0052*h.r.get('hlen',1.)*np.ones(n)
        elif nm == 'beard': L = np.clip(th(P)*1.6+(dn(P) if callable(dn) else 0)*1.15,.006,.075)*(.55+.45*g); want = np.minimum(th(P)*k,.014); down = np.stack([-P[:,0]*3*(h.r['beard'] != 'moustache')+np.sign(P[:,0])*.9*(h.r['beard'] == 'moustache'),np.full(n,-.12),np.full(n,-1.)],1)
        elif nm == 'brows': L = np.full(n,.0085 if h.r.get('browfur',1) else .0060); want = np.full(n,.0011); down = np.stack([np.sign(P[:,0]),np.zeros(n),np.full(n,.30)],1); rad *= .85
        else: L = np.full(n,.0022 if nm == 'stub' else .0032); want = np.full(n,.0016); rad *= .7
        if h.r.get('curl') and nm == 'hair': cl = np.stack([noise(P/k,230,s) for s in (3,4,5)],1)*1.6; L = L*.75
        L = L*k*rng.uniform(.6,1.2,n); d = down+cl; d -= N*(d*N).sum(1)[:,None]; d /= np.linalg.norm(d,axis=1)[:,None]+1e-9; cur = P-N*.0006*k; pos = np.zeros((n,K,3)); rn = rng.random(n)
        for s in range(K):
            pos[:,s] = cur; e = d+N*(.55*(1-s/K)-.05 if nm != 'fuzz' else .8)[:,None]*1. if False else d+N*((.55 if nm in ('hair','beard') else .9 if nm in ('fuzz','stub') else .30)*(1-s/K))+V(0,0,-.30 if nm == 'beard' else -.08)*s/K
            if h.r.get('curl') and nm == 'hair': e = e+np.stack([np.sin(s*1.5+rn*40),np.cos(s*1.5+rn*40),np.sin(s*1.1+rn*30)],1)*.9
            e /= np.linalg.norm(e,axis=1)[:,None]; cur = cur+e*(L/(K-1))[:,None]
            if nm not in ('fuzz','stub'): dist, N2 = surf(cur); aim = want*k*min(1,(s+1)/K*2.2)*(.35+.9*rn); cur = cur+N2*np.clip(aim-dist,-.004,.012)[:,None]*(1 if nm != 'beard' else (dist < aim))[..., None] if nm == 'beard' else cur+N2*np.clip(aim-dist,-.006,.012)[:,None]
        pw = (pos.reshape(-1,3)+eye)@M[:3,:3].T+M[:3,3]; cs = [H(x) for x in (h.r['hair'] if nm != 'brows' else (h.r.get('browc',h.r['hair'][0]),)*3)]; pick = rng.random(n); gr = h.r.get('greyness',.35)
        for t, (lo, hi) in enumerate(((0,.5),(.5,1-.3*gr),(1-.3*gr,1.01))):                        # not two hairs the same
            s = (pick >= lo)&(pick < hi); q = int(s.sum())
            if not q: continue
            hc = bpy.data.hair_curves.new('h'); hc.add_curves([K]*q); hc.position_data.foreach_set('vector', pw.reshape(n,K,3)[s].astype(np.float32).ravel()); at = hc.attributes.get('radius') or hc.attributes.new('radius','FLOAT','POINT'); at.data.foreach_set('value', np.tile(np.linspace(1,.3,K)*rad,q).astype(np.float32)); o = bpy.data.objects.new('hair',hc); bpy.context.collection.objects.link(o); m_ = bpy.data.materials.new('hair'); m_.use_nodes = True; nt = m_.node_tree; nt.nodes.clear(); hb = nt.nodes.new('ShaderNodeBsdfHairPrincipled'); hb.parametrization = 'COLOR'; hb.inputs['Color'].default_value = (*lin(np.clip(cs[t]*.62,0,1)),1); hb.inputs['Roughness'].default_value = .34; hb.inputs['Radial Roughness'].default_value = .5; ou = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(hb.outputs[0],ou.inputs[0]); o.data.materials.append(m_)
def new_head(name, h, eye, rig, mat, at=None):
    """The same face as in the game, with every wrinkle as real shape."""
    P = h.v3+h.n3*h.detail(h.v3)[:,None]; tr = np.array([t for f in h.f3 for t in ((f[0],f[1],f[2]),(f[0],f[2],f[3]))]); fn = np.cross(P[tr[:,1]]-P[tr[:,0]],P[tr[:,2]]-P[tr[:,0]]); N = np.zeros_like(P); [np.add.at(N,tr[:,i],fn) for i in range(3)]; N /= np.linalg.norm(N,axis=1)[:,None]+1e-12
    def ob_(n, p, t, col, ro, coat, kin):
        o = bl_mesh(n, p+eye, t); me = o.data; me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); attr(me,'col',lin(np.clip(col,0,1))); attr(me,'par',np.stack([ro,np.zeros(len(p)),coat],1)); attr(me,'kin',np.tile(V(*kin),(len(p),1))); x = me.attributes.new('rest','FLOAT_VECTOR','POINT'); x.data.foreach_set('vector',p.astype(np.float32).ravel()); me.materials.append(mat); k = h.k; w = step(p[:,2]-.25*p[:,1],-.165*k,-.115*k) if n.endswith('head') else np.ones(len(p)); A = o.vertex_groups.new(name='head'); B = o.vertex_groups.new(name='neck')
        for lv in np.unique(np.round(w,2)): j = np.nonzero(np.round(w,2) == lv)[0].tolist(); A.add(j,float(lv),'REPLACE') if lv > 0 else None; B.add(j,float(1-lv),'REPLACE') if lv < 1 else None
        if rig is None: o.matrix_world = Matrix(at.tolist()); return o
        o.parent = rig; m = o.modifiers.new('rig','ARMATURE'); m.object = rig; return o
    c, r, _ = h.skin(P, N); wt = h.wound(P) if h.dead else np.zeros(len(P)); lp = h.blend(h.T1,h.x1['lips'],P); ob_(name+'_head', P, tr, c, r, np.clip(.35*step(lp,.5,.9)+.6*wt,0,1), KIND['skin'])
    if h.r.get('specs'):
        sv, sf = HD.specs(h,64,16); st_ = np.array([t for f in sf for t in ((f[0],f[1],f[2]),(f[0],f[2],f[3]))]); g_ = ob_(name+'_specs', sv, st_, np.tile(H(h.r['specs'][0]),(len(sv),1)), np.full(len(sv),.22), np.zeros(len(sv)), (0,0,0)); m_ = bpy.data.materials.new('gold'); m_.use_nodes = True; b_ = m_.node_tree.nodes['Principled BSDF']; b_.inputs['Metallic'].default_value = 1; b_.inputs['Roughness'].default_value = .22; b_.inputs['Base Color'].default_value = (*lin(H(h.r['specs'][0])),1); g_.data.materials[0] = m_
    mv, mf = h.jaws(); mt = [t for f in mf for t in ([(f[0],f[i],f[i+1]) for i in range(1,len(f)-1)])]; o = HD.bl('t',mv,mf); m = o.modifiers.new('s','SUBSURF'); m.levels = 2; e = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); p = np.array([q.co[:] for q in e.vertices]); mt = [t for f in e.polygons for t in ([(f.vertices[0],f.vertices[i],f.vertices[i+1]) for i in range(1,len(f.vertices)-1)])]; bpy.data.objects.remove(o); c, r, _ = h.teeth(p, p*0); ob_(name+'_mouth', p, np.array(mt), c, r*.8, np.full(len(p),.4), (0,0,0))
def finer(sc, v, t, focus, R):
    """Split every triangle once, those near the face twice, and pull the new points onto the sculpt."""
    import bmesh
    me = bpy.data.meshes.new('t'); me.from_pydata(v.tolist(), [], t.tolist()); bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=1, use_grid_fill=True)
    e = [q for q in bm.edges if (q.verts[0].co-Vector(focus)).length < R]; bmesh.ops.subdivide_edges(bm, edges=e, cuts=1, use_grid_fill=True); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(me); bm.free()
    p = np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co', p); p = p.reshape(-1,3); tt = np.zeros(len(me.polygons)*3, int); me.polygons.foreach_get('vertices', tt); tt = tt.reshape(-1,3); bpy.data.meshes.remove(me)
    def step(p, det, e, lim):
        out = []
        for i in range(0, len(p), 100000):
            q = p[i:i+100000]; g = np.stack([sc.field(q+d, det)-sc.field(q-d, det) for d in np.eye(3)*e], 1); g /= np.linalg.norm(g, axis=1, keepdims=True)+1e-9; out.append(q-np.clip(sc.field(q, det),-lim,lim)[:,None]*g)
        return np.concatenate(out)
    for det, e, lim in ((False,.0024,.005),(False,.0020,.003),(True,.0024,.0016)): p = step(p, det, e, lim)
    return p, tt
def attr(me, n, a): x = me.attributes.new(n, 'FLOAT_COLOR', 'POINT'); x.data.foreach_set('color', np.concatenate([a, np.ones((len(a),1))], 1).astype(np.float32).ravel())

def flesh_and_cloth(dead):
    m = bpy.data.materials.new('all'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links; b = N['Principled BSDF']
    def at(n): a = N.new('ShaderNodeAttribute'); a.attribute_name = n; return a
    def sep(a): s = N.new('ShaderNodeSeparateColor'); L.new(a.outputs['Color'], s.inputs[0]); return s
    def ma(op, x, y=None, z=None):
        n = N.new('ShaderNodeMath'); n.operation = op
        for i, q in enumerate((x,y,z)):
            if q is None: continue
            if isinstance(q,(int,float)): n.inputs[i].default_value = q
            else: L.new(q, n.inputs[i])
        return n.outputs[0]
    col, par, kin, rest = at('col'), sep(at('par')), sep(at('kin')), at('rest'); L.new(col.outputs['Color'], b.inputs['Base Color']); skin, clo, hair = kin.outputs[0], kin.outputs[1], kin.outputs[2]
    def noise(sc, d=3): n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = d; L.new(rest.outputs['Vector'], n.inputs['Vector']); return n.outputs[0]
    vo = N.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 430; L.new(rest.outputs['Vector'], vo.inputs['Vector'])
    xyz = N.new('ShaderNodeSeparateXYZ'); L.new(rest.outputs['Vector'], xyz.inputs[0]); sn = lambda q, k: ma('SINE', ma('MULTIPLY', q, k)); weave = ma('MULTIPLY', sn(ma('ADD', xyz.outputs[0], ma('MULTIPLY', xyz.outputs[1], .7)), 1650), sn(xyz.outputs[2], 1650))
    st = N.new('ShaderNodeTexNoise'); st.inputs['Scale'].default_value = 1; st.inputs['Detail'].default_value = 2; mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (900,900,60); L.new(rest.outputs['Vector'], mp.inputs[0]); L.new(mp.outputs[0], st.inputs['Vector'])
    h = ma('ADD', ma('ADD', ma('MULTIPLY', skin, ma('ADD', ma('MULTIPLY', vo.outputs[0], .40), ma('MULTIPLY', noise(210), .55))), ma('MULTIPLY', clo, ma('ADD', ma('MULTIPLY', weave, .13), ma('MULTIPLY', noise(120,5), .9)))), ma('MULTIPLY', hair, ma('MULTIPLY', st.outputs[0], 2.4)))
    bu = N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .55; bu.inputs['Distance'].default_value = .0011; L.new(h, bu.inputs['Height']); L.new(bu.outputs[0], b.inputs['Normal'])
    L.new(ma('ADD', par.outputs[0], ma('MULTIPLY', ma('SUBTRACT', noise(60,4), .5), .28)), b.inputs['Roughness']); L.new(par.outputs[1], b.inputs['Metallic'])
    L.new(ma('MULTIPLY', skin, .20 if dead else .18), b.inputs['Subsurface Weight']); b.inputs['Subsurface Radius'].default_value = (.55,.75,.45) if dead else (1.0,.34,.18); b.inputs['Subsurface Scale'].default_value = .014
    sp_ = b.inputs.get('Specular IOR Level'); L.new(ma('SUBTRACT', .5, ma('MULTIPLY', skin, .27 if not dead else .10)), sp_) if sp_ else None; L.new(ma('MULTIPLY', clo, .35), b.inputs['Sheen Weight']); b.inputs['Sheen Roughness'].default_value = .45; L.new(ma('ADD', ma('MULTIPLY', skin, .26 if dead else .05), par.outputs[2]), b.inputs['Coat Weight']); b.inputs['Coat Roughness'].default_value = .22
    return m
def eyeball(name, c, r, iris, glow):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=r, location=c); o = bpy.context.object; o.name = name; [setattr(f, 'use_smooth', True) for f in o.data.polygons]
    m = bpy.data.materials.new(name); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; b = N['Principled BSDF']; tc = N.new('ShaderNodeTexCoord'); s = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], s.inputs[0]); l = N.new('ShaderNodeVectorMath'); l.operation = 'LENGTH'; cb = N.new('ShaderNodeCombineXYZ'); L.new(s.outputs[0], cb.inputs[0]); L.new(s.outputs[2], cb.inputs[1]); L.new(cb.outputs[0], l.inputs[0]); d = N.new('ShaderNodeMath'); d.operation = 'DIVIDE'; L.new(l.outputs['Value'], d.inputs[0]); d.inputs[1].default_value = r
    q = N.new('ShaderNodeValToRGB'); L.new(d.outputs[0], q.inputs[0]); e = q.color_ramp.elements; I = lin(H(iris)); w = (.80,.78,.55) if glow else (.74,.71,.66); dark = I*.25; stops = [(0,(.004,.004,.004)),(.20 if not glow else .10,(.004,.004,.004)),(.24 if not glow else .13,tuple(I*1.3)),(.42,tuple(I)),(.50,tuple(dark)),(.55,w),(1,tuple(np.array(w)*np.array((.9,.62,.55))))]
    e[0].position = 0; e[0].color = (*stops[0][1],1); e[1].position = 1; e[1].color = (*stops[-1][1],1)
    for p, k in stops[1:-1]: x = e.new(p); x.color = (*[float(z) for z in k],1)
    L.new(q.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .12; b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = .02
    if glow: L.new(q.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = glow
    o.data.materials.append(m); return o

def pose(rig, J, fn, ph, extra=None):
    P = RG.Pose(J); fn(P, ph); pb = rig.pose.bones
    if extra: extra(P)
    for b, _, _, par in RG.BONES:
        loc = P.Q[b] if par is None else P.Q[par].inverted() @ P.Q[b]; r = pb[b].bone.matrix_local.to_quaternion(); pb[b].rotation_mode = 'QUATERNION'; pb[b].rotation_quaternion = r.inverted() @ loc @ r
    r = pb['hips'].bone.matrix_local.to_quaternion(); pb['hips'].location = r.inverted() @ (P.P['hips']-Vector(J['hips'])); bpy.context.view_layer.update()

PROPS = {}
def prop(n):
    if not PROPS:
        for f in (RAW, f'{ASSETS}/extra.glb', f'{OUT}/night_raw.glb'):
            was = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f)
            for o in set(bpy.data.objects)-was: o.hide_render = True; PROPS[o.name.split('.')[0]] = o
    o = PROPS[n].copy(); o.data = o.data.copy(); bpy.context.collection.objects.link(o); o.hide_render = False; return o
def game(o, base, pos=(0,0,0), rot=(0,0,0), k=1, inner=None):
    """Placed the way main.js does it: position, XYZ turn and size inside a bone (or the figure itself)."""
    M = Matrix.Translation(pos) @ Euler(rot,'XYZ').to_matrix().to_4x4() @ Matrix.Scale(k,4); o.parent = None; o.matrix_world = base @ M @ (inner or Matrix()) @ FIX; return o
UP = Matrix.Rotation(pi/2, 4, 'X')                                        # the game's own axes, seen from here
def gear(name, rig, J, how):
    bone = lambda b: rig.matrix_world @ rig.pose.bones[b].matrix
    if name == 'bouncer': game(prop('bat'), bone('handR'), (0,.075,0), k=1.05)
    if name == 'cop': game(prop('pistol'), bone('handR'), (0,.05,0), (0,pi,0), 1.5)
    if name == 'hunter': game(prop('rifle'), bone('chest'), (-.13,-.10,-.20), (0,0,-.62), 1.45, Matrix.Rotation(pi/2,4,'Y'))
    if name == 'tourist': game(prop('camera'), bone('handR'), (0,.07,0), k=1.25)
    if name == 'prepper' and how != 'plain': game(prop('molotov'), bone('handR'), (0,.06,0), k=1.55)
    if name == 'ringmaster': game(prop('n_whip'), bone('handR'), (0,.07,0), (0,0,0), 1.35)
    if name == 'bellringer': game(prop('n_bell'), UP, (.62,2.02,.52), (0,.3,.10), 1.35); [game(prop('n_link'), UP, (.60-.012*i,2.10+.105*i,.50-.01*i), (0,pi/2*(i%2),.1), 1.25) for i in range(9)]
    if name == 'gasser': game(prop('jerry'), bone('chest'), (0,.16,-.20))
    if name == 'guard': game(prop('shield'), UP, (.20,.70,.42), (0,-.12,.05))
    if name == 'courier': game(prop('bike'), UP)
    if name == 'butcher': game(prop('cleaver'), bone('handR'), (0,.06,0), k=1.3)
    if name == 'ninja': game(prop('star6'), bone('handR'), (-.01,.155,.02), (.35,.2,0), 1.55); game(prop('ninjato_in'), UP, (-.17,1.60,-.17), (0,0,0), 1.05, Matrix.Rotation(-.0,4,'X') @ Matrix.Rotation(-2.62,4,'Z'))
    if name == 'ronin': game(prop('katana'), bone('handR'), (0,.06,0), k=1.12)

def build(name, clip, ph, seed=None, extra=None, look=None, low=.92, vox=.0044):
    new = name in HD.FACES_; h = None
    if new: J, sc, paint, tris, N, hd_, s_, eye_ = HD.dress(name); C.EYES.clear()
    else: J, sc, paint, tris, N = C.cast(name, True); c0 = J['head'].copy(); enlarge(sc, J)
    eyes = [] if new else [(c0+(c-c0)*1.12, r*1.12) for c, r in C.EYES] or [(q.c.copy(), float(q.s[0])*1.02) for q in sc.P if sc.mats[q.mat] == 'eye']; paint.eyes = []; paint.mouth = J['head']+V(0,-.09,.015); dead = name in ('walker','walker2','walker3','runner','runner2','brute','crawler','inspector','guard','bride','boss','ringmaster','bellringer')
    if look: paint.pal.update(look)
    if new:
        keep_ = HD.FACES_[name]; HD.FACES_[name] = dict(keep_); q_ = HD.FACES_[name]
        if look and 'skin' in look: q_['skin'] = look['skin'][:2]
        if look and 'hair' in look: q_['hair'] = (look['hair'][1],look['hair'][0],look['hair'][0])
        h = HD.Head(name, s_, paint.pal); HD.FACES_[name] = keep_; eyes = [(V(*e)+eye_, h.er) for e in h.EC]
    pts = np.array(list(J.values())); big = 1.4 if name in ('brute','guard') else 2.1 if name in C.BOSSES else 1.7 if name == 'ringmaster' else 1.35 if name == 'bride' else 1.15; lo = pts.min(0)-V(.2,.38*big,.06); hi = pts.max(0)+V(.2,.36*big,.42 if name == 'ringmaster' else .24 if name == 'bellringer' else .17); lo[2] = max(lo[2], low*J['top'][2]/1.8)
    v, t = mesh_from(sc, lo, hi, .0085 if name in C.BOSSES else .0062 if name in ('brute','bride','ringmaster') else vox); f = J['head']+(J['top']-J['head'])*.4; p, t = finer(sc, v, t, f, .19 if vox < .0045 else .15)
    D = np.concatenate([sc.label(sc.raw(p[i:i+100000])) for i in range(0,len(p),100000)]); col = np.zeros((len(p),3)); par = np.zeros((len(p),3)); kin = np.zeros((len(p),3)); ao = np.ones(len(p))
    for k, mat in enumerate(sc.mats):
        w = D == k
        if not w.any(): continue
        c, r, me, e = paint(mat, p[w], p[w]*0+V(0,-1,0), ao[w]); col[w] = lin(c); kd = (paint.pal.get(mat) or (0,0,0,0,'x'))[4]; wet = mat in ('flesh','mouth','lip') or kd == 'leather'; par[w] = np.stack([r, me, np.full(w.sum(), .55 if mat in ('flesh','mouth') else .25 if wet else 0)],1); kin[w] = KIND.get(kd, (0,0,0))
        if mat == 'eye': col[w] = lin(H('#3a2020'))
    ob = bl_mesh(name, p, t); me = ob.data; me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); attr(me,'col',col); attr(me,'par',par); attr(me,'kin',kin); x = me.attributes.new('rest','FLOAT_VECTOR','POINT'); x.data.foreach_set('vector', p.astype(np.float32).ravel()); ob.data.materials.append(flesh_and_cloth(dead))
    rig = build_rig(name+'_rig', J); skin(ob, rig, sc); st = {}; keep = AN.action, ID.action; AN.action = lambda r,j,n,fn,*a: st.__setitem__(n, fn); ID.action = lambda r,j,n,fn,*a: st.__setitem__(n.split('|')[-1], fn)
    try:
        AN.animate(name.rstrip('23'), rig, J)
        if name in ID.WHO: ID.habits(name, rig, J)
    finally: AN.action, ID.action = keep
    if new: new_head(name, h, eye_, rig, ob.data.materials[0])
    pose(rig, J, st[clip], ph, extra); strands(sc, paint, p, t, D, J, rig, name)
    if new: hb_ = rig.pose.bones['head']; coats(h, eye_, rig.matrix_world @ hb_.matrix @ hb_.bone.matrix_local.inverted())
    for i, (c, r) in enumerate(eyes):
        o = eyeball(f'{name}_eye{i}', (0,0,0), r*1.0, (h.r['iris'] if new else paint.iris) if not dead else (h.r['sclera'] if new else '#d8e08a' if 'runner' not in name else '#ff9a3a'), 1.1 if dead else 0); hb = rig.pose.bones['head']; o.matrix_world = rig.matrix_world @ hb.matrix @ hb.bone.matrix_local.inverted() @ Matrix.Translation(tuple(c))
    return rig, J, ob
def light(kind, loc, tgt, size, power, color):
    d = bpy.data.lights.new('l','AREA'); d.size = size; d.energy = power; d.color = tuple(float(x) for x in lin(H(color))) if isinstance(color,str) else color; o = bpy.data.objects.new('l', d); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def studio(cam, tgt, fov, rim, warm=1.0):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'; sc.cycles.max_bounces = 6; sc.render.film_transparent = True; sc.render.resolution_x = W_; sc.render.resolution_y = W_*5//4; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.view_settings.view_transform = 'AgX'
    try: sc.view_settings.look = 'AgX - Medium High Contrast'
    except Exception as e: print(e)
    sc.view_settings.exposure = .55; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.10,.12,.16,1); w.node_tree.nodes['Background'].inputs[1].default_value = .8
    T = Vector(tgt); light('k', T+Vector((1.5,-2.2,1.5)), T, .9, 100*warm, '#fff0dc'); light('f', T+Vector((-2.2,-2.6,.2)), T, 2.4, 44, '#c8d8ff'); mild = lin(H(rim))*.55+.45; light('r', T+Vector((-1.3,2.0,1.2)), T, .5, 62, tuple(mild)); light('r2', T+Vector((1.4,2.0,.8)), T, .45, 40, tuple(mild)); light('t', T+Vector((0,.7,2.2)), T, .9, 45, '#ffffff')
    c = bpy.data.cameras.new('c'); c.angle = radians(fov); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); o.location = cam; o.rotation_euler = (T-Vector(cam)).to_track_quat('-Z','Y').to_euler(); sc.camera = o; c.sensor_fit = 'VERTICAL'; c.angle_y = radians(fov)
# name: clip, phase, turn, camera height, look height, distance, colour of the light behind
def hold(**t):
    """Hands somewhere else than the clip has them: R=(place, elbow, direction)."""
    def f(P): [P.ik(S, 'arm', *[tuple(x) for x in q]) for S, q in t.items() if len(S) == 1]; 'head' in t and P.Q.__setitem__('head', P.Q['neck'] @ RG.E3(*t['head']))
    return f
B = lambda x, y, z: (x, y, z)
VR = C.VARIANTS
# who: [(figure, clip, phase, turn, x, y, hands, look, what he carries)], camera height, look height, distance, light behind, how far down to sculpt
DEAD_ = C.FACES+('boss','ringmaster','bellringer')
P1 = lambda n, turn, cz, lz, d, rim, ex=None, clip='rest', ph=.2, low=.80: ([(n, clip, ph, turn, 0, 0, ex, None, n)], cz, lz, d, rim, low)
SHOT = dict(
  nurse=P1('nurse',-20,1.50,1.435,1.46,'#2fd0c0',hold(head=(-2,-5,14))), oldman=P1('oldman',16,1.53,1.460,1.60,'#8fa2c8',hold(head=(-6,4,-10))), raincoat=P1('raincoat',18,1.44,1.385,1.60,'#f0bd2c',hold(head=(-4,-6,-12))),
  butcher=P1('butcher',-16,1.59,1.515,1.85,'#efe7da',hold(R=((-.17,-.36,1.40),(-1,.4,-.8),(.45,-.35,.9)),L=((.20,-.24,1.18),(1,.3,-.8),(-.9,-.3,.2)),head=(2,0,12))),
  bouncer=P1('bouncer',20,1.62,1.53,1.95,'#c6e03a',hold(R=((-.22,-.27,1.31),(-1,.4,-.8),(-.02,.25,1)),head=(4,0,-14))), cop=P1('cop',-14,1.58,1.490,1.92,'#5b9bea',hold(R=((-.09,-.32,1.44),(-1,.4,-.8),(.10,-.25,1)),L=((-.02,-.27,1.38),(1,.4,-.8),(-.8,-.4,.6)),head=(-3,0,18))),
  punk=P1('punk',22,1.63,1.585,1.80,'#ff4fa0',hold(head=(-8,0,-20))), hunter=P1('hunter',-18,1.58,1.490,1.72,'#ff7d2e',hold(head=(2,0,14))),
  ronin=P1('ronin',-16,1.55,1.50,1.85,'#b98cff',hold(R=((-.13,-.31,1.40),(-1,.3,-.7),(.62,-.25,.85)),L=((-.05,-.32,1.32),(1,.3,-.8),(-.7,-.4,.5)),head=(6,0,12))),
  ninja=P1('ninja',-14,1.57,1.50,1.86,'#ff4a3a',hold(R=((-.10,-.35,1.42),(-1,.3,-.8),(.05,-.15,1)),L=((.12,-.30,1.24),(1,.4,-.8),(-.7,-.6,.3)),head=(6,0,12))),
  prepper=P1('prepper',-6,1.62,1.555,2.05,'#c9a56a',hold(R=((-.19,-.30,1.46),(-1,.3,-.7),(.05,-.2,1)),head=(0,0,16))), collector=P1('collector',16,1.53,1.455,1.66,'#ff6a5c',hold(head=(0,4,-12))),
  tourist=P1('tourist',-16,1.51,1.435,1.62,'#7fe06a',hold(R=((-.06,-.30,1.33),(-1,.3,-1),(.1,-1,.1)),L=((.07,-.29,1.32),(1,.3,-1),(-.5,-.8,.2)),head=(-4,0,10))),
  walker=([('walker','walk',.2,14,-.17,.05,None,None,''),('walker2','walk',.05,-10,.36,.80,None,dict(blouse=('#7d3c38','#5e2b28',.85,0,'weave'),skirt=('#38455c','#28344a',.88,0,'weave'),hair=('#6a2c1c','#451b10',.85,0,'hair')),'')],1.54,1.40,2.45,'#58c08a',.70),
  runner=([('runner','walk',.12,20,-.20,.05,None,None,''),('runner2','walk',.42,-14,.36,.60,None,None,'')],1.46,1.30,2.60,'#7aa0c8',.40),
  crawler=([('crawler','walk',.3,8,-.05,.35,None,None,'')],.90,.44,2.5,'#6fc97c',0), brute=([('brute','walk',.3,14,0,0,None,None,'')],1.72,1.58,3.1,'#6fc97c',.62), inspector=([('inspector','walk',.3,18,0,0,None,None,'')],1.62,1.52,2.2,'#6fc97c',.75),
  gasser=([('walker','walk',.25,34,-.02,0,None,VR['walker'][2],'gasser')],1.56,1.45,2.35,'#ff8a3a',.75), guard=([('guard','walk',.3,14,0,0,None,None,'guard')],1.62,1.50,2.3,'#5b9bea',.75),
  courier=([('runner','ride',.1,46,0,0,None,VR['runner'][0],'courier')],1.30,1.00,4.3,'#5b9bea',0), couple=([('walker','walk',.2,4,-.27,.25,None,VR['walker'][1],''),('bride','walk',.5,-22,.26,-.05,None,None,'')],1.50,1.32,2.95,'#ff8ab0',.70), boss=([('boss','walk',.3,14,0,0,None,None,'')],2.02,1.83,3.9,'#ff9a3a',.62),
  ringmaster=([('ringmaster','idle',.05,16,.12,0,hold(R=((-.52,-.42,1.78),(-1,.3,-.7),(-.25,-.1,1)),head=(4,0,-14)),None,'ringmaster')],2.10,1.98,4.0,'#ff6ab4',.60), bellringer=([('bellringer','walk',.3,14,-.10,0,None,None,'bellringer')],2.12,1.86,4.6,'#7dff9a',.55))
def last_bus():
    """The boss of them all: the bus as it is in the game, and every face on it the way it is on the other cards."""
    import lastbus as LB, copy, pickle; from PIL import Image, ImageDraw, ImageFont
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'{OUT}/end_raw.glb'); keep_ = {o.name:o for o in bpy.data.objects if o.name in ('lb_body','lb_upper','lb_fore')}; [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o.name not in keep_]
    S = Matrix.Translation((0,0,0)) @ Matrix.Rotation(radians(9),4,'Z') @ Matrix.Scale(.42,4); parts = [('lbody',0,S,keep_['lb_body'])]
    for x, up, out, el in ((-1,-1.12,.50,-.75),(1,-.62,.62,-.55)):
        A = S @ Matrix.Translation((x*1.52,-1.55,2.15)) @ Matrix.Scale(x,4,(1,0,0)) @ Matrix.Rotation(-out,4,'Y') @ Matrix.Rotation(up,4,'X'); E = A @ Matrix.Translation((0,.04,-1.42)) @ Matrix.Rotation(el,4,'X')
        for n, f, M in (('upper',2,A),('fore',4,E)): o = keep_['lb_'+n].copy(); o.data = o.data.copy(); bpy.context.collection.objects.link(o); parts.append(('l'+n,f,M,o))
    [bpy.data.objects.remove(keep_['lb_'+n]) for n in ('upper','fore')]
    for _, _, M, o in parts: o.parent = None; o.matrix_world = M
    for m in bpy.data.materials:
        if m.name.startswith('f_l') and m.use_nodes: b = m.node_tree.nodes.get('Principled BSDF'); b.inputs['Subsurface Weight'].default_value = .10; b.inputs['Subsurface Scale'].default_value = .02; b.inputs['Coat Weight'].default_value = .15
    H_ = {}; mat = flesh_and_cloth(True)
    for n in HD.LOOSE: was = HD.FACES_[n]; HD.FACES_[n] = dict(was, skin=HD.LOOSE_SKIN, fine=2); pal = HD.dress(n)[2].pal; H_[n] = HD.Head(n, 1.0, pal); HD.FACES_[n] = was; print('face', n, flush=True)
    for part, first, M, _ in parts:
        for i, (c, q, look, stuck) in enumerate(pickle.load(open(f'{OUT}/fair_{part}.pkl','rb'))['heads']):
            h = copy.copy(H_[HD.LOOSE[(first+i)%len(HD.LOOSE)]]); T = np.array(M)@LB.place(c, q, look, h.w/h.k)@np.diag((1/h.k,1/h.k,1/h.k,1)); nm = f'{part}{first}{i}{int(M[0][0]*1e4)}'
            if stuck: h.v3 = LB.bent(h.v3/h.k)*h.k; h.v1 = LB.bent(h.v1/h.k)*h.k; h.T3 = cKDTree(h.v3); h.T1 = cKDTree(h.v1)
            new_head(nm, h, np.zeros(3), None, mat, T); coats(h, np.zeros(3), T)
            for e in h.EC: o = eyeball(f'{nm}_eye{e[0]:.3f}', (0,0,0), h.er, h.r['sclera'], 1.1); o.matrix_world = Matrix(T.tolist()) @ Matrix.Translation(tuple(e))
    im = Image.new('L',(96,20)); d = ImageDraw.Draw(im); d.text((48,10),'LAST BUS',fill=255,font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf',17),anchor='mm'); a = np.asarray(im) > 110; k = 10; big = np.zeros((200,960,3)); big[...] = (.05,.035,.025); Y, X_ = np.mgrid[0:200,0:960]; dot = np.hypot(Y%k-4.5,X_%k-4.5) < 3.7; big[dot] = (.15,.09,.05); big[dot&a[Y//k,X_//k]] = (1,.66,.24)
    Image.fromarray((big*255).astype(np.uint8)).save(f'{OUT}/led.png'); ti = bpy.data.images.load(f'{OUT}/led.png'); me = bpy.data.meshes.new('led'); y = -2.63; me.from_pydata([(-.84,y,2.615),(.84,y,2.615),(.84,y,2.985),(-.84,y,2.985)],[],[(0,1,2,3)]); uv = me.uv_layers.new(name='UVMap').data; [setattr(uv[i],'uv',c) for i, c in enumerate(((0,0),(1,0),(1,1),(0,1)))]; o = bpy.data.objects.new('led',me); bpy.context.collection.objects.link(o); o.matrix_world = S; m = bpy.data.materials.new('led'); m.use_nodes = True; nt = m.node_tree; t = nt.nodes.new('ShaderNodeTexImage'); t.image = ti; b = nt.nodes['Principled BSDF']; nt.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 3.2; b.inputs['Base Color'].default_value = (0,0,0,1); me.materials.append(m)
    studio((0,-7.6,1.55), (.02,-.6,.90), 17.6, '#ff5a4a', 1.5); f = f'{OUT}/p_lastbus.png'; bpy.context.scene.render.filepath = f; bpy.ops.render.render(write_still=True); print('DONE lastbus', flush=True)
def shoot(name):
    if name == 'lastbus': return last_bus()
    who, cz, lz, dist, rim, low = SHOT[name]; bpy.ops.wm.read_factory_settings(use_empty=True); PROPS.clear(); n = 0
    for fig, clip, ph, turn, x, y, ex, look, kit in who:
        was = set(bpy.data.objects); rig, J, ob = build(fig, clip, ph, extra=ex, look=look, low=low, vox=.0050 if len(who) > 1 or fig in DEAD_ else .0044); gear(kit, rig, J, ''); M = Matrix.Translation((x,y,0)) @ Matrix.Rotation(radians(turn),4,'Z'); n += len(ob.data.vertices)
        bpy.context.view_layer.update(); import gc; gc.collect()
        for o in set(bpy.data.objects)-was:
            if o.parent is None and not o.hide_render: o.matrix_world = M @ o.matrix_world
    studio((0,-dist,cz), (0,0,lz), 26, rim); f = f'{OUT}/p_{name}.png'; bpy.context.scene.render.filepath = f; bpy.ops.render.render(write_still=True); print('DONE', name, n, 'verts', flush=True)
if __name__ == '__main__':
    for n in sys.argv[1:]:
        try: shoot(n)
        except Exception as e: import traceback; traceback.print_exc()
