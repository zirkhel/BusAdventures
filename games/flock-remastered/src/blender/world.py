"""Street kit: tiling PBR materials, houses, props, weapons and gore, modelled in Blender.
Run: python3 world.py"""
import sys, os, numpy as np, bpy, bmesh
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sculpt import noise, fbm, ridge, Sculpt, mesh_from, bl_mesh, reduce_unwrap, bake, material, V, activate
from characters import painter, H, mix, step, fleshy, cloth
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from math import pi, sin, cos
from mathutils import Vector, Matrix
OUT = os.environ.get('FLOCK_WORK', '/home/claude/w'); HERE = os.path.dirname(os.path.abspath(__file__)); ASSETS = os.path.join(HERE, '..', '..', 'assets'); N = 512
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'

# ── tiling textures (periodic noise → height → normal, colour, roughness) ──
def per(f, seed=0, o=4, ax=1, ay=1):
    """Tileable fractal noise: random phases on whole-number frequencies."""
    r = np.random.default_rng(seed); z = np.zeros((N, N)); a = 1.0
    for k in range(o):
        n = max(int(f*2**k), 1); nx, ny = max(int(n*ax), 1), max(int(n*ay), 1); g = r.random((ny, nx)); y = np.arange(N)/N*ny; x = np.arange(N)/N*nx
        i, j = y.astype(int), x.astype(int); t = y-i; u = x-j; t = (t*t*(3-2*t))[:, None]; u = (u*u*(3-2*u))[None]; i1 = (i+1) % ny; j1 = (j+1) % nx
        z += a*((g[np.ix_(i,j)]*(1-u)+g[np.ix_(i,j1)]*u)*(1-t)+(g[np.ix_(i1,j)]*(1-u)+g[np.ix_(i1,j1)]*u)*t-.5); a *= .5
    return z
def normal(h, s):
    dx = (np.roll(h,-1,1)-np.roll(h,1,1))*s; dy = (np.roll(h,-1,0)-np.roll(h,1,0))*s; n = np.stack([-dx, dy, np.ones_like(h)], -1); return n/np.linalg.norm(n, axis=-1, keepdims=True)*.5+.5
def out(name, col, h, s, rough, metal=0, emi=None):
    sv = lambda a, f, q: Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(f'{OUT}/{name}_{f}.jpg', quality=q, subsampling=0)
    sv(col, 'col', 88); sv(normal(h, s), 'nrm', 88); sv(np.stack([np.ones_like(h), np.broadcast_to(rough, h.shape), np.full_like(h, metal)], -1), 'orm', 86)
    if emi is not None: sv(emi, 'emi', 88)
L = lambda a, b, t: a + (b-a)*np.clip(t,0,1)[..., None]
C = lambda s: np.broadcast_to(H(s), (N, N, 3)).copy()
sst = lambda x, a, b: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
yy, xx = np.mgrid[0:N, 0:N]/N
def textures():
    g = per(128, 1, 2); big = per(3, 2, 4); cr = np.abs(per(5, 3, 4)); crack = 1-sst(cr, .0, .018); crack *= sst(per(3, 9, 2), .05, .3)
    puddle = sst(per(3, 5, 3), .12, .32)                                                      # asphalt: rough grain, cracks, wet hollows
    out('asphalt', L(L(C('#33383e'), C('#22262b'), .5+big+g*.7), C('#0c0e10'), crack)*(1-.35*puddle)[..., None], g*.5*(1-puddle)-crack*1.4+big*.12, 1.7, .84-.5*puddle+.08*g*(1-puddle))
    sl = np.minimum(np.abs((xx*3) % 1-.5), np.abs((yy*3) % 1-.5)); j = 1-sst(.5-np.maximum(np.abs((xx*3)%1-.5), np.abs((yy*3)%1-.5)), .008, .025); tone = np.random.default_rng(3).random((3,3))[(yy*3).astype(int),(xx*3).astype(int)]
    p2 = sst(per(4, 15, 3), .30, .46); out('paving', L(L(C('#596069'), C('#434950'), .5+per(12,12,4)+tone*.6-.3), C('#15181b'), j*.85)*(1-.2*p2)[..., None], -j*1.4*(1-.6*p2)+(g*.2+per(20,14,3)*.3)*(1-p2), 2.0, .87-.16*p2)
    def bricks(name, a, b, mortar, seed):
        ny, nx = 16, 8; r = (yy*ny).astype(int); xo = xx*nx+.5*(r%2); u = xo%1; v = (yy*ny)%1; ed = np.minimum(np.minimum(u,1-u)*2, np.minimum(v,1-v)); m = 1-sst(ed+per(40,seed,2)*.05, .05, .13); t = np.random.default_rng(seed).random((ny,nx+1))[r, (xo.astype(int))%nx]
        out(name, L(L(C(a), C(b), t+per(24,seed+1,3)*.8), C(mortar), m)*(.82+.3*per(3,seed+2,3)+.12)[..., None], -m*2+per(60,seed+3,2)*.5+t*.3, 2.0, .88)
    bricks('brick', '#6d3a2c', '#4b2620', '#2e2b29', 21); bricks('brick2', '#4a4e57', '#363a42', '#22242a', 41)
    st = sst(per(6,31,4,2,.5), 0, .5); out('plaster', L(L(C('#7d745f'), C('#655c4b'), .5+per(5,30,5)), C('#38332c'), st*.55), per(40,33,3)*.6-sst(per(4,34,4),.2,.23)*.8, 1.6, .9)
    out('teal', L(L(C('#2c5450'), C('#1e3c3b'), .5+per(6,36,5)), C('#18201f'), st*.6), per(30,35,3)*.5, 1.4, .8)
    out('concrete', L(L(C('#5b5f63'), C('#474b50'), .5+per(6,51,5)), C('#2b2d30'), st*.5), per(50,52,3)*.5-j*.5, 1.6, .88)
    rs = sst(per(6,61,5), .02, .3); out('metal', L(C('#30353b'), L(C('#6b3a1f'), C('#3f2114'), .5+per(30,62,3)), rs), per(60,63,2)*.3+rs*.6, 1.6, .42+.45*rs, .55)
    out('paintred', L(L(C('#7e221d'), C('#5e1815'), .5+per(6,71,4)), C('#33201a'), sst(per(9,72,5),.2,.35)), per(40,73,2)*.2, 1, .38+.4*sst(per(9,72,5),.2,.35), .2)
    out('paintblue', L(L(C('#3b5a72'), C('#2b4356'), .5+per(6,74,4)), C('#4a2a1a'), sst(per(9,75,5),.2,.35)), per(40,76,2)*.2, 1, .36+.4*sst(per(9,75,5),.2,.35), .2)
    gr = per(6,81,4,.35,6); out('wood', L(C('#7d5531'), C('#4d321c'), .5+gr*1.4), gr*2, 1.5, .7)
    out('rubber', C('#131415')*(1+per(20,85,2)*.3)[..., None], per(40,86,2), .8, .85)
def textures2():
    u = (xx*8)%1; v = (yy*8)%1; ed = np.minimum(np.minimum(u,1-u),np.minimum(v,1-v)); m = 1-sst(ed,.03,.07); t = np.random.default_rng(6).random((8,8))[(yy*8).astype(int),(xx*8).astype(int)]; dirt = sst(per(4,201,5),.0,.5)
    out('tiles', L(L(L(C('#b9b49c'),C('#98947f'),t*.9), C('#3a362e'), m), C('#2c2a22'), dirt*.75), -m*1.6+per(30,202,2)*.2, 1.6, .32+.45*dirt+.3*m)
    g = per(60,211,3); out('grass', L(L(C('#2c3a1e'),C('#1b2613'),.5+g*1.3), C('#5a4a26'), sst(per(6,212,5),.12,.4)), g*2+per(100,213,2), 2.2, .95)
    def clad(name, a, b, seed): f = (yy*14)%1; line = 1-sst(f,.0,.12); st = sst(per(8,seed,4,2,.5),.1,.5); out(name, L(L(C(a),C(b),.5+per(6,seed+1,5,.4,6)), C('#2a2622'), np.maximum(line*.75, st*.45)), f*1.4-line*1.2, 1.7, .8)
    clad('cladred','#7e2f22','#652419',221); clad('cladyellow','#c2994a','#a67f38',231); clad('cladwhite','#bdb9ad','#9f9b90',241)
    r_ = (yy*12)%1; q = ((xx*12)+.5*((yy*12).astype(int)%2))%1; e = np.minimum(np.minimum(q,1-q)*2,r_); m = 1-sst(e,.04,.14); t = np.random.default_rng(9).random((12,13))[(yy*12).astype(int),((xx*12)+.5*((yy*12).astype(int)%2)).astype(int)]; out('roof', L(L(C('#3c4048'),C('#2a2d33'),t), C('#121316'), m), r_*1.6-m, 1.6, .7)
    w = np.sin(xx*2*pi*12); rs = sst(per(5,251,5),.12,.42); out('corrugated', L(L(C('#5b6f78'),C('#465860'),.5+w*.4), C('#6b3f22'), rs*.8), w*2.2, 1.7, .5+.35*rs, .3)
    oil = sst(per(4,261,4),.10,.52); out('depotfloor', L(L(L(C('#5f6261'),C('#4c5050'),.5+per(6,262,5)*.8), C('#343534'), oil*.6), C('#161718'), 1-sst(np.abs(per(4,263,4)),0,.012)), per(70,264,2)*.3*(1-oil), 1.4, .82-.22*oil)
    out('paintgreen', L(L(C('#3e6a4c'), C('#2b4d36'), .5+per(6,274,4)), C('#4a2a1a'), sst(per(9,275,5),.2,.35)), per(40,276,2)*.2, 1, .36+.4*sst(per(9,275,5),.2,.35), .2)
    im = Image.new('RGB',(512,512),(188,204,214)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT,84); d.rectangle((14,14,498,498),outline=(30,34,40),width=16); d.rectangle((14,196,498,316),fill=(18,22,28)); d.text((256,256),'VEKTER',font=f,fill=(230,236,240),anchor='mm'); [d.line((int(x),int(y),int(x+dx),int(y+dy)),fill=(240,248,255),width=3) for x,y,dx,dy in np.random.default_rng(3).uniform((40,40,-90,-90),(470,470,90,90),(16,4))]; [d.ellipse((x,y,x+r,y+r),fill=(96,14,16)) for x,y,r in np.random.default_rng(4).integers((60,330,8),(420,460,46),(14,3))]
    im.save(f'{OUT}/shieldm_col.jpg',quality=90); Image.new('RGB',(8,8),(255,70,30)).save(f'{OUT}/shieldm_orm.jpg'); Image.new('RGB',(8,8),(128,128,255)).save(f'{OUT}/shieldm_nrm.jpg')
