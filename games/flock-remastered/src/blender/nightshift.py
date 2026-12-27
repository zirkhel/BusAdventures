"""The two places only the night bus finds: the funfair (t_) and the graveyard (k_). Run after world.py, which leaves the textures behind.
FLOCK_WORK=… python3 nightshift.py, then pack.cjs. Materials that world.glb already has go out by name only and are swapped in main.js."""
import os, sys, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import world; from world import *
SHARED = ['wood','grass','asphalt','concrete','roof','metal','plaster','paving']
FLAT = dict(red=('#c5222c',.5,0,0), cream=('#ecdfc0',.7,0,0), teal=('#1c8783',.55,0,0), yel=('#f0b22c',.5,0,0), pink=('#ee6f9c',.5,0,0), blue=('#2c56a8',.5,0,0), white=('#ebe7dc',.6,0,0), black=('#0d0c10',.6,0,0), orange=('#e8651c',.7,0,0), brass=('#d9a441',.3,.85,0), brown=('#4a2f1c',.8,0,0), dark=('#17120f',.9,0,0), skin=('#e9e2d6',.55,0,0),
  bR=('#ff4a34',.4,0,5), bY=('#ffc24a',.4,0,5), bG=('#5ae07a',.4,0,4.2), bB=('#58b4ff',.4,0,4.6), bP=('#ff66b8',.4,0,4.6), eye=('#ffe23a',.3,0,3.4), dead=('#3b3936',.5,0,0),
  stone=('#7f8683',.92,0,0), stoneD=('#555c5b',.95,0,0), stoneL=('#a3a8a0',.9,0,0), moss=('#4b5a34',.98,0,0), iron=('#16191c',.55,.6,0), rust=('#54301e',.85,.3,0), soil=('#2b1e15',1,0,0), soilL=('#3b2a1d',1,0,0), hole=('#050404',1,0,0), tar=('#2a1a11',.8,0,0), tarL=('#3d2718',.8,0,0), shingle=('#1c1613',.85,0,0), glowR=('#ff5a26',.4,0,4.2), glowG=('#7dff8a',.4,0,2.6), wax=('#c62a22',.4,0,1.0), wick=('#ffc860',.4,0,6), bone=('#d6ccac',.7,0,0), gold=('#b8923c',.35,.8,0), wreath=('#26401f',.95,0,0), petal=('#a51d30',.8,0,0))
