"""Small sculpting kit: bodies are described as smooth-blended shapes (signed distance
fields), meshed, reduced and unwrapped in Blender, and then every texel of the texture is
projected back on the full-detail sculpt to bake colour, normals, roughness and AO."""
import numpy as np, bpy, os
from scipy.ndimage import map_coordinates, distance_transform_edt
from skimage.measure import marching_cubes
from PIL import Image
from numba import njit, prange

_rng = np.random.default_rng(7)
_LAT = _rng.random((64, 64, 64)).astype(np.float32)

@njit(parallel=True, fastmath=True, cache=True)
def _noise(p, f, off, L):
    out = np.empty(len(p))
    for n in prange(len(p)):
        i = np.empty(3, np.int64); t = np.empty(3)
        for k in range(3):
            q = p[n, k] * f + off; fl = np.floor(q); u = q - fl; t[k] = u*u*(3-2*u); i[k] = int(fl) & 63
        s = 0.
        for x in range(2):
            for y in range(2):
                for z in range(2):
                    s += L[(i[0]+x)&63, (i[1]+y)&63, (i[2]+z)&63] * (t[0] if x else 1-t[0]) * (t[1] if y else 1-t[1]) * (t[2] if z else 1-t[2])
        out[n] = s*2-1
    return out
def noise(p, f=1.0, seed=0): return _noise(np.ascontiguousarray(p, np.float64), float(f), seed*7.31, _LAT)

def fbm(p, f=1.0, o=4, seed=0):
    s = 0; a = .5
    for k in range(o): s = s + a * noise(p, f * 2 ** k, seed + k); a *= .5
    return s

def ridge(p, f=1.0, seed=0): return 1 - np.abs(noise(p, f, seed)) * 2

def rot(rx=0, ry=0, rz=0):
    rx, ry, rz = np.radians([rx, ry, rz]); c, s = np.cos, np.sin
    X = np.array([[1,0,0],[0,c(rx),-s(rx)],[0,s(rx),c(rx)]]); Y = np.array([[c(ry),0,s(ry)],[0,1,0],[-s(ry),0,c(ry)]])
    Z = np.array([[c(rz),-s(rz),0],[s(rz),c(rz),0],[0,0,1]]); return Z @ Y @ X

class Prim:
    def __init__(o, kind, mat, bone, k, **a): o.kind, o.mat, o.bone, o.k = kind, mat, bone, k; o.__dict__.update(a)
    def d(o, p):
        if o.kind == 'cone':          # capsule with two radii
            a, b = o.a, o.b; ab = b - a; h = np.clip(((p - a) @ ab) / max(ab @ ab, 1e-9), 0, 1)
            q = p - a - h[:, None] * ab
            if o.sq is not None: q = q / o.sq
            return (np.linalg.norm(q, axis=1) - (o.r1 + (o.r2 - o.r1) * h)) * (1 if o.sq is None else min(o.sq))
        q = (p - o.c) @ o.R
        if o.kind == 'ell':
            k0 = np.linalg.norm(q / o.s, axis=1); k1 = np.linalg.norm(q / (o.s * o.s), axis=1)
            return np.where(k0 < 1e-4, -min(o.s), k0 * (k0 - 1) / np.maximum(k1, 1e-6))
        if o.kind == 'box':
            e = np.abs(q) - (o.s - o.r)
            return np.linalg.norm(np.maximum(e, 0), axis=1) + np.minimum(e.max(1), 0) - o.r
        if o.kind == 'cyl':           # elliptic cylinder along local z, s=(rx,ry,halfheight)
            rr = np.linalg.norm(q[:, :2] / o.s[:2], axis=1) * min(o.s[:2]); e = np.stack([rr - min(o.s[:2]) + o.r, np.abs(q[:, 2]) - o.s[2] + o.r], 1)
            return np.linalg.norm(np.maximum(e, 0), axis=1) + np.minimum(e.max(1), 0) - o.r
        if o.kind == 'torus':
            rr = np.linalg.norm(q[:, :2] / o.s[:2], axis=1) - 1
            return np.linalg.norm(np.stack([rr * min(o.s[:2]), q[:, 2]], 1), axis=1) - o.r