def windows():
    """Atlas 4x4 of windows: dark, lit, curtains, boarded, broken, silhouettes."""
    S = 256; W = Image.new('RGB', (S*4, S*4)); E = Image.new('RGB', (S*4, S*4)); O = Image.new('RGB', (S*4, S*4), (255, 40, 0)); r = np.random.default_rng(5)
    for k in range(16):
        ox, oy = k%4*S, k//4*S; d, e, o = ImageDraw.Draw(W), ImageDraw.Draw(E), ImageDraw.Draw(O); lit = k in (0,1,2,3,5,8,10); B = (ox+14, oy+14, ox+S-14, oy+S-14); d.rectangle((ox,oy,ox+S,oy+S), fill=(38,34,31)); o.rectangle((ox,oy,ox+S,oy+S), fill=(255,190,0))
        warm = [(255,196,110),(255,176,86),(235,205,150),(160,200,190)][k%4]
        for y in range(B[1], B[3]):
            t = (y-B[1])/(B[3]-B[1]); c = [int(v*(.55+.45*t)) for v in warm] if lit else (int(10+14*(1-t)), int(16+20*(1-t)), int(24+26*(1-t))); d.line((B[0],y,B[2],y), fill=tuple(int(v*(.35 if lit else 1)) for v in c)); 
            if lit: e.line((B[0],y,B[2],y), fill=tuple(int(v*.8) for v in c))
        o.rectangle(B, fill=(255,28,0))
        def both(shape, xy, col, em=(0,0,0), **kw): getattr(d, shape)(xy, fill=col, **kw); getattr(e, shape)(xy, fill=em, **kw)
        if k in (1,5,8):                                              # curtains
            for s in (0,1):
                for i in range(7): x = B[0]+i*11 if s==0 else B[2]-i*11-11; q = 60+int(40*sin(i*2)); both('rectangle', (x,B[1],x+11,B[3]), (q+20,int(q*.45),int(q*.35)), (int(q*.9),int(q*.38),int(q*.2)))
        if k in (2,10):                                               # someone stands there
            x = ox+S*(.42 if k==2 else .6); both('ellipse', (x-22,oy+96,x+22,oy+146), (12,9,8)); both('polygon', [(x-50,B[3]),(x-42,oy+168),(x,oy+142),(x+42,oy+168),(x+50,B[3])], (12,9,8))
        if k == 3: [both('rectangle', (B[0],y,B[2],y+7), (90,82,66), (110,84,50)) for y in range(B[1],B[3]-70,13)]
        if k in (6,13):                                               # boarded up
            for i in range(4): y = oy+30+i*52; a = int(r.integers(-12,12)); both('polygon', [(ox+4,y+a),(ox+S-4,y-a),(ox+S-4,y-a+34),(ox+4,y+a+34)], (98-i*8,72-i*6,46-i*4)); o.polygon([(ox+4,y+a),(ox+S-4,y-a),(ox+S-4,y-a+34),(ox+4,y+a+34)], fill=(255,200,0)); d.line((ox+4,y+a+34,ox+S-4,y-a+34), fill=(22,16,12), width=4)
        if k in (4,11,14):                                            # broken pane
            c = (ox+S*.55, oy+S*.45); pts = [(c[0]+(30+45*r.random())*cos(a), c[1]+(30+50*r.random())*sin(a)) for a in np.linspace(0,6.28,11)[:-1]]; both('polygon', pts, (3,4,6)); [d.line((*p, c[0]+(p[0]-c[0])*2, c[1]+(p[1]-c[1])*2), fill=(120,140,150), width=2) for p in pts]
        if k in (7,): [both('ellipse', (ox+90+i*30+int(r.integers(-9,9)), oy+90+i*22, ox+120+i*30, oy+128+i*26), (70,12,12)) for i in range(4)]
        for box in ((ox,oy,ox+S,oy+14),(ox,oy+S-14,ox+S,oy+S),(ox,oy,ox+14,oy+S),(ox+S-14,oy,ox+S,oy+S),(ox+S//2-5,oy,ox+S//2+5,oy+S),(ox,oy+S//3,ox+S,oy+S//3+8)): both('rectangle', box, (66,60,54)); o.rectangle(box, fill=(255,170,0))
        d.line((ox+15,oy+15,ox+15,oy+S-15), fill=(20,18,16), width=3); d.line((ox+15,oy+15,ox+S-15,oy+15), fill=(20,18,16), width=3)
    W.save(f'{OUT}/windows_col.jpg', quality=88); E.save(f'{OUT}/windows_emi.jpg', quality=88); O.save(f'{OUT}/windows_orm.jpg', quality=88); Image.new('RGB', (8,8), (128,128,255)).save(f'{OUT}/windows_nrm.jpg')
SIGNS = [('HOTEL','#ff5a4a','#2a1012'),('BAR','#7ddfc9','#0d1d1c'),('CAFE','#ffb35c','#22160c'),('APOTEK','#6fe08a','#0c1c12'),('KINO','#ff6fae','#210d18'),('24T','#8fc6ff','#0d1622'),('BUSS','#ffd447','#221c0a'),('TAPAS','#ff8a4c','#22110a')]
def signs():
    W = Image.new('RGB', (1024, 1024)); E = Image.new('RGB', (1024, 1024))
    for i, (t, c, bg) in enumerate(SIGNS):
        x, y = i%2*512, i//2*256; f = ImageFont.truetype(FONT, 150 if len(t) < 5 else 108); rgb = tuple(int(v*255) for v in H(c)); d = ImageDraw.Draw(W); d.rectangle((x,y,x+512,y+256), fill=bg); lay = Image.new('RGB', (512,256)); g = ImageDraw.Draw(lay); g.rounded_rectangle((16,16,496,240), 30, outline=rgb, width=9); g.text((256,126), t, font=f, fill=rgb, anchor='mm')
        core = Image.new('RGB', (512,256)); g2 = ImageDraw.Draw(core); g2.text((256,126), t, font=f, fill=(0,0,0), stroke_width=0, anchor='mm')
        glow = lay.filter(ImageFilter.GaussianBlur(14)); a = np.clip(np.asarray(glow, float)*.9+np.asarray(lay, float), 0, 255).astype(np.uint8); E.paste(Image.fromarray(a), (x,y)); W.paste(Image.fromarray(np.clip(a*.4+np.asarray(W.crop((x,y,x+512,y+256)))*.8, 0, 255).astype(np.uint8)), (x,y))
    W.save(f'{OUT}/signs_col.jpg', quality=90); E.save(f'{OUT}/signs_emi.jpg', quality=90); Image.new('RGB', (8,8), (255,110,0)).save(f'{OUT}/signs_orm.jpg'); Image.new('RGB', (8,8), (128,128,255)).save(f'{OUT}/signs_nrm.jpg')

# ── modelling helpers ──────────────────────────────────────────────────────
class Kit:
    """Collects boxes/cylinders/quads per material and turns them into one bevelled object."""
    def __init__(s, name): s.name, s.bm, s.mats = name, bmesh.new(), []; s.uv = s.bm.loops.layers.uv.new('UVMap'); s.M = Matrix()
    def mi(s, m):
        if m not in s.mats: s.mats.append(m)
        return s.mats.index(m)
    def face(s, pts, m, uv=None, scale=2.0, smooth=False):
        vs = [s.bm.verts.new(s.M @ Vector(p)) for p in pts]; f = s.bm.faces.new(vs); f.material_index = s.mi(m); f.smooth = smooth
        n = f.normal if f.calc_center_median() is None else None; f.normal_update(); n = f.normal; ax = max(range(3), key=lambda i: abs(n[i]))
        for i, l in enumerate(f.loops): p = l.vert.co; l[s.uv].uv = uv[i] if uv else ((p.y, p.z) if ax == 0 else (p.x, p.z) if ax == 1 else (p.x, p.y)); 
        if not uv:
            for l in f.loops: l[s.uv].uv = l[s.uv].uv/scale
        return f
    def box(s, c, d, m, b=0.0, scale=2.0, skip=''):
        x, y, z = c; a, e, h = d[0]/2, d[1]/2, d[2]/2; P = lambda i, j, k: (x+i*a, y+j*e, z+k*h)
        if b:                                                          # chamfered box
            bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); 
            for v in bm.verts: v.co = Vector((v.co.x*d[0], v.co.y*d[1], v.co.z*d[2]))
            bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=1, affect='EDGES')
            for f in bm.faces: s.face([v.co+Vector(c) for v in f.verts], m, scale=scale)
            bm.free(); return
        for k, q in {'f':[(-1,-1,-1),(1,-1,-1),(1,-1,1),(-1,-1,1)],'b':[(1,1,-1),(-1,1,-1),(-1,1,1),(1,1,1)],'l':[(-1,1,-1),(-1,-1,-1),(-1,-1,1),(-1,1,1)],'r':[(1,-1,-1),(1,1,-1),(1,1,1),(1,-1,1)],'t':[(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)],'u':[(-1,1,-1),(1,1,-1),(1,-1,-1),(-1,-1,-1)]}.items():
            if k not in skip: s.face([P(*p) for p in q], m, scale=scale)
    def tube(s, a, b, r, m, r2=None, n=10, caps=True):
        a, b = Vector(a), Vector(b); r2 = r if r2 is None else r2; w = (b-a).normalized(); u = w.orthogonal().normalized(); v = w.cross(u); A = [a+(u*cos(t)+v*sin(t))*r for t in np.linspace(0,2*pi,n+1)]; B = [b+(u*cos(t)+v*sin(t))*r2 for t in np.linspace(0,2*pi,n+1)]; ln = (b-a).length
        for i in range(n): s.face([A[i],A[i+1],B[i+1],B[i]], m, [(i/n,0),((i+1)/n,0),((i+1)/n,ln),(i/n,ln)], smooth=True)
        if caps:
            if r2 > 1e-4: s.face(B[:-1], m)
            if r > 1e-4: s.face(A[:-1][::-1], m)
    def ring(s, c, R, r, m, axis='x', n=20, k=8):
        c = Vector(c); P = []
        for i in range(n):
            t = 2*pi*i/n; o = {'x':Vector((0,cos(t),sin(t))),'y':Vector((cos(t),0,sin(t))),'z':Vector((cos(t),sin(t),0))}[axis]; w = Vector({'x':(1,0,0),'y':(0,1,0),'z':(0,0,1)}[axis]); P.append([c+o*(R+r*cos(q))+w*r*sin(q) for q in np.linspace(0,2*pi,k+1)])
        for i in range(n):
            for j in range(k): f = s.face([P[i][j],P[(i+1)%n][j],P[(i+1)%n][j+1],P[i][j+1]], m, [(0,0),(.1,0),(.1,.1),(0,.1)], smooth=True)
    def lathe(s, prof, m, c=(0,0,0), axis='z', n=16, vs=1.0):
        c = Vector(c); f = {'z':lambda r,t,h:Vector((r*cos(t),r*sin(t),h)),'y':lambda r,t,h:Vector((r*sin(t),h,r*cos(t))),'x':lambda r,t,h:Vector((h,r*cos(t),r*sin(t)))}[axis]; T = np.linspace(0,2*pi,n+1)
        for (r0,h0),(r1,h1) in zip(prof, prof[1:]):
            for i in range(n):
                q = [(r0,T[i],h0),(r0,T[i+1],h0),(r1,T[i+1],h1),(r1,T[i],h1)]; uv = [(i/n*2,h0*vs),((i+1)/n*2,h0*vs),((i+1)/n*2,h1*vs),(i/n*2,h1*vs)]
                if r0 < 1e-5: q, uv = q[1:], uv[1:]
                elif r1 < 1e-5: q, uv = q[:3], uv[:3]
                s.face([c+f(*p) for p in q], m, uv, smooth=True)
    def done(s):
        bmesh.ops.remove_doubles(s.bm, verts=s.bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(s.bm, faces=[f for f in s.bm.faces if s.mats[f.material_index] not in ('windows','signs')])
        me = bpy.data.meshes.new(s.name); s.bm.to_mesh(me); s.bm.free()
        for m in s.mats: me.materials.append(MAT(m))
        ob = bpy.data.objects.new(s.name, me); bpy.context.collection.objects.link(ob); return ob
def MAT(n):
    if n in bpy.data.materials: return bpy.data.materials[n]
    e = os.path.exists(f'{OUT}/{n}_emi.jpg')
    if os.path.exists(f'{OUT}/{n}_col.jpg'): return material(n, f'{OUT}/{n}', e, 1.0)
    c, r, me, em = PLAIN[n]; m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*(H(c)**2.2), 1); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = me
    if em: b.inputs['Emission Color'].default_value = (*(H(c)**2.2), 1); b.inputs['Emission Strength'].default_value = em
    return m