KEY = list(FLAT)
def paltex_():
    im = {q: Image.new('RGB',(256,256)) for q in ('col','orm','emi')}
    for i, n_ in enumerate(KEY):
        c, r, me, em = FLAT[n_]; b = (i%8*32, i//8*32, i%8*32+32, i//8*32+32); c = H(c); im['col'].paste(tuple(int(v*255) for v in c), b); im['orm'].paste((255,int(r*255),int(me*255)), b); im['emi'].paste(tuple(int(255*min(1,(v**2.2*em/6)**(1/2.2))) for v in c) if em else (0,0,0), b)
    for q in im: im[q].save(f'{OUT}/npal_{q}.jpg', quality=96, subsampling=0)
    Image.new('RGB',(8,8),(128,128,255)).save(f'{OUT}/npal_nrm.jpg')
def gravel():
    st = per(46,301,2); f = per(110,302,2); rut = np.exp(-((xx-.31)/.07)**2)+np.exp(-((xx-.69)/.07)**2); d = sst(per(4,303,5),.05,.4); g_ = sst(np.abs(per(5,304,3)),.0,.03)
    out('gravel', L(L(L(C('#5a5247'),C('#3d372f'),.5+st*1.5), C('#26211c'), np.clip(d*.6+rut*.45,0,1)), C('#6f695d'), sst(st,.24,.4)*.7), st*2.2+f*.8-rut*.7, 2.2, .92-.12*rut)
M0 = world.MAT
def MAT(n_):
    if n_ in bpy.data.materials: return bpy.data.materials[n_]
    if n_ in SHARED: m = bpy.data.materials.new(n_); m.use_nodes = True; return m
    return material(n_, f'{OUT}/{n_}', n_ == 'npal', 6.0)
world.MAT = MAT
class K(Kit):
    def done(k):
        o = {n_: i for i, n_ in enumerate(KEY)}
        if any(m in o for m in k.mats):
            p = k.mi('npal')
            for f in k.bm.faces:
                n_ = k.mats[f.material_index]
                if n_ in o: i = o[n_]; f.material_index = p; [setattr(l[k.uv],'uv',((i%8+.5)/8, 1-(i//8+.5)/8)) for l in f.loops]
            used = sorted({f.material_index for f in k.bm.faces}); re_ = {a: b for b, a in enumerate(used)}
            for f in k.bm.faces: f.material_index = re_[f.material_index]
            k.mats = [k.mats[a] for a in used]
        return super().done()
    def ball(k, c, r, m, n=10, sq=1.0): k.lathe([(max(0,r*sin(t)), -r*sq*cos(t)) for t in np.linspace(0,pi,max(5,n//2+1))], m, c, n=n)
    def at(k, x=0, y=0, z=0, rz=0, s=1, rx=0, ry=0): k.M = Matrix.Translation((x,y,z)) @ Matrix.Rotation(rz,4,'Z') @ Matrix.Rotation(ry,4,'Y') @ Matrix.Rotation(rx,4,'X') @ Matrix.Scale(s,4); return k
BUL = ['bR','bY','bG','bB','bP']

# ══ TUSENGRØSS ══════════════════════════════════════════════════════════════
def funfair():
    k = K('t_deck'); r = np.random.default_rng(4)                             # a boardwalk: planks across, no two the same length
    for i in range(30):
        y = -6+.4*i; j = r.uniform(-.09,.09,2); h = r.uniform(-.012,.006); u = r.uniform(0,4); x0, x1 = -3.45+j[0], 3.45+j[1]
        if i in (7,21): 
            for a, b in ((x0,-.6 if i == 7 else 1.1),(-.55 if i == 7 else 1.15,x1)): k.face([(a,y+.012,h),(b,y+.012,h),(b,y+.385,h),(a,y+.385,h)], 'wood', [(a/2+u,y/2),(b/2+u,y/2),(b/2+u,y/2+.19),(a/2+u,y/2+.19)])
        else: k.face([(x0,y+.012,h),(x1,y+.012,h),(x1,y+.385,h),(x0,y+.385,h)], 'wood', [(x0/2+u,y/2),(x1/2+u,y/2),(x1/2+u,y/2+.19),(x0/2+u,y/2+.19)])
    k.face([(-3.6,-6,-.05),(3.6,-6,-.05),(3.6,6,-.05),(-3.6,6,-.05)], 'dark')
    for s in (-1,1): a, b = sorted((s*3.5,s*20)); k.face([(a,-6,-.03),(b,-6,-.03),(b,6,-.03),(a,6,-.03)], 'gravel', [(x/5,y/6) for x,y in ((a,-6),(b,-6),(b,6),(a,6))]); k.box((s*3.52,0,.03), (.12,12,.10), 'brown')
    for i in range(26): x, y = r.uniform(-6,6), r.uniform(-6,6); k.face([(x,y,.012),(x+.07,y+.02,.012),(x+.05,y+.10,.012)], ['red','cream','teal','yel','pink'][i%5])
    k.done()
    def awning(k, w, y0, y1, z0, z1, a, b, n=9):
        for i in range(n):
            x0, x1 = -w/2+w*i/n, -w/2+w*(i+1)/n; m = a if i%2 == 0 else b; k.face([(x0,y0,z0),(x1,y0,z0),(x1,y1,z1),(x0,y1,z1)], m); xm = (x0+x1)/2; k.face([(x0,y0,z0),(x0,y0-.01,z0-.24),(xm,y0-.01,z0-.38),(x1,y0-.01,z0-.24),(x1,y0,z0)], m)
            k.ball(((x0+x1)/2,y0-.05,z0+.03), .055, BUL[i%5], 6)
    def stall(name, a, b, kind):
        k = K(name); w = 4.2; k.box((0,1.5,.5), (w,.08,1.0), a); [k.box((-w/2+w*(i+.5)/7,-.03,.5), (w/7-.05,.05,.92), b if i%2 else a) for i in range(7)]; k.box((0,-.05,1.04), (w+.2,.5,.08), 'brown', b=.01)
        k.box((0,1.55,1.6), (w,.08,3.2), 'brown'); [k.box((s*w/2,.75,1.6), (.1,1.6,3.2), a) for s in (-1,1)]; awning(k, w+.6, -.85, 1.7, 2.75, 3.6, a, b); [k.tube((s*(w/2+.1),-.7,0),(s*(w/2+.1),-.7,2.75),.045,'white',n=6) for s in (-1,1)]
        k.box((0,.2,3.95), (w*.8,.12,.95), 'black', b=.03); [k.ball((-w*.4+w*.8*i/9,.10,z), .05, BUL[(i+(z > 4))%5], 6) for i in range(10) for z in (3.52,4.38)]
        r = np.random.default_rng(len(name))
        for z in (1.5,2.2): 
            k.box((0,1.3,z-.04), (w-.2,.4,.05), 'white')
            for i in range(8):
                x = -w/2+.35+i*(w-.7)/7; c = ['pink','brown','cream','teal','yel'][int(r.integers(0,5))]
                if kind == 'bears' and r.random() < .8: k.ball((x,1.28,z+.14), .13, c, 8); k.ball((x,1.22,z+.34), .10, c, 8); [k.ball((x+s*.075,1.24,z+.43), .04, c, 6) for s in (-1,1)]; k.ball((x,1.13,z+.33), .035, 'black', 5)
                elif kind == 'cans': k.lathe([(0,0),(.09,0),(.09,.22),(0,.22)], ['red','white','blue'][i%3], (x,1.28,z), n=8); k.lathe([(0,0),(.09,0),(.09,.22),(0,.22)], 'yel', (x+.1,1.28,z+.23), n=8) if i%2 else None
        if kind == 'cans': [k.ball((x,-.05,1.15), .09, 'bone', 8) for x in (-1.2,-.95,1.3)]
        else: k.ball((1.1,-.05,1.2), .14, 'pink', 8); k.at(1.45,-.35,.0,.3); k.ball((0,0,.16), .15, 'brown', 8); k.ball((0,-.16,.12), .09, 'cream', 8); k.at()
        k.done()
    stall('t_stallA','red','cream','bears'); stall('t_stallB','teal','cream','cans')
    # the mouth of the clown: everybody walks in through it
    k = K('t_clown'); T_ = np.linspace(0,pi,25); inn = [(4.35,0)]+[(4.35*cos(t), 4.6+3.5*sin(t)) for t in T_]+[(-4.35,0)]; oute = [(6.6,0)]+[((6.9+.5*sin(t))*cos(t), 4.8+8.6*sin(t)**.8) for t in T_]+[(-6.6,0)]
    for (a, b, c, d) in zip(oute, oute[1:], inn, inn[1:]):
        for y in (-.35,.35): k.face([(a[0],y,a[1]),(b[0],y,b[1]),(d[0],y,d[1]),(c[0],y,c[1])], 'skin' if y < 0 else 'brown')
        for p, q in ((a,b),(d,c)): k.face([(p[0],-.35,p[1]),(q[0],-.35,q[1]),(q[0],.35,q[1]),(p[0],.35,p[1])], 'brown')
    for p, q in zip(inn, inn[1:]): k.tube((p[0]*1.05,-.42,p[1]+.05),(q[0]*1.05,-.42,q[1]+.05),.40,'red',n=8,caps=False)
    for i, t in enumerate(np.linspace(.30,pi-.30,13)): x, z = 4.2*cos(t), 4.6+3.36*sin(t); l = .95 if i%2 else .60; w = .27; k.face([(x-w,-.55,z+.1),(x+w,-.55,z+.1),(x+.05,-.6,z-l)], 'bone'); k.face([(x+w,-.40,z+.1),(x-w,-.40,z+.1),(x+.05,-.6,z-l)], 'bone')
    k.ball((0,-1.0,9.25), 1.0, 'bR', 16); FL = lambda c, prof, m, n=18: k.lathe(prof, m, c, axis='y', n=n)
    for s in (-1,1):
        x = s*2.75; k.face([(x-.75,-.38,10.9),(x,-.38,8.7),(x+.75,-.38,10.9),(x,-.38,13.0)], 'blue'); FL((x,-.36,10.9), [(1.12,0),(1.05,-.18),(.6,-.34),(0,-.40)], 'white'); FL((x-s*.18,-.72,10.8), [(.56,0),(.50,-.10),(0,-.14)], 'eye'); k.face([(x-s*.18-.10,-.88,10.8),(x-s*.18,-.88,10.36),(x-s*.18+.10,-.88,10.8),(x-s*.18,-.88,11.24)], 'black'); k.tube((x-s*1.0,-.5,12.15),(x+s*1.1,-.5,12.75),.13,'black',n=6); FL((s*4.9,-.36,7.6), [(.85,0),(.7,-.12),(0,-.16)], 'pink')
        r = np.random.default_rng(3+s); [k.ball((s*(6.9+r.uniform(-.5,1.0)),r.uniform(-.4,.4),z+r.uniform(-.3,.3)), r.uniform(.75,1.15), 'orange', 10) for z in np.linspace(7.0,11.6,8)]
    k.tube((1.6,0,13.0),(2.7,-.1,15.9),1.15,'teal',.05,n=14); [k.ring((1.6+1.1*t,-.1*t,13.0+2.9*t),1.15-1.1*t,.07,'yel',axis='z',n=14,k=5) for t in (.05,.4,.7)]; k.ball((2.72,-.1,16.0), .28, 'bY', 8)
    for i, t in enumerate(np.linspace(.12,pi-.12,27)): k.ball(((6.9+.5*sin(t))*cos(t)*.96,-.44, 4.8+8.6*sin(t)**.8-.25), .13, BUL[i%5], 6)
    k.done()
    # merry-go-round
    k = K('t_carousel'); k.lathe([(0,.34),(2.7,.34),(2.75,.28),(2.75,.05),(2.6,0)],'red',n=24); k.lathe([(2.78,.10),(2.80,.24)],'brass',n=24); k.lathe([(0,.34),(.62,.34),(.62,3.5),(0,3.5)],'cream',n=12); [k.box((.63*cos(a),.63*sin(a),1.9), (.12,.12,2.4), 'brass') for a in np.linspace(0,2*pi,7)[:-1]]
    for i in range(16):
        a0, a1 = 2*pi*i/16, 2*pi*(i+1)/16; am = (a0+a1)/2; m = 'red' if i%2 else 'cream'; R_ = 3.0; k.face([(R_*cos(a0),R_*sin(a0),3.5),(R_*cos(a1),R_*sin(a1),3.5),(.15*cos(a1),.15*sin(a1),5.0),(.15*cos(a0),.15*sin(a0),5.0)], m); k.face([(R_*cos(a0),R_*sin(a0),3.5),(R_*cos(a0),R_*sin(a0),3.15),(R_*1.01*cos(am),R_*1.01*sin(am),2.98),(R_*cos(a1),R_*sin(a1),3.15),(R_*cos(a1),R_*sin(a1),3.5)], 'teal' if i%2 else 'yel'); k.ball((R_*1.02*cos(am),R_*1.02*sin(am),3.45), .085, BUL[i%5], 6); k.ball((.68*cos(am),.68*sin(am),3.2), .05, 'bY', 5)
    k.lathe([(0,3.48),(3.0,3.48)],'dark',n=16); k.ball((0,0,5.1), .22, 'brass', 8)
    def horse(c, c2):
        k.lathe([(0,-.50),(.13,-.46),(.20,-.28),(.18,.0),(.20,.28),(.12,.45),(0,.48)], c, (0,0,1.0), axis='y', n=9); k.tube((0,-.36,1.08),(0,-.62,1.52),.13,c,.085,n=8); k.tube((0,-.58,1.52),(0,-.88,1.36),.095,c,.055,n=8); [k.tube((s*.05,-.56,1.58),(s*.06,-.55,1.70),.03,c,.005,n=5) for s in (-1,1)]; k.box((0,-.44,1.40), (.05,.16,.42), c2, b=.02); k.tube((0,.46,1.06),(0,.72,.70),.06,c2,.02,n=6)
        [k.tube((s*.10,y,.92),(s*.11,y+d,.62),.055,c,.04,n=6) for s, y, d in ((-1,-.32,-.22),(1,-.32,-.12),(-1,.34,.18),(1,.34,.05))]; [k.tube((s*.11,y,.62),(s*.11,y+d,.42),.038,c,.045,n=6) for s, y, d in ((-1,-.54,.16),(1,-.44,.14),(-1,.52,.14),(1,.39,.16))]; k.box((0,.02,1.19), (.34,.36,.07), 'red', b=.02); k.tube((0,.0,.34),(0,0,3.5),.024,'brass',n=6); [k.ball((s*.075,-.72,1.50), .022, 'eye', 5) for s in (-1,1)]
    for i in range(8): a = 2*pi*i/8; R_ = 1.85+.0*(i%2); k.at(R_*cos(a),R_*sin(a),.0 if i%2 else -.18,a); horse(['white','black','cream','brown'][i%4],['yel','red','teal','pink'][i%4])
    k.at(); k.done()
    # big wheel: the frame, and the wheel on its own so that it turns
    k = K('t_wheel'); [k.tube((s*4.6,y,0),(0,y,11.0),.24,'white',.17,n=6) for s in (-1,1) for y in (-1.3,1.3)]; [k.tube((s*2.7,-1.3,4.6),(s*2.7,1.3,4.6),.08,'white',n=5) for s in (-1,1)]; k.tube((0,-1.5,11),(0,1.5,11),.42,'red',n=12); k.box((0,0,.3), (11,4.5,.6), 'brown'); k.done()
    k = K('t_wheelr'); N_ = 12
    for y in (-.95,.95):
        k.ring((0,y,0),9.2,.10,'white',axis='y',n=36,k=5); k.ring((0,y,0),6.4,.06,'white',axis='y',n=24,k=4)
        for i in range(N_): a = 2*pi*i/N_; k.tube((0,y,0),(9.2*cos(a),y,9.2*sin(a)),.055,'white',n=4,caps=False); [k.ball((q*cos(a),y*1.08,q*sin(a)), .13, BUL[(i+j)%5], 5) for j, q in enumerate((2.5,4.4,6.4,7.8))]
        [k.ball((9.35*cos(a),y*1.06,9.35*sin(a)), .17, BUL[i%5], 5) for i, a in enumerate(np.linspace(0,2*pi,37)[:-1])]
    for i in range(N_): a = 2*pi*i/N_; k.tube((9.2*cos(a),-.95,9.2*sin(a)),(9.2*cos(a),.95,9.2*sin(a)),.06,'white',n=5)
    k.done(); k = K('t_gondola'); k.lathe([(0,-1.75),(.6,-1.7),(.85,-1.3),(.85,-1.0)],'red',n=10); k.lathe([(.86,-1.08),(.88,-.98)],'yel',n=10); [k.tube((.75*cos(a),.75*sin(a),-1.0),(.1*cos(a),.1*sin(a),-.05),.03,'white',n=4) for a in (0,pi/2,pi,-pi/2)]; k.lathe([(.95,-.32),(0,.10)],'yel',n=10); k.done()
    # roller coaster on its timber trestle, one wave of 48 metres
    k = K('t_coaster'); Z = lambda y: 6.2+3.4*sin(2*pi*y/48)+1.5*sin(4*pi*y/48+1); Y = np.linspace(-24,24,25)
    for a, b in zip(Y, Y[1:]):
        for s in (-1,1): k.tube((s*.55,a,Z(a)),(s*.55,b,Z(b)),.08,'red',n=5,caps=False)
        k.box((0,a,Z(a)-.1), (1.5,.14,.12), 'white')
    for i, y in enumerate(Y[:-1:2]):
        z = Z(y); [k.tube((s*1.5,y,0),(s*.65,y,z-.1),.085,'white',n=4) for s in (-1,1)]; [k.tube((-1.5+.85*h/z,y,h),(1.5-.85*h/z,y,h),.05,'white',n=4) for h in np.arange(1.6,z-.6,1.7)]; y2 = y+4; z2 = Z(y2); [k.tube((s*1.35,y,1.2),(s*.8,y2,min(z2-.4,5)),.045,'white',n=4) for s in (-1,1)]; k.ball((0,y,z+.2), .12, BUL[i%5], 5)
    k.done()
    k = K('t_cart'); k.box((0,0,.75), (1.3,.8,.7), 'red', b=.03); k.box((0,0,1.42), (1.1,.65,.62), 'white', b=.02); [k.ball((-.42+.17*(i%6),-.18+.2*(i//6),1.76), .10, 'cream' if i%3 else 'yel', 6) for i in range(12)]; [k.lathe([(.30,-.03),(.33,-.03),(.33,.03),(.30,.03)],'yel',(s*.68,-.1,.34),axis='x',n=14) for s in (-1,1)]; [k.tube((s*.55,-.3,1.1),(s*.55,-.3,2.3),.025,'brass',n=5) for s in (-1,1)]; k.lathe([(.95,2.3),(0,2.75)],'cream',n=10); [k.ball((.92*cos(a),.92*sin(a),2.28), .05, BUL[i%5], 5) for i, a in enumerate(np.linspace(0,2*pi,11)[:-1])]; k.done()
    k = K('t_bumper'); k.box((0,0,.36), (1.05,1.55,.34), 'blue', b=.12); k.box((0,0,.20), (1.25,1.80,.16), 'black', b=.07); k.box((0,.42,.72), (.80,.20,.5), 'red', b=.06); k.box((0,-.52,.60), (.7,.45,.2), 'yel', b=.07); k.ring((0,-.12,.86),.16,.022,'black',axis='y',n=12,k=5); k.tube((0,.62,.5),(.05,.7,2.6),.022,'brass',n=5); [k.ball((s*.32,-.80,.52), .08, 'bY', 6) for s in (-1,1)]; k.done()
    k = K('t_bulbs'); P_ = [(-5.2+10.4*t,0,9.4-1.3*sin(pi*t)) for t in np.linspace(0,1,15)]; [k.tube(a,b,.016,'black',n=4,caps=False) for a, b in zip(P_, P_[1:])]; [k.ball((p[0],p[1],p[2]-.10), .075, BUL[i%5] if i not in (4,9) else 'dead', 6) for i, p in enumerate(P_)]; [k.tube((s*5.2,0,0),(s*5.2,0,9.5),.07,'white',.05,n=6) for s in (-1,1)]; k.done()
    k = K('t_balloons'); r = np.random.default_rng(8)
    for i in range(9): x, y, z = r.uniform(-.45,.45), r.uniform(-.45,.45), r.uniform(2.1,3.1); k.ball((x,y,z), .22, ['red','yel','teal','pink','blue'][i%5], 8, 1.2); k.tube((x,y,z-.26),(0,0,.5),.006,'white',n=3,caps=False)
    k.box((0,0,.25), (.3,.3,.5), 'brown'); k.done()
    k = K('t_rail'); [k.tube((-1.4,0,z),(1.4,0,z),.03,'yel',n=5) for z in (.45,1.0)]; [k.tube((x,0,0),(x,0,1.0),.035,'yel',n=5) for x in (-1.4,0,1.4)]; k.done()
    k = K('t_tent'); n_ = 20
    for i in range(n_):
        a0, a1 = 2*pi*i/n_, 2*pi*(i+1)/n_; m = 'red' if i%2 else 'cream'; p = lambda a, R_, z: (R_*cos(a),R_*sin(a),z); k.face([p(a0,6,0),p(a1,6,0),p(a1,6,3.4),p(a0,6,3.4)], m); k.face([p(a0,6.3,3.3),p(a1,6.3,3.3),p(a1,2.6,6.0),p(a0,2.6,6.0)], m); k.face([p(a0,2.6,6.0),p(a1,2.6,6.0),p(a1,.1,9.4),p(a0,.1,9.4)], m); k.ball(p(a0,6.35,3.3), .13, BUL[i%5], 5)
    k.tube((0,0,9.3),(0,0,11),.06,'white',n=5); k.face([(0,0,10.9),(1.3,.1,10.6),(0,0,10.2)], 'yel'); k.done()

# ══ VÅR FRESSERS GRAVLUND ═══════════════════════════════════════════════════
def graveyard():
    r = np.random.default_rng(12); k = K('k_path'); X = 3.3
    k.face([(-X,-6,0),(X,-6,0),(X,6,0),(-X,6,0)], 'gravel', [(x/6.6+.5,y/6) for x,y in ((-X,-6),(X,-6),(X,6),(-X,6))])
    for s in (-1,1):
        a, b = sorted((s*3.3,s*20)); k.face([(a,-6,.02),(b,-6,.02),(b,6,.02),(a,6,.02)], 'grass', [(x/4,y/4) for x,y in ((a,-6),(b,-6),(b,6),(a,6))])
        for i in range(20): y = -5.7+.6*i; k.box((s*(X+.05+r.uniform(-.03,.03)),y,.05+r.uniform(-.02,.02)), (.20+r.uniform(-.03,.05),.52,.20), ['stone','stoneD','moss'][int(r.integers(0,3))], b=.03)
        for i in range(34): x, y = s*r.uniform(3.6,9), r.uniform(-6,6); h = r.uniform(.12,.34); a_ = r.uniform(0,pi); dx, dy = .05*cos(a_), .05*sin(a_); k.face([(x-dx,y-dy,.0),(x+dx,y+dy,.0),(x+r.uniform(-.06,.06),y,h)], 'moss' if i%3 else 'wreath')
    k.done()
    def slab(k, w, h, d, top, m, z=0): 
        P_ = [(-w/2,0),(w/2,0)]+([(w/2*cos(t), h-w/2+w/2*sin(t)) for t in np.linspace(0,pi,11)] if top == 'round' else [(w/2,h*.82),(0,h),(-w/2,h*.82)] if top == 'gable' else [(w/2,h*.80),(w*.25,h*.80),(w*.12,h),(-w*.12,h),(-w*.25,h*.80),(-w/2,h*.80)])
        P_ = [(x,z_+z) for x, z_ in P_]; k.face([(x,-d/2,q) for x, q in P_], m); k.face([(x,d/2,q) for x, q in P_][::-1], m); [k.face([(a[0],-d/2,a[1]),(a[0],d/2,a[1]),(b[0],d/2,b[1]),(b[0],-d/2,b[1])], 'moss' if a[1] > h*.75 and i%3 == 0 else m) for i, (a, b) in enumerate(zip(P_, P_[1:]+P_[:1]))]
    def mound(k, m='soilL'): k.lathe([(.55,0),(.50,.10),(.30,.20),(0,.24)], m, (0,-1.15,0), n=10)
    def lines(k, w, z0, n, d, m='stoneD'): [k.box((0,-d/2-.002,z0-.10*i), (w*(.9 if i%2 else .62),.008,.028), m) for i in range(n)]
    k = K('k_s1'); k.box((0,0,.08), (1.0,.42,.16), 'stoneD', b=.03); k.at(0,0,.14,0,1,.06); slab(k,.78,1.25,.17,'round','stone'); lines(k,.5,.78,4,.17); k.box((0,-.09,1.0),(.05,.02,.24),'stoneD'); k.box((0,-.09,1.04),(.16,.02,.05),'stoneD'); k.at(); k.done()
    k = K('k_s2'); k.box((0,0,.14), (.8,.6,.28), 'stoneD', b=.04); k.box((0,0,.95), (.18,.16,1.5), 'stoneL', b=.02); k.box((0,0,1.25), (.80,.15,.18), 'stoneL', b=.02); k.ring((0,0,1.25),.27,.045,'stoneL',axis='y',n=16,k=5); k.done()
    k = K('k_s3'); k.box((0,0,.12), (.95,.95,.24), 'stoneD', b=.03); k.box((0,0,.42), (.72,.72,.40), 'stone', b=.03); [k.face([(a*.26,b*.26,.6),(c*.26,d*.26,.6),(c*.17,d*.17,2.35),(a*.17,b*.17,2.35)], 'stone') for a,b,c,d in ((-1,-1,1,-1),(1,-1,1,1),(1,1,-1,1),(-1,1,-1,-1))]; [k.face([(a*.17,b*.17,2.35),(c*.17,d*.17,2.35),(0,0,2.62)], 'stoneL') for a,b,c,d in ((-1,-1,1,-1),(1,-1,1,1),(1,1,-1,1),(-1,1,-1,-1))]; k.box((0,-.365,.44),(.42,.01,.2),'stoneD'); k.done()
    k = K('k_s4'); k.at(0,0,-.05,.2,1,-.24,.17); slab(k,.86,1.0,.16,'shoulder','stoneD'); lines(k,.55,.62,3,.16,'stone'); k.at(.5,-.6,.07,.7,1,1.45,.1); slab(k,.5,.42,.15,'gable','stoneD'); k.at(); k.done()
    k = K('k_s5'); k.box((0,0,.16), (1.0,.9,.32), 'stoneD', b=.04); k.box((0,0,.52), (.74,.66,.42), 'stone', b=.03)       # the angel who covers her face
    k.lathe([(.32,.72),(.27,1.0),(.19,1.4),(.22,1.75),(.17,1.92),(.07,2.0)],'stoneL',n=11); k.ball((0,-.08,2.12), .135, 'stoneL', 10, 1.15); k.lathe([(.17,-.12),(.17,.04),(.08,.17),(0,.19)],'stoneL',(0,.0,2.12),n=9)
    for s in (-1,1):
        k.tube((s*.20,-.02,1.82),(s*.25,-.22,1.60),.065,'stoneL',n=6); k.tube((s*.25,-.22,1.60),(s*.06,-.22,2.10),.05,'stoneL',.04,n=6); W_ = [(s*.06,.16,1.78),(s*.34,.26,2.15),(s*.62,.34,2.62),(s*.74,.38,2.30),(s*.70,.36,1.75),(s*.52,.30,1.20),(s*.28,.22,.95),(s*.10,.17,1.25)]; k.face(W_, 'stone'); k.face([(x,y+.05,z) for x,y,z in W_][::-1], 'stone'); [k.tube((s*.12,.19,1.7-.1*i),(s*(.70-.09*i),.33-.02*i,2.1-.28*i),.025,'stoneL',.01,n=4) for i in range(4)]
    k.done()
    k = K('k_open'); k.face([(-.62,-1.15,.035),(.62,-1.15,.035),(.62,1.15,.035),(-.62,1.15,.035)], 'hole')                    # someone has already got up
    for i in range(26): a = r.uniform(0,2*pi); x, y = (.80+r.uniform(0,.25))*cos(a), (1.35+r.uniform(0,.25))*sin(a); k.box((x,y,.07), tuple(r.uniform(.14,.36,3)), 'soil' if i%2 else 'soilL', b=.05)
    k.at(1.35,.1,0); k.lathe([(.8,0),(.62,.28),(.3,.52),(0,.58)],'soil',n=10); k.at(-1.05,.3,.10,.4,1,0,.14); k.box((0,0,0), (.62,1.75,.07), 'brown', b=.02); k.box((0,.35,.05), (.07,.55,.02), 'gold'); k.box((0,.45,.05), (.32,.07,.02), 'gold'); k.at(1.35,.2,.45,.3,1,.25); k.tube((0,0,0),(0,0,1.15),.022,'tarL',n=6); k.box((0,0,-.12), (.22,.03,.30), 'iron', b=.01); k.at(-.45,-1.2,.03,.5); k.tube((0,0,0),(0,0,.30),.045,'bone',.035,n=6); [k.tube(((i-1.5)*.03,0,.30),((i-1.5)*.055,-.04,.44),.013,'bone',.008,n=4) for i in range(4)]; k.at(); k.done()
    k = K('k_lights')                                                      # grave candles in red glass, a wreath
    for x, y, s in ((-.22,0,1),(.05,-.14,.8),(.28,.05,1.15)): k.lathe([(0,0),(.055*s,0),(.065*s,.13*s),(.05*s,.15*s),(0,.15*s)],'wax',(x,y,0),n=8); k.ball((x,y,.17*s), .028, 'wick', 5, 1.6)
    k.ring((0,.22,.30),.20,.055,'wreath',axis='y',n=12,k=5); [k.ball((.20*cos(a),.15,.30+.20*sin(a)), .045, 'petal' if i%2 else 'white', 5) for i, a in enumerate(np.linspace(0,2*pi,8)[:-1])]; k.done()
    k = K('k_lamp'); k.box((0,0,.15), (.3,.3,.3), 'stoneD', b=.03); k.tube((0,0,.2),(0,0,3.1),.05,'iron',.035,n=7); k.ring((0,0,.9),.06,.02,'iron',axis='z',n=8,k=4); [k.tube((.12*cos(a),.12*sin(a),3.1),(.17*cos(a),.17*sin(a),3.55),.012,'iron',n=4) for a in np.linspace(.4,2*pi+.4,7)[:-1]]; k.lathe([(0,3.08),(.14,3.1)],'iron',n=8); k.lathe([(.23,3.54),(.05,3.80),(0,3.95)],'iron',n=8); k.ball((0,0,3.32), .085, 'wick', 7, 1.4); k.done()
    k = K('k_fence'); [k.tube((-2,0,z),(2,0,z),.025,'iron',n=4) for z in (.25,1.15)]
    for i, x in enumerate(np.arange(-1.8,1.9,.3)): b = .22 if i == 7 else 0; k.tube((x,0,0),(x+b,b*.4,1.35),.016,'iron' if i%4 else 'rust',n=4); k.tube((x+b,b*.4,1.35),(x+b*1.1,b*.4,1.52),.034,'iron',.002,n=4)
    [k.box((x,0,.75), (.20,.20,1.5), 'stoneD', b=.02) for x in (-2,)]; k.box((-2,0,1.55), (.28,.28,.10), 'stone', b=.02); k.done()
    k = K('k_gate')
    for s in (-1,1):
        k.box((s*4.5,0,2.6), (1.15,1.15,5.2), 'stone', b=.06); [k.box((s*4.5+r.uniform(-.3,.3),-.585,z), (r.uniform(.3,.6),.03,.24), ['stoneD','stoneL','moss'][i%3]) for i, z in enumerate(np.arange(.4,5,.42))]; k.box((s*4.5,0,5.3), (1.45,1.45,.28), 'stoneD', b=.05); k.lathe([(.55,5.44),(.40,5.7),(.18,5.82),(.12,5.95)],'stoneD',(s*4.5,0,0),n=10); k.ball((s*4.5,-.05,6.22), .34, 'bone', 12, 1.1); [k.ball((s*4.5+e*.12,-.33,6.24), .085, 'glowR', 6) for e in (-1,1)]; k.box((s*4.5,-.30,5.95), (.24,.14,.10), 'bone', b=.02); k.face([(s*4.5-.03,-.41,6.1),(s*4.5+.03,-.41,6.1),(s*4.5,-.41,6.18)], 'hole')
        k.at(s*3.92,.2,0,-s*1.15); [k.tube((-s*(.15+.3*i),0,.1),(-s*(.15+.3*i),0,3.3+.12*i),.022,'iron',n=4) for i in range(9)]; [k.tube((-s*(.15+.3*i),0,3.3+.12*i),(-s*(.15+.3*i),0,3.55+.12*i),.045,'iron',.002,n=4) for i in range(9)]; [k.tube((0,0,z),(-s*2.65,0,z+(.9 if z > 2 else 0)),.035,'iron',n=5) for z in (.3,1.6,3.0)]; k.at()
    A_ = [(4.2*cos(t), 5.4+2.9*sin(t)) for t in np.linspace(0,pi,19)]; [[k.tube((a[0]*q,y,5.4+(a[1]-5.4)*q),(b[0]*q,y,5.4+(b[1]-5.4)*q),.055,'iron',n=5,caps=False) for q in (1,1.28)] for a, b in zip(A_, A_[1:]) for y in (0,)]; [k.tube((a[0],0,a[1]),(a[0]*1.28,0,5.4+(a[1]-5.4)*1.28),.028,'iron',n=4) for a in A_[1:-1]]; [k.tube((a[0]*1.28,0,5.4+(a[1]-5.4)*1.28),(a[0]*1.38,0,5.4+(a[1]-5.4)*1.40),.05,'iron',.002,n=4) for a in A_[1:-1:2]]; k.box((0,-.02,9.75), (.12,.08,1.3), 'iron'); k.box((0,-.02,9.95), (.62,.08,.12), 'iron'); k.done()
    k = K('k_tomb'); w, d, h = 4.4, 4.6, 3.4; k.box((0,d/2,.2), (w+.8,d+.8,.4), 'stoneD', b=.05); k.box((0,-.7,.1), (2.2,.7,.2), 'stoneD', b=.03); k.box((0,d/2+.4,h/2+.4), (w,d-.8,h), 'stone'); k.box((0,.76,1.6), (1.35,.10,2.5), 'hole'); k.box((.0,.74,3.02), (1.7,.14,.22), 'stoneL'); k.box((0,.80,.55), (1.0,.04,.10), 'glowG'); k.box((0,.80,1.5), (.05,.06,2.3), 'glowG'); k.at(-.62,.68,0,-.75); k.box((.32,0,1.6), (.64,.07,2.4), 'rust', b=.01); k.at()
    [k.lathe([(.24,.4),(.24,.55),(.18,.62),(.15,3.45),(.22,3.55),(.24,3.7)],'stoneL',(x,.15,0),n=9) for x in (-1.85,-1.05,1.05,1.85)]; k.box((0,d/2,3.92), (w+.6,d+.6,.40), 'stoneD', b=.04); q = [(-w/2-.4,4.12),(w/2+.4,4.12),(0,5.35)]; k.face([(x,-.35,z) for x,z in q], 'stone'); k.face([(x,d+.35,z) for x,z in q][::-1], 'stone'); [k.face([(a[0],-.35,a[1]),(a[0],d+.35,a[1]),(b[0],d+.35,b[1]),(b[0],-.35,b[1])], 'stoneD') for a, b in ((q[1],q[2]),(q[2],q[0]))]; k.ball((0,-.38,4.55), .2, 'bone', 8); k.box((0,-.2,5.65),(.12,.12,.9),'stoneL'); k.box((0,-.2,5.8),(.5,.12,.12),'stoneL'); [k.ball((r.uniform(-2.2,2.2),r.uniform(0,4),4.15), r.uniform(.15,.35), 'moss', 7, .5) for _ in range(9)]; k.done()
    # a stave church: roof upon roof, dragons on the gables, and somebody has lit a fire inside
    k = K('k_church')
    def gable(w, d, z, rise, over=.45, y=0, dragon=False):
        for s in (-1,1): q = [(s*(w/2+over),-d/2-over+y,z-.35),(s*(w/2+over),d/2+over+y,z-.35),(0,d/2+over+y,z+rise),(0,-d/2-over+y,z+rise)]; k.face(q, 'roof', [(p[1]/3,(abs(p[0])*1.6)/3) for p in q]); q2 = [(p[0],p[1],p[2]-.16) for p in q]; k.face(q2[::-1], 'tar'); k.tube((s*(w/2+over),-d/2-over+y,z-.42),(0,-d/2-over+y,z+rise-.05),.11,'tarL',n=5)
        for t in (-1,1): k.face([(-w/2,t*d/2+y,z-.1),(w/2,t*d/2+y,z-.1),(0,t*d/2+y,z+rise-.35)][::-t], 'tar')
        if dragon:
            for t in (-1,1): Q_ = [(0,t*(d/2+over)+y,z+rise),(0,t*(d/2+over+.5)+y,z+rise+.55),(0,t*(d/2+over+.75)+y,z+rise+1.25),(0,t*(d/2+over+1.25)+y,z+rise+1.55),(0,t*(d/2+over+1.75)+y,z+rise+1.35)]; [k.tube(a,b,.17-.025*i,'tarL',.15-.025*i,n=6) for i, (a, b) in enumerate(zip(Q_, Q_[1:]))]; k.tube(Q_[3],(0,Q_[3][1]-t*.3,Q_[3][2]+.45),.07,'tarL',.01,n=4)
    def walls(w, d, z0, z1, y=0, n=9): 
        k.box((0,y,(z0+z1)/2), (w,d,z1-z0), 'tar', skip='tu'); [k.tube((-w/2+w*i/(n-1),-d/2-.05+y,z0),(-w/2+w*i/(n-1),-d/2-.05+y,z1),.09,'tarL',n=5,caps=False) for i in range(n)]
    walls(9.4,12,0,2.7,n=11); gable(9.4,12,3.0,2.9,.6); walls(6.4,9.4,3,6.6,n=8); gable(6.4,9.4,6.9,3.1,.55,dragon=True); walls(3.4,3.8,8.4,11.2,n=5); gable(3.4,3.8,11.4,2.2,.4,dragon=True); walls(1.7,1.7,12.6,14.6,n=3); [k.face([(a*1.15,b*1.15,14.5),(c*1.15,d*1.15,14.5),(0,0,19.6)], 'roof', [(0,0),(1,0),(.5,2)]) for a,b,c,d in ((-1,-1,1,-1),(1,-1,1,1),(1,1,-1,1),(-1,1,-1,-1))]; k.tube((0,0,19.4),(0,0,21),.05,'iron',n=5); k.box((0,0,20.4), (.8,.06,.08), 'iron')
    walls(3.2,1,0,2.5,-6.4,4); k.box((0,-7.05,1.35), (1.5,.2,2.5), 'glowR'); k.box((0,-7.12,1.35), (.10,.2,2.5), 'tarL'); k.box((0,-7.12,2.0), (1.5,.2,.10), 'tarL'); [k.lathe([(0,0),(.34,-.0),(.34,-.12),(0,-.12)],'glowR',(x,-4.78,z),axis='y',n=12) for x, z in ((0,5.6),(-1.9,4.9),(1.9,4.9))]; k.lathe([(0,0),(.4,0),(.4,-.12),(0,-.12)],'glowR',(0,-1.98,10.2),axis='y',n=12); [k.box((x,-6.08,1.7), (.35,.1,.5), 'glowR') for x in (-3.9,-2.9,2.9,3.9)]; k.box((0,-6.6,4.0),(.1,.1,.1),'tar'); gable(3.2,1.6,2.8,1.8,.35,-6.4,dragon=False); k.done()
    k = K('k_hand'); k.lathe([(.34,0),(.25,.08),(0,.12)],'soil',n=9); k.tube((0,0,.02),(.03,.02,.42),.045,'bone',.04,n=6); [k.tube((.03+(i-1.5)*.03,.02,.42),(.03+(i-1.5)*.075,.02-.10,.58),.015,'bone',.009,n=4) for i in range(4)]; k.tube((.0,.02,.38),(-.10,-.05,.46),.016,'bone',.01,n=4); k.done()

if __name__ == '__main__':
    paltex_(); gravel(); bpy.ops.wm.read_factory_settings(use_empty=True); funfair(); graveyard()
    print({o.name: sum(len(p.vertices)-2 for p in o.data.polygons) for o in bpy.data.objects})
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/night_raw.glb', export_format='GLB', export_image_format='WEBP', export_image_quality=84, export_yup=True)
