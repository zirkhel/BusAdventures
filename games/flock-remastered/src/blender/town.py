"""Cars with real bodywork, street litter and the small things that hang on old houses. Used by world.py."""
import numpy as np, bmesh, bpy
from math import pi, sin, cos, sqrt
from mathutils import Vector, Matrix, noise as mn
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def textures(w):
    N, C, L, H, per, sst, out, xx, yy, OUT, FONT = w.N, w.C, w.L, w.H, w.per, w.sst, w.out, w.xx, w.yy, w.OUT, w.FONT
    def paint(name, a, b, rust, seed, lo=.25, hi=.4, r0=.34):          # lacquer, road dirt, rust that has eaten through
        rs = sst(per(8, seed, 5), lo, hi); d = sst(per(5, seed+1, 4), .0, .6)*.4; out(name, L(L(L(C(a), C(b), .5+per(5,seed+2,4)), C('#2a251f'), d), C(rust), rs), per(50,seed+3,2)*.12+rs*.5, 1, r0+.3*d+.45*rs, .25)
    paint('paintred','#8a231c','#6a1a16','#3a2116',71); paint('paintblue','#3f6483','#2c4960','#4a2a1a',74); paint('paintwhite','#b9b7ac','#97958b','#5a3420',311,.3,.42); paint('paintgold','#8c7a4a','#6d5d36','#40291a',331)
    s = sst(per(6,321,5),-.15,.3); out('burnt', L(L(C('#1a1817'), C('#4d3326'), s), C('#77706a'), sst(per(14,322,4),.25,.5)*.7), per(26,323,4)*1.2, 1.8, .92)
    s = per(50,341,3); out('cardboard', L(C('#8a6a44'), C('#6b5033'), .5+per(5,342,4)+.25*np.sin(yy*2*pi*64)*.5)*(1-.35*sst(per(3,343,4),.1,.4))[..., None], s*.4, 1, .92)
    # a windscreen that has met a head: a star, rings of cracks, milky glass
    r = np.random.default_rng(8); im = Image.new('RGB', (N*2, N*2), (15,24,30)); d = ImageDraw.Draw(im)
    for cx, cy, n, R in ((620,470,26,620),(250,700,17,300)):
        A = np.sort(r.uniform(0,2*pi,n)); rad = [R*x for x in (.05,.11,.19,.31,.5)]
        g = Image.new('L', im.size, 0); ImageDraw.Draw(g).ellipse((cx-R*.16,cy-R*.16,cx+R*.16,cy+R*.16), fill=150); im.paste((150,165,170), mask=g.filter(ImageFilter.GaussianBlur(R*.07))); d = ImageDraw.Draw(im)
        for i, a in enumerate(A):
            p = [(cx,cy)]; q = a
            for t in np.linspace(.08,r.uniform(.5,1),8): q += r.normal(0,.05); p.append((cx+cos(q)*R*t, cy+sin(q)*R*t))
            d.line(p, fill=(178,196,202), width=int(r.integers(2,5)))
            for k in rad: 
                if r.random() < .72: b = A[(i+1)%n]; d.line((cx+cos(a)*k,cy+sin(a)*k,cx+cos(b)*k*r.uniform(.93,1.07),cy+sin(b)*k*r.uniform(.93,1.07)), fill=(150,170,178), width=2)
    g = np.asarray(im.resize((N,N), Image.LANCZOS), float)/255; lum = g.mean(-1); out('crack', g, lum*.8, 1.4, .10+.6*sst(lum,.12,.6), .1)
    # atlas 4 x 4 of paper: front pages, notices, flyers, a map
    S = 256; im = Image.new('RGB', (S*4,S*4)); f = lambda p: ImageFont.truetype(FONT, p)
    heads = [('AFTEN','DEAD'),('EXTRA','STAY IN'),('BUS 31','LAST'),('CITY','LOST')]
    for k in range(16):
        x, y = k%4*S, k//4*S; q = Image.new('RGB', (S,S), [(176,170,152),(186,178,150),(160,160,154),(170,150,118)][k%4]); d = ImageDraw.Draw(q); kind = k//4
        if kind == 0:
            a, b = heads[k]; d.text((S/2,30), a, font=f(34), fill=(30,28,28), anchor='mm'); d.line((14,52,S-14,52), fill=(40,38,36), width=3); d.text((S/2,86), b, font=f(44), fill=(24,22,22), anchor='mm'); d.rectangle((16,116,134,196), fill=(84,80,76)); d.ellipse((50,128,96,190), fill=(40,38,38)); [d.line((146,120+i*11,S-16-int(r.integers(0,18)),120+i*11), fill=(92,88,82), width=4) for i in range(11)]; [d.line((16,208+i*11,132,208+i*11), fill=(92,88,82), width=4) for i in range(4)]
        elif kind == 1:
            q.paste((190,184,168),(0,0,S,S)); t = ('MISSING','MISSING','HAVE YOU SEEN','MISSING')[k%4]; d.text((S/2,30), t, font=f(24 if len(t) > 8 else 38), fill=(150,26,22), anchor='mm'); d.rectangle((62,56,194,190), fill=(110,106,100)); d.ellipse((98,76,158,146), fill=((60,54,50),(150,134,118),(70,62,58),(140,120,104))[k%4]); d.pieslice((76,140,180,240), 180, 360, fill=(58,60,66)); d.rectangle((62,190,194,240), fill=(190,184,168)); [d.line((40,206+i*14,S-40-i*22,206+i*14), fill=(70,66,62), width=5) for i in range(3)]
        elif kind == 2:
            c = [(196,150,40),(150,34,28),(50,84,104),(196,150,40)][k%4]; d.rectangle((0,0,S,S), fill=c); t = [('EVACUATION','BY BUS'),('CURFEW','20-06'),('DEPOT','THIS WAY'),('DO NOT','FEED THEM')][k%4]; d.rectangle((12,12,S-12,S-12), outline=(20,18,16), width=7); d.text((S/2,86), t[0], font=f(33), fill=(18,16,15), anchor='mm'); d.text((S/2,146), t[1], font=f(36), fill=(18,16,15), anchor='mm'); d.rectangle((60,186,196,204), fill=(18,16,15))
        else: [d.line((18,24+i*13,S-18-int(r.integers(0,90)),24+i*13), fill=(100,96,92), width=3) for i in range(16)]
        a = np.asarray(q, float); u = np.asarray(Image.fromarray((np.clip(per(5,400+k,4)*.6+.62,0,1)*255).astype(np.uint8)).resize((S,S)), float)/255; q = Image.fromarray(np.clip(a*(.45+.6*u[..., None]),0,255).astype(np.uint8)); d = ImageDraw.Draw(q); d.line((S/2,0,S/2,S), fill=(96,92,84), width=1); im.paste(q, (x,y))
    im.save(f'{OUT}/papers_col.jpg', quality=88); Image.new('RGB',(8,8),(255,215,0)).save(f'{OUT}/papers_orm.jpg'); Image.new('RGB',(8,8),(128,128,255)).save(f'{OUT}/papers_nrm.jpg')