KIND = {'cone': 0, 'ell': 1, 'box': 2, 'cyl': 3, 'torus': 4}
def pack(o):
    r = np.zeros(20); r[0] = KIND[o.kind]
    if o.kind == 'cone': r[1:4] = o.a; r[4:7] = o.b; r[7] = o.r1; r[8] = o.r2; r[9:12] = 1 if o.sq is None else o.sq
    else: r[1:4] = o.c; r[4:7] = o.s; r[7] = o.r; r[8:17] = o.R.ravel()
    return r
@njit(parallel=True, fastmath=True, cache=True)
def _raw(p, P):
    out = np.empty((len(p), len(P)))
    for n in prange(len(p)):
        x, y, z = p[n, 0], p[n, 1], p[n, 2]
        for i in range(len(P)):
            q = P[i]; k = int(q[0])
            if k == 0:
                bx, by, bz = q[4]-q[1], q[5]-q[2], q[6]-q[3]; ax, ay, az = x-q[1], y-q[2], z-q[3]
                h = (ax*bx+ay*by+az*bz)/max(bx*bx+by*by+bz*bz, 1e-9); h = min(max(h, 0.), 1.)
                ax = (ax-h*bx)/q[9]; ay = (ay-h*by)/q[10]; az = (az-h*bz)/q[11]
                out[n, i] = (np.sqrt(ax*ax+ay*ay+az*az)-(q[7]+(q[8]-q[7])*h))*min(q[9], q[10], q[11]); continue
            dx, dy, dz = x-q[1], y-q[2], z-q[3]
            u = dx*q[8]+dy*q[11]+dz*q[14]; v = dx*q[9]+dy*q[12]+dz*q[15]; w = dx*q[10]+dy*q[13]+dz*q[16]; a, b, c, r = q[4], q[5], q[6], q[7]
            if k == 1:
                k0 = np.sqrt((u/a)**2+(v/b)**2+(w/c)**2); k1 = np.sqrt((u/a/a)**2+(v/b/b)**2+(w/c/c)**2)
                out[n, i] = -min(a, b, c) if k0 < 1e-4 else k0*(k0-1)/max(k1, 1e-6)
            elif k == 2:
                e, f, g = abs(u)-a+r, abs(v)-b+r, abs(w)-c+r
                out[n, i] = np.sqrt(max(e, 0.)**2+max(f, 0.)**2+max(g, 0.)**2)+min(max(e, f, g), 0.)-r
            elif k == 3:
                m = min(a, b); e = np.sqrt((u/a)**2+(v/b)**2)*m-m+r; f = abs(w)-c+r
                out[n, i] = np.sqrt(max(e, 0.)**2+max(f, 0.)**2)+min(max(e, f), 0.)-r
            else:
                e = (np.sqrt((u/a)**2+(v/b)**2)-1)*min(a, b); out[n, i] = np.sqrt(e*e+w*w)-r
    return out
@njit(parallel=True, fastmath=True, cache=True)
def _join(D, K):
    out = np.empty(len(D))
    for n in prange(len(D)):
        d = D[n, 0]
        for i in range(1, D.shape[1]):
            e = D[n, i]; h = max(K[i]-abs(d-e), 0.)/K[i]; d = min(d, e)-h*h*K[i]*.25
        out[n] = d
    return out
@njit(parallel=True, fastmath=True, cache=True)
def _carve(D, C, KC, AT):
    for n in prange(len(D)):
        for i in range(C.shape[1]):
            e = -C[n, i]
            for j in range(AT[i]): d = D[n, j]; h = max(KC[i]-abs(d-e), 0.)/KC[i]; D[n, j] = max(d, e)+h*h*KC[i]*.25

V = lambda *a: np.array(a, float)