PLAIN = dict(headl=('#fff1cf',.3,0,6), blinkl=('#ff9a2a',.4,0,.6), seat=('#7a2f36',.85,0,0), lampdim=('#ffe2b0',.5,0,1.6), blind=('#ffffff',.5,0,0), lineyellow=('#d8a820',.6,0,0), neon=('#ff8a50',.4,0,5), neondead=('#3a3632',.4,0,0), exit=('#4fe08a',.4,0,2.4), skylight=('#7f93a8',.4,0,.5), leaf=('#8a5a24',.9,0,0), hedgeleaf=('#26381f',.95,0,0), bark=('#2f2823',.95,0,0), coffee=('#2a160c',.3,0,0), goldc=('#e8b83c',.3,.7,0), redglow=('#e8301f',.35,0,1.4), linepaint=('#a59d78',.7,0,0), steel=('#aab0b4',.3,1,0), gun=('#30363c',.36,.9,0), brass=('#d9a441',.3,1,0), black=('#0c0d0f',.7,0,0), lamp=('#ffd79a',.4,0,5), tail=('#ff3a20',.4,0,2.5), white=('#ddd8cc',.6,0,0), red=('#b3202a',.45,0,.35), tape=('#1d1a1b',.8,0,0), glassd=('#0e1a22',.1,.4,0), green=('#2f4a3a',.7,.1,0), cream=('#d9cba4',.5,.1,0), shell=('#c23a2a',.5,0,.2), trim=('#28241f',.8,0,0), teallight=('#8ff0dc',.4,0,1.6))