PLAIN = dict(tags=('#ffffff',.8,0,0), bagm=('#141518',.32,0,0), rim=('#7d8184',.42,.8,0), chrome=('#9ea4a8',.25,1,0), plate=('#d2d2c8',.5,0,0), headdead=('#8f979b',.15,.3,0), cloth1=('#6b2c34',.95,0,0), cloth2=('#51606e',.95,0,0), cloth3=('#a39a82',.95,0,0), bottle=('#1f3b26',.12,.1,0), glassbit=('#8fb0b4',.08,.2,0), crossing=('#ffffff',.7,0,0), under=('#000000',1,0,0), can=('#8f2a24',.35,.6,0), caseb=('#4b3323',.6,0,0), conem=('#c4501e',.6,0,0))

# Every plain colour shares one small picture, so a car is a handful of draw calls and not sixteen.
KEEP = {'glassd','tags','crossing','under','blind','leaf'}; PLAINS = {}
def order(): return [n for n in PLAINS if n not in KEEP]
def paltex(plain, H, OUT):
    PLAINS.update(plain); im = {q: Image.new('RGB', (256,256)) for q in ('col','orm','emi')}
    for i, n in enumerate(order()):
        c, r, me, em = plain[n]; b = (i%8*32, i//8*32, i%8*32+32, i//8*32+32); c = H(c); im['col'].paste(tuple(int(v*255) for v in c), b); im['orm'].paste((255,int(r*255),int(me*255)), b); im['emi'].paste(tuple(int(255*min(1,(v**2.2*em/6)**(1/2.2))) for v in c) if em else (0,0,0), b)
    for q in im: im[q].save(f'{OUT}/pal_{q}.jpg', quality=96, subsampling=0)
    Image.new('RGB',(8,8),(128,128,255)).save(f'{OUT}/pal_nrm.jpg'); assert len(order()) <= 64
def palette(k, plain):
    o = {n: i for i, n in enumerate(order())}; p = k.mi('pal') if any(m in o for m in k.mats) else None
    if p is None: return
    for f in k.bm.faces:
        n = k.mats[f.material_index]
        if n in o: i = o[n]; f.material_index = p; q = ((i%8+.5)/8, 1-(i//8+.5)/8); [setattr(l[k.uv],'uv',q) for l in f.loops]
    used = sorted({f.material_index for f in k.bm.faces}); re = {a: b for b, a in enumerate(used)}
    for f in k.bm.faces: f.material_index = re[f.material_index]
    k.mats = [k.mats[a] for a in used]

def make(Kit):
    class Soft(Kit):
        """Smooth shading that keeps its creases."""
        crease = .62; pal = True
        def done(s):
            bmesh.ops.remove_doubles(s.bm, verts=s.bm.verts, dist=4e-4); bad = [f for f in s.bm.faces if f.calc_area() < 1e-8]; bmesh.ops.delete(s.bm, geom=bad, context='FACES')
            palette(s, PLAINS); es = [e for e in s.bm.edges if len(e.link_faces) == 2 and (e.calc_face_angle(0) > s.crease or e.link_faces[0].material_index != e.link_faces[1].material_index and e.calc_face_angle(0) > .3)]; bmesh.ops.split_edges(s.bm, edges=es); keep = s.bm; return super().done()
        def quad(s, a, b, m, uv=None): s.face([a[0],b[0],b[1],a[1]], m, uv, smooth=True)
    return Soft

def lerpc(P, y): return float(np.interp(y, [p[0] for p in P], [p[1] for p in P]))
def wheel(k, x, y, s, r=.325, tyre=True, turn=0):
    M0 = k.M.copy(); k.M = M0 @ Matrix.Translation((x,y,r+.005)) @ Matrix.Rotation(turn,4,'Z')
    if tyre: k.lathe([(r*.62,s*-.17),(r*.93,s*-.18),(r,s*-.145),(r,s*-.02),(r*.94,s*.015),(r*.64,s*.02),(r*.60,s*.0)], 'rubber', axis='x', n=16)
    k.lathe([(r*.63,s*.0),(r*.56,s*.012),(r*.52,s*-.035),(r*.5,s*-.05)], 'rim', axis='x', n=16); k.lathe([(r*.5,s*-.05),(0,s*-.055)], 'black', axis='x', n=10)
    for i in range(5): a = 2*pi*i/5; k.face([(s*-.012,cos(a+q)*R,sin(a+q)*R) for q,R in ((-.32,r*.16),(.32,r*.16),(.13,r*.56),(-.13,r*.56))][::int(s)], 'rim')
    k.lathe([(r*.17,s*-.02),(r*.15,s*.008),(0,s*.012)], 'chrome', axis='x', n=10); k.M = M0

def car(Kit, name, paint, kind='saloon', state='dented', seed=1):
    """Lofted body: a row of cross sections from nose to tail, wheel arches cut out of the sides. Front faces -Y."""
    k = Kit(name); r = np.random.default_rng(seed); burnt = state == 'burnt'; F, B_ = -1.33, 1.31; van = kind == 'van'
    if van:   belt = [(-2.13,.70),(-2.05,.86),(-1.55,1.04),(-1.0,1.10),(2.13,1.10)]; roof = [(-2.13,.72),(-2.05,.89),(-1.55,1.10),(-1.42,1.18),(-.82,1.84),(-.70,1.92),(-.3,1.97),(2.05,1.97),(2.13,1.90)]; ws, rs = (-1.42,-.80), None; pil = [(-.74,-.10)]
    elif kind == 'estate': belt = [(-2.13,.60),(-2.03,.74),(-1.2,.90),(0,.95),(2.02,.98),(2.13,.94)]; roof = [(-2.13,.62),(-2.03,.77),(-1.2,.94),(-1.02,.97),(-.40,1.42),(-.28,1.46),(.2,1.49),(1.5,1.46),(1.72,1.42),(2.05,1.0),(2.13,.95)]; ws, rs = (-1.02,-.38), (1.72,2.05); pil = [(-.34,.18),(.27,.84),(.93,1.60)]
    else:     belt = [(-2.13,.60),(-2.03,.73),(-1.2,.89),(0,.94),(1.4,.96),(2.0,.95),(2.13,.86)]; roof = [(-2.13,.62),(-2.03,.76),(-1.2,.93),(-1.02,.96),(-.36,1.38),(-.24,1.42),(.15,1.44),(.62,1.42),(.78,1.38),(1.36,1.02),(2.0,.99),(2.13,.88)]; ws, rs = (-1.02,-.34), (.76,1.36); pil = [(-.30,.18),(.27,.78)]
    wid = [(-2.13,.64),(-2.05,.76),(-1.9,.82),(-1.4,.865),(0,.875),(1.5,.865),(1.95,.82),(2.13,.72)] if not van else [(-2.13,.70),(-2.0,.80),(-1.5,.87),(0,.885),(2.0,.885),(2.13,.86)]
    Ra = .385; Y = {-2.13,-2.09,-2.03,-1.9,-1.78,2.13,2.09,2.02,1.86,-.88,-.6,.0,.5,.85}
    for c in (F,B_): Y |= {round(c+q*Ra,3) for q in (-1.001,-.97,-.86,-.66,-.36,0,.36,.66,.86,.97,1.001)}
    for a in [p for p in roof]: Y.add(a[0])
    for a, b in pil: Y |= {a,b}
    Y = sorted(Y); Y = [y for i,y in enumerate(Y) if i == 0 or y-Y[i-1] > .004]
    def col(y, o=0):                                                    # half a cross section, sill to centre line
        w, b, t = lerpc(wid,y)+o, lerpc(belt,y), lerpc(roof,y); lo = .23 if abs(y) < 2.0 else .23+.07*(abs(y)-2)/.13; h = t-b
        for c in (F,B_):
            if abs(y-c) < Ra: lo = max(lo, .33+sqrt(Ra*Ra-(y-c)**2))
        z = lambda u: lo+(b-lo)*u; tuck = h*(.20 if van else .40); g = max(h-.10,h*.5)
        return [Vector(p) for p in ((w-.05,y,lo),(w-.008,y,z(.2)),(w+.004,y,z(.5)),(w-.012,y,z(.84)),(w-.055,y,b),(w-.085,y,b+min(.012,h*.3)),(w-.085-tuck*.85,y,b+g),(w-.15-tuck,y,t-.004),(w*.42,y,t+.018),(0,y,t+.024))]
    mir = lambda p: Vector((-p.x,p.y,p.z)); inr = lambda q, a, b: q and a >= q[0]-.01 and b <= q[1]+.01; open_ = state == 'open'; gl = 'black' if burnt else 'glassd'
    for ya, yb in zip(Y,Y[1:]):
        A, B = col(ya), col(yb); ym = (ya+yb)/2
        for j in range(9):
            m = paint; uv = None
            if j == 5 and any(a-.01 <= ya and yb <= b+.01 for a,b in pil): m = 'black' if (state == 'smashed' and ym < .2) or burnt else gl
            if j >= 6 and inr(ws,ya,yb): m = 'black' if burnt else 'crack' if state != 'open' else gl; f = lambda p: ((p.x+.8)/1.6,(p.y-ws[0])/(ws[1]-ws[0])*.9+.05)
            if j >= 6 and inr(rs,ya,yb): m = gl
            if j >= 6 and open_ and -1.92 < ym < -1.05: m = 'black'
            if van and j == 5 and inr(ws,ya,yb): m = gl
            q = [A[j],B[j],B[j+1],A[j+1]]
            for s in (1,-1): p = q if s > 0 else [mir(v) for v in q][::-1]; k.face(p, m, [f(v) for v in p] if m == 'crack' else None, smooth=True)
    for y, s in ((Y[0],1),(Y[-1],-1)): c = col(y); k.face(([mir(p) for p in c[:-1]]+c[::-1])[::s], paint)
    def strip(y, j0, j1, t=.011, m='black'):                            # shut lines follow the body
        a, b = col(y-t/2,.004), col(y+t/2,.004)
        for j in range(j0,j1):
            for s in (1,-1): q = [a[j],b[j],b[j+1],a[j+1]]; k.face(q if s > 0 else [mir(v) for v in q][::-1], m)
    for y in ((-.72,.0) if van else (-.80,.225,.92) if kind == 'saloon' else (-.80,.225,.90)): strip(y, 0, 5)
    for a, b in pil[1:]: strip((a+pil[0][1])/2 if a == pil[1][0] else a-.05, 5, 6, .07)
    def rail(j, ya, yb, rad, m, o=.004, dz=0):
        ys = [y for y in Y if ya <= y <= yb]; pts = [col(y,o)[j]+Vector((0,0,dz)) for y in ys]
        for p, q in zip(pts,pts[1:]):
            for f in (lambda v: v, mir): k.tube(f(p),f(q),rad,m,n=4,caps=False)
    rail(4, -1.0, 2.0, .011, 'black' if burnt else 'chrome'); rail(2, F+Ra+.02, B_-Ra-.02, .022, 'black')
    for s in (-1,1):
        for y in ((-.15,) if van else (.10,.80)): c = col(y,.02)[3]; k.box((s*c.x,y,c.z), (.035,.15,.028), 'black' if burnt else 'chrome', b=.008)
        for c in (F,B_):                                                # arch lips and the dark behind the wheel
            pr = None
            for a in np.linspace(.0,pi,10): y = c+cos(a)*(Ra+.012); w = lerpc(wid,y); q = Vector((s*(w-.006),y,.33+sin(a)*(Ra+.012))); k.tube(pr,q,.016,paint if not burnt else 'burnt',n=4,caps=False) if pr else None; pr = q
            k.lathe([(Ra-.01,-.0),(Ra-.01,-.30*1),(0,-.30)] if s > 0 else [(Ra-.01,0),(Ra-.01,.30),(0,.30)], 'black', (s*.82,c,.33), axis='x', n=14)
            if not burnt: wheel(k, s*.845, c, s, turn=(.22 if c == F and state in ('open','dented') else 0))
            else: wheel(k, s*.83, c, s, r=.21, tyre=False)
        y0 = -2.07; w = lerpc(wid,y0); zl = .56 if not van else .72
        k.M = Matrix.Translation((s*(w-.13),y0-.005,zl)) @ Matrix.Rotation(s*.42,4,'Z'); k.box((0,0,0), (.34,.09,.15), 'black', b=.03); hd = 'black' if burnt or (state == 'smashed' and s < 0) else 'headdead'; k.box((0,-.03,0), (.29,.05,.11), hd, b=.02); k.box((s*.16,-.012,0), (.06,.06,.11), 'blinkl', b=.015) if not burnt else None
        y1 = 2.07; w = lerpc(wid,y1); k.M = Matrix.Translation((s*(w-.09),y1+.0,.76 if not van else .86)) @ Matrix.Rotation(-s*.35,4,'Z'); k.box((0,0,0), (.24 if not van else .13,.09,.17 if not van else .42), 'black' if burnt else 'tail', b=.025); k.M = Matrix()
        if not (state == 'smashed' and s > 0): c = col(-.70,0)[5]; k.box((s*(c.x+.115),-.72,c.z+.06), (.15,.09,.11), paint if not burnt else 'burnt', b=.03); k.box((s*(c.x+.115),-.672,c.z+.06), (.12,.01,.08), 'black' if burnt else 'chrome'); k.tube((s*(c.x-.0),-.71,c.z+.02),(s*(c.x+.07),-.71,c.z+.04),.018,'black',n=5)
    zf = .56 if not van else .74                                      # nose: grille, badge, bumpers, plates
    k.box((0,-2.135,zf), (.62,.05,.13), 'black', b=.015); [k.box((0,-2.163,zf-.04+i*.04), (.58,.012,.012), 'rim') for i in range(3)]; k.box((0,-2.17,zf), (.09,.016,.09), 'chrome', b=.007)
    def bumper(y0, sg, m='black'):
        pts = [(-.80,y0-sg*.20),(-.74,y0-sg*.06),(-.55,y0),(0,y0+sg*.025),(.55,y0),(.74,y0-sg*.06),(.80,y0-sg*.20)]
        if state in ('smashed','dented') and sg < 0: pts[0] = (-.80,y0+.12); pts[1] = (-.76,y0+.10)
        for (a,b),(c,d) in zip(pts,pts[1:]):
            for z0, z1, o0, o1 in ((.27,.34,-.03,0),(.34,.44,0,0),(.44,.485,0,-.05)): q = [(a,b+sg*o0,z0),(c,d+sg*o0,z0),(c,d+sg*o1,z1),(a,b+sg*o1,z1)]; k.face(q if sg < 0 else q[::-1], m, smooth=True)
    bumper(-2.19, -1); bumper(2.19, 1); 
    if not burnt: k.box((0,-2.222,.385), (.46,.012,.10), 'plate'); [k.box((-.15+i*.06,-2.23,.385), (.034,.006,.06), 'black') for i in range(6) if i != 2]; k.box((0,2.15,.70 if not van else .62), (.46,.04,.10), 'plate')
    k.box((0,0,.27), (1.45,3.9,.13), 'black'); k.tube((.45,2.0,.25),(.45,2.2,.25),.03,'metal',n=7)
    if not burnt: [k.tube((x,ws[0]+.02,lerpc(roof,ws[0])+.05),(x+.42,ws[0]+.22,lerpc(roof,ws[0]+.22)+.055),.009,'black',n=4) for x in (-.55,.05)]
    if open_:                                                          # bonnet up, engine showing
        k.box((0,-1.50,.86), (.62,.55,.14), 'metal', b=.04); k.box((0,-1.50,.95), (.30,.44,.06), 'gun', b=.02); k.box((-.48,-1.25,.88), (.22,.26,.14), 'black', b=.02); k.box((.48,-1.62,.86), (.24,.22,.14), 'trim', b=.02); [k.tube((.1+.1*i,-1.35,.98),(.42,-1.3-.1*i,.92),.018,'rubber',n=5) for i in range(3)]
        n = 6; hinge = Matrix.Translation((0,-1.04,.97)) @ Matrix.Rotation(-1.02,4,'X'); k.M = hinge
        for i in range(n):
            for jx in range(4): 
                ya, yb = -.86*i/n, -.86*(i+1)/n; X = lambda j,y: (-.72+.36*j)*(1+.10*y); Z = lambda j,y: .05*(1-((j-2)/2)**2)-.05*(y/.86)**2; q = [(X(jx,yb),yb,Z(jx,yb)),(X(jx+1,yb),yb,Z(jx+1,yb)),(X(jx+1,ya),ya,Z(jx+1,ya)),(X(jx,ya),ya,Z(jx,ya))]; k.face(q, paint, smooth=True); k.face([(a,b,c-.02) for a,b,c in q][::-1], 'black')
        k.M = Matrix(); k.tube((.55,-1.75,.80),(.52,-1.42,1.52),.009,'chrome',n=4)
    if kind == 'estate' and not burnt:                                  # everything they owned, on the roof
        [k.tube((s*.50,-.15,1.55),(s*.50,1.45,1.53),.016,'black',n=5) for s in (-1,1)]; [k.box((0,y,1.54), (1.06,.05,.025), 'black') for y in (.1,1.2)]; k.box((-.18,.45,1.66), (.62,.85,.20), 'caseb', b=.04); k.box((.28,.75,1.67), (.34,.62,.22), 'cloth2', b=.07); k.box((-.12,.62,1.83), (.5,.42,.16), 'cloth1', b=.05); [k.tube((-.52,y,1.56),(-.2,y,1.93),.01,'tape',n=4) for y in (.4,.8)]; [k.tube((-.2,y,1.93),(.48,y,1.57),.01,'tape',n=4) for y in (.4,.8)]
    if name == 'car_taxi': k.box((0,-.02,1.53), (.52,.17,.13), 'black', b=.03); [k.box((0,-.02+s*.087,1.535), (.42,.012,.075), 'lamp' if s < 0 else 'cream') for s in (-1,1)]; rail(3, F+Ra+.03, B_-Ra-.03, .03, 'lineyellow')
    if van: [k.box((s*.893,.72,1.12), (.02,1.5,.03), 'black') for s in (-1,1)]; [k.tube((s*.62,.0,2.03),(s*.62,1.9,2.03),.018,'metal',n=5) for s in (-1,1)]; [k.box((0,y,2.03), (1.3,.05,.03), 'metal') for y in (.2,1.7)]; [k.tube((x,-.1,2.07),(x,2.05,2.07),.022,'metal',n=5) for x in (-.3,.02)]; [k.tube((-.3,y,2.07),(.02,y,2.07),.013,'metal',n=4) for y in np.arange(.05,2.0,.28)]; k.box((0,2.14,1.1), (.02,.03,1.5), 'black'); 
    D = {'dented':[((-.8,-1.9,.6),.75,.20),((.9,.4,.6),.5,.07)],'smashed':[((.75,-2.1,.6),.9,.30),((-.9,.7,.6),.6,.10)],'open':[((0,-2.2,.55),.7,.12)],'burnt':[((0,0,1.5),1.1,.13),((-.9,-1.8,.6),.8,.16),((.9,1.4,.7),.6,.08)]}[state]
    for v in k.bm.verts:                                               # what the crash did: always inwards, so it still fits its lane
        p = v.co
        for c, R, dp in D:
            d = (p-Vector(c)).length
            if d < R and p.z > .1: f = (1-(d/R)**2)**2*dp; t = (Vector((0,.1,.55))-Vector(c)).normalized(); v.co = p+t*f+Vector((0,0,1))*f*.25*mn.noise(p*5); p = v.co
        if burnt: v.co = p+Vector((0,0,-.09)) if p.z > .12 else p
    shade(k, 0, 0, 2.5, 5.1); return k.done()

def shade(k, x, y, w, l): k.face([(x-w/2,y-l/2,.004),(x+w/2,y-l/2,.004),(x+w/2,y+l/2,.004),(x-w/2,y+l/2,.004)], 'under', [(0,0),(1,0),(1,1),(0,1)])
def blob(k, c, R, m, seed, sq=.75, n=2):
    b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=n, radius=1)
    for v in b.verts: q = v.co.copy(); f = 1+.30*mn.noise(q*1.6+Vector((seed*7.1,0,0)))+.13*mn.noise(q*4.5+Vector((0,seed*3.,0))); v.co = Vector((q.x*R*f,q.y*R*f,max(q.z*R*sq*f,-R*sq*.72)))+Vector(c)+Vector((0,0,R*sq*.72))
    for f in b.faces: k.face([v.co for v in f.verts], m, smooth=True)
    b.free()
def sheet(k, x, y, a, w, h, cell, z=.012, curl=.02):
    u, v = (cell%4)/4, 1-(cell//4+1)/4; n = 3; M0 = k.M.copy(); k.M = M0 @ Matrix.Translation((x,y,z)) @ Matrix.Rotation(a,4,'Z')
    for i in range(n): p = lambda t: (t-.5)*w; e = lambda t: curl*(2*t-1)**2*(1.6 if t > .5 else .5); t0, t1 = i/n, (i+1)/n; k.face([(p(t0),-h/2,e(t0)),(p(t1),-h/2,e(t1)*1.2),(p(t1),h/2,e(t1)),(p(t0),h/2,e(t0)*.4)], 'papers', [(u+.25*t0,v+.003),(u+.25*t1,v+.003),(u+.25*t1,v+.247),(u+.25*t0,v+.247)], smooth=True)
    k.M = M0
def cardbox(k, c, d, a=0, open_=False, seed=0):
    M0 = k.M.copy(); k.M = M0 @ Matrix.Translation(c) @ Matrix.Rotation(a,4,'Z'); w, l, h = d; k.box((0,0,h/2), d, 'cardboard', scale=.8, skip='t' if open_ else ''); 
    if open_: k.face([(-w/2,-l/2,h*.55),(w/2,-l/2,h*.55),(w/2,l/2,h*.55),(-w/2,l/2,h*.55)], 'black'); [k.face(q, 'cardboard', scale=.8) for q in ([(-w/2,-l/2,h),(w/2,-l/2,h),(w/2,-l*.9,h-.03),(-w/2,-l*.9,h-.03)],[(w/2,l/2,h),(-w/2,l/2,h),(-w/2,l*.75,h+.16),(w/2,l*.75,h+.16)])]
    else: k.box((0,0,h+.002), (w*1.002,.05,.004), 'cream'); k.box((0,-l/2-.002,h*.8), (.05,.004,h*.4), 'cream')
    k.M = M0
def litter(Kit):
    P = []
    r = np.random.default_rng(21)
    for nm, cells in (('litter1',(0,12,4,1,13)),('litter2',(2,8,14,3))):          # paper, cans, shards: flat enough to walk on
        k = Kit(nm)
        for i, c in enumerate(cells): sheet(k, r.uniform(-1.0,1.0), r.uniform(-1.3,1.3), r.uniform(0,6.3), .30, .40, c, .010+.003*i, r.uniform(.015,.06))
        for i in range(14): a = r.uniform(0,6.3); x, y = r.normal(.5,.28), r.normal(-.6,.28); s = r.uniform(.02,.06); k.face([(x+cos(a+q)*s*f,y+sin(a+q)*s*f,.010) for q,f in ((0,1),(2.0,.7),(3.9,1.1))], 'glassbit')
        for i in range(2): x, y, a = r.uniform(-1,1), r.uniform(-1.2,1.2), r.uniform(0,6.3); k.tube((x,y,.034),(x+.12*cos(a),y+.12*sin(a),.034),.033,'can' if i else 'steel',n=9)
        P.append(k.done())
    k = Kit('bags'); shade(k,0.2,0,2.0,1.6); blob(k,(0,0,0),.36,'bagm',1,.9); blob(k,(.55,.15,0),.30,'bagm',2,.8); blob(k,(.22,-.38,0),.27,'bagm',3,.8); [k.tube((x,y,z),(x+.03,y,z+.13),.035,'bagm',.07,n=6) for x,y,z in ((0,0,.56),(.55,.15,.42))]; k.tube((-.4,-.3,.04),(-.17,-.36,.04),.036,'bottle',n=9); k.tube((-.17,-.36,.04),(-.08,-.385,.04),.013,'bottle',n=7); sheet(k,-.5,.25,.8,.3,.4,5); P.append(k.done())
    k = Kit('boxes'); shade(k,0.3,-0.05,1.9,1.3); cardbox(k,(0,0,0),(.62,.48,.42),.12); cardbox(k,(.05,.02,.42),(.46,.40,.32),-.25,True); cardbox(k,(.72,-.12,0),(.44,.44,.36),.5,True); sheet(k,.4,-.62,.3,.3,.4,13); P.append(k.done())
    k = Kit('suitcase'); shade(k,-0.05,0,1.4,1.3); k.box((0,0,.09), (.74,.50,.16), 'caseb', b=.035); k.M = Matrix.Translation((0,.27,.12)) @ Matrix.Rotation(1.95,4,'X'); k.box((0,-.25,.0), (.74,.50,.10), 'caseb', b=.035); k.M = Matrix(); k.box((0,0,.165), (.66,.42,.02), 'black'); [blob(k,(x,y,z),R,m,i+5,.42) for i,(x,y,z,R,m) in enumerate(((-.18,0,.15,.19,'cloth1'),(.17,.04,.15,.20,'cloth3'),(.02,-.40,0,.21,'cloth2'),(-.52,-.28,0,.17,'cloth3')))]; k.tube((-.12,-.27,.12),(.12,-.27,.12),.014,'black',n=5); sheet(k,.45,-.42,.5,.24,.3,6); P.append(k.done())
    k = Kit('cone'); k.box((0,0,.02), (.38,.38,.04), 'rubber', b=.01); k.lathe([(.14,.04),(.105,.22)],'conem',n=14); k.lathe([(.105,.22),(.082,.34)],'white',n=14); k.lathe([(.082,.34),(.06,.46)],'conem',n=14); k.lathe([(.06,.46),(.045,.54)],'white',n=14); k.lathe([(.045,.54),(.025,.62),(0,.62)],'conem',n=14); P.append(k.done())
    k = Kit('rubble')
    for i in range(26): x, y = r.normal(0,.42), r.normal(0,.30); z = max(0,.20-.35*(x*x+y*y)**.5)*r.uniform(.2,1); k.M = Matrix.Translation((x,y,z+.035)) @ Matrix.Rotation(r.uniform(0,6),4,'Z') @ Matrix.Rotation(r.uniform(-.5,.5),4,'X'); s = r.uniform(.7,1.1); k.box((0,0,0), (.21*s,.10*s,.07) if i%3 else (.18*s,.16*s,.09), 'brick' if i%3 else 'concrete', b=.012, scale=1)
    k.M = Matrix(); k.tube((-.5,.1,.05),(.55,-.15,.33),.014,'metal',n=5); P.append(k.done())
    k = Kit('trolley'); shade(k,0,0,0.9,1.3); z0, z1 = .42, .86; Q = lambda t,z: (.20+.06*t+(.03 if z > .6 else 0)); 
    for i in range(7): t = i/6; y = -.40+.80*t; k.tube((-Q(t,0),y,z0),(-Q(t,1),y,z1),.006,'chrome',n=4,caps=False); k.tube((Q(t,0),y,z0),(Q(t,1),y,z1),.006,'chrome',n=4,caps=False); k.tube((-Q(t,0),y,z0),(Q(t,0),y,z0),.006,'chrome',n=4,caps=False)
    for z in (z0,.53,.64,.75,z1):
        rr = .011 if z in (z0,z1) else .006; [k.tube((s*Q(0,z),-.40,z),(s*Q(1,z),.40,z),rr,'chrome',n=5,caps=False) for s in (-1,1)]; [k.tube((-Q(t,z),y,z),(Q(t,z),y,z),rr,'chrome',n=5,caps=False) for t,y in ((0,-.4),(1,.4))]
    k.tube((-.29,.52,.98),(.29,.52,.98),.018,'red',n=7); [k.tube((s*.27,.40,.86),(s*.27,.52,.98),.011,'chrome',n=5) for s in (-1,1)]; [k.tube((s*.22,y,.42),(s*.23,y*1.1,.12),.011,'chrome',n=5) for s in (-1,1) for y in (-.38,.38)]; [k.tube((s*.23-.015,y,.06),(s*.23+.015,y,.06),.06,'rubber',n=10) for s in (-1,1) for y in (-.42,.42)]; [k.tube((s*.23,-.42,.13),(s*.23,.42,.13),.010,'chrome',n=5) for s in (-1,1)]; cardbox(k,(0,-.1,.43),(.3,.34,.28),.2); blob(k,(.02,.2,.43),.15,'bagm',9,.9); P.append(k.done())
    k = Kit('pallet'); shade(k,0,0,1.6,1.3); [k.box((0,y,.125), (1.15,.10,.022), 'wood', scale=1) for y in np.linspace(-.35,.35,6)]; [k.box((x,y,.065), (.10,.12,.09), 'wood', scale=1) for x in (-.5,0,.5) for y in (-.34,0,.34)]; [k.box((x,0,.011), (.10,.80,.022), 'wood', scale=1) for x in (-.5,0,.5)]; cardbox(k,(-.25,.05,.136),(.52,.5,.42),.05); cardbox(k,(.32,-.02,.136),(.42,.46,.34),-.1); cardbox(k,(-.2,.05,.556),(.4,.38,.3),.3,True); P.append(k.done())
    k = Kit('grate'); k.box((0,0,.004), (.46,.66,.010), 'metal'); [k.box((0,-.24+i*.08,.0095), (.36,.035,.004), 'black') for i in range(7)]; [sheet(k,.30,.2,1.2,.2,.27,15)]; P.append(k.done())
    k = Kit('zebra')
    k.face([(-1.85,-1.25,.006),(1.85,-1.25,.006),(1.85,1.25,.006),(-1.85,1.25,.006)], 'crossing', [(0,0),(1,0),(1,1),(0,1)])   # the paint is drawn in worlds.js
    P.append(k.done())
    k = Kit('wires')                                                    # tram wire and a dead lamp across the street
    for z0, y, sag, rad in ((7.6,0,.75,.014),(8.4,.5,.55,.010),(6.9,-.7,.35,.012)):
        p = None
        for t in np.linspace(0,1,13): q = (-5.1+10.2*t, y, z0-sag*4*t*(1-t)); k.tube(p,q,rad,'black',n=4,caps=False) if p else None; p = q
    k.lathe([(0,.0),(.05,-.02),(.30,-.16),(.31,-.19)],'metal',(0,0,6.82),n=14); k.lathe([(.31,-.19),(.16,-.15),(.12,-.24),(0,-.26)],'black',(0,0,6.82),n=12); P.append(k.done())
    return P

def pickups(Kit):
    """The crates you want to see from far away: planks, straps, corners, latches."""
    P = []; k = Kit('p_liv'); k.box((0,0,.2), (.56,.34,.4), 'white', b=.05); k.box((0,0,.285), (.572,.352,.016), 'black'); [k.box((x,-.18,.285), (.06,.02,.07), 'chrome', b=.006) for x in (-.21,.21)]; [k.box((x*.255,y*.145,.2), (.05,.05,.41), 'red', b=.012) for x in (-1,1) for y in (-1,1)]; [k.tube((x,0,.39),(x,0,.445),.014,'black',n=5) for x in (-.11,.11)]; k.tube((-.125,0,.45),(.125,0,.45),.02,'black',n=7)
    for s in (-1,1): y = s*.181; pts = [(.092*sin(t)**3, y, .165+.0060*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))) for t in np.linspace(0,2*pi,25)[:-1]]; k.face(pts if s < 0 else pts[::-1], 'red')
    P.append(k.done())
    k = Kit('p_hagle')
    for s in (-1,1): [k.box((0,s*.19,.05+i*.093), (.62,.022,.084), 'wood', b=.005, scale=.7) for i in range(3)]; [k.box((s*.30,0,.05+i*.093), (.022,.37,.084), 'wood', b=.005, scale=.7) for i in range(3)]; [k.box((x,s*.206,.14), (.055,.014,.29), 'metal', b=.004) for x in (-.27,.27)]; [k.tube((s*.32,-.08,.17),(s*.345,0,.12),.012,'cream',n=5), k.tube((s*.345,0,.12),(s*.32,.08,.17),.012,'cream',n=5)]
    k.box((0,0,.03), (.60,.36,.03), 'wood'); k.box((0,0,.20), (.58,.35,.02), 'black'); [k.box((-.16+i*.08,-.203,.143), (.045,.006,.05), 'black') for i in range(5)]; [k.tube((x,y,.22),(x,y,.36),.034,'shell',n=10) for x in (-.18,-.09,0,.09,.18) for y in (-.1,0,.1)]; [k.tube((x,y,.33),(x,y,.372),.0365,'brass',n=10) for x in (-.18,-.09,0,.09,.18) for y in (-.1,0,.1)]; P.append(k.done())
    k = Kit('p_rifle'); k.box((0,0,.15), (.70,.36,.27), 'green', b=.025); k.box((0,0,.315), (.73,.39,.07), 'green', b=.02); [k.box((x,0,.317), (.045,.40,.078), 'gun', b=.006) for x in (-.24,.24)]; [k.box((x,-.195,.255), (.07,.03,.11), 'chrome', b=.008) for x in (-.24,.24)]; [k.box((x*.33,y*.165,.15), (.06,.05,.28), 'gun', b=.008) for x in (-1,1) for y in (-1,1)]; k.box((0,-.184,.15), (.32,.012,.075), 'teallight'); [k.tube((s*.36,-.07,.2),(s*.385,-.07,.15),.011,'chrome',n=5) for s in (-1,1)]; [k.tube((s*.36,.07,.2),(s*.385,.07,.15),.011,'chrome',n=5) for s in (-1,1)]; [k.tube((s*.385,-.07,.15),(s*.385,.07,.15),.013,'black',n=6) for s in (-1,1)]; [k.box((-.15+i*.1,-.186,.075), (.05,.008,.035), 'cream') for i in range(4)]; P.append(k.done())
    return P

def dress(k, w, floors, fh, gh, H_, bays, shop, seed, flat):
    """Years on a facade: sashes, boxes, cables, posters, paint from a spray can."""
    r = np.random.default_rng(seed*13+5); bw = w/bays
    for f in range(floors):
        for b in range(bays):
            x, z = -w/2+bw*(b+.5), gh+f*fh+.75; k.box((x,-.045,z+1.13), (1.35,.05,.055), 'trim'); k.box((x,-.045,z+.85), (.05,.05,1.7), 'trim')
            q = r.random()
            if q < .16: k.box((x+.2,-.30,z+.22), (.62,.46,.40), 'cream', b=.03); k.box((x+.2,-.535,z+.22), (.50,.012,.30), 'black'); [k.box((x+.2,-.545,z+.10+i*.06), (.50,.014,.014), 'metal') for i in range(5)]; k.tube((x+.4,-.28,z+.02),(x+.42,-.10,z-1.0),.013,'black',n=4)
            elif q < .27: k.lathe([(0,0),(.15,.02),(.27,.08)],'cream',(x+.55,-.42,z+.35),axis='y',n=14); k.tube((x+.55,-.10,z+.2),(x+.55,-.42,z+.35),.015,'metal',n=5)
            elif q < .38: [k.box((x+r.uniform(-.05,.05),-.13,z+.35+i*.48), (1.6,.03,.19), 'wood', scale=1) for i in range(3)]
            elif q < .50: k.box((x,-.24,z-.02), (1.1,.20,.17), 'wood', b=.01, scale=1); [blob(k,(x-.4+i*.27,-.24,z+.04),.12,'hedgeleaf',seed+i,.9,1) for i in range(4)]
            elif q < .58: c = ['cloth1','cloth2','cloth3'][int(r.integers(0,3))]; k.face([(x-.45,-.20,z-1.0),(x+.35,-.19,z-.92),(x+.42,-.20,z),(x-.42,-.20,z)], c); k.face([(x-.42,-.20,z),(x+.42,-.20,z),(x+.42,-.02,z+.03),(x-.42,-.02,z+.03)], c); k.face([(x-.42,-.19,z),(x+.42,-.19,z),(x+.35,-.18,z-.92),(x-.45,-.19,z-1.0)], c)
    for z, s in ((gh+.42,.10),(H_-.75,.16)):                             # cables stapled along the front
        p = None
        for t in np.linspace(0,1,bays*4+1): q = (-w/2+w*t,-.045,z-s*abs(sin(t*pi*bays))); k.tube(p,q,.014,'black',n=4,caps=False) if p else None; p = q
    [k.box((w/2-.15,-.07,z), (.18,.12,.05), 'metal') for z in np.arange(1.0,H_-.5,1.9)]; k.lathe([(.055,0),(.12,.12),(.12,.2)],'metal',(w/2-.15,-.10,H_-.5),n=8)
    k.box((-w/2+.32,-.06,1.35), (.30,.14,.44), 'metal', b=.02); k.tube((-w/2+.32,-.04,1.57),(-w/2+.32,-.04,gh),.018,'metal',n=5); k.box((-w/2+.32,-.135,1.40), (.05,.012,.09), 'lineyellow')
    if flat:                                                            # solid ground floor: room for paint and posters
        k.box((0,-.05,.35), (w,.10,.70), 'concrete', scale=2); [k.box((x,-.11,.36), (.85,.03,.34), 'black') for x in (-w*.36,w*.36)]; [k.box((x+o,-.125,.36), (.02,.03,.34), 'metal') for x in (-w*.36,w*.36) for o in np.linspace(-.36,.36,7)]
        k.box((0,-.30,2.95), (.26,.2,.10), 'metal', b=.02); k.box((0,-.30,2.885), (.18,.13,.04), 'lampdim'); xs = (-w*.20,w*.20)
        [k.face([(x+dx-.24,-.028,z),(x+dx+.24,-.030,z+.01),(x+dx+.23,-.028,z+.63),(x+dx-.24,-.034,z+.62)], 'papers', [((c%4)/4,1-(c//4+1)/4),((c%4)/4+.25,1-(c//4+1)/4),((c%4)/4+.25,1-(c//4)/4),((c%4)/4,1-(c//4)/4)]) for x in xs for dx,z,c in ((-.0,1.55,int(r.integers(4,8))),(.10,.86,int(r.integers(8,12))))]
    n = seed%6; u, v = (n%2)/2, 1-(n//2+1)/3; W, Hh = 2.7, 1.15; x, z = (-w/2+2.0, gh+.62) if False else ((-w*.30), .72)
    y = -.045 if not shop else -.002
    if shop: x, z, W, Hh = 0, gh+.0, 0, 0
    if W: k.face([(x-W/2,-.062-.0,z+.05),(x+W/2,-.062,z+.05),(x+W/2,-.062,z+.05+Hh),(x-W/2,-.062,z+.05+Hh)], 'tags', [(u,v),(u+.5,v),(u+.5,v+1/3),(u,v+1/3)])
    # gable ends are seen between the houses: more paint there
    for s in (-1,1): X = s*(w/2+.012); n = (seed*2+s) % 6; u, v = (n%2)/2, 1-(n//2+1)/3; q = [(X,1.0,.5),(X,5.2,.5),(X,5.2,2.3),(X,1.0,2.3)]; k.face(q if s > 0 else q[::-1], 'tags', [(u,v),(u+.5,v),(u+.5,v+1/3),(u,v+1/3)] if s > 0 else [(u,v+1/3),(u+.5,v+1/3),(u+.5,v),(u,v)])
    if shop:
        [k.face([(x-.22,-.055,z),(x+.12,-.055,z+.01),(x+.12,-.055,z+.46),(x-.22,-.06,z+.45)], 'papers', [((c%4)/4,1-(c//4+1)/4),((c%4)/4+.25,1-(c//4+1)/4),((c%4)/4+.25,1-(c//4)/4),((c%4)/4,1-(c//4)/4)]) for x,z,c in ((-w/6+.05,1.5,4+seed%4),(w/6+.05,1.35,8+seed%4),(w/2-.15,1.4,5))]
        x = w/3 if seed%2 else -w/3; [k.M.__init__() for _ in ()]
        for i, a in enumerate((.10,-.07,.05)): k.M = Matrix.Translation((x,.20,1.15+i*.62)) @ Matrix.Rotation(a,4,'Y'); k.box((0,0,0), (w/3-.35,.035,.24), 'wood', b=.004, scale=1)
        k.M = Matrix()