class Sculpt:
    def __init__(s): s.P = []; s.cuts = []; s.mats = []; s.folds = {}
    def m(s, mat):
        if mat not in s.mats: s.mats.append(mat)
        return s.mats.index(mat)
    def cone(s, mat, bone, a, b, r1, r2=None, k=.03, sq=None):
        s.P.append(Prim('cone', s.m(mat), bone, k, a=V(*a), b=V(*b), r1=r1, r2=r1 if r2 is None else r2, sq=None if sq is None else V(*sq)))
    def _s(s, kind, mat, bone, c, size, k, R, r, L): L.append(Prim(kind, s.m(mat) if mat else 0, bone, k, c=V(*c), s=V(*size), R=rot(*R), r=r))
    def ell(s, mat, bone, c, size, k=.03, R=(0,0,0)): s._s('ell', mat, bone, c, size, k, R, 0, s.P)
    def box(s, mat, bone, c, size, k=.01, R=(0,0,0), r=.01): s._s('box', mat, bone, c, size, k, R, r, s.P)
    def cyl(s, mat, bone, c, size, k=.006, R=(0,0,0), r=.008): s._s('cyl', mat, bone, c, size, k, R, r, s.P)
    def torus(s, mat, bone, c, size, r, k=.006, R=(0,0,0)): s._s('torus', mat, bone, c, size, k, R, r, s.P)
    def cut(s, c, size, k=.02, R=(0,0,0), kind='ell', r=.005): s._s(kind, None, None, c, size, k, R, r, s.cuts); s.cuts[-1].at = len(s.P)      # a cut only carves what was added before it
    def raw(s, p):
        p = np.ascontiguousarray(p, np.float64); D = _raw(p, np.array([pack(q) for q in s.P]))
        if s.cuts: _carve(D, _raw(p, np.array([pack(q) for q in s.cuts])), np.array([q.k for q in s.cuts]), np.array([q.at for q in s.cuts]))
        return D
    def field(s, p, detail=False, raw=None):
        D = s.raw(p) if raw is None else raw; d = _join(D, np.array([q.k for q in s.P]))
        if s.folds:
            M = s.label(D)
            for mat, fn in s.folds.items():
                if mat in s.mats:
                    w = M == s.mats.index(mat)
                    if w.any(): d[w] -= fn(p[w], detail)
        return d
    def label(s, D): return np.array([q.mat for q in s.P])[np.argmin(D, 1)]

def chunked(fn, p, n=250000): return np.concatenate([fn(p[i:i + n]) for i in range(0, len(p), n)])

def mesh_from(sc, lo, hi, vox):
    from scipy.ndimage import zoom
    n = [int(np.ceil((hi[i]-lo[i])/vox/4)) for i in range(3)]; ax = [lo[i] + np.arange(n[i]+1)*vox*4 for i in range(3)]        # coarse pass
    g = np.stack(np.meshgrid(*ax, indexing='ij'), -1).reshape(-1, 3); c = chunked(lambda q: sc.field(q), g).reshape([len(a) for a in ax])
    f = map_coordinates(c, np.meshgrid(*[np.arange(k*4+1)/4 for k in n], indexing='ij'), order=1); near = np.argwhere(np.abs(f) < vox*9)
    f[tuple(near.T)] = chunked(lambda q: sc.field(q), near*vox + np.array(lo))                                                  # detail near the surface
    v, t, _, _ = marching_cubes(f, 0, spacing=(vox,) * 3); return v + np.array(lo), t      # marching_cubes already winds outwards here; flipped, the bake threw every normal away

def bl_mesh(name, v, t):
    me = bpy.data.meshes.new(name); me.from_pydata(v.tolist(), [], t.tolist()); me.update()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); return ob

def activate(ob):
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob

def reduce_unwrap(ob, tris, margin=.004, angle=1.15, face=None, spare=1):
    """face: (centre, radius, k) gives that part k times the texture it would have had. Nobody looks at the soles of their shoes."""
    import bmesh
    activate(ob)
    bm = bmesh.new(); bm.from_mesh(ob.data)      # drop floating specks
    seen = set(); parts = []
    for v0 in bm.verts:
        if v0.index in seen: continue
        st = [v0]; seen.add(v0.index); comp = []
        while st:
            v = st.pop(); comp.append(v)
            for e in v.link_edges:
                o = e.other_vert(v)
                if o.index not in seen: seen.add(o.index); st.append(o)
        parts.append(comp)
    big = max(len(c) for c in parts)
    for c in parts:
        if len(c) < big * .004: bmesh.ops.delete(bm, geom=c, context='VERTS')
    bm.to_mesh(ob.data); bm.free()
    m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, tris / len(ob.data.polygons))
    if face and spare < 1:                                             # the face keeps more of its triangles than the trousers do
        g = ob.vertex_groups.new(name='thin'); co = np.zeros(len(ob.data.vertices)*3); ob.data.vertices.foreach_get('co', co); d = np.linalg.norm(co.reshape(-1,3)-face[0], axis=1); near = np.nonzero(d < face[1]*.95)[0]; far = np.nonzero(d >= face[1]*.95)[0]; g.add(near.tolist(), spare, 'REPLACE'); g.add(far.tolist(), 1.0, 'REPLACE'); m.vertex_group = 'thin'; m.vertex_group_factor = 1.0
    bpy.ops.object.modifier_apply(modifier='d'); ob.vertex_groups.clear()
    for f in ob.data.polygons: f.use_smooth = True
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=angle, island_margin=margin); bpy.ops.object.mode_set(mode='OBJECT')
    if face:
        c, R, k = face; uv = ob.data.uv_layers.active.data
        for f in ob.data.polygons:
            if np.linalg.norm(np.array(f.center)-c) < R:
                for l in f.loop_indices: uv[l].uv = (uv[l].uv[0]*k+3, uv[l].uv[1]*k)
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, margin=margin*.6); bpy.ops.object.mode_set(mode='OBJECT')

def raster(ob, N):
    """Texel → 3D position, smooth normal, tangent frame."""
    me = ob.data; me.calc_loop_triangles(); nt = len(me.loop_triangles)
    vi = np.zeros(nt * 3, int); me.loop_triangles.foreach_get('vertices', vi); vi = vi.reshape(-1, 3)
    li = np.zeros(nt * 3, int); me.loop_triangles.foreach_get('loops', li); li = li.reshape(-1, 3)
    co = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    no = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('normal', no); no = no.reshape(-1, 3)
    uv = np.zeros(len(me.loops) * 2); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
    I, B, T = [], [], []
    for t in range(nt):
        a, b, c = uv[li[t]] * N - .5
        x0, y0 = np.floor(np.minimum(np.minimum(a, b), c)).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int)
        den = (b[1]-c[1])*(a[0]-c[0]) + (c[0]-b[0])*(a[1]-c[1])
        if abs(den) < 1e-12: continue
        X, Y = np.meshgrid(np.arange(max(x0,0), min(x1,N-1)+1), np.arange(max(y0,0), min(y1,N-1)+1)); X = X.ravel(); Y = Y.ravel()
        w0 = ((b[1]-c[1])*(X-c[0]) + (c[0]-b[0])*(Y-c[1])) / den; w1 = ((c[1]-a[1])*(X-c[0]) + (a[0]-c[0])*(Y-c[1])) / den; w2 = 1-w0-w1
        k = (w0 >= -.02) & (w1 >= -.02) & (w2 >= -.02)
        if k.any(): I.append(Y[k]*N + X[k]); B.append(np.stack([w0[k], w1[k], w2[k]], 1)); T.append(np.full(k.sum(), t))
    I = np.concatenate(I); B = np.concatenate(B); T = np.concatenate(T)
    I, u = np.unique(I, return_index=True); B = B[u]; T = T[u]
    p = (co[vi[T]] * B[..., None]).sum(1); n = (no[vi[T]] * B[..., None]).sum(1); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
    e1 = co[vi[:, 1]] - co[vi[:, 0]]; e2 = co[vi[:, 2]] - co[vi[:, 0]]; d1 = uv[li[:, 1]] - uv[li[:, 0]]; d2 = uv[li[:, 2]] - uv[li[:, 0]]
    r = d1[:, 0]*d2[:, 1] - d2[:, 0]*d1[:, 1]; r = np.where(np.abs(r) < 1e-14, 1, r)
    tan = ((e1*d2[:, 1:] - e2*d1[:, 1:]) / r[:, None])[T]; sgn = np.sign(r)[T]
    tan -= n * (tan*n).sum(1, keepdims=True); tan /= np.linalg.norm(tan, axis=1, keepdims=True) + 1e-9
    return I, p, n, tan, np.cross(n, tan) * sgn[:, None]

