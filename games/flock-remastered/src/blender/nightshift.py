"""The two places only the night bus finds: the funfair (t_) and the graveyard (k_). Run after world.py, which leaves the textures behind.
FLOCK_WORK=… python3 nightshift.py, then pack.cjs. Materials that world.glb already has go out by name only and are swapped in main.js."""
import os, sys, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import world; from world import *
SHARED = ['brick','paintred','paintblue','paintgreen','cladred','cladyellow','cladwhite','corrugated','windows','rubber','wood','grass','asphalt','concrete','roof','metal','plaster','paving']
FLAT = dict(red=('#c5222c',.5,0,0), cream=('#ecdfc0',.7,0,0), teal=('#1c8783',.55,0,0), yel=('#f0b22c',.5,0,0), pink=('#ee6f9c',.5,0,0), blue=('#2c56a8',.5,0,0), white=('#ebe7dc',.6,0,0), black=('#0d0c10',.6,0,0), orange=('#e8651c',.7,0,0), brass=('#d9a441',.3,.85,0), brown=('#4a2f1c',.8,0,0), dark=('#17120f',.9,0,0), skin=('#e9e2d6',.55,0,0),
  bR=('#ff4a34',.4,0,5), bY=('#ffc24a',.4,0,5), bG=('#5ae07a',.4,0,4.2), bB=('#58b4ff',.4,0,4.6), bP=('#ff66b8',.4,0,4.6), silver=('#a9b8c4',.08,.95,0), bronze=('#7a5c26',.34,.9,0), bronzeL=('#a88238',.3,.9,0), eye=('#ffe23a',.3,0,3.4), dead=('#3b3936',.5,0,0),
  stone=('#7f8683',.92,0,0), stoneD=('#555c5b',.95,0,0), stoneL=('#a3a8a0',.9,0,0), moss=('#4b5a34',.98,0,0), iron=('#16191c',.55,.6,0), rust=('#54301e',.85,.3,0), soil=('#2b1e15',1,0,0), soilL=('#3b2a1d',1,0,0), hole=('#050404',1,0,0), tar=('#2a1a11',.8,0,0), tarL=('#3d2718',.8,0,0), shingle=('#1c1613',.85,0,0), glowR=('#ff5a26',.4,0,4.2), glowG=('#7dff8a',.4,0,2.6), wax=('#c62a22',.4,0,1.0), wick=('#ffc860',.4,0,6), bone=('#d6ccac',.7,0,0), gold=('#b8923c',.35,.8,0), wreath=('#26401f',.95,0,0), petal=('#a51d30',.8,0,0))