def house(name, wall, floors, sign, shop, bays=3, w=9.0, seed=0, roof='flat', escape=False):
    """Front faces -Y (turned to the street in the game). Origin at the pavement edge, middle of the house."""
    k = Kit(name); r = np.random.default_rng(seed); fh = 3.1; gh = 3.7; H_ = gh+floors*fh; dp = 7.0; bw = w/bays
    k.box((0,dp/2,H_/2), (w,dp,H_), wall, scale=3.0, skip='u' if not shop else 'uf')
    if shop: k.face([(-w/2,0,gh),(w/2,0,gh),(w/2,0,H_),(-w/2,0,H_)], wall, scale=3.0)
    def win(cx, z, ww, hh, cell):
        u, v = (cell%4)/4, 1-(cell//4+1)/4; e = .004; k.face([(cx-ww/2,-.02+.0,z),(cx+ww/2,-.02,z),(cx+ww/2,-.02,z+hh),(cx-ww/2,-.02,z+hh)], 'windows', [(u+e,v+e),(u+.25-e,v+e),(u+.25-e,v+.25-e),(u+e,v+.25-e)])
        k.box((cx,-.10,z-.07), (ww+.34,.24,.13), 'concrete'); k.box((cx,-.07,z+hh+.10), (ww+.30,.16,.2), 'concrete')
        for x in (-1,1): k.box((cx+x*(ww/2+.06),-.05,z+hh/2), (.12,.12,hh), 'concrete')
    for f in range(floors):
        for b in range(bays): win(-w/2+bw*(b+.5), gh+f*fh+.75, 1.35, 1.7, int(r.integers(0,16)))
        if f and f%2 == 0: k.box((0,-.05,gh+f*fh), (w,.14,.14), 'concrete')
    k.box((0,-.12,gh+.05), (w+.1,.32,.3), 'concrete'); k.box((0,-.2,H_-.1), (w+.2,.5,.35), 'concrete'); k.box((0,-.1,H_-.45), (w,.26,.2), wall)
    for x in np.arange(-w/2+.4, w/2, .8): k.box((x,-.26,H_-.38), (.16,.26,.24), 'concrete')
    if shop:                                                           # recessed shop front with awning
        k.face([(-w/2,.45,0),(w/2,.45,0),(w/2,.45,gh),(-w/2,.45,gh)], 'trim'); k.face([(-w/2,0,.02),(w/2,0,.02),(w/2,.45,.02),(-w/2,.45,.02)], 'paving')
        for x in (-w/2+.2, w/2-.2, -w/6, w/6): k.box((x,.2,gh/2), (.36,.5,gh), 'teal' if wall != 'teal' else 'plaster', scale=2)
        for x, cell in ((-w/3,0),(w/3,3 if seed%2 else 14)): 
            u, v = (cell%4)/4, 1-(cell//4+1)/4; k.face([(x-w/6+.25,.36,.7),(x+w/6-.25,.36,.7),(x+w/6-.25,.36,2.9),(x-w/6+.25,.36,2.9)], 'windows', [(u,v),(u+.25,v),(u+.25,v+.25),(u,v+.25)]); k.box((x,.25,.38), (w/3-.4,.3,.65), 'wood')
        k.box((0,.38,1.2), (1.1,.1,2.4), 'wood', b=.02); k.box((0,.31,1.6), (.7,.04,1.0), 'glassd'); k.tube((.38,.3,1.05),(.38,.3,1.3),.025,'brass',n=6)
        n = 9; aw = w-.5
        for i in range(n):
            x0 = -aw/2+aw*i/n; x1 = x0+aw/n; m = 'paintred' if i%2 else 'cream'; k.face([(x0,-1.15,2.75),(x1,-1.15,2.75),(x1,0,3.35),(x0,0,3.35)], m); k.face([(x0,-1.15,2.52),(x1,-1.15,2.52),(x1,-1.15,2.75),(x0,-1.15,2.75)], m)
            k.face([(x0,0,3.33),(x1,0,3.33),(x1,-1.15,2.73),(x0,-1.15,2.73)], m)
    else:
        for b in range(bays):
            if b != bays//2: win(-w/2+bw*(b+.5), 1.1, 1.35, 1.7, int(r.integers(0,16)))
        k.box((0,-.02,1.25), (1.3,.16,2.5), 'wood', b=.02); k.box((0,-.08,2.62), (1.7,.3,.2), 'concrete'); [k.box((0,-.3-.3*i,.24-.16*i), (1.9,.34,.16), 'concrete') for i in range(2)]
    if sign is not None:                                               # projecting neon
        u, v = sign%2/2, 1-(sign//2+1)/4; z = gh+1.25; x = w/2-1.0
        for sx, l, r_ in ((-.09,-.25,-2.05),(.09,-2.05,-.25)): k.face([(x+sx,l,z),(x+sx,r_,z),(x+sx,r_,z+.9),(x+sx,l,z+.9)], 'signs', [(u,v),(u+.5,v),(u+.5,v+.25),(u,v+.25)])
        k.box((x,-1.15,z+.45), (.16,1.84,.94), 'trim'); k.tube((x,0,z+.75),(x,-.3,z+.75),.03,'metal',n=6); k.tube((x,0,z+.15),(x,-.3,z+.15),.03,'metal',n=6)
    if escape:
        for f in range(1, floors+1):
            z = gh+(f-1)*fh+.5; k.box((-w/4,-.6,z), (2.6,1.1,.05), 'metal'); 
            for y in (-1.13,): k.tube((-w/4-1.3,y,z+.95),(-w/4+1.3,y,z+.95),.022,'metal',n=5,caps=False); [k.tube((-w/4-1.3+i*.52,y,z),(-w/4-1.3+i*.52,y,z+.95),.014,'metal',n=4,caps=False) for i in range(6)]
            if f < floors: [k.tube((-w/4-1.0+o,-.85,z),(-w/4+.9+o,-.85,z+fh),.025,'metal',n=5,caps=False) for o in (0,.0)]; [k.box((-w/4-1.0+1.9*t,-.7,z+fh*t), (.22,.5,.03), 'metal') for t in np.linspace(.08,.95,9)]
    k.tube((w/2-.15,-.08,0),(w/2-.15,-.08,H_-.3),.055,'metal',n=7,caps=False)
    if roof == 'tank':
        [k.tube((x,y,H_),(x*.9,y*.98,H_+1.5),.06,'metal',n=5) for x in (-1,1) for y in (2.2,4.2)]; k.tube((0,3.2,H_+1.5),(0,3.2,H_+3.6),1.35,'wood',n=14); k.tube((0,3.2,H_+3.6),(0,3.2,H_+4.4),1.45,'metal',.05,n=14)
    elif roof == 'vents': k.box((-2,3,H_+.5), (1.4,1.4,1), 'metal', b=.04); k.tube((1.8,2.6,H_),(1.8,2.6,H_+1.3),.28,'metal',n=10); k.box((0,.15,H_+.35), (w,.3,.7), wall, scale=3)
    else: k.box((0,.15,H_+.3), (w,.3,.6), wall, scale=3)
    return k.done()

def street():
    """One repeating 12 m stretch: road, kerbs, pavements, worn centre line."""
    k = Kit('street'); R, W_, L_ = 1.88, 5.2, 12.0; seg = 6
    for i in range(seg):
        y0, y1 = -L_/2+L_*i/seg, -L_/2+L_*(i+1)/seg; k.face([(-R,y0,0),(R,y0,0),(R,y1,0),(-R,y1,0)], 'asphalt', [(x/6+.5,y/6) for x,y in ((-R,y0),(R,y0),(R,y1),(-R,y1))])
        for s in (-1,1): a, b = sorted((s*(R+.16), s*W_)); k.face([(a,y0,.13),(b,y0,.13),(b,y1,.13),(a,y1,.13)], 'paving', [(x/3,y/3) for x,y in ((a,y0),(b,y0),(b,y1),(a,y1))])
    for s in (-1,1):
        for i in range(12): k.box((s*(R+.08),-L_/2+.5+i,.065), (.16,.985,.14), 'concrete', b=.018, scale=1)
    for i in range(4): k.box((0,-L_/2+1.5+3*i,.004), (.11,1.5,.008), 'linepaint', skip='u')
    return k.done()

def places():
    P = []
    # ── tunnel: 12 m of tiled wall, service walkway, vault and emergency light
    k = Kit('tunnel'); X = 5.0; L_ = 12.0
    k.face([(-X,-6,0),(X,-6,0),(X,6,0),(-X,6,0)], 'asphalt', [(x/6+.5,y/6) for x,y in ((-X,-6),(X,-6),(X,6),(-X,6))])
    for s in (-1,1):
        k.box((s*(X-.45),0,.16), (.9,L_,.32), 'concrete', scale=2); q = [(s*X,-6,.3),(s*X,6,.3),(s*X,6,4.6),(s*X,-6,4.6)]; k.face(q if s < 0 else q[::-1], 'tiles', [(y/3,z/3) for x,y,z in (q if s < 0 else q[::-1])])
        k.box((s*(X-.03),0,2.35), (.08,L_,.22), 'paintred', scale=2); k.box((s*(X-.08),0,4.7), (.3,L_,.25), 'concrete', scale=2); k.tube((s*(X-.22),-6,4.35),(s*(X-.22),6,4.35),.09,'metal',n=8,caps=False); k.tube((s*(X-.22),-6,4.1),(s*(X-.22),6,4.1),.05,'metal',n=6,caps=False)
        for y in (-3,3): k.box((s*(X-.12),y,3.7), (.16,1.5,.2), 'metal', b=.02); k.box((s*(X-.22),y,3.68), (.06,1.36,.13), 'neon' if (y > 0) == (s > 0) else 'neondead')
        k.box((s*(X-.08),0,1.2), (.14,1.0,1.8), 'green', b=.02); k.box((s*(X-.17),0,2.28), (.05,.7,.22), 'exit')
        a = [(X*cos(t), 4.7+4.0*sin(t)) for t in np.linspace(0,pi/2,7)]
        for (x0,z0),(x1,z1) in zip(a,a[1:]): q = [(s*x0,-6,z0),(s*x0,6,z0),(s*x1,6,z1),(s*x1,-6,z1)]; k.face(q[::-1] if s > 0 else q, 'concrete', [(p[1]/3,(p[0]*s+p[2])/3) for p in (q[::-1] if s > 0 else q)])
    for i in range(4): k.box((0,-4.5+3*i,.004), (.11,1.5,.008), 'linepaint', skip='u')
    for s in (-1,1): k.box((s*3.35,0,.004), (.09,L_,.008), 'linepaint', skip='u')
    P.append(k.done())
    # ── bridge: deck, railings, hangers; the towers are separate
    k = Kit('bridge'); X = 5.3
    k.face([(-X,-6,0),(X,-6,0),(X,6,0),(-X,6,0)], 'asphalt', [(x/6+.5,y/6) for x,y in ((-X,-6),(X,-6),(X,6),(-X,6))]); k.box((0,0,-.55), (2*X+.4,L_,1.05), 'metal', scale=2, skip='t')
    for s in (-1,1):
        k.box((s*(X-.1),0,.2), (.35,L_,.4), 'concrete', scale=2); [k.tube((s*X,-6,z),(s*X,6,z),r,'metal',n=6,caps=False) for z,r in ((.7,.03),(1.0,.03),(1.35,.05))]; [k.box((s*X,y,.7), (.09,.09,1.4), 'metal') for y in np.arange(-5.5,6,1.0)]
        for y in (-3,3): k.tube((s*(X+.25),y,-.2),(s*(X+.25),y,15),.035,'steel',n=5,caps=False)
        k.box((s*1.95,0,.004), (.10,L_,.008), 'linepaint', skip='u'); [k.box((s*(X-.1),y,.52), (.12,.2,.12), 'tail', b=.02) for y in (0,)]
    for i in range(4): k.box((0,-4.5+3*i,.004), (.11,1.5,.008), 'linepaint', skip='u')
    P.append(k.done())
    k = Kit('tower')
    for s in (-1,1):
        k.box((s*6.0,0,7), (1.1,1.5,26), 'concrete', b=.12, scale=3); k.box((s*6.0,0,20.4), (1.4,1.8,.8), 'concrete', b=.1); k.box((s*6.0,-.78,17), (.2,.1,.2), 'tail'); k.box((s*5.4,-.2,1.6), (.1,.8,2.0), 'metal')
    for z in (8.2,14.6): k.box((0,0,z), (11.5,1.1,1.0), 'concrete', b=.08, scale=3)
    k.face([(-1.9,-.6,7.85),(1.9,-.6,7.85),(1.9,-.6,8.6),(-1.9,-.6,8.6)], 'signs', [(.5,.0),(1,.0),(1,.25),(.5,.25)]) if False else None; P.append(k.done())
    k = Kit('cable'); prev = None                                           # one span of main cable, 48 m, sagging
    for s in (-1,1):
        prev = None
        for t in np.linspace(0,1,17): q = (s*5.55,-24+48*t,5.0+15.4*(2*t-1)**2); k.tube(prev,q,.13,'metal',n=6,caps=False) if prev else None; prev = q
    P.append(k.done())
    # ── suburb
    k = Kit('lawn')
    k.face([(-1.88,-6,0),(1.88,-6,0),(1.88,6,0),(-1.88,6,0)], 'asphalt', [(x/6+.5,y/6) for x,y in ((-1.88,-6),(1.88,-6),(1.88,6),(-1.88,6))])
    for s in (-1,1):
        a, b_ = sorted((s*2.0,s*3.45)); k.face([(a,-6,.13),(b_,-6,.13),(b_,6,.13),(a,6,.13)], 'paving', [(x/3,y/3) for x,y in ((a,-6),(b_,-6),(b_,6),(a,6))]); a, b_ = sorted((s*3.45,s*15)); k.face([(a,-6,.12),(b_,-6,.12),(b_,6,.12),(a,6,.12)], 'grass', [(x/4,y/4) for x,y in ((a,-6),(b_,-6),(b_,6),(a,6))]); k.box((s*1.94,0,.065), (.14,L_,.14), 'concrete', scale=1)
    P.append(k.done())
    k = Kit('fence'); [k.box((x,0,.52), (.09,.03,.95), 'white', b=.008) for x in np.arange(-1.9,1.95,.19)]; [k.box((0,.03,z), (3.96,.03,.07), 'white') for z in (.3,.78)]; [k.box((x,.02,.55), (.11,.11,1.1), 'white', b=.01) for x in (-1.95,1.95)]; P.append(k.done())
    def villa(name, wall, seed):
        k = Kit(name); r = np.random.default_rng(seed); w, d, h = 7.6, 6.4, 4.9; k.box((0,d/2,.25), (w+.1,d+.1,.5), 'concrete', scale=2); k.box((0,d/2,h/2+.4), (w,d,h), wall, scale=2, skip='tu'); zt = h+.4; rg = zt+2.7
        for s in (-1,1): 
            q = [(s*(w/2+.35),-.45,zt-.2),(s*(w/2+.35),d+.45,zt-.2),(0,d+.45,rg),(0,-.45,rg)]; k.face(q if s > 0 else q[::-1], 'roof', [((y)/3,(abs(x)*1.2)/3) for x,y,z in (q if s > 0 else q[::-1])]); q2 = [(p[0],p[1],p[2]-.14) for p in q]; k.face(q2[::-1] if s > 0 else q2, 'white')
        for y, n in ((0,1),(d,-1)): q = [(-w/2,y,zt-.02),(w/2,y,zt-.02),(0,y,rg-.2)]; k.face(q if n > 0 else q[::-1], wall, scale=2)
        for s in (-1,1): k.tube((s*(w/2+.35),-.45,zt-.2),(0,-.45,rg),.07,'white',n=4)
        def win(x, z, ww, hh, cell): u, v = (cell%4)/4, 1-(cell//4+1)/4; k.face([(x-ww/2,-.03,z),(x+ww/2,-.03,z),(x+ww/2,-.03,z+hh),(x-ww/2,-.03,z+hh)], 'windows', [(u,v),(u+.25,v),(u+.25,v+.25),(u,v+.25)]); [k.box((x+a*(ww/2+.05),-.05,z+hh/2), (.12,.08,hh+.2), 'white') for a in (-1,1)]; [k.box((x,-.05,z+a), (ww+.22,.1,.12), 'white') for a in (-.05,hh+.05)]
        for x, z in ((-2.4,1.2),(2.4,1.2),(-2.4,3.4),(0,3.4),(2.4,3.4)): win(x, z, 1.15, 1.25, int(r.integers(0,16)))
        win(0, 5.7, .8, .9, 0); k.box((0,-.05,1.55), (1.05,.12,2.15), 'wood', b=.02); k.box((0,-.75,.24), (2.6,1.5,.48), 'wood'); [k.box((0,-1.65-.25*i,.3-.16*i), (1.5,.28,.12), 'wood') for i in range(2)]; [k.box((x,-1.4,1.5), (.12,.12,2.2), 'white') for x in (-1.2,1.2)]; k.box((0,-.75,2.66), (2.9,1.7,.12), 'roof', scale=2); k.tube((.75,-.12,2.3),(.75,-.12,2.42),.07,'lamp',n=8); k.box((-2.2,d*.6,rg-.6), (.7,.7,2.0), 'brick', scale=2); return k.done()
    P += [villa('v_red','cladred',1), villa('v_yellow','cladyellow',2), villa('v_white','cladwhite',3)]
    def tree(name, seed, leaves):
        k = Kit(name); r = np.random.default_rng(seed)
        def grow(p, d, ln, rad, dep):
            q = p + d*ln; k.tube(p, q, rad, 'bark', rad*.68, n=7 if dep < 2 else 4, caps=False)
            if dep > 3: 
                if leaves: [k.face([q+Vector(r.normal(0,.28,3)) + Vector(v)*.17 for v in ((-1,0,-.6),(1,0,-.6),(1,.3,.6),(-1,.3,.6))], 'leaf', [(0,0),(1,0),(1,1),(0,1)]) for _ in range(3)]
                return
            for i in range(3 if dep < 2 else 2): a = r.uniform(0,6.28); e = r.uniform(.45,.85); nd = (d + Vector((cos(a)*e,sin(a)*e,r.uniform(-.05,.3)))).normalized(); grow(q, nd, ln*r.uniform(.66,.82), rad*.62, dep+1)
        grow(Vector((0,0,0)), Vector((.04,0,1)).normalized(), 1.75, .19, 0); return k.done()
    P += [tree('tree',3,True), tree('tree2',8,False)]
    k = Kit('hedge'); r = np.random.default_rng(2)
    for i in range(46): x, z = r.uniform(-1.8,1.8), r.uniform(.2,1.05); k.box((x,r.uniform(-.2,.2),z), tuple(r.uniform(.4,.75,3)), 'hedgeleaf', b=.10, scale=1)
    P.append(k.done())
    k = Kit('postbox'); k.box((0,0,.5), (.08,.08,1.0), 'wood'); k.box((0,-.05,1.12), (.36,.5,.3), 'green', b=.05); k.box((.2,.05,1.2), (.02,.16,.1), 'red'); P.append(k.done())
    k = Kit('trash'); k.lathe([(0,0),(.24,0),(.29,.85),(.31,.86),(.31,.92),(.0,1.0)],'green',n=12); k.box((0,.24,.95), (.4,.08,.06), 'black'); P.append(k.done())
    # ── depot hall
    k = Kit('hall'); X = 9.6
    k.face([(-X,-6,0),(X,-6,0),(X,6,0),(-X,6,0)], 'depotfloor', [(x/6,y/6) for x,y in ((-X,-6),(X,-6),(X,6),(-X,6))])
    for s in (-1,1):
        q = [(s*X,-6,0),(s*X,6,0),(s*X,6,9.5),(s*X,-6,9.5)]; k.face(q if s < 0 else q[::-1], 'corrugated', [(y/3,z/3) for x,y,z in (q if s < 0 else q[::-1])]); k.box((s*(X-.25),0,4.75), (.5,.6,9.5), 'paintblue', scale=2)
        for y in (-3.0,3.0): k.box((s*(X-.06),y,6.9), (.1,3.6,1.5), 'skylight'); [k.box((s*(X-.1),y+o,6.9), (.12,.08,1.6), 'metal') for o in (-1.8,-.6,.6,1.8)]
        k.box((s*2.95,0,.004), (.12,L_,.008), 'lineyellow', skip='u'); [k.box((s*6.1,y,.004), (6.2,.1,.008), 'linepaint', skip='u') for y in (-6,)]
    k.box((0,0,9.0), (2*X,.35,.7), 'metal', scale=2); [k.box((x,0,8.55), (.5,1.8,.12), 'metal') for x in (-4.5,4.5)]; [k.box((x,0,8.48), (.36,1.6,.05), 'lamp') for x in (-4.5,4.5)]
    P.append(k.done())
    k = Kit('gate'); W_ = 9.6; k.box((-7.3,0,4.75), (4.6,.5,9.5), 'corrugated', scale=3); k.box((7.3,0,4.75), (4.6,.5,9.5), 'corrugated', scale=3); k.box((0,0,7.9), (10,.5,3.2), 'corrugated', scale=3); [k.box((x,-.3,3.2), (.3,.3,6.4), 'lineyellow') for x in (-4.9,4.9)]; k.box((0,-.3,6.45), (10.1,.35,.4), 'lineyellow'); k.box((0,-.1,5.75), (9.6,.15,1.1), 'metal', scale=1); P.append(k.done())
    k = Kit('pump'); k.box((0,0,.12), (1.3,2.2,.24), 'concrete', b=.03); k.box((0,0,1.05), (.6,1.0,1.6), 'paintred', b=.05); k.box((-.31,0,1.45), (.03,.7,.45), 'teallight'); k.box((.31,0,1.45), (.03,.7,.45), 'teallight'); [k.tube((x*.33,.35,1.3),(x*.42,.52,.5),.025,'rubber',n=6) for x in (-1,1)]; P.append(k.done())
    k = Kit('tyres'); [k.lathe([(.24,z-.12),(.46,z-.13),(.52,z-.08),(.52,z+.08),(.46,z+.13),(.24,z+.12),(.24,z-.12)],'rubber',(x,y,0),n=16) for x,y,z in ((0,0,.13),(.02,.03,.39),(-.03,0,.65),(.95,.2,.13),(.98,.16,.39))]; P.append(k.done())
    k = Kit('tyre'); k.lathe([(.27,-.14),(.52,-.15),(.60,-.09),(.60,.09),(.52,.15),(.27,.14),(.27,-.14)],'rubber',axis='x',n=22); k.lathe([(0,-.05),(.27,-.08),(.27,.08),(0,.05)],'steel',axis='x',n=16); [k.box((0,.595*sin(a),.595*cos(a)), (.24,.07,.07), 'rubber') for a in np.linspace(0,2*pi,17)[:-1]]; P.append(k.done())
    k = Kit('drum'); k.lathe([(0,0),(.29,0),(.3,.02),(.3,.28),(.315,.3),(.3,.32),(.3,.58),(.315,.6),(.3,.62),(.3,.88),(.29,.9),(0,.9)],'paintblue',n=16); P.append(k.done())
    # ── props carried by the cast
    k = Kit('shield'); a = np.linspace(-.62,.62,8)
    for a0, a1 in zip(a,a[1:]): p = lambda t,z,o: ((.62+o)*sin(t), .62-(.62+o)*cos(t), z); k.face([p(a0,-.52,0),p(a1,-.52,0),p(a1,.52,0),p(a0,.52,0)], 'shieldm', [((a0+.62)/1.24,0),((a1+.62)/1.24,0),((a1+.62)/1.24,1),((a0+.62)/1.24,1)]); k.face([p(a1,-.52,-.02),p(a0,-.52,-.02),p(a0,.52,-.02),p(a1,.52,-.02)], 'black')
    P.append(k.done())
    k = Kit('jerry'); k.box((0,0,0), (.36,.18,.46), 'paintred', b=.035); k.box((0,0,.27), (.22,.05,.05), 'paintred', b=.01); k.tube((.12,0,.22),(.17,0,.31),.03,'black',n=7); k.box((0,-.095,0), (.2,.01,.2), 'lineyellow'); P.append(k.done())
    # ── new pick-ups
    k = Kit('p_kaffe'); k.lathe([(0,0),(.15,0),(.155,.03),(.155,.40),(.12,.46),(.12,.50),(.13,.51),(.13,.62),(.11,.65),(0,.65)],'steel',n=16); k.lathe([(.158,.10),(.158,.30)],'paintred',n=16); k.lathe([(0,.0),(.075,.0),(.095,.15),(.085,.15),(.08,.13),(0,.13)],'white',(.3,-.05,0),n=12); k.lathe([(0,.128),(.08,.128)],'coffee',(.3,-.05,0),n=12); P.append(k.done())
    k = Kit('p_spray'); k.lathe([(0,0),(.13,0),(.14,.03),(.14,.50),(.1,.58),(.045,.61),(.045,.66),(0,.66)],'red',n=16); k.lathe([(.143,.2),(.143,.36)],'white',n=16); k.box((0,-.03,.70), (.05,.2,.05), 'black', b=.01); k.tube((.03,0,.63),(.17,0,.52),.02,'black',n=6); k.tube((.17,0,.52),(.19,0,.22),.02,'black',n=6); k.tube((.19,0,.22),(.19,-.02,.1),.03,'black',.045,n=8); P.append(k.done())
    k = Kit('p_kort'); k.M = Matrix.Translation((0,0,.32)) @ Matrix.Rotation(-.35,4,'X'); k.box((0,0,0), (.62,.03,.40), 'goldc', b=.012); k.box((0,-.018,.12), (.56,.006,.07), 'black'); k.box((-.17,-.018,-.05), (.16,.006,.16), 'white'); [k.box((.1,-.018,-.02-.06*i), (.26,.006,.025), 'black') for i in range(3)]; k.M = Matrix(); k.box((0,.08,.1), (.4,.2,.2), 'black', b=.03); P.append(k.done())
    k = Kit('p_stopp'); k.box((0,0,.06), (.44,.44,.12), 'lineyellow', b=.03); k.lathe([(0,.12),(.17,.12),(.17,.2),(.14,.25),(0,.27)],'redglow',n=18); k.lathe([(.175,.11),(.2,.11),(.2,.17),(.175,.17)],'steel',n=18); P.append(k.done())
    return P

def props():
    P = []
    k = Kit('lamp'); k.lathe([(.0,0),(.2,0),(.2,.12),(.13,.2),(.12,.6),(.075,.7),(.055,3.9),(.075,3.95),(.075,4.1),(.03,4.15)],'metal',n=10); prev = None
    for t in np.linspace(0,1,8): q = (0,-1.15*sin(t*pi/2),4.1+.55*sin(t*pi)*.9+.15*t); k.tube(prev,q,.035,'metal',n=6,caps=False) if prev else None; prev = q
    k.lathe([(.05,.1),(.12,.05),(.26,-.1),(.25,-.12)],'metal',(0,-1.15,4.2),n=12); k.lathe([(.0,-.2),(.1,-.18),(.17,-.1),(.0,-.09)],'lamp',(0,-1.15,4.2),n=12); P.append(k.done())
    def car(name, paint, burnt=False):                                 # crashed saloon, bonnet up
        k = Kit(name); L_, W_ = 4.3, 1.75; prof = [(-2.15,.42),(-2.12,.78),(-1.2,.95),(-.62,1.42),(.75,1.45),(1.35,1.0),(2.1,.92),(2.15,.45)]; T = lambda z: W_/2*(1 if z < 1.0 else .80)
        n = len(prof)
        for (y0,z0),(y1,z1) in zip(prof,prof[1:]):
            gl = (abs(z0-z1) > .3 and min(z0,z1) > .9); k.face([(-T(z0),y0,z0),(T(z0),y0,z0),(T(z1),y1,z1),(-T(z1),y1,z1)], 'glassd' if gl else paint)
        for x in (-1,1):
            k.face([(x*W_/2,y,z) for y,z in [(-2.15,.42),(-2.12,.78),(-1.2,.95),(1.35,1.0),(2.1,.92),(2.15,.45)]], paint); k.face([(x*W_/2,-1.2,.95),(x*T(1.4),-.62,1.42),(x*T(1.4),.75,1.45),(x*W_/2,1.35,1.0)], 'glassd')
            k.tube((x*(W_/2+.005),.02,.97),(x*(T(1.4)+.02),.05,1.44),.035,paint,n=5); [k.box((x*(W_/2+.01),y,.72), (.02,.02,.5), 'black') for y in (-.55,.4,1.1)]; [k.box((x*(W_/2+.02),y+.3,.86), (.03,.16,.03), 'steel') for y in (-.45,.5)]
            for y in (-1.35,1.32): k.tube((x*(W_/2-.2),y,.33),(x*(W_/2+.03),y,.33),.33,'rubber',n=16); k.tube((x*(W_/2),y,.33),(x*(W_/2+.045),y,.33),.19,'steel',n=10); k.ring((x*(W_/2+.0),y,.35),.37,.05,'black',n=16,k=5)
            k.box((x*.62,-2.13,.68), (.32,.1,.16), 'white', b=.02); k.box((x*.66,2.12,.74), (.26,.08,.16), 'tail', b=.02); k.box((x*.95,-.75,1.0), (.16,.1,.12), paint, b=.02)
        k.box((0,-2.18,.45), (W_,.16,.2), 'steel', b=.03); k.box((0,2.18,.47), (W_,.14,.2), 'steel', b=.03); k.face([(-.8,-1.2,.96),(.8,-1.2,.96),(.78,-1.75,1.55),(-.78,-1.75,1.55)], paint); k.face([(-.78,-1.75,1.54),(.78,-1.75,1.54),(.8,-1.2,.95),(-.8,-1.2,.95)], 'black'); k.box((0,-1.65,.7), (1.3,.8,.3), 'metal', b=.05); k.box((0,0,.4), (W_*.98,4.1,.25), 'black'); return k.done()
    P += [car('car_red','paintred'), car('car_blue','paintblue')]
    def bus(name, paint, sign):
        """Low, rounded city bus. Front faces -Y. The destination blind is its own object ('blind')."""
        k = Kit(name); W_, L_, H_ = 2.5, 9.4, 3.0; f = -L_/2; b = L_/2
        k.box((0,0,.72), (W_,L_,.86), paint, b=.09); k.box((0,0,1.75), (W_-.05,L_-.08,1.3), 'glassd', b=.06); k.box((0,0,2.62), (W_,L_,.62), 'cream', b=.16); k.box((0,0,1.17), (W_+.03,L_+.02,.07), 'cream'); k.box((0,0,.33), (W_-.1,L_-.1,.2), 'black')
        for x in (-1,1):
            for y in (f+.2,f+1.5,-1.9,-.6,.7,2.0,3.2,b-.12): k.box((x*(W_/2-.02),y,1.78), (.07,.10,1.24), paint)
            for y in (-3.05,2.85): k.tube((x*(W_/2-.3),y,.48),(x*(W_/2+.02),y,.48),.47,'rubber',n=20); k.tube((x*W_/2,y,.48),(x*(W_/2+.05),y,.48),.27,'steel',n=14); k.tube((x*W_/2,y,.48),(x*(W_/2+.08),y,.48),.09,'steel',n=8); k.ring((x*(W_/2-.01),y,.50),.55,.06,'black',n=20,k=5)
            k.box((x*.88,f-.03,.72), (.44,.08,.24), 'black', b=.03); k.tube((x*.98,f-.06,.72),(x*.98,f-.09,.72),.095,'headl',n=14); k.tube((x*.76,f-.06,.72),(x*.76,f-.09,.72),.075,'headl',n=12); k.box((x*1.14,f-.05,.95), (.12,.06,.09), 'blinkl', b=.01)
            k.box((x*1.04,b+.03,1.0), (.16,.06,.5), 'tail', b=.02); k.box((x*1.04,b+.03,1.36), (.16,.06,.14), 'blinkl', b=.02)
            k.tube((x*(W_/2-.02),f+.1,2.5),(x*(W_/2+.20),f-.24,2.42),.02,'black',n=6); k.box((x*(W_/2+.21),f-.26,2.12), (.2,.09,.5), 'black', b=.04)
            for y in np.linspace(-2.4,3.4,6): k.box((x*.62,y,1.28), (.8,.10,.62), 'seat', b=.03)
        for y, w2 in ((f+.85,1.15),(.05,1.25)):                          # doors, right-hand side (towards -X when the front faces -Y)
            for q in (-.29,.29): k.box((-W_/2-.012,y+q,1.35), (.05,.54,1.95), 'black', b=.015); k.box((-W_/2-.04,y+q,1.42), (.03,.42,1.55), 'glassd')
            k.box((-W_/2-.02,y,2.38), (.05,1.2,.08), 'lamp')
        k.box((0,f+.01,1.78), (W_-.3,.10,1.22), 'glassd', b=.05); k.box((0,f-.035,1.78), (.05,.03,1.2), 'black'); k.box((0,f-.02,2.62), (1.9,.10,.40), 'black', b=.03); k.box((0,f-.02,.42), (W_+.04,.2,.24), 'steel', b=.05); k.box((0,b+.02,.42), (W_+.04,.18,.24), 'steel', b=.05); k.box((0,b+.0,1.85), (W_-.5,.10,.9), 'glassd', b=.05)
        for x in (-.55,.5): k.tube((x,f-.05,1.2),(x+.42,f-.05,1.72),.012,'black',n=5); k.tube((x+.2,f-.055,1.42),(x+.62,f-.055,1.98),.016,'black',n=5)
        k.box((0,0,2.36), (.5,L_-1.2,.04), 'lampdim'); k.box((0,2.2,3.02), (1.5,2.0,.22), 'cream', b=.06); k.box((0,-2.4,2.98), (.8,.8,.1), 'black', b=.02)
        if sign: k.face([(-.88,f-.075,2.45),(.88,f-.075,2.45),(.88,f-.075,2.79),(-.88,f-.075,2.79)], 'blind', [(0,0),(1,0),(1,1),(0,1)])
        return k.done()
    P += [bus('bus','paintred',True), bus('bus_blue','paintblue',False), bus('bus_green','paintgreen',False)]
    k = Kit('bin'); k.box((0,0,.72), (1.7,.95,1.1), 'green', b=.04); [k.box((x,0,.72), (.06,1.02,1.1), 'green') for x in (-.7,-.23,.23,.7)]; k.M = Matrix.Translation((0,.45,1.3)) @ Matrix.Rotation(-.5,4,'X'); k.box((0,-.5,.03), (1.74,1.0,.06), 'metal', b=.01); k.M = Matrix(); [k.tube((x-.03,y,.09),(x+.03,y,.09),.09,'rubber',n=8) for x in (-.7,.7) for y in (-.35,.35)]; [k.box((x,y,1.3), s, 'black', b=.08) for x,y,s in ((-.35,-.1,(.6,.5,.35)),(.35,.1,(.55,.5,.4)))]; k.box((1.2,-.1,.24), (.6,.5,.48), 'black', b=.14); P.append(k.done())
    k = Kit('hydrant'); k.lathe([(0,0),(.17,0),(.17,.06),(.11,.08),(.11,.5),(.14,.52),(.14,.57),(.1,.66),(.04,.72),(.0,.73)],'paintred',n=12); [k.tube((0,0,.4),(x*.19,0,.4),.055,'paintred',n=8) for x in (-1,1)]; k.tube((0,0,.36),(0,-.2,.36),.07,'paintred',n=8); P.append(k.done())
    k = Kit('bike')
    for y in (-.5,.5): k.ring((0,y,.33),.31,.018,'rubber',n=20,k=5); [k.tube((0,y,.33),(0,y+.3*cos(a),.33+.3*sin(a)),.004,'steel',n=3,caps=False) for a in np.linspace(0,2*pi,9)[:-1]]
    for a, b in (((0,.5,.33),(0,.05,.3)),((0,.05,.3),(0,.18,.8)),((0,.18,.75),(0,-.36,.78)),((0,-.36,.78),(0,.05,.3)),((0,.5,.33),(0,.18,.75)),((0,-.5,.33),(0,-.34,.95))): k.tube(a,b,.017,'paintblue',n=6)
    k.tube((-.25,-.3,.97),(.25,-.3,.97),.014,'steel',n=6); k.box((0,.2,.84), (.13,.24,.06), 'black', b=.02); P.append(k.done())
    k = Kit('barrier'); [k.box((0,0,z), (1.9,.05,.22), 'white', b=.01) for z in (.62,.95)]; [k.box((x,-.028,z), (.2,.012,.22), 'paintred') for z in (.62,.95) for x in (-.76,-.36,.04,.44,.84)]; [k.tube((x,y*.3,0),(x,0,1.05),.028,'metal',n=6) for x in (-.8,.8) for y in (-1,1)]; [k.lathe([(0,0),(.07,.01),(.08,.08),(.05,.14),(0,.15)],'lamp',(x,0,1.06),n=8) for x in (-.8,.8)]; P.append(k.done())
    k = Kit('stop'); [k.tube((x,y,0),(x,y,2.4),.035,'metal',n=6) for x in (-1.5,1.5) for y in (0,1.1)]; k.box((0,.5,2.45), (3.3,1.5,.09), 'metal', b=.02); k.box((0,1.1,1.25), (2.9,.03,1.9), 'glassd'); k.box((0,.8,.48), (2.3,.36,.06), 'wood', b=.01); [k.box((x,.8,.23), (.06,.3,.46), 'metal') for x in (-.95,.95)]; k.tube((2.0,-.1,0),(2.0,-.1,2.9),.035,'metal',n=6); k.face([(1.55,-.14,2.35),(2.45,-.14,2.35),(2.45,-.14,2.85),(1.55,-.14,2.85)], 'signs', [(.0,.0),(.5,.0),(.5,.25),(.0,.25)]); P.append(k.done())
    k = Kit('manhole'); k.lathe([(.36,.004),(.36,.012),(.3,.012),(.29,.008),(0,.008)],'metal',n=20); [k.box((x,y,.013), (.09,.03,.006), 'metal') for x in (-.15,0,.15) for y in (-.18,-.09,0,.09,.18)]; P.append(k.done())
    # weapons: grip at the origin, pointing along +Z (follows the hand)
    k = Kit('bat'); k.lathe([(0,-.13),(.027,-.125),(.027,-.105),(.0155,-.09),(.016,.12),(.024,.3),(.036,.48),(.0385,.66),(.033,.73),(.0,.75)],'wood',n=14,vs=2.5); k.lathe([(.0165,-.09),(.0185,-.085),(.0185,.13),(.0165,.135)],'tape',n=12)
    r = np.random.default_rng(4)
    for i in range(18): a = i*2.4; z = .40+i*.0175; R = .034; d = Vector((cos(a),sin(a),.15*(r.random()-.5))); k.tube(d*(R-.01)+Vector((0,0,z)), d*(R+.062)+Vector((0,0,z)), .0042,'steel',.0008,n=5); k.tube(d*(R+.0)+Vector((0,0,z)), d*(R+.004)+Vector((0,0,z)), .009,'steel',n=6)
    [k.ring((0,0,z),.0375+.0005*i,.004,'steel',axis='z',n=14,k=5) for i,z in enumerate((.42,.56,.69))]; P.append(k.done())
    k = Kit('shotgun'); k.box((0,.02,-.17), (.04,.075,.26), 'wood', b=.012); k.box((0,.035,-.33), (.042,.12,.12), 'wood', b=.012); k.box((0,0,.09), (.045,.07,.28), 'gun', b=.008); k.tube((0,-.018,.2),(0,-.018,.80),.0135,'gun',n=10); k.tube((0,.016,.2),(0,.016,.72),.0145,'gun',n=10); k.tube((0,.014,.36),(0,.014,.56),.027,'wood',n=10); [k.ring((0,.014,z),.027,.003,'black',axis='z',n=10,k=4) for z in np.linspace(.38,.54,6)]; k.ring((0,.055,.0),.028,.004,'gun',n=10,k=4); k.tube((0,-.034,.79),(0,-.042,.79),.004,'brass',n=5); [k.tube((.028,.0+.0*i,.0+i*.036),(.028,.045,.0+i*.036),.0105,'shell',n=7) for i in range(4)]; P.append(k.done())
    k = Kit('rifle'); k.box((0,.02,-.2), (.032,.05,.2), 'black', b=.008); k.box((0,.03,-.31), (.036,.12,.05), 'black', b=.01); k.box((0,0,.06), (.045,.075,.32), 'gun', b=.008); k.box((0,-.01,.34), (.042,.055,.26), 'green', b=.01); k.tube((0,-.012,.46),(0,-.012,.74),.0105,'gun',n=8); k.tube((0,-.012,.70),(0,-.012,.77),.016,'gun',n=8); k.M = Matrix.Rotation(-.28,4,'X'); k.box((0,.12,.13), (.026,.2,.07), 'gun', b=.006); k.M = Matrix(); k.box((0,.075,-.03), (.028,.11,.04), 'black', b=.008); k.box((0,-.055,.12), (.02,.02,.2), 'black', b=.004); k.tube((0,-.075,.05),(0,-.075,.19),.017,'gun',n=8); k.tube((0,-.075,.189),(0,-.075,.192),.013,'teallight',n=8); P.append(k.done())
    # pick-ups
    k = Kit('p_liv'); k.box((0,0,.2), (.56,.34,.4), 'white', b=.05); k.tube((-.12,0,.42),(.12,0,.42),.022,'black',n=6)
    for s in (-1,1):
        y = s*.176; pts = [(.115*sin(t)**3*1.0, y, .2+.0075*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))) for t in np.linspace(0,2*pi,25)[:-1]]; k.face(pts if s < 0 else pts[::-1], 'red')
    P.append(k.done())
    k = Kit('p_hagle'); k.box((0,0,.14), (.62,.4,.28), 'wood', b=.02); [k.box((x,0,.14), (.05,.42,.3), 'metal') for x in (-.24,.24)]; [k.tube((x,y,.27),(x,y,.38),.035,'shell',n=9) for x in (-.13,-.045,.045,.13) for y in (-.09,0,.09)]; [k.tube((x,y,.24),(x,y,.285),.037,'brass',n=9) for x in (-.13,-.045,.045,.13) for y in (-.09,0,.09)]; P.append(k.done())
    k = Kit('p_rifle'); k.box((0,0,.17), (.7,.36,.34), 'green', b=.03); k.box((0,0,.33), (.73,.39,.05), 'green', b=.015); [k.box((x,-.19,.24), (.06,.03,.1), 'steel', b=.005) for x in (-.2,.2)]; k.box((0,-.183,.15), (.3,.01,.07), 'teallight'); P.append(k.done())
    k = Kit('casing'); k.tube((0,0,-.03),(0,0,.03),.011,'shell',n=7); k.tube((0,0,-.034),(0,0,-.015),.0125,'brass',n=7); P.append(k.done())
    return P

def gore():
    """Head, arm, leg and ribcage pieces for the finishing blows."""
    pal = dict(skin=('#94ab8c','#728a74',.5,0,'skin'), eye=('#e8f2b0','#d5e09a',.3,0,'eye'), mouth=('#3a0b10','#240608',.3,0,'x'), teeth=('#cbbd8c','#a4935f',.4,0,'teeth'), flesh=('#86201f','#561214',.3,0,'x'), bone=('#d2c6a2','#ab9c76',.5,0,'x'), cloth=('#4a6668','#374f52',.9,0,'weave'), shoe=('#221c1a','#171312',.45,0,'leather'), nail=('#3d3a2c','#2a271c',.5,0,'x'), hair=('#3a3630','#23211d',.9,0,'hair'), sole=('#12100e','#0c0a09',.9,0,'x'))
    from characters import head, hand; from rig import joints
    out_ = []
    def make(name, sc, tris, lo, hi):
        sc.folds = {'cloth': cloth(.006, 10), 'skin': fleshy(.002, .001), 'flesh': lambda p,d: .005*fbm(p,40,3)}; v, t = mesh_from(sc, lo, hi, .006); ob = bl_mesh(name, v, t); reduce_unwrap(ob, tris); paint = painter(pal, bloodamt=.12, dirt=.2, feet=0); paint.eyes = []; bake(sc, ob, 256, paint, f'{OUT}/{name}'); ob.data.materials.append(material(name, f'{OUT}/{name}')); out_.append(ob)
    J = {'neck': V(0,0,0), 'head': V(0,0,.0)}; s = Sculpt(); head(s, J, s=1.1, gaunt=1, open_=1.4); s.cone('flesh','head',(0,.01,-.07),(0,.01,-.03),.04,.055,.01); s.cone('bone','head',(0,.02,-.11),(0,.02,-.04),.016,.018,.004); s.ell('hair','head',(0,.035,.165),(.1,.1,.09),.006); make('g_head', s, 900, V(-.16,-.2,-.15), V(.16,.2,.3))
    J = joints(1,1); s = Sculpt(); s.cone('cloth','farmL',J['elL'],J['elL']*.6+J['wrL']*.4,.06,.05,.02); s.cone('skin','farmL',J['elL'],J['wrL'],.042,.032,.01); hand(s, J, 'L', s=1.1, claw=.8); q = J['elL']; d = (J['elL']-J['wrL'])/np.linalg.norm(J['elL']-J['wrL']); s.cone('flesh','farmL',q+d*.02,q+d*.05,.05,.035,.01); s.cone('bone','farmL',q,q+d*.1,.014,.017,.004); s2 = s
    for p in s.P:
        for a in ('a','b','c'):
            if hasattr(p, a): setattr(p, a, getattr(p, a)-(J['elL']+J['wrL'])/2)
    make('g_arm', s, 700, V(-.3,-.16,-.3), V(.3,.16,.3))
    s = Sculpt(); s.cone('cloth','x',(0,0,.22),(0,0,-.18),.075,.058,.02); s.cone('shoe','x',(0,.02,-.26),(0,-.13,-.27),.046,.04,.02); s.cone('skin','x',(0,0,-.15),(0,0,-.25),.035,.03,.01); s.cone('flesh','x',(0,0,.24),(0,0,.27),.062,.045,.01); s.cone('bone','x',(0,0,.2),(0,0,.33),.018,.022,.004); make('g_leg', s, 600, V(-.14,-.24,-.36), V(.14,.14,.4))
    s = Sculpt(); s.ell('flesh','x',(0,0,0),(.13,.08,.15),.02); [s.torus('bone','x',(0,0,-.09+i*.05),(.135-.008*abs(i-2),.09,1),.0095,.006,R=(8,0,0)) for i in range(5)]; s.cone('bone','x',(0,.08,-.17),(0,.08,.17),.017,k=.01); s.ell('cloth','x',(.07,.02,.05),(.1,.09,.13),.01); make('g_chest', s, 800, V(-.22,-.18,-.24), V(.22,.18,.24)); return out_

if __name__ == '__main__':
    textures(); textures2(); windows(); signs(); bpy.ops.wm.read_factory_settings(use_empty=True)
    house('h_hotel','brick',4,0,False,3,9,1,'tank',True); house('h_bar','teal',2,1,True,3,9,2,'vents'); house('h_cafe','plaster',3,2,True,3,9,3,'flat'); house('h_apotek','brick2',3,3,True,3,9,4,'vents'); house('h_flats','brick2',5,None,False,4,9,5,'tank',True); house('h_kino','brick',2,4,True,3,9,7,'vents')
    street(); places(); props(); gore()
    print({o.name: len(o.data.polygons) for o in bpy.data.objects})
    bpy.ops.export_scene.gltf(filepath=f'{ASSETS}/world.glb', export_format='GLB', export_image_format='WEBP', export_image_quality=84, export_yup=True); print('KB', os.path.getsize(f'{ASSETS}/world.glb')//1024)
    if os.environ.get('BLEND'): bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/world.blend')