def pad(img, mask):
    idx = distance_transform_edt(~mask, return_distances=False, return_indices=True); return img[idx[0], idx[1]]

def save(img, path, q=88):
    a = (np.clip(img, 0, 1) * 255 + .5).astype(np.uint8)[::-1]; Image.fromarray(a).save(path, quality=q, subsampling=0) if path.endswith('.jpg') else Image.fromarray(a).save(path)

def bake(sc, ob, N, paint, out, lod=None):
    I, p, n, t, b = raster(ob, N)
    def grad(q, e, det):
        g = np.stack([sc.field(q + v, det) - sc.field(q - v, det) for v in np.eye(3) * e], 1); return g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-9)
    res = []
    for i in range(0, len(p), 120000):
        q = p[i:i+120000]; nn = n[i:i+120000]
        for _ in range(2):
            q = q - np.clip(sc.field(q), -.02, .02)[:, None] * grad(q, .004, False)
        g = grad(q, .0016, True); bad = (g * nn).sum(1) < .15; g[bad] = nn[bad]
        ao = np.ones(len(q))
        for h, w in ((.012, .9), (.03, .7), (.07, .55), (.14, .35)): ao -= w * np.clip(h - sc.field(q + nn * h), 0, h) / h * .55
        D = sc.raw(q); M = sc.label(D)
        res.append((q, g, np.clip(ao, .12, 1), M))
    q, g, ao, M = [np.concatenate(z) for z in zip(*res)]
    col = np.zeros((len(q), 3)); rough = np.full(len(q), .8); metal = np.zeros(len(q)); emi = np.zeros((len(q), 3)); first = ao.copy()
    for k, name in enumerate(sc.mats):
        w = M == k
        if w.any(): c, r, me, e = paint(name, q[w], g[w], ao[w]); col[w] = c; rough[w] = r; metal[w] = me; emi[w] = e
        if w.any() and getattr(paint, 'tags', None): first[w] = paint.part
    mask = np.zeros(N * N, bool); mask[I] = True; mask = mask.reshape(N, N)
    def img(x): z = np.zeros((N * N, x.shape[1])); z[I] = x; return pad(z.reshape(N, N, -1), mask)
    tn = np.stack([(g*t).sum(1), (g*b).sum(1), np.maximum((g*n).sum(1), .05)], 1); tn /= np.linalg.norm(tn, axis=1, keepdims=True)
    kind_ = np.isin(M, [k for k, n in enumerate(sc.mats) if n in ('skin','lip','eye')]) if getattr(paint, 'fresh', False) else np.zeros(len(M), bool); sh = np.where(kind_, .74+.26*ao, .45+.55*ao)      # faces that sleep at night
    save(img(col * sh[:, None]), out + '_col.jpg'); save(img(tn * .5 + .5), out + '_nrm.jpg', 86)
    save(img(np.stack([first, rough, metal], 1)), out + '_orm.jpg', 82)
    has = emi.max() > 0
    if has: Image.fromarray((np.clip(img(emi), 0, 1)[::-1] * 255).astype(np.uint8)).resize((N // 2, N // 2)).save(out + '_emi.jpg', quality=88)
    return has

def material(name, out, emi=False, strength=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; bs = nt.nodes['Principled BSDF']
    def tex(f, data):
        x = nt.nodes.new('ShaderNodeTexImage'); x.image = bpy.data.images.load(os.path.abspath(f)); 
        if data: x.image.colorspace_settings.name = 'Non-Color'
        return x
    nt.links.new(tex(out + '_col.jpg', 0).outputs[0], bs.inputs['Base Color'])
    nm = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(tex(out + '_nrm.jpg', 1).outputs[0], nm.inputs['Color']); nt.links.new(nm.outputs[0], bs.inputs['Normal'])
    sp = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(tex(out + '_orm.jpg', 1).outputs[0], sp.inputs[0])
    nt.links.new(sp.outputs[1], bs.inputs['Roughness']); nt.links.new(sp.outputs[2], bs.inputs['Metallic'])
    if emi: nt.links.new(tex(out + '_emi.jpg', 0).outputs[0], bs.inputs['Emission Color']); bs.inputs['Emission Strength'].default_value = strength
    return m