KEY = list(FLAT)
def paltex_():
    im = {q: Image.new('RGB',(256,256)) for q in ('col','orm','emi')}
    for i, n_ in enumerate(KEY):
        c, r, me, em = FLAT[n_]; b = (i%8*32, i//8*32, i%8*32+32, i//8*32+32); c = H(c); im['col'].paste(tuple(int(v*255) for v in c), b); im['orm'].paste((255,int(r*255),int(me*255)), b); im['emi'].paste(tuple(int(255*min(1,(v**2.2*em/6)**(1/2.2))) for v in c) if em else (0,0,0), b)
    for q in im: im[q].save(f'{OUT}/npal_{q}.jpg', quality=96, subsampling=0)
    Image.new('RGB',(8,8),(128,128,255)).save(f'{OUT}/npal_nrm.jpg')
def canvas(name, a, b, seed):
    """Awning cloth: eight broad stripes, sun-bleached, water-stained, with folds that hang down."""
    s_ = (xx*8).astype(int)%2; ed = np.minimum((xx*8)%1, 1-(xx*8)%1); fold = np.sin(xx*2*pi*8+per(3,seed,2)*2.5)*.5+.5; st = sst(per(5,seed+1,5,2,.4),.02,.42); top = sst(per(3,seed+2,4),.05,.35); c = np.where(s_[...,None]==0, C(a), C(b)); c = L(c, c*.80+.06, per(8,seed+3,4)+.3)
    c = L(c, C('#4a3b2a'), st*.50); c = L(c, C('#2c241c'), sst(-ed,-.022,-.004)*.55); c = c*(.80+.26*fold)[...,None]; c = L(c, C('#54161a'), sst(per(6,seed+4,4),.30,.36)*(.55 if seed%2 else .25)); out(name, c, fold*1.6+per(90,seed+5,2)*.35, 1.5, .86)
def rock():
    cr = 1-sst(np.abs(per(4,401,4)),.0,.016); li = sst(per(9,402,4),.16,.30); mo = sst(per(4,403,5),.12,.40); run = sst(per(7,404,3,3,.3),.08,.45)
    out('rock', L(L(L(L(C('#878c88'),C('#6a706e'),.5+per(30,405,4)*1.2), C('#3b403f'), run*.6), C('#b8bfa2'), li*.55), C('#46552c'), mo*.75), per(70,406,3)*.9-cr*2+mo*.7, 2.2, .93)
def pavement():                                                             # tarmac between the stalls: trodden confetti, spilt drink, chewing gum
    r = np.random.default_rng(5); im = Image.fromarray((np.clip(L(L(C('#4b4745'),C('#35322f'),.5+per(5,411,5)*.9+per(120,412,2)*.5), C('#1d1b1a'), (1-sst(np.abs(per(4,413,4)),0,.012))*.8+sst(per(5,414,4),.16,.40)*.35),0,1)*255).astype(np.uint8)); d = ImageDraw.Draw(im)
    for i in range(420): x, y, w = r.uniform(0,512), r.uniform(0,512), r.uniform(1,3.4); a = r.uniform(0,pi); c = [(188,44,52),(222,196,150),(48,128,124),(212,160,60),(196,104,134),(150,146,140)][int(r.integers(0,6))]; c = tuple(int(v*r.uniform(.45,.95)) for v in c); d.polygon([(x+w*cos(a+q)*(1.7 if k%2 else 1),y+w*sin(a+q)) for k, q in enumerate((0,1.6,3.1,4.7))], fill=c)
    for i in range(46): x, y, w = r.uniform(0,512), r.uniform(0,512), r.uniform(1.5,3); d.ellipse((x-w,y-w,x+w,y+w), fill=(26,25,24))
    a = np.asarray(im).astype(float)/255; wet = sst(per(3,415,4),.10,.34); out('fairground', a*(1-.42*wet)[...,None], per(90,416,3)*.7*(1-wet), 1.7, .88-.55*wet)
def gravel():
    st = per(46,301,2); f = per(110,302,2); rut = np.exp(-((xx-.31)/.07)**2)+np.exp(-((xx-.69)/.07)**2); d = sst(per(4,303,5),.05,.4); g_ = sst(np.abs(per(5,304,3)),.0,.03)
    canvas('canvR','#b3262c','#d9cba8',421); canvas('canvT','#1d7a76','#d9cba8',432); rock(); pavement(); out('gravel', L(L(L(C('#5a5247'),C('#3d372f'),.5+st*1.5), C('#26211c'), np.clip(d*.6+rut*.45,0,1)), C('#6f695d'), sst(st,.24,.4)*.7), st*2.2+f*.8-rut*.7, 2.2, .92-.12*rut)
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
    for s in (-1,1): a, b = sorted((s*3.5,s*20)); k.face([(a,-6,-.03),(b,-6,-.03),(b,6,-.03),(a,6,-.03)], 'fairground', [(x/3,y/3) for x,y in ((a,-6),(b,-6),(b,6),(a,6))]); k.box((s*3.52,0,.03), (.12,12,.10), 'brown')
    for i in range(26): x, y = r.uniform(-6,6), r.uniform(-6,6); k.face([(x,y,.012),(x+.07,y+.02,.012),(x+.05,y+.10,.012)], ['red','cream','teal','yel','pink'][i%5])
    k.done()
    def cloth_(k, w, y0, y1, z0, z1, m, sag=.10, n=8, scallop=.30):          # awning: hangs a little between the poles, with a scalloped edge and a bulb in each
        for i in range(n):
            x0, x1 = -w/2+w*i/n, -w/2+w*(i+1)/n; d = lambda x: -sag*(1-(2*x/w)**2); U = lambda x: (x/w+.5)*w/2.1
            for (ya,za,va),(yb,zb,vb) in (((y0,z0,0),((y0+y1)/2,(z0+z1)/2-.05,.5)),(((y0+y1)/2,(z0+z1)/2-.05,.5),(y1,z1,1))): k.face([(x0,ya,za+d(x0)),(x1,ya,za+d(x1)),(x1,yb,zb+d(x1)*.4),(x0,yb,zb+d(x0)*.4)], m, [(U(x0),va),(U(x1),va),(U(x1),vb),(U(x0),vb)])
            xm = (x0+x1)/2; k.face([(x0,y0,z0+d(x0)),(x0,y0-.015,z0+d(x0)-scallop*.62),(xm,y0-.02,z0+d(xm)-scallop),(x1,y0-.015,z0+d(x1)-scallop*.62),(x1,y0,z0+d(x1))], m, [(U(x0),1),(U(x0),.8),(U(xm),.72),(U(x1),.8),(U(x1),1)]); k.ball((xm,y0-.05,z0+d(xm)+.03), .05, BUL[i%5] if (i*7+int(w*10))%6 else 'dead', 6)
    def bear(k, x, y, z, q, c, rz=0):
        M = k.M.copy(); k.M = M @ Matrix.Translation((x,y,z)) @ Matrix.Rotation(rz,4,'Z') @ Matrix.Scale(q,4); k.ball((0,0,.26), .24, c, 9, 1.1); k.ball((0,-.13,.24), .15, 'cream', 8); k.ball((0,-.04,.62), .19, c, 9); k.ball((0,-.21,.58), .085, 'cream', 7); k.ball((0,-.285,.61), .03, 'black', 5); [k.ball((e*.15,-.01,.78), .07, c, 7) for e in (-1,1)]; [k.ball((e*.07,-.205,.67), .025, 'black', 5) for e in (-1,1)]; [k.tube((e*.20,-.05,.40),(e*.33,-.18,.22),.075,c,.06,n=7) for e in (-1,1)]; [k.tube((e*.12,-.12,.08),(e*.18,-.36,.08),.09,c,.085,n=7) for e in (-1,1)]; [k.ball((e*.18,-.42,.09), .075, 'cream', 6) for e in (-1,1)]; k.M = M
    def crate(k, x, y, w=.62, h=.42, rz=0, z=0):
        M = k.M.copy(); k.M = M @ Matrix.Translation((x,y,z)) @ Matrix.Rotation(rz,4,'Z'); [k.box((0,e*w*.36,h*(.18+.32*i)), (w,.03,h*.26), 'wood', scale=1) for e in (-1,1) for i in range(3)]; [k.box((e*w*.5,0,h*(.18+.32*i)), (.03,w*.72,h*.26), 'wood', scale=1) for e in (-1,1) for i in range(3)]; k.box((0,0,.03), (w,w*.7,.04), 'brown'); k.M = M
    def stall(name, cloth, paint, kind):
        k = K(name); w = 4.3; r = np.random.default_rng(len(name)+ord(name[-1]))
        [k.box((-w/2+w*(i+.5)/9,-.02,.52), (w/9-.03,.06,.98), paint if i%3 else 'wood', b=.008, scale=1.2) for i in range(9)]; k.box((0,.02,.10), (w+.06,.10,.14), 'wood', scale=1); k.box((0,-.10,1.05), (w+.24,.62,.07), 'wood', b=.012, scale=1); k.box((0,-.40,.99), (w+.24,.03,.10), 'brass', b=.006)
        k.box((0,1.62,1.65), (w,.07,3.3), 'wood', scale=1.6); [k.box((s*w/2,.82,1.65), (.07,1.6,3.3), paint, scale=1.6) for s in (-1,1)]; [k.box((s*w/2,.0,1.65), (.13,.13,3.3), 'wood', b=.015, scale=1) for s in (-1,1)]; k.box((0,.0,3.28), (w+.1,.14,.16), 'wood', b=.015, scale=1)
        cloth_(k, w+.7, -1.05, 1.75, 2.62, 3.62, cloth); [k.tube((s*(w/2+.18),-.98,0),(s*(w/2+.18),-.98,2.62),.035,'metal',n=6) for s in (-1,1)]; [k.box((s*(w/2+.18),-.98,.05), (.26,.26,.10), 'concrete', b=.02) for s in (-1,1)]
        k.box((0,.30,4.02), (w*.80,.10,.98), 'metal', b=.02); k.box((0,.24,4.02), (w*.76,.02,.90), 'black'); [k.ball((-w*.385+w*.77*i/11,.19,z), .042, BUL[(i+(z > 4))%5] if (i*5+int(z*3))%7 else 'dead', 6) for i in range(12) for z in (3.56,4.48)]; [k.tube((s*w*.30,.34,3.5),(s*w*.36,.95,3.42),.02,'metal',n=4) for s in (-1,1)]
        k.tube((-w/2+.1,.2,2.95),(w/2-.1,.2,2.95),.018,'metal',n=5); [k.tube((x,.2,2.95),(x,.2,2.80),.008,'white',n=3,caps=False) for x in np.linspace(-1.7,1.7,7)]
        for zi, z in enumerate((1.35,2.05)):
            k.box((0,1.36,z-.03), (w-.16,.42,.045), 'wood', scale=1); [k.box((x,1.45,z-.14), (.04,.22,.18), 'metal') for x in (-1.6,0,1.6)]
            if kind == 'bears': [bear(k, -w/2+.42+i*(w-.84)/6+r.uniform(-.04,.04), 1.36, z-.01, r.uniform(.52,.66), ['pink','brown','teal','yel','white'][int(r.integers(0,5))], r.uniform(-.4,.4)) for i in range(7) if r.random() < .74]
            elif kind == 'cans':
                for i in range(4):
                    x = -1.55+i*1.03; n_ = 3 if (i+zi)%3 else 2
                    for row_ in range(n_):
                        for q in range(n_-row_): k.lathe([(0,0),(.075,0),(.078,.01),(.078,.19),(.075,.20),(0,.20)], ['red','cream','blue','teal'][(q+row_+i)%4], (x+(q-(n_-row_-1)/2)*.165,1.36,z+row_*.205), n=9)
            else: [k.lathe([(0,0),(.06,0),(.09,.20),(.095,.21),(0,.21)], 'cream' if i%2 else 'red', (-1.7+i*.26,1.34,z), n=8) for i in range(14) if r.random() < .8]
        if kind == 'bears': [bear(k, x, .16, 2.34, .52, c, .2) for x, c in ((-1.7,'pink'),(-.57,'yel'),(1.13,'white'))]; [k.lathe([(.05,0),(.085,.0),(.085,.02),(.05,.02)],'brass',(x,-.18,1.10),n=12) for x in (-1.3,-1.1,-1.2,.9)]
        elif kind == 'cans': [k.ball((x,-.16+.05*i,1.15), .07, 'rock' if 0 else 'bone', 7) for i, x in enumerate((-1.4,-1.22,-1.31,1.2))]; k.box((.1,-.14,1.15), (.5,.3,.12), 'wood', b=.01, scale=1)
        else:
            k.box((-1.1,.1,1.36), (.9,.55,.58), 'metal', b=.03); k.lathe([(.36,1.62),(.40,1.68),(.40,1.80),(.36,1.80),(.34,1.68),(0,1.68)],'metal',(-1.1,.05,0),n=16); k.ball((-1.1,.05,1.78), .30, 'pink', 10, .55); k.box((.9,-.1,1.20), (.8,.4,.24), 'metal', b=.02); [k.tube((.62+.14*i,-.24,1.36),(.62+.14*i,.06,1.36),.035,'skinp' if 0 else 'red',n=6) for i in range(5)]; [k.tube((x,-.3,1.09),(x,-.3,1.34),.035,c,.02,n=7) for x, c in ((1.5,'red'),(1.62,'yel'))]
        crate(k, -1.5, -.75, .6, .40, .3); crate(k, -1.45, -.70, .5, .34, -.2, .42) if kind != 'cans' else None; k.lathe([(.0,0),(.20,0),(.24,.55),(.25,.56),(.21,.05)],'metal',(1.72,-.70,0),n=12)
        for i in range(10): x, y = r.uniform(-2,2), r.uniform(-1.5,-.5); k.face([(x,y,.012),(x+.09,y+.02,.012),(x+.10,y+.13,.012),(x+.01,y+.11,.012)], ['cream','red','white'][i%3])
        k.box((w/2+.04,.5,1.9), (.02,.7,.95), 'cream'); k.box((w/2+.05,.5,2.05), (.02,.5,.25), 'red'); k.box((w/2+.05,.5,1.7), (.02,.5,.05), 'black'); k.done()
    stall('t_stallA','canvR','paintred','bears'); stall('t_stallB','canvT','paintblue','cans'); stall('t_stallC','canvR','cladwhite','food')
    def win(k, x, z, w, h, cell, y=-.03):
        u, v = (cell%4)/4, 1-(cell//4+1)/4; k.face([(x-w/2,y,z),(x+w/2,y,z),(x+w/2,y,z+h),(x-w/2,y,z+h)], 'windows', [(u,v),(u+.25,v),(u+.25,v+.25),(u,v+.25)]); k.box((x,y-.04,z-.06), (w+.2,.16,.09), 'concrete', b=.01)
    def bulbs_(k, P, m=None, r_=.055): [k.ball(p, r_, m or (BUL[i%5] if (i*11)%7 else 'dead'), 6) for i, p in enumerate(P)]
    # the ghost train: a skull for a front, two doors, and a car that never got out
    k = K('t_ghost'); w = 8.6; k.box((0,2.2,2.6), (w,4.2,5.2), 'corrugated', scale=2.2); [k.box((-w/2+w*(i+.5)/16,-.03,1.45), (w/16-.03,.07,2.9), 'wood', b=.008, scale=1.4) for i in range(16) if i not in (3,4,11,12)]; k.box((0,-.10,2.96), (w+.2,.26,.20), 'metal', b=.03); k.box((0,-.02,4.3), (w,.10,2.5), 'paintgreen', scale=2); k.box((0,-.06,5.55), (w+.1,.20,.16), 'metal', b=.02)
    for s in (-1,1): x = s*2.15; k.box((x,.20,1.25), (1.05,.10,2.5), 'black'); [k.box((x+e*.30,.02 if e*s > 0 else -.22,1.22), (.52,.06,2.4), 'paintred', b=.01, scale=1.4) for e in (-1,1)]; [k.box((x+e*.56,-.10,1.35), (.14,.18,2.8), 'metal', b=.02) for e in (-1,1)]; bulbs_(k, [(x+.62*cos(a),-.24,2.62+.22*sin(a)) for a in np.linspace(0,pi,7)], 'bR')
    k.ball((0,-.10,4.50), 1.30, 'bone', 18, 1.0); k.box((0,-.75,3.52), (1.35,1.1,.60), 'bone', b=.14); [k.ball((e*.50,-1.12,4.55), .36, 'hole', 12) for e in (-1,1)]; [k.ball((e*.50,-1.34,4.52), .13, 'bR', 8) for e in (-1,1)]; k.face([(-.16,-1.42,3.98),(.16,-1.42,3.98),(0,-1.42,4.28)], 'hole'); [k.box((-.55+.22*i,-1.32,3.62), (.17,.10,.34), 'bone', b=.03) for i in range(6)]; [k.box((-.55+.22*i,-1.30,3.30), (.17,.10,.20), 'bone', b=.03) for i in range(6)]
    [[k.tube((e*(1.5+.45*i),-.12,4.9-.55*abs(i-1)),(e*(2.0+.50*i),-.30,4.1-.35*i),.10,'bone',.05,n=6) for i in range(4)] for e in (-1,1)]; bulbs_(k, [(-4.1+8.2*i/20,-.20,5.66) for i in range(21)])
    for x in (-2.15-.28,-2.15+.28): k.box((x,-1.2,.05), (.06,2.6,.07), 'metal')
    k.at(-2.05,-1.25,.08,.22); k.box((0,0,.40), (.86,1.15,.50), 'paintred', b=.08, scale=1.2); k.box((0,.42,.85), (.80,.22,.75), 'paintred', b=.06, scale=1.2); k.box((0,-.05,.62), (.66,.60,.12), 'brown', b=.03); [k.tube((e*.38,-.42,.30),(e*.38,-.62,.30),.12,'yel',n=8) for e in (-1,1)]; k.tube((-.36,-.18,.80),(.36,-.18,.80),.03,'metal',n=6); k.ball((-.08,.10,.98), .11, 'bone', 8); k.tube((-.08,.12,.66),(-.08,.11,.90),.05,'bone',n=6); k.at()
    k.box((3.35,-.12,1.75), (1.2,.06,1.5), 'cream', b=.01); k.box((3.35,-.16,2.18), (1.0,.03,.34), 'red'); [k.box((3.35,-.16,1.85-.16*i), (.9-.2*(i%2),.03,.05), 'black') for i in range(4)]; k.done()
    # the arcade: brick, a shutter that stuck half way, and the machines are still on
    k = K('t_arcade'); w = 8.8; k.box((0,2.4,3.3), (w,4.6,6.6), 'brick', scale=2, skip='f'); [k.face([(x0,0,z0),(x1,0,z0),(x1,0,z1),(x0,0,z1)], 'brick', [(x/2,z/2) for x,z in ((x0,z0),(x1,z0),(x1,z1),(x0,z1))]) for x0,x1,z0,z1 in ((-4.4,-3.3,0,2.9),(3.3,4.4,0,2.9),(-4.4,4.4,2.9,6.6),(-.25,.25,0,2.9))]; k.box((0,-.08,6.62), (w+.3,.35,.24), 'concrete', b=.03); k.box((0,-.10,3.05), (w,.30,.26), 'metal', b=.03)
    for sx, sh in ((-1.78,1.15),(1.78,.35)):
        k.box((sx,1.35,1.45), (3.05,.06,2.9), 'black'); k.box((sx,.04,2.9-sh/2), (3.0,.05,sh), 'corrugated', scale=.8); k.box((sx,-.01,2.9-sh), (3.0,.09,.08), 'metal', b=.01)
        for i in range(4):
            x = sx-1.1+.74*i; c = ['red','blue','yel','teal'][(i+(sx > 0))%4]; k.box((x,.90,.85), (.58,.62,1.70), c, b=.03); k.box((x,.57,1.28), (.46,.05,.42), ['bB','bG','bP','bY'][(i*3+(sx > 0))%4]); k.box((x,.50,.98), (.52,.26,.07), 'black', b=.01); [k.ball((x-.12+.12*q,.44,1.03), .025, BUL[q], 5) for q in range(3)]; k.box((x,.57,1.62), (.50,.05,.14), BUL[(i+2)%5])
    [win(k, x, 4.0, 1.15, 1.45, c, -.03) for x, c in ((-3.3,6),(-1.65,2),(0,11),(1.65,5),(3.3,13))]; k.tube((4.2,-.14,0),(4.2,-.14,6.5),.07,'metal',n=7); [k.box((x,-.55,3.25), (.08,1.0,.08), 'metal') for x in (-4,4)]; k.box((0,-.62,3.42), (w-.3,1.15,.10), 'metal', b=.02); k.box((0,-1.20,3.34), (w-.3,.10,.42), 'paintred', b=.02, scale=1.5); bulbs_(k, [(-4+8*i/22,-1.28,z) for i in range(23) for z in (3.20,3.48)]); [k.box((-3.4+1.7*i,-.62,3.35), (.9,.35,.03), 'bY') for i in range(5)]
    k.box((-3.85,-.05,1.5), (.75,.05,1.05), 'cream'); k.box((-3.85,-.08,1.75), (.6,.03,.35), 'teal'); k.box((3.85,-.05,1.45), (.70,.05,.95), 'yel'); k.box((3.85,-.08,1.35), (.5,.03,.5), 'red'); k.lathe([(0,0),(.26,0),(.30,.85),(.31,.88),(0,.92)],'metal',(0,-.5,0),n=12); k.done()
    # the hall of mirrors
    k = K('t_mirror'); w = 8.4; k.box((0,2.2,2.5), (w,4.2,5.0), 'cladred', scale=2); k.box((0,-.10,.18), (w+.3,1.1,.36), 'wood', b=.02, scale=1.2); k.box((0,-.62,.09), (2.4,.5,.18), 'wood', b=.02, scale=1.2)
    for i in range(6):
        x = -3.5+1.4*i
        if i in (2,3): continue
        k.box((x,-.05,1.75), (1.10,.06,2.6), 'brass', b=.03); k.box((x,-.09,1.75), (.92,.03,2.4), 'mirror' if 0 else 'metal'); k.face([(x-.44,-.115,.60),(x+.44,-.115,.60),(x+.44,-.115,2.90),(x-.44,-.115,2.90)], 'silver'); k.face([(x-.30,-.12,2.75),(x-.05,-.12,2.75),(x-.34,-.12,1.4),(x-.42,-.12,1.4)], 'white'); [k.tube((x+.1,-.125,1.6),(x+.1+.42*cos(a),-.125,1.6+.6*sin(a)),.006,'black',n=3) for a in (.4,1.3,2.4,3.6,4.9,5.6)] if i == 4 else None
    k.box((0,.02,1.65), (1.5,.10,2.6), 'black'); [k.lathe([(.17,.36),(.17,.50),(.12,.58),(.12,3.10),(.18,3.2),(.18,3.32)],'cream',(x,-.42,0),n=10) for x in (-1.15,1.15,-4.0,4.0)]; [[k.ring((x,-.42,z),.125,.022,'red',axis='z',n=10,k=4) for z in np.arange(.8,3.0,.36)] for x in (-1.15,1.15,-4.0,4.0)]
    for x0, x1, zt in ((-4.2,-1.15,4.3),(-1.15,1.15,5.5),(1.15,4.2,4.3)):
        xm = (x0+x1)/2; A_ = [(xm+(x1-x0)/2*cos(t), 3.32+(zt-3.32)*sin(t)) for t in np.linspace(0,pi,13)]; [k.face([(a[0],-.40,3.30),(b[0],-.40,3.30),(b[0],-.40,b[1]),(a[0],-.40,a[1])][::-1], 'cladyellow', [(a[0]/2,1.65),(b[0]/2,1.65),(b[0]/2,b[1]/2),(a[0]/2,a[1]/2)][::-1]) for a, b in zip(A_, A_[1:])]; bulbs_(k, [(a[0],-.46,a[1]) for a in A_])
    k.ball((0,-.52,4.45), .62, 'yel', 14); [k.ball((e*.22,-1.08,4.58), .10, 'black', 7) for e in (-1,1)]; k.ball((0,-1.16,4.42), .10, 'bR', 7); [k.tube((.34*cos(a),-1.06,4.38+.26*sin(a)),(.34*cos(a+.3),-1.06,4.38+.26*sin(a+.3)),.035,'red',n=5,caps=False) for a in np.linspace(pi+.2,2*pi-.5,9)]; [k.tube((.70*cos(a),-.48,4.45+.70*sin(a)),(.95*cos(a),-.48,4.45+.95*sin(a)),.10,'orange',.01,n=5) for a in np.linspace(0,2*pi,13)[:-1]]; k.box((0,-.08,5.05), (w+.2,.3,.18), 'metal', b=.03); k.done()
    # chair-o-plane: some of the seats are not empty
    k = K('t_swing'); k.lathe([(0,0),(2.2,0),(2.2,.22),(.9,.34),(.9,.40),(0,.40)],'wood',n=18,vs=.5); k.lathe([(.62,.38),(.50,.9),(.42,5.2),(.62,5.6),(0,5.6)],'cream',n=14); [k.lathe([(.60-.05*z,.7+z),(.62-.05*z,.76+z),(.60-.05*z,.82+z)],'brass',n=14) for z in (0,1.4,2.8)]; [k.face([(3.0*cos(a0),3.0*sin(a0),5.2),(3.0*cos(a1),3.0*sin(a1),5.2),(.3*cos(a1),.3*sin(a1),6.5),(.3*cos(a0),.3*sin(a0),6.5)], 'canvR', [(i/8,0),((i+1)/8,0),((i+1)/8,1),(i/8,1)]) for i, (a0, a1) in enumerate(zip(np.linspace(0,2*pi,17), np.linspace(0,2*pi,17)[1:]))]; k.lathe([(3.02,4.95),(3.05,5.22)],'paintred',n=16); bulbs_(k, [(3.1*cos(a),3.1*sin(a),5.08) for a in np.linspace(0,2*pi,25)[:-1]]); k.ball((0,0,6.6), .24, 'brass', 8)
    r = np.random.default_rng(6)
    for i in range(12):
        a = 2*pi*i/12; dx, dy = r.uniform(-.25,.25), r.uniform(-.25,.25); X_, Y_ = 2.75*cos(a), 2.75*sin(a); x, y = X_*1.12+dx, Y_*1.12+dy; z = 1.15+r.uniform(-.1,.5); [k.tube((X_+e*.16*sin(a),Y_-e*.16*cos(a),5.05),(x+e*.17*sin(a),y-e*.17*cos(a),z+.45),.009,'metal',n=3,caps=False) for e in (-1,1)]; k.box((x,y,z), (.42,.42,.06), ['red','yel','teal'][i%3], b=.02); k.box((x*1.05,y*1.05,z+.26), (.34,.34,.05), 'metal', b=.01) if i%3 else None
        if i in (2,7): k.tube((x,y,z+.05),(x,y,z+.50),.13,'brown',.16,n=8); k.ball((x-.05,y,z+.68), .12, 'stoneL', 8); [k.tube((x+e*.09,y,z),(x+e*.10,y-.12,z-.5),.05,'black',.04,n=6) for e in (-1,1)]
    k.done()
    k = K('t_ticket'); n_ = 8; [k.box((.72*cos(a),.72*sin(a),.55), (.10,.10,1.1), 'wood', b=.01, scale=1) for a in np.linspace(pi/8,2*pi+pi/8,n_+1)[:-1]]
    for i in range(n_): a0, a1 = pi/8+2*pi*i/n_, pi/8+2*pi*(i+1)/n_; p = lambda a, R_, z: (R_*cos(a),R_*sin(a),z); k.face([p(a0,.72,.05),p(a1,.72,.05),p(a1,.72,1.1),p(a0,.72,1.1)], 'paintred' if i%2 else 'cladyellow', [(0,0),(.35,0),(.35,.6),(0,.6)]); k.face([p(a0,.70,1.1),p(a1,.70,1.1),p(a1,.70,1.95),p(a0,.70,1.95)], 'glassk' if 0 else ('bY' if i == 5 else 'black')); k.face([p(a0,1.0,2.0),p(a1,1.0,2.0),p(a1,.05,2.75),p(a0,.05,2.75)], 'canvR', [(i/8,0),((i+1)/8,0),((i+1)/8,1),(i/8,1)]); k.tube(p(a0,.72,1.1),p(a0,.72,2.0),.035,'wood',n=5); k.ball(p(a0,1.02,2.0), .05, BUL[i%5], 6)
    k.lathe([(.80,1.08),(.82,1.14),(.70,1.14)],'brass',n=16); k.ball((0,0,2.82), .11, 'brass', 8); k.done()
    # wrecks and things in the way
    k = K('t_wagon'); k.at(0,0,.12,0,1,0,.13); k.box((0,0,.42), (1.10,2.1,.52), 'paintred', b=.10, scale=1.3); k.box((0,-1.05,.45), (.86,.34,.42), 'yel', b=.12); [k.box((0,y,.92), (.94,.16,.62), 'brown', b=.05) for y in (.02,.92)]; [k.box((0,y,.70), (.90,.52,.12), 'brown', b=.04) for y in (-.28,.62)]; [k.tube((-.44,y,1.02),(.44,y,1.02),.028,'metal',n=6) for y in (-.62,.28)]; [k.tube((e*.44,y,.70),(e*.44,y,1.02),.026,'metal',n=5) for y in (-.62,.28) for e in (-1,1)]; [k.lathe([(0,-.05),(.15,-.05),(.17,0),(.15,.05),(0,.05)],'metal',(e*.52,y,.14),axis='x',n=12) for e in (-1,1) for y in (-.75,.75)]; [k.box((e*.56,0,.50), (.03,1.9,.10), 'yel', b=.01) for e in (-1,1)]; [k.ball((e*.27,-1.21,.50), .09, 'bY' if e > 0 else 'dead', 7) for e in (-1,1)]; k.tube((.18,.52,.76),(.20,.60,1.12),.10,'teal',.12,n=7); k.ball((.22,.56,1.30), .11, 'bone', 8); k.tube((.30,.52,1.08),(.62,.36,.95),.04,'bone',.03,n=5); k.at(); [k.box((x,1.7+.1*i,.05), (.07,1.1,.08), 'paintred') for i, x in enumerate((-.45,.5))]; k.box((.1,1.9,.03), (1.5,.14,.06), 'white'); k.done()
    k = K('t_cart2'); k.at(.0,.0,.38,.3,1,0,1.30); k.box((0,0,.10), (.70,.8,1.3), 'paintred', b=.03, scale=1.2); k.box((.62,0,.05), (.62,.66,1.1), 'metal', b=.02); [k.lathe([(.28,-.03),(.33,-.03),(.33,.03),(.28,.03),(.28,-.03)],'yel',(-.42,.0,e*.70),axis='z',n=14) for e in (-1,1)]; [[k.tube((-.42,0,e*.70),(-.42+.29*cos(a),.29*sin(a),e*.70),.014,'yel',n=4) for a in np.linspace(0,2*pi,7)[:-1]] for e in (-1,1)]; k.at(); r = np.random.default_rng(2)
    for i in range(60): a, d_ = r.uniform(0,2*pi), abs(r.normal(0,.55)); k.ball((1.0+d_*cos(a),-.1+d_*sin(a)*.9,.045), r.uniform(.035,.06), 'cream' if i%5 else 'yel', 5)
    k.at(.9,.75,.05,.8,1,0,1.45); k.lathe([(.85,0),(0,.42)],'canvR',n=10); k.at(); k.done()
    k = K('t_horse'); k.at(.0,.0,.22,.5,1.25,0,1.42); k.M = k.M @ Matrix.Translation((0,0,-1.0))
    def horse2(k, c, c2):
        k.lathe([(0,-.50),(.13,-.46),(.20,-.28),(.18,.0),(.20,.28),(.12,.45),(0,.48)], c, (0,0,1.0), axis='y', n=12); k.tube((0,-.36,1.08),(0,-.62,1.52),.13,c,.085,n=10); k.tube((0,-.58,1.52),(0,-.88,1.36),.095,c,.055,n=9); [k.tube((s*.05,-.56,1.58),(s*.06,-.55,1.70),.03,c,.005,n=5) for s in (-1,1)]; k.box((0,-.44,1.40), (.05,.16,.42), c2, b=.02); k.tube((0,.46,1.06),(0,.72,.70),.06,c2,.02,n=6); [k.tube((s*.10,y,.92),(s*.11,y+d,.62),.055,c,.04,n=7) for s, y, d in ((-1,-.32,-.22),(1,-.32,-.12),(-1,.34,.18),(1,.34,.05))]; [k.tube((s*.11,y,.62),(s*.11,y+d,.42),.038,c,.045,n=7) for s, y, d in ((-1,-.54,.16),(1,-.44,.14),(-1,.52,.14),(1,.39,.16))]; k.box((0,.02,1.19), (.36,.38,.08), 'red', b=.02); k.box((0,.02,1.0), (.42,.10,.40), 'brass', b=.02); k.tube((0,.0,.55),(0,0,2.1),.026,'brass',n=7); [k.ball((s*.075,-.72,1.50), .024, 'eye', 5) for s in (-1,1)]; k.tube((0,-.70,1.60),(0,-.72,1.85),.025,'pink',.005,n=5)
    horse2(k, 'white', 'yel'); k.at(); [k.ball((x,y,.03), .06, 'gold' if 0 else 'cream', 5, .4) for x, y in ((.9,.2),(1.1,-.3),(-.3,.9))]; k.done()
    k = K('t_bear'); bear(k, 0, 0, 0, 1.75, 'pink', .3); k.tube((.12,-.38,.55),(.20,-.47,.30),.05,'red',.02,n=5); k.done()
    k = K('t_bench'); [k.box((0,-.02+.13*i,.46), (1.7,.10,.035), 'wood', b=.008, scale=1) for i in range(4)]; [k.box((0,.46,.68+.14*i), (1.7,.03,.10), 'wood', b=.008, scale=1) for i in range(3)]; [[k.box((x,.18,.22), (.06,.52,.05), 'metal'), k.box((x,-.03,.23), (.06,.05,.46), 'metal'), k.box((x,.43,.50), (.06,.05,1.0), 'metal')] for x in (-.72,.72)]; k.done()
    k = K('t_board')
    for e in (-1,1):
        k.at(0,e*.18,0,0,1,-e*.17); k.box((0,0,.55), (.72,.04,1.1), 'wood', b=.01, scale=1); k.box((0,e*.024,.60), (.60,.01,.90), 'black'); k.box((0,e*.032,.93), (.50,.01,.11), 'yel'); [k.box((-.05*(i%2),e*.032,.76-.13*i), (.44-.12*(i%2),.01,.045), 'white') for i in range(4)]; k.box((0,e*.032,.27), (.34,.01,.09), 'red')
    k.at(); k.done()
    k = K('t_post'); k.box((0,0,.14), (.36,.36,.28), 'concrete', b=.04); k.tube((0,0,.2),(0,0,3.5),.06,'paintgreen',.045,n=8); [k.ring((0,0,z),.07,.022,'brass',axis='z',n=10,k=4) for z in (.5,1.4,3.3)]; [k.tube((0,0,3.3),(.42*cos(a),.42*sin(a),3.55),.022,'metal',n=5) for a in (0,2.1,4.2)]; [k.ball((.42*cos(a),.42*sin(a),3.70), .14, 'bY' if i != 1 else 'dead', 9) for i, a in enumerate((0,2.1,4.2))]; k.ball((0,0,4.0), .17, 'bY', 9); k.tube((0,0,3.4),(0,0,3.85),.025,'metal',n=5)
    k.face([(.05,0,2.9),(.05,0,2.2),(.62,0,2.35),(.62,0,2.9)], 'canvT', [(0,1),(0,.4),(.3,.5),(.3,1)]); k.done()
    k = K('t_mess'); r = np.random.default_rng(21)
    for i in range(46): x, y = r.normal(0,.7), r.normal(0,.7); a = r.uniform(0,pi); q = r.uniform(.03,.07); k.face([(x-q*cos(a),y-q*sin(a),.014),(x+q*sin(a)*.5,y-q*cos(a)*.5,.014),(x+q*cos(a),y+q*sin(a),.014),(x-q*sin(a)*.5,y+q*cos(a)*.5,.014)], ['cream','red','teal','yel','white','pink'][i%6])
    for x, y, a in ((.4,.2,.3),(-.6,-.3,2),(.1,-.7,4)): k.at(x,y,.05,a,1,pi/2); k.lathe([(0,0),(.04,0),(.055,.14),(.05,.14)],'cream',n=8); k.at()
    [k.ball((r.normal(-.2,.3),r.normal(.3,.3),.03), .035, 'cream', 4) for _ in range(18)]; k.done()
    # the club of one, the whip and the ball of the other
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
        a0, a1 = 2*pi*i/16, 2*pi*(i+1)/16; am = (a0+a1)/2; m = 'red' if i%2 else 'cream'; R_ = 3.0; k.face([(R_*cos(a0),R_*sin(a0),3.5),(R_*cos(a1),R_*sin(a1),3.5),(.15*cos(a1),.15*sin(a1),5.0),(.15*cos(a0),.15*sin(a0),5.0)], 'canvR', [(i/8,0),((i+1)/8,0),((i+1)/8,1),(i/8,1)]); k.face([(R_*cos(a0),R_*sin(a0),3.5),(R_*cos(a0),R_*sin(a0),3.15),(R_*1.01*cos(am),R_*1.01*sin(am),2.98),(R_*cos(a1),R_*sin(a1),3.15),(R_*cos(a1),R_*sin(a1),3.5)], 'teal' if i%2 else 'yel'); k.ball((R_*1.02*cos(am),R_*1.02*sin(am),3.45), .085, BUL[i%5], 6); k.ball((.68*cos(am),.68*sin(am),3.2), .05, 'bY', 5)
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
        a0, a1 = 2*pi*i/n_, 2*pi*(i+1)/n_; m = 'red' if i%2 else 'cream'; p = lambda a, R_, z: (R_*cos(a),R_*sin(a),z); k.face([p(a0,6,0),p(a1,6,0),p(a1,6,3.4),p(a0,6,3.4)], 'canvR', [(i/8,0),((i+1)/8,0),((i+1)/8,1),(i/8,1)]); k.face([p(a0,6.3,3.3),p(a1,6.3,3.3),p(a1,2.6,6.0),p(a0,2.6,6.0)], 'canvR', [(i/8,0),((i+1)/8,0),((i+1)/8,1),(i/8,1)]); k.face([p(a0,2.6,6.0),p(a1,2.6,6.0),p(a1,.1,9.4),p(a0,.1,9.4)], 'canvR', [(i/8,0),((i+1)/8,0),((i+1)/8,1),(i/8,1)]); k.ball(p(a0,6.35,3.3), .13, BUL[i%5], 5)
    k.tube((0,0,9.3),(0,0,11),.06,'white',n=5); k.face([(0,0,10.9),(1.3,.1,10.6),(0,0,10.2)], 'yel'); k.done()

def gear():
    k = K('n_whip'); k.tube((0,0,-.12),(0,0,.16),.026,'black',.020,n=8); [k.ring((0,0,z),.026,.006,'brass',axis='z',n=8,k=4) for z in (-.11,.02,.14)]; Q_ = [(.0,-.34*t**1.4*(1+.2*sin(t*5)),.16+1.75*t-.55*t*t) for t in np.linspace(0,1,15)]; [k.tube(a,b,.016-.0009*i,'brown',.0151-.0009*i,n=5,caps=False) for i, (a, b) in enumerate(zip(Q_, Q_[1:]))]; k.done()
    k = K('n_ball'); k.ball((0,0,0), .55, 'red', 18)
    for a in np.linspace(0,2*pi,6)[:-1]: S_ = [Matrix.Rotation(a,3,'Z') @ Vector((.556*sin(t)*cos(.0),.556*sin(t)*0,.556*cos(t))) for t in np.linspace(.15,pi-.15,14)]; [k.tube(tuple(p),tuple(q),.045,'cream',n=5,caps=False) for p, q in zip(S_, S_[1:])]
    [k.lathe([(0,e*.57),(.16,e*.545),(.20,e*.52)],'yel',n=14) for e in (-1,1)]; [k.tube((0,0,0),tuple(Vector(d).normalized()*.72),.10,'metal',.004,n=6) for d in ((1,.3,.2),(-1,.2,-.3),(.2,1,-.3),(-.3,-1,.3),(.5,-.5,.9),(-.5,.5,-.9),(.6,.6,.8),(-.7,-.5,-.8))]; k.done()
    k = K('n_bell'); k.lathe([(0,0),(.09,-.005),(.15,-.05),(.20,-.18),(.235,-.38),(.30,-.55),(.385,-.66),(.40,-.70),(.36,-.70),(.33,-.66),(.24,-.52),(.18,-.30),(.13,-.10),(0,-.07)],'bronze',n=24); [k.lathe([(R_-.004,z-.012),(R_+.012,z),(R_-.004,z+.012)],'bronzeL',n=24) for R_, z in ((.205,-.18),(.245,-.40),(.345,-.60))]; k.ring((0,0,.06),.07,.022,'bronze',axis='y',n=12,k=5); k.tube((0,0,-.1),(.03,0,-.66),.018,'iron',n=5); k.ball((.03,0,-.70), .065, 'iron', 8); [k.tube((.36*cos(a),.36*sin(a),-.62),(.30*cos(a+.12),.30*sin(a+.12),-.44),.006,'hole',n=3) for a in (1.1,)]; k.done()
    k = K('n_link'); k.ring((0,0,0),.055,.016,'iron',axis='x',n=10,k=5); k.done()

# ══ VÅR FRESSERS GRAVLUND ═══════════════════════════════════════════════════
def graveyard():
    r = np.random.default_rng(12); k = K('k_path'); X = 3.3
    k.face([(-X,-6,0),(X,-6,0),(X,6,0),(-X,6,0)], 'gravel', [(x/6.6+.5,y/6) for x,y in ((-X,-6),(X,-6),(X,6),(-X,6))])
    for s in (-1,1):
        a, b = sorted((s*3.3,s*20)); k.face([(a,-6,.02),(b,-6,.02),(b,6,.02),(a,6,.02)], 'grass', [(x/4,y/4) for x,y in ((a,-6),(b,-6),(b,6),(a,6))])
        for i in range(20): y = -5.7+.6*i; k.box((s*(X+.05+r.uniform(-.03,.03)),y,.05+r.uniform(-.02,.02)), (.20+r.uniform(-.03,.05),.52,.20), ['rock','stoneD','moss'][int(r.integers(0,3))], b=.03)
        for i in range(34): x, y = s*r.uniform(3.6,9), r.uniform(-6,6); h = r.uniform(.12,.34); a_ = r.uniform(0,pi); dx, dy = .05*cos(a_), .05*sin(a_); k.face([(x-dx,y-dy,.0),(x+dx,y+dy,.0),(x+r.uniform(-.06,.06),y,h)], 'moss' if i%3 else 'wreath')
    k.done()
    def slab(k, w, h, d, top, m, z=0): 
        P_ = [(-w/2,0),(w/2,0)]+([(w/2*cos(t), h-w/2+w/2*sin(t)) for t in np.linspace(0,pi,11)] if top == 'round' else [(w/2,h*.82),(0,h),(-w/2,h*.82)] if top == 'gable' else [(w/2,h*.80),(w*.25,h*.80),(w*.12,h),(-w*.12,h),(-w*.25,h*.80),(-w/2,h*.80)])
        P_ = [(x,z_+z) for x, z_ in P_]; k.face([(x,-d/2,q) for x, q in P_], m); k.face([(x,d/2,q) for x, q in P_][::-1], m); [k.face([(a[0],-d/2,a[1]),(a[0],d/2,a[1]),(b[0],d/2,b[1]),(b[0],-d/2,b[1])], 'moss' if a[1] > h*.75 and i%3 == 0 else m) for i, (a, b) in enumerate(zip(P_, P_[1:]+P_[:1]))]
    def mound(k, m='soilL'): k.lathe([(.55,0),(.50,.10),(.30,.20),(0,.24)], m, (0,-1.15,0), n=10)
    def lines(k, w, z0, n, d, m='stoneD'): [k.box((0,-d/2-.002,z0-.10*i), (w*(.9 if i%2 else .62),.008,.028), m) for i in range(n)]
    k = K('k_s1'); k.box((0,0,.08), (1.0,.42,.16), 'stoneD', b=.03); k.at(0,0,.14,0,1,.06); slab(k,.78,1.25,.17,'round','rock'); lines(k,.5,.78,4,.17); k.box((0,-.09,1.0),(.05,.02,.24),'stoneD'); k.box((0,-.09,1.04),(.16,.02,.05),'stoneD'); k.at(); k.done()
    k = K('k_s2'); k.box((0,0,.14), (.8,.6,.28), 'stoneD', b=.04); k.box((0,0,.95), (.18,.16,1.5), 'rock', b=.02); k.box((0,0,1.25), (.80,.15,.18), 'rock', b=.02); k.ring((0,0,1.25),.27,.045,'rock',axis='y',n=16,k=5); k.done()
    k = K('k_s3'); k.box((0,0,.12), (.95,.95,.24), 'stoneD', b=.03); k.box((0,0,.42), (.72,.72,.40), 'rock', b=.03); [k.face([(a*.26,b*.26,.6),(c*.26,d*.26,.6),(c*.17,d*.17,2.35),(a*.17,b*.17,2.35)], 'rock') for a,b,c,d in ((-1,-1,1,-1),(1,-1,1,1),(1,1,-1,1),(-1,1,-1,-1))]; [k.face([(a*.17,b*.17,2.35),(c*.17,d*.17,2.35),(0,0,2.62)], 'rock') for a,b,c,d in ((-1,-1,1,-1),(1,-1,1,1),(1,1,-1,1),(-1,1,-1,-1))]; k.box((0,-.365,.44),(.42,.01,.2),'stoneD'); k.done()
    k = K('k_s4'); k.at(0,0,-.05,.2,1,-.24,.17); slab(k,.86,1.0,.16,'shoulder','stoneD'); lines(k,.55,.62,3,.16,'rock'); k.at(.5,-.6,.07,.7,1,1.45,.1); slab(k,.5,.42,.15,'gable','stoneD'); k.at(); k.done()
    k = K('k_s5'); k.box((0,0,.16), (1.0,.9,.32), 'stoneD', b=.04); k.box((0,0,.52), (.74,.66,.42), 'rock', b=.03)       # the angel who covers her face
    k.lathe([(.32,.72),(.27,1.0),(.19,1.4),(.22,1.75),(.17,1.92),(.07,2.0)],'rock',n=11); k.ball((0,-.08,2.12), .135, 'rock', 10, 1.15); k.lathe([(.17,-.12),(.17,.04),(.08,.17),(0,.19)],'rock',(0,.0,2.12),n=9)
    for s in (-1,1):
        k.tube((s*.20,-.02,1.82),(s*.25,-.22,1.60),.065,'rock',n=6); k.tube((s*.25,-.22,1.60),(s*.06,-.22,2.10),.05,'rock',.04,n=6); W_ = [(s*.06,.16,1.78),(s*.34,.26,2.15),(s*.62,.34,2.62),(s*.74,.38,2.30),(s*.70,.36,1.75),(s*.52,.30,1.20),(s*.28,.22,.95),(s*.10,.17,1.25)]; k.face(W_, 'rock'); k.face([(x,y+.05,z) for x,y,z in W_][::-1], 'rock'); [k.tube((s*.12,.19,1.7-.1*i),(s*(.70-.09*i),.33-.02*i,2.1-.28*i),.025,'rock',.01,n=4) for i in range(4)]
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
    [k.box((x,0,.75), (.20,.20,1.5), 'stoneD', b=.02) for x in (-2,)]; k.box((-2,0,1.55), (.28,.28,.10), 'rock', b=.02); k.done()
    k = K('k_gate')
    for s in (-1,1):
        k.box((s*4.5,0,2.6), (1.15,1.15,5.2), 'rock', b=.06); [k.box((s*4.5+r.uniform(-.3,.3),-.585,z), (r.uniform(.3,.6),.03,.24), ['stoneD','rock','moss'][i%3]) for i, z in enumerate(np.arange(.4,5,.42))]; k.box((s*4.5,0,5.3), (1.45,1.45,.28), 'stoneD', b=.05); k.lathe([(.55,5.44),(.40,5.7),(.18,5.82),(.12,5.95)],'stoneD',(s*4.5,0,0),n=10); k.ball((s*4.5,-.05,6.22), .34, 'bone', 12, 1.1); [k.ball((s*4.5+e*.12,-.33,6.24), .085, 'glowR', 6) for e in (-1,1)]; k.box((s*4.5,-.30,5.95), (.24,.14,.10), 'bone', b=.02); k.face([(s*4.5-.03,-.41,6.1),(s*4.5+.03,-.41,6.1),(s*4.5,-.41,6.18)], 'hole')
        k.at(s*3.92,.2,0,-s*1.15); [k.tube((-s*(.15+.3*i),0,.1),(-s*(.15+.3*i),0,3.3+.12*i),.022,'iron',n=4) for i in range(9)]; [k.tube((-s*(.15+.3*i),0,3.3+.12*i),(-s*(.15+.3*i),0,3.55+.12*i),.045,'iron',.002,n=4) for i in range(9)]; [k.tube((0,0,z),(-s*2.65,0,z+(.9 if z > 2 else 0)),.035,'iron',n=5) for z in (.3,1.6,3.0)]; k.at()
    A_ = [(4.2*cos(t), 5.4+2.9*sin(t)) for t in np.linspace(0,pi,19)]; [[k.tube((a[0]*q,y,5.4+(a[1]-5.4)*q),(b[0]*q,y,5.4+(b[1]-5.4)*q),.055,'iron',n=5,caps=False) for q in (1,1.28)] for a, b in zip(A_, A_[1:]) for y in (0,)]; [k.tube((a[0],0,a[1]),(a[0]*1.28,0,5.4+(a[1]-5.4)*1.28),.028,'iron',n=4) for a in A_[1:-1]]; [k.tube((a[0]*1.28,0,5.4+(a[1]-5.4)*1.28),(a[0]*1.38,0,5.4+(a[1]-5.4)*1.40),.05,'iron',.002,n=4) for a in A_[1:-1:2]]; k.box((0,-.02,9.75), (.12,.08,1.3), 'iron'); k.box((0,-.02,9.95), (.62,.08,.12), 'iron'); k.done()
    k = K('k_tomb'); w, d, h = 4.4, 4.6, 3.4; k.box((0,d/2,.2), (w+.8,d+.8,.4), 'stoneD', b=.05); k.box((0,-.7,.1), (2.2,.7,.2), 'stoneD', b=.03); k.box((0,d/2+.4,h/2+.4), (w,d-.8,h), 'rock'); k.box((0,.76,1.6), (1.35,.10,2.5), 'hole'); k.box((.0,.74,3.02), (1.7,.14,.22), 'rock'); k.box((0,.80,.55), (1.0,.04,.10), 'glowG'); k.box((0,.80,1.5), (.05,.06,2.3), 'glowG'); k.at(-.62,.68,0,-.75); k.box((.32,0,1.6), (.64,.07,2.4), 'rust', b=.01); k.at()
    [k.lathe([(.24,.4),(.24,.55),(.18,.62),(.15,3.45),(.22,3.55),(.24,3.7)],'rock',(x,.15,0),n=9) for x in (-1.85,-1.05,1.05,1.85)]; k.box((0,d/2,3.92), (w+.6,d+.6,.40), 'stoneD', b=.04); q = [(-w/2-.4,4.12),(w/2+.4,4.12),(0,5.35)]; k.face([(x,-.35,z) for x,z in q], 'rock'); k.face([(x,d+.35,z) for x,z in q][::-1], 'rock'); [k.face([(a[0],-.35,a[1]),(a[0],d+.35,a[1]),(b[0],d+.35,b[1]),(b[0],-.35,b[1])], 'stoneD') for a, b in ((q[1],q[2]),(q[2],q[0]))]; k.ball((0,-.38,4.55), .2, 'bone', 8); k.box((0,-.2,5.65),(.12,.12,.9),'rock'); k.box((0,-.2,5.8),(.5,.12,.12),'rock'); [k.ball((r.uniform(-2.2,2.2),r.uniform(0,4),4.15), r.uniform(.15,.35), 'moss', 7, .5) for _ in range(9)]; k.done()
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
    paltex_(); gravel(); bpy.ops.wm.read_factory_settings(use_empty=True); funfair(); gear(); graveyard()
    print({o.name: sum(len(p.vertices)-2 for p in o.data.polygons) for o in bpy.data.objects})
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/night_raw.glb', export_format='GLB', export_image_format='WEBP', export_image_quality=84, export_yup=True)
