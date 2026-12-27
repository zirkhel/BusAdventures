"""The two places only the night bus finds: the funfair (t_) and the graveyard (k_). Run after world.py, which leaves the textures behind.
FLOCK_WORK=… python3 nightshift.py, then pack.cjs. Materials that world.glb already has go out by name only and are swapped in main.js."""
import os, sys, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import world; from world import *
SHARED = ['brick','paintred','paintblue','paintgreen','cladred','cladyellow','cladwhite','corrugated','windows','rubber','wood','grass','asphalt','concrete','roof','metal','plaster','paving']
FLAT = dict(red=('#b01d27',.30,0,0), cream=('#ecdfc0',.7,0,0), teal=('#1c7d79',.30,0,0), yel=('#f0b22c',.5,0,0), pink=('#ee6f9c',.5,0,0), blue=('#2c56a8',.5,0,0), white=('#ebe7dc',.6,0,0), black=('#0d0c10',.6,0,0), orange=('#e8651c',.7,0,0), brass=('#d9a441',.3,.85,0), brown=('#4a2f1c',.8,0,0), dark=('#17120f',.9,0,0), skin=('#e9e2d6',.55,0,0),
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
def art():
    """Everything that was printed or painted by hand: 4 x 4 cells. Screens, signs, posters, mirrors, scrollwork."""
    S_ = 256; r = np.random.default_rng(9); C_ = Image.new('RGB',(1024,1024),(40,36,34)); E_ = Image.new('RGB',(1024,1024)); O_ = Image.new('RGB',(1024,1024),(255,200,0)); F = lambda n_: ImageFont.truetype(FONT, n_)
    def cell(i): im = Image.new('RGB',(S_,S_)); return im, ImageDraw.Draw(im)
    def put(i, im, e=None, o=(200,0)): xy = (i%4*S_, i//4*S_); C_.paste(im, xy); E_.paste(e if e else Image.new('RGB',(S_,S_)), xy); O_.paste((255,)+o, (xy[0],xy[1],xy[0]+S_,xy[1]+S_))
    def fit(d, t, y, col, w=224, top=60, x=128, font=None):
        n_ = top
        while d.textlength(t, font=F(n_)) > w and n_ > 8: n_ -= 1
        d.text((x,y), t, font=F(n_), fill=col, anchor='mm', stroke_width=0)
    def grime(im, k=1.0, seed=0):
        a_ = np.asarray(im).astype(float)/255; q = np.clip(per(3,500+seed,5)[:S_,:S_]*1.6+.25,0,1)[...,None]*k; e_ = np.random.default_rng(seed).random((S_,S_,1))*.10; a_ = a_*(1-.42*q)+np.array([.20,.15,.10])*.30*q-e_*.5; return Image.fromarray((np.clip(a_,0,1)*255).astype(np.uint8))
    # 0-3 screens
    for i in range(4):
        im, d = cell(i); 
        if i == 0:
            d.rectangle((0,0,256,256),fill=(6,8,26)); [d.point((int(r.integers(0,256)),int(r.integers(0,256))),fill=(180,200,255)) for _ in range(160)]
            for y in range(4):
                for x in range(7): X_, Y_ = 24+x*30, 44+y*28; c = [(90,240,130),(250,90,160),(90,200,255),(255,200,70)][y]; [d.rectangle((X_+px*3,Y_+py*3,X_+px*3+2,Y_+py*3+2),fill=c) for py, row in enumerate(('0110110','1111111','1011101','1111111','0100010','1000001')) for px, v in enumerate(row) if v == '1']
            d.polygon([(128,206),(112,232),(144,232)],fill=(240,240,255)); d.line((128,200,128,150),fill=(255,240,120),width=3); fit(d,'SCORE 004120',18,(255,230,120),200,20)
        elif i == 1:
            [d.line((0,y,256,y),fill=(int(40+y*.9),int(20+y*.3),int(90+y*.35))) for y in range(130)]; d.ellipse((98,60,158,120),fill=(255,170,60)); d.rectangle((0,128,256,256),fill=(26,90,52)); d.polygon([(116,128),(140,128),(256,256),(0,256)],fill=(52,50,58)); [d.polygon([(126-k*.5,130+k*8),(130+k*.5,130+k*8),(131+k*.9,134+k*8),(125-k*.9,134+k*8)],fill=(250,240,220)) for k in range(0,16,3)]; d.rounded_rectangle((104,196,152,230),8,fill=(220,40,48)); d.rectangle((112,186,144,202),fill=(30,30,40)); fit(d,'NO BRAKES',28,(255,250,220),210,34)
        elif i == 2:
            d.rectangle((0,0,256,256),fill=(20,6,8)); fit(d,'GAME',96,(255,60,50),200,70); fit(d,'OVER',162,(255,60,50),200,70); fit(d,'INSERT BRAIN',222,(255,220,120),200,24)
        else:
            d.rectangle((0,0,256,256),fill=(8,20,14)); [d.rectangle((x,y,x+10,y+10),fill=(90,240,120)) for x, y in ((60,60),(72,60),(84,60),(96,60),(96,72),(96,84),(96,96),(108,96),(120,96),(132,96),(132,108),(132,120),(120,120))]; d.rectangle((180,160,190,170),fill=(255,90,80)); d.rectangle((12,30,244,244),outline=(60,160,90),width=3); fit(d,'HIGH 666',16,(150,255,170),160,18)
        [d.line((0,y,256,y),fill=(0,0,0)) for y in range(0,256,4)]; v_ = np.asarray(im).astype(float); yy_, xx_ = np.mgrid[-1:1:256j,-1:1:256j]; v_ *= np.clip(1.15-(xx_**2+yy_**2)*.42,0,1)[...,None]; im = Image.fromarray(v_.clip(0,255).astype(np.uint8)); put(i, im, im, (30,0))
    # 4: four marquees, 5-7: cabinet sides
    im, d = cell(4); [d.rectangle((0,64*k,256,64*k+64),fill=c) or fit(d,t,64*k+32,f_,236,46) for k, (t,c,f_) in enumerate((('BRAIN RAID',(20,30,90),(255,210,70)),('NO BRAKES',(120,16,24),(255,240,220)),('SKULL PIT',(26,12,34),(255,110,190)),('WORM 2',(10,60,36),(170,255,150))))]; put(4, im, im, (60,0))
    for i, (a_, b_, c_) in enumerate((((26,40,120),(250,190,50),(230,50,60)),((130,20,30),(250,240,220),(240,170,40)),((16,80,74),(240,120,180),(250,230,190)))): im, d = cell(5+i); d.rectangle((0,0,256,256),fill=a_); [d.polygon([(0,40+k*22+i*6),(150,10+k*22),(256,90+k*22),(256,104+k*22),(150,24+k*22),(0,54+k*22+i*6)],fill=b_ if k%2 else c_) for k in range(5)]; d.polygon([(128,120),(150,170),(204,176),(162,208),(176,250),(128,226),(80,250),(94,208),(52,176),(106,170)],fill=b_); put(5+i, grime(im,1.0,i), None, (90,0))
    # 8-11 posters
    P_ = []
    im, d = cell(8); d.rectangle((0,0,256,256),fill=(214,200,164)); d.rectangle((10,10,246,246),outline=(150,24,30),width=6); fit(d,'STENGT',62,(150,24,30),210,60); fit(d,'PÅ GRUNN AV',112,(40,34,30),190,24); fit(d,'PUBLIKUM',156,(40,34,30),210,52); fit(d,'Billetten refunderes ikke',216,(70,60,50),200,18); P_.append(im)
    im, d = cell(9); d.rectangle((0,0,256,256),fill=(222,214,190)); fit(d,'SAVNET',36,(24,22,20),200,46); d.rectangle((68,64,188,184),fill=(120,112,100)); d.ellipse((102,82,154,142),fill=(196,186,166)); d.pieslice((80,132,176,232),180,360,fill=(70,64,60)); d.rectangle((68,184,188,200),fill=(222,214,190)); [d.ellipse((x,104,x+9,113),fill=(20,18,16)) for x in (113,135)]; fit(d,'Sist sett i køen',212,(40,36,32),190,20); fit(d,'til spøkelsestoget',234,(40,36,32),190,18); P_.append(im)
    im, d = cell(10); d.rectangle((0,0,256,256),fill=(26,30,60)); [d.polygon([(128,140),(128+400*cos(a),140+400*sin(a)),(128+400*cos(a+.13),140+400*sin(a+.13))],fill=(196,44,52)) for a in np.linspace(0,2*pi,25)[:-1]]; d.ellipse((58,70,198,210),fill=(240,196,70)); d.ellipse((92,104,110,130),fill=(20,16,14)); d.ellipse((146,104,164,130),fill=(20,16,14)); d.chord((86,120,170,192),10,170,fill=(150,20,28)); d.rectangle((0,0,256,44),fill=(240,226,190)); fit(d,'I KVELD',22,(150,24,30),200,34); d.rectangle((0,216,256,256),fill=(240,226,190)); fit(d,'OG ALLTID',236,(26,30,60),200,30); P_.append(im)
    im, d = cell(11); d.rectangle((0,0,256,256),fill=(236,190,64)); d.rectangle((0,0,256,60),fill=(150,24,30)); fit(d,'3 KAST',30,(250,236,200),220,44); [fit(d,t,y,(40,24,16),226,n_) for t, y, n_ in (('Voksen   50',92,28),('Barn     30',126,28),('Uten hode  gratis',160,26))]; d.line((20,184,236,184),fill=(40,24,16),width=3); fit(d,'IKKE MAT DIREKTØREN',214,(150,24,30),226,22); P_.append(im)
    [put(8+i, grime(im,1.25,20+i), None, (215,0)) for i, im in enumerate(P_)]
    # 12-13 mirrors that show somebody else, 14 scrollwork, 15 popcorn
    for i in (0,1):
        a_ = np.zeros((256,256,3)); Y_, X_ = np.mgrid[0:256,0:256]/256.; bend = X_+.07*np.sin(Y_*9+i*2)+.03*np.sin(Y_*23); a_[:] = np.array([.10,.09,.16]); a_ += np.array([.42,.16,.34])*np.exp(-((Y_-.30)/.22)**2)[...,None]; [a_.__iadd__(np.array(c)*np.exp(-(((bend-x)/.022)**2+((Y_-y)/.030)**2))[...,None]) for x, y, c in [(r.random(),r.uniform(.05,.45),[(1,.6,.3),(.4,.8,1),(1,.4,.7),(.5,1,.6)][q%4]) for q in range(16)]]
        w_ = .085+.05*np.sin(Y_*8+1+i); cx_ = .5+.06*np.sin(Y_*6+i); hd = np.hypot((bend-cx_)/.10,(Y_-.36)/.11) < 1; bd = (np.abs(bend-cx_) < w_*(1+Y_*.8))&(Y_ > .46); a_[hd|bd] *= .16; [a_.__setitem__(np.hypot((bend-cx_-x)/.018,(Y_-.35)/.013) < 1, np.array([1.,.85,.4])) for x in (-.040,.045)]; a_[(np.abs(bend-cx_) < .055)&(np.abs(Y_-.405-.9*(bend-cx_)**2*-6) < .008)] = (.9,.8,.7); im = Image.fromarray((a_.clip(0,1)*255).astype(np.uint8)); d = ImageDraw.Draw(im)
        c0 = (150,96) if i else (80,170); [d.line((c0[0],c0[1],c0[0]+q*cos(t),c0[1]+q*sin(t)),fill=(214,222,236),width=1) for t, q in [(r.uniform(0,2*pi),r.uniform(40,190)) for _ in range(12)]]; [d.line([(c0[0]+q*cos(t),c0[1]+q*sin(t)) for t in np.linspace(0,2*pi,9)],fill=(170,180,200),width=1) for q in (16,38)]; e_ = Image.fromarray((np.asarray(im)*.35).astype(np.uint8)); put(12+i, im, e_, (22,40))
    im, d = cell(14); d.rectangle((0,0,256,256),fill=(150,24,32)); d.rectangle((0,0,256,14),fill=(206,158,58)); d.rectangle((0,242,256,256),fill=(206,158,58))
    for x in (0,128):
        d.ellipse((x+30,44,x+98,212),fill=(24,108,104),outline=(206,158,58),width=6); [d.arc((x+40+k*6,70+k*14,x+88-k*6,120+k*14),200-k*30,520-k*60,fill=(232,196,96),width=5) for k in range(4)]; d.ellipse((x+54,116,x+74,140),fill=(232,196,96)); [d.arc((x-22,40+k*96,x+26,92+k*96),0,300,fill=(206,158,58),width=5) for k in (0,1)]
    put(14, grime(im,.9,31), None, (110,60)); im, d = cell(15); [d.rectangle((k*32,0,k*32+16,256),fill=(178,30,38)) for k in range(8)]; [d.rectangle((k*32+16,0,k*32+32,256),fill=(230,216,184)) for k in range(8)]; d.ellipse((14,70,242,186),fill=(230,216,184),outline=(178,30,38),width=7); fit(d,'POPKORN',118,(178,30,38),190,50); fit(d,'DAGSFERSKT, 1987',154,(60,40,30),170,17); put(15, grime(im,1.0,33), None, (190,0))
    C_.save(f'{OUT}/fairart_col.jpg',quality=92,subsampling=0); E_.save(f'{OUT}/fairart_emi.jpg',quality=90); O_.resize((256,256),Image.NEAREST).save(f'{OUT}/fairart_orm.jpg',quality=95,subsampling=0); Image.new('RGB',(8,8),(128,128,255)).save(f'{OUT}/fairart_nrm.jpg')
UVC = lambda i, x0=0., x1=1., y0=0., y1=1.: [(((i%4)+a)/4, 1-((i//4)+1-b)/4) for a, b in ((x0,y0),(x1,y0),(x1,y1),(x0,y1))]         # a cell, or a part of one, as the corners of a quad: low left, low right, high right, high left
import pickle
PIECE = {}
def piece(n_, tex=None, tris=None):
    """A sculpted thing from fair.py, whole or with fewer triangles, ready to be placed."""
    key = (n_, tex, tris)
    if key not in PIECE:
        d = pickle.load(open(f'{OUT}/fair_{n_}.pkl','rb')); me = bpy.data.meshes.new('q'); me.from_pydata(d['v'],[],d['f']); u = me.uv_layers.new(name='UVMap').data; i = 0
        for q in d['uv']:
            for c in q: u[i].uv = c; i += 1
        for f in me.polygons: f.use_smooth = True
        t = tex or 'f_'+n_
        if t not in bpy.data.materials: material(t, f'{OUT}/{t}', d['em'], 4.0)
        me.materials.append(bpy.data.materials[t])
        if tris:
            o = bpy.data.objects.new('q', me); bpy.context.collection.objects.link(o); activate(o); m = o.modifiers.new('d','DECIMATE'); m.ratio = tris/len(me.polygons); m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d'); me = o.data; bpy.data.objects.remove(o)
        PIECE[key] = me
    return PIECE[key]
def with_(ob, L):
    """Puts sculpted pieces into a finished prop: [(mesh, matrix), …]."""
    os_ = []
    for me, M in L: o = bpy.data.objects.new('part', me.copy()); o.data.transform(M); bpy.context.collection.objects.link(o); os_.append(o)
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in os_+[ob]]; bpy.context.view_layer.objects.active = ob; bpy.ops.object.join(); return ob
def alone(name, me, M=Matrix()): o = bpy.data.objects.new(name, me.copy()); o.data.transform(M); bpy.context.collection.objects.link(o); return o
def T_(x=0,y=0,z=0,rz=0,s=1,rx=0,ry=0): return Matrix.Translation((x,y,z)) @ Matrix.Rotation(rz,4,'Z') @ Matrix.Rotation(ry,4,'Y') @ Matrix.Rotation(rx,4,'X') @ Matrix.Scale(s,4)
M0 = world.MAT
def MAT(n_):
    if n_ in bpy.data.materials: return bpy.data.materials[n_]
    if n_ in SHARED: m = bpy.data.materials.new(n_); m.use_nodes = True; return m
    return material(n_, f'{OUT}/{n_}', n_ in ('npal','fairart'), 6.0 if n_ == 'npal' else 3.0)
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
    def pic(k, i, a, b, c, d, part=(0,1,0,1)): k.face([a,b,c,d], 'fairart', UVC(i,*part))                                   # a picture on a quad, corners from low left
    def poster(k, i, x, y, z, w, h, tilt=0):
        co, si = cos(tilt), sin(tilt); q = lambda u,v: (x+u*co-v*si, y, z+u*si+v*co); k.pic(i, q(-w/2,-h/2), q(w/2,-h/2), q(w/2,h/2), q(-w/2,h/2)); [k.ball((q(u,v)[0],y-.008,q(u,v)[2]), .012, 'brass', 4) for u, v in ((-w*.46,h*.46),(w*.46,h*.46))]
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
        k = K(name); w = 4.3; r = np.random.default_rng(len(name)+ord(name[-1])); TED = []
        [k.box((-w/2+w*(i+.5)/9,-.02,.52), (w/9-.03,.06,.98), paint if i%3 else 'wood', b=.008, scale=1.2) for i in range(9)]; k.box((0,.02,.10), (w+.06,.10,.14), 'wood', scale=1); k.box((0,-.10,1.05), (w+.24,.62,.07), 'wood', b=.012, scale=1); k.box((0,-.40,.99), (w+.24,.03,.10), 'brass', b=.006)
        k.box((0,1.62,1.65), (w,.07,3.3), 'wood', scale=1.6); [k.box((s*w/2,.82,1.65), (.07,1.6,3.3), paint, scale=1.6) for s in (-1,1)]; [k.box((s*w/2,.0,1.65), (.13,.13,3.3), 'wood', b=.015, scale=1) for s in (-1,1)]; k.box((0,.0,3.28), (w+.1,.14,.16), 'wood', b=.015, scale=1)
        cloth_(k, w+.7, -1.05, 1.75, 2.62, 3.62, cloth); [k.tube((s*(w/2+.18),-.98,0),(s*(w/2+.18),-.98,2.62),.035,'metal',n=6) for s in (-1,1)]; [k.box((s*(w/2+.18),-.98,.05), (.26,.26,.10), 'concrete', b=.02) for s in (-1,1)]
        k.box((0,.30,4.02), (w*.80,.10,.98), 'metal', b=.02); k.box((0,.24,4.02), (w*.76,.02,.90), 'black'); [k.ball((-w*.385+w*.77*i/11,.19,z), .042, BUL[(i+(z > 4))%5] if (i*5+int(z*3))%7 else 'dead', 6) for i in range(12) for z in (3.56,4.48)]; [k.tube((s*w*.30,.34,3.5),(s*w*.36,.95,3.42),.02,'metal',n=4) for s in (-1,1)]
        k.tube((-w/2+.1,.2,2.95),(w/2-.1,.2,2.95),.018,'metal',n=5); [k.tube((x,.2,2.95),(x,.2,2.80),.008,'white',n=3,caps=False) for x in np.linspace(-1.7,1.7,7)]
        for zi, z in enumerate((1.35,2.05)):
            k.box((0,1.36,z-.03), (w-.16,.42,.045), 'wood', scale=1); [k.box((x,1.45,z-.14), (.04,.22,.18), 'metal') for x in (-1.6,0,1.6)]
            if kind == 'bears': [TED.append((piece('bear', None if r.random() < .5 else 'f_bear2', 260), T_(-w/2+.42+i*(w-.84)/6+r.uniform(-.04,.04), 1.33, z-.01, r.uniform(-.4,.4), r.uniform(.46,.58)))) for i in range(7) if r.random() < .8]
            elif kind == 'cans':
                for i in range(4):
                    x = -1.55+i*1.03; n_ = 3 if (i+zi)%3 else 2
                    for row_ in range(n_):
                        for q in range(n_-row_): k.lathe([(0,0),(.075,0),(.078,.01),(.078,.19),(.075,.20),(0,.20)], ['red','cream','blue','teal'][(q+row_+i)%4], (x+(q-(n_-row_-1)/2)*.165,1.36,z+row_*.205), n=9)
            else: [k.lathe([(0,0),(.06,0),(.09,.20),(.095,.21),(0,.21)], 'cream' if i%2 else 'red', (-1.7+i*.26,1.34,z), n=8) for i in range(14) if r.random() < .8]
        if kind == 'bears': [TED.append((piece('bear', c, 420), T_(x,.16,2.24,.2,.62))) for x, c in ((-1.65,None),(-.57,'f_bear2'),(1.13,None))]; TED.append((piece('bear','f_bear2',700), T_(.35,-.12,1.08,-.25,.70))); [k.lathe([(.05,0),(.085,.0),(.085,.02),(.05,.02)],'brass',(x,-.18,1.10),n=12) for x in (-1.3,-1.1,-1.2,.9)]
        elif kind == 'cans': [k.ball((x,-.16+.05*i,1.15), .07, 'rock' if 0 else 'bone', 7) for i, x in enumerate((-1.4,-1.22,-1.31,1.2))]; k.box((.1,-.14,1.15), (.5,.3,.12), 'wood', b=.01, scale=1)
        else:
            k.box((-1.1,.1,1.36), (.9,.55,.58), 'metal', b=.03); k.lathe([(.36,1.62),(.40,1.68),(.40,1.80),(.36,1.80),(.34,1.68),(0,1.68)],'metal',(-1.1,.05,0),n=16); k.ball((-1.1,.05,1.78), .30, 'pink', 10, .55); k.box((.9,-.1,1.20), (.8,.4,.24), 'metal', b=.02); [k.tube((.62+.14*i,-.24,1.36),(.62+.14*i,.06,1.36),.035,'skinp' if 0 else 'red',n=6) for i in range(5)]; [k.tube((x,-.3,1.09),(x,-.3,1.34),.035,c,.02,n=7) for x, c in ((1.5,'red'),(1.62,'yel'))]
        crate(k, -1.5, -.75, .6, .40, .3); crate(k, -1.45, -.70, .5, .34, -.2, .42) if kind != 'cans' else None; k.lathe([(.0,0),(.20,0),(.24,.55),(.25,.56),(.21,.05)],'metal',(1.72,-.70,0),n=12)
        for i in range(10): x, y = r.uniform(-2,2), r.uniform(-1.5,-.5); k.face([(x,y,.012),(x+.09,y+.02,.012),(x+.10,y+.13,.012),(x+.01,y+.11,.012)], ['cream','red','white'][i%3])
        [k.face([(e*(w/2+.045),y0,z0),(e*(w/2+.045),y1,z0),(e*(w/2+.045),y1,z1),(e*(w/2+.045),y0,z1)], 'fairart', UVC(i_)) for e, i_, y0, y1, z0, z1 in ((1,11,.20,.95,1.35,2.25),(1,9,1.02,1.52,1.55,2.15),(-1,10,.95,.20,1.35,2.25),(-1,8,1.55,1.05,1.7,2.3))]; k.poster(11, w/2-.38, -.065, .56, .52, .66, -.03); with_(k.done(), TED) if TED else k.done()
    stall('t_stallA','canvR','paintred','bears'); stall('t_stallB','canvT','paintblue','cans'); stall('t_stallC','canvR','cladwhite','food')
    def win(k, x, z, w, h, cell, y=-.03):
        u, v = (cell%4)/4, 1-(cell//4+1)/4; k.face([(x-w/2,y,z),(x+w/2,y,z),(x+w/2,y,z+h),(x-w/2,y,z+h)], 'windows', [(u,v),(u+.25,v),(u+.25,v+.25),(u,v+.25)]); k.box((x,y-.04,z-.06), (w+.2,.16,.09), 'concrete', b=.01)
    def bulbs_(k, P, m=None, r_=.055): [k.ball(p, r_, m or (BUL[i%5] if (i*11)%7 else 'dead'), 6) for i, p in enumerate(P)]
    # the ghost train: a skull for a front, two doors, and a car that never got out
    k = K('t_ghost'); w = 8.6; k.box((0,2.2,2.6), (w,4.2,5.2), 'corrugated', scale=2.2); [k.box((-w/2+w*(i+.5)/16,-.03,1.45), (w/16-.03,.07,2.9), 'wood', b=.008, scale=1.4) for i in range(16) if i not in (3,4,11,12)]; k.box((0,-.10,2.96), (w+.2,.26,.20), 'metal', b=.03); k.box((0,-.02,4.3), (w,.10,2.5), 'paintgreen', scale=2); k.box((0,-.06,5.55), (w+.1,.20,.16), 'metal', b=.02)
    for s in (-1,1): x = s*2.15; k.box((x,.20,1.25), (1.05,.10,2.5), 'black'); [k.box((x+e*.30,.02 if e*s > 0 else -.22,1.22), (.52,.06,2.4), 'paintred', b=.01, scale=1.4) for e in (-1,1)]; [k.box((x+e*.56,-.10,1.35), (.14,.18,2.8), 'metal', b=.02) for e in (-1,1)]; bulbs_(k, [(x+.62*cos(a),-.24,2.62+.22*sin(a)) for a in np.linspace(0,pi,7)], 'bR')
    [(k.tube((-e*2.9,-.16,3.45),(e*2.9,-.16,5.15),.115,'bone',n=8), [k.ball((g*e*2.95,-.16,(5.15 if g > 0 else 3.45)+h*.13), .165, 'bone', 8) for g in (-1,1) for h in (-1,1)]) for e in (-1,1)]; bulbs_(k, [(-4.1+8.2*i/20,-.20,5.66) for i in range(21)])
    for x in (-2.15-.28,-2.15+.28): k.box((x,-1.2,.05), (.06,2.6,.07), 'metal')
    k.box((3.35,-.10,1.80), (1.12,.05,1.32), 'metal', b=.01); k.poster(9, 3.35, -.135, 1.80, 1.0, 1.2); k.poster(8, -3.55, -.085, 1.7, .8, .9, .06); k.poster(10, .0, -.085, 1.55, 1.1, 1.3, -.02); with_(k.done(), [(piece('skull'), T_(0,-.42,4.42,0,1.42)), (piece('wagon',None,2200), T_(-2.12,-1.35,.05,.16,.80))])
    # the arcade: brick, a shutter that stuck half way, and the machines are still on
    k = K('t_arcade'); w = 8.8; k.box((0,2.4,3.3), (w,4.6,6.6), 'brick', scale=2, skip='f'); [k.face([(x0,0,z0),(x1,0,z0),(x1,0,z1),(x0,0,z1)], 'brick', [(x/2,z/2) for x,z in ((x0,z0),(x1,z0),(x1,z1),(x0,z1))]) for x0,x1,z0,z1 in ((-4.4,-3.3,0,2.9),(3.3,4.4,0,2.9),(-4.4,4.4,2.9,6.6),(-.25,.25,0,2.9))]; k.box((0,-.08,6.62), (w+.3,.35,.24), 'concrete', b=.03); k.box((0,-.10,3.05), (w,.30,.26), 'metal', b=.03)
    for sx, sh in ((-1.78,1.15),(1.78,.35)):
        k.box((sx,1.35,1.45), (3.05,.06,2.9), 'black'); k.box((sx,.04,2.9-sh/2), (3.0,.05,sh), 'corrugated', scale=.8); k.box((sx,-.01,2.9-sh), (3.0,.09,.08), 'metal', b=.01)
        for i in range(4):
            x = sx-1.1+.74*i; g = (i*3+(sx > 0)*1)%4; P_ = [(1.24,0),(1.24,1.80),(.62,1.80),(.56,1.60),(.80,1.52),(.86,1.06),(.50,.93),(.50,.82),(.58,.76),(.58,0)]
            for e in (-1,1): k.face([(x+e*.29,y,z) for y, z in P_][::e], 'fairart', [(((5+g%3)%4+(1.24-y)/.80)/4, 1-((5+g%3)//4+1-z/1.82)/4) for y, z in P_][::e]); [k.tube((x+e*.29,a[0],a[1]),(x+e*.29,b[0],b[1]),.013,'black',n=4,caps=False) for a, b in zip(P_[1:],P_[2:])]
            Q4 = lambda a, b, m, uv=None: k.face([(x-.29,a[0],a[1]),(x+.29,a[0],a[1]),(x+.29,b[0],b[1]),(x-.29,b[0],b[1])], m, uv); Q4(P_[3],P_[2],'fairart',UVC(4,0,1,.75-.25*g+.01,1-.25*g-.01)); Q4(P_[4],P_[3],'black'); Q4(P_[5],P_[4],'black'); k.face([(x-.235,.842,1.10),(x+.235,.842,1.10),(x+.235,.796,1.485),(x-.235,.796,1.485)], 'fairart', UVC(g)); Q4(P_[6],P_[5],'black'); Q4(P_[7],P_[6],'metal'); Q4(P_[8],P_[7],'black'); Q4(P_[9],P_[8],'metal')
            k.tube((x-.13,.66,.985),(x-.13,.63,1.07),.010,'metal',n=5); k.ball((x-.13,.625,1.085), .024, 'red', 7); [k.lathe([(0,.012),(.018,.010),(.020,0)], ['red','yel','blue','white'][q], (x+.02+.06*(q%3),.63+.05*(q//3),.985+.018*(q//3)), n=7) for q in range(4)]; k.box((x,.565,.42), (.34,.03,.42), 'metal', b=.01); [k.box((x+e*.07,.545,.50), (.05,.02,.07), 'bR' if (i+g)%3 else 'dead') for e in (-1,1)]; k.box((x,.55,.27), (.20,.02,.10), 'black')
    [win(k, x, 4.0, 1.15, 1.45, c, -.03) for x, c in ((-3.3,6),(-1.65,2),(0,11),(1.65,5),(3.3,13))]; k.tube((4.2,-.14,0),(4.2,-.14,6.5),.07,'metal',n=7); [k.box((x,-.55,3.25), (.08,1.0,.08), 'metal') for x in (-4,4)]; k.box((0,-.62,3.42), (w-.3,1.15,.10), 'metal', b=.02); k.box((0,-1.20,3.34), (w-.3,.10,.42), 'paintred', b=.02, scale=1.5); bulbs_(k, [(-4+8*i/22,-1.28,z) for i in range(23) for z in (3.20,3.48)]); [k.box((-3.4+1.7*i,-.62,3.35), (.9,.35,.03), 'bY') for i in range(5)]
    k.poster(10, -3.85, -.03, 1.55, .80, 1.0, .02); k.poster(9, 3.72, -.03, 1.65, .62, .74, -.05); k.poster(8, 4.02, -.035, 1.02, .55, .62, .07); k.poster(11, 0, -.03, 1.75, .44, .56, .03); k.lathe([(0,0),(.26,0),(.30,.85),(.31,.88),(0,.92)],'metal',(0,-.5,0),n=12); k.done()
    # the hall of mirrors
    k = K('t_mirror'); w = 8.4; k.box((0,2.2,2.5), (w,4.2,5.0), 'cladred', scale=2); k.box((0,-.10,.18), (w+.3,1.1,.36), 'wood', b=.02, scale=1.2); k.box((0,-.62,.09), (2.4,.5,.18), 'wood', b=.02, scale=1.2)
    for i in range(6):
        x = -3.5+1.4*i
        if i in (2,3): continue
        k.box((x,-.05,1.75), (1.10,.06,2.6), 'brass', b=.03); k.pic(12+i%2, (x-.46,-.095,.55), (x+.46,-.095,.55), (x+.46,-.095,2.95), (x-.46,-.095,2.95)); [k.ball((x+e*.50,-.10,z), .028, 'bY' if (i+int(z*3))%5 else 'dead', 5) for e in (-1,1) for z in np.arange(.6,3.0,.30)]
    k.box((0,.02,1.65), (1.5,.10,2.6), 'black'); [k.lathe([(.17,.36),(.17,.50),(.12,.58),(.12,3.10),(.18,3.2),(.18,3.32)],'cladwhite',(x,-.42,0),n=10) for x in (-1.15,1.15,-4.0,4.0)]; [[k.ring((x,-.42,z),.125,.022,'red',axis='z',n=10,k=4) for z in np.arange(.8,3.0,.36)] for x in (-1.15,1.15,-4.0,4.0)]
    for x0, x1, zt in ((-4.2,-1.15,4.3),(-1.15,1.15,5.5),(1.15,4.2,4.3)):
        xm = (x0+x1)/2; A_ = [(xm+(x1-x0)/2*cos(t), 3.32+(zt-3.32)*sin(t)) for t in np.linspace(0,pi,13)]; [k.face([(a[0],-.40,3.30),(b[0],-.40,3.30),(b[0],-.40,b[1]),(a[0],-.40,a[1])][::-1], 'cladyellow', [(a[0]/2,1.65),(b[0]/2,1.65),(b[0]/2,b[1]/2),(a[0]/2,a[1]/2)][::-1]) for a, b in zip(A_, A_[1:])]; bulbs_(k, [(a[0],-.46,a[1]) for a in A_])
    k.poster(10, 0, -.47, 4.35, 1.35, 1.35); k.box((0,-.08,5.05), (w+.2,.3,.18), 'metal', b=.03); k.poster(8, 0, -.045, 1.95, .8, .8, -.06); k.done()
    # chair-o-plane: some of the seats are not empty
    SK = []; k = K('t_swing'); k.lathe([(0,0),(2.2,0),(2.2,.22),(.9,.34),(.9,.40),(0,.40)],'wood',n=18,vs=.5); k.lathe([(.60,.38),(.44,.9),(.38,5.2),(.58,5.6),(0,5.6)],'cladyellow',n=14,vs=.5); [k.pic(12+i%2, *[(R_*cos(a),R_*sin(a),z) for a, R_, z in ((a0,.60,.75),(a0+pi/4,.60,.75),(a0+pi/4,.60,2.3),(a0,.60,2.3))]) or k.pic(14, *[(.61*cos(a),.61*sin(a),z) for a, z in ((a0,2.32),(a0+pi/4,2.32),(a0+pi/4,2.95),(a0,2.95))], (i%2*.5,i%2*.5+.5,0,1)) for i, a0 in enumerate(np.linspace(0,2*pi,9)[:-1])]; [k.lathe([(.60-.05*z,.7+z),(.62-.05*z,.76+z),(.60-.05*z,.82+z)],'brass',n=14) for z in (0,1.4,2.8)]; [k.face([(3.0*cos(a0),3.0*sin(a0),5.2),(3.0*cos(a1),3.0*sin(a1),5.2),(.3*cos(a1),.3*sin(a1),6.5),(.3*cos(a0),.3*sin(a0),6.5)], 'canvR', [(i/8,0),((i+1)/8,0),((i+1)/8,1),(i/8,1)]) for i, (a0, a1) in enumerate(zip(np.linspace(0,2*pi,17), np.linspace(0,2*pi,17)[1:]))]; k.lathe([(3.02,4.95),(3.05,5.22)],'paintred',n=16); bulbs_(k, [(3.1*cos(a),3.1*sin(a),5.08) for a in np.linspace(0,2*pi,25)[:-1]]); k.ball((0,0,6.6), .24, 'brass', 8)
    r = np.random.default_rng(6)
    for i in range(12):
        a = 2*pi*i/12; dx, dy = r.uniform(-.25,.25), r.uniform(-.25,.25); X_, Y_ = 2.75*cos(a), 2.75*sin(a); x, y = X_*1.12+dx, Y_*1.12+dy; z = 1.15+r.uniform(-.1,.5); [k.tube((X_+e*.16*sin(a),Y_-e*.16*cos(a),5.05),(x+e*.17*sin(a),y-e*.17*cos(a),z+.45),.009,'metal',n=3,caps=False) for e in (-1,1)]; k.box((x,y,z), (.42,.42,.06), ['red','yel','teal'][i%3], b=.02); k.box((x*1.05,y*1.05,z+.26), (.34,.34,.05), 'metal', b=.01) if i%3 else None
        if i in (2,7): k.tube((x,y,z+.05),(x,y,z+.50),.13,'brown',.16,n=8); SK.append((piece('skull',None,240), T_(x-.05,y,z+.70,a+pi/2,.145))); [k.tube((x+e*.09,y,z),(x+e*.10,y-.12,z-.5),.05,'black',.04,n=6) for e in (-1,1)]
    with_(k.done(), SK)
    k = K('t_ticket'); n_ = 8; [k.box((.72*cos(a),.72*sin(a),.55), (.10,.10,1.1), 'wood', b=.01, scale=1) for a in np.linspace(pi/8,2*pi+pi/8,n_+1)[:-1]]
    for i in range(n_): a0, a1 = pi/8+2*pi*i/n_, pi/8+2*pi*(i+1)/n_; p = lambda a, R_, z: (R_*cos(a),R_*sin(a),z); k.face([p(a0,.72,.05),p(a1,.72,.05),p(a1,.72,1.1),p(a0,.72,1.1)], 'paintred' if i%2 else 'cladyellow', [(0,0),(.35,0),(.35,.6),(0,.6)]); k.face([p(a0,.70,1.1),p(a1,.70,1.1),p(a1,.70,1.95),p(a0,.70,1.95)], 'glassk' if 0 else ('bY' if i == 5 else 'black')); k.face([p(a0,1.0,2.0),p(a1,1.0,2.0),p(a1,.05,2.75),p(a0,.05,2.75)], 'canvR', [(i/8,0),((i+1)/8,0),((i+1)/8,1),(i/8,1)]); k.tube(p(a0,.72,1.1),p(a0,.72,2.0),.035,'wood',n=5); k.ball(p(a0,1.02,2.0), .05, BUL[i%5], 6)
    k.lathe([(.80,1.08),(.82,1.14),(.70,1.14)],'brass',n=16); k.ball((0,0,2.82), .11, 'brass', 8); k.done()
    # wrecks and things in the way
    k = K('t_wagon'); [k.box((x,1.75+.1*i,.05), (.07,1.0,.08), 'paintred') for i, x in enumerate((-.40,.42))]; k.box((.05,1.85,.03), (1.2,.14,.06), 'cladwhite', b=.01); k.box((-.1,2.15,.04), (1.1,.13,.06), 'cladwhite', b=.01); with_(k.done(), [(piece('wagon'), T_(0,0,.02,0,1.0,0,.10))])
    k = K('t_cart2'); k.at(-.25,.0,.42,.25,1,0,1.42); k.M = k.M @ Matrix.Translation((0,0,-.62)); k.box((0,0,.62), (1.25,.78,.62), 'paintred', b=.03, scale=1.2); [k.face([(-.60,e*.395,.36),(.60,e*.395,.36),(.60,e*.395,.90),(-.60,e*.395,.90)][::-e], 'fairart', (UVC(15,0,1,.24,.76) if e < 0 else UVC(15,0,1,.24,.76)[::-1])) for e in (-1,1)]; k.box((0,0,.97), (1.34,.86,.07), 'metal', b=.015); [k.tube((e*.60,f*.36,.98),(e*.60,f*.36,1.72),.022,'brass',n=6) for e in (-1,1) for f in (-1,1)]; k.box((0,0,1.75), (1.34,.86,.08), 'paintred', b=.02); k.box((-.30,0,1.50), (.34,.34,.26), 'metal', b=.06); k.tube((-.30,0,1.62),(-.30,0,1.75),.03,'metal',n=6); rr = np.random.default_rng(3); [k.ball((rr.uniform(-.54,.54),rr.uniform(-.31,.31),1.02+abs(rr.normal(0,.07))), rr.uniform(.035,.055), 'bone' if q%4 else 'cream', 5) for q in range(70)]; [k.face([(-.58,e*.37,1.0),(.58,e*.37,1.0),(.58,e*.37,1.34),(-.58,e*.37,1.34)][::-e], 'fairart', UVC(15,0,1,.0,.2)) for e in (1,)]
    for e in (-1,1): k.lathe([(.36,-.025),(.40,-.025),(.41,0),(.40,.025),(.36,.025),(.355,0),(.36,-.025)],'paintgreen',(e*.70,-.05,.41),axis='x',n=20); [k.tube((e*.70,-.05,.41),(e*.70,-.05+.37*cos(a),.41+.37*sin(a)),.016,'paintgreen',n=5,caps=False) for a in np.linspace(0,2*pi,11)[:-1]]; k.lathe([(0,-.05),(.06,-.05),(.06,.05),(0,.05)],'brass',(e*.70,-.05,.41),axis='x',n=9)
    k.tube((-.62,.40,.92),(-.62,.88,1.02),.022,'metal',n=6); k.tube((.62,.40,.92),(.62,.88,1.02),.022,'metal',n=6); k.tube((-.66,.88,1.02),(.66,.88,1.02),.030,'wood',n=7)
    k.at(); r = np.random.default_rng(2)
    for i in range(110): a, d_ = r.uniform(0,2*pi), abs(r.normal(0,.55)); k.ball((1.0+d_*cos(a),-.1+d_*sin(a)*.9,.035+max(0,.16-d_*.25)*r.random()), r.uniform(.028,.05), 'bone' if i%4 else 'cream', 5)
    k.at(1.15,.95,.10,.8,1,0,1.35); R_, UZ = .92, -.05; k.tube((0,0,-.55),(0,0,.42),.022,'brass',n=6); [k.face([(R_*cos(a0),R_*sin(a0),UZ),(R_*cos(a1),R_*sin(a1),UZ),(0,0,UZ+.42)], 'canvR', [(i/8,0),((i+1)/8,0),((i+.5)/8,1)]) for i, (a0, a1) in enumerate(zip(np.linspace(0,2*pi,17), np.linspace(0,2*pi,17)[1:]))]; [k.face([(R_*cos(a0),R_*sin(a0),UZ),(R_*1.01*cos((a0+a1)/2),R_*1.01*sin((a0+a1)/2),UZ-.16),(R_*cos(a1),R_*sin(a1),UZ)], 'canvR', [(i/8,1),((i+.5)/8,.8),((i+1)/8,1)]) for i, (a0, a1) in enumerate(zip(np.linspace(0,2*pi,17), np.linspace(0,2*pi,17)[1:]))]; k.at(); k.done()
    alone('t_horse', piece('horse'), T_(.05,0,.27,.45,1.15,0,pi/2-.05) @ Matrix.Translation((0,0,-1.02)))
    if 0: k = K('zz')
    #
    alone('t_bear', piece('bear'), T_(0,0,0,.3,1.65))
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
    k = K('t_clown'); [k.ball((6.45*cos(t),-.62-.25*sin(t),8.45+5.55*sin(t)), .13, BUL[i%5] if (i*7)%11 else 'dead', 7) for i, t in enumerate(np.linspace(-.42,pi+.42,31))]; [k.tube((s*5.6,.6,0),(s*5.6,2.6,6.5),.14,'metal',n=6) for s in (-1,1)]; [k.box((s*5.55,.2,.12), (2.7,1.6,.24), 'concrete', b=.05) for s in (-1,1)]; [k.poster(8+q, s*5.62, -.34, 2.1, .95, 1.2, .05*s) for q, s in ((0,-1),(2,1))]; with_(k.done(), [(piece('clown'), Matrix())])
    # merry-go-round
    k = K('t_carousel'); k.lathe([(0,.34),(2.72,.34)],'wood',n=28,vs=1); k.lathe([(2.78,.02),(2.62,.0)],'metal',n=28); N8 = 16
    for i in range(N8):
        a0, a1 = 2*pi*i/N8, 2*pi*(i+1)/N8; am = (a0+a1)/2; p = lambda a, R_, z: (R_*cos(a),R_*sin(a),z); u0 = (i%2)*.5; k.pic(14, p(a0,2.80,.03), p(a1,2.80,.03), p(a1,2.80,.36), p(a0,2.80,.36), (u0,u0+.5,0,1)); k.tube(p(a0,2.80,.36),p(a1,2.80,.36),.022,'brass',n=5,caps=False)
        k.face([p(a0,3.0,3.55),p(a1,3.0,3.55),p(a1,.15,5.05),p(a0,.15,5.05)], 'canvR', [(i/8,0),((i+1)/8,0),((i+1)/8,1),(i/8,1)]); k.pic(14, p(a0,3.04,3.02), p(a1,3.04,3.02), p(a1,3.06,3.60), p(a0,3.06,3.60), (u0,u0+.5,0,1)); k.tube(p(a0,3.07,3.61),p(a1,3.07,3.61),.030,'brass',n=5,caps=False); k.tube(p(a0,3.05,3.01),p(a1,3.05,3.01),.022,'brass',n=5,caps=False); k.lathe([(0,-.05),(.055,-.02),(.04,.03),(0,.06)],'brass',p(am,3.05,2.95),n=7); [k.ball(p(a0+(a1-a0)*q,3.11,3.32), .042, BUL[(i+int(q*3))%5] if (i*5+int(q*9))%8 else 'dead', 6) for q in (.17,.5,.83)]
        if i%2 == 0: a2 = a0+pi/8; k.face([p(a0,.66,.34),p(a0+pi/4,.66,.34),p(a0+pi/4,.66,1.1),p(a0,.66,1.1)], 'fairart', UVC(14,0,.5)); k.pic(12+(i//2)%2, p(a0+.05,.65,1.15), p(a0+pi/4-.05,.65,1.15), p(a0+pi/4-.05,.65,2.75), p(a0+.05,.65,2.75)); k.tube(p(a0,.67,.34),p(a0,.67,3.5),.045,'brass',n=6); k.face([p(a0,.66,2.8),p(a0+pi/4,.66,2.8),p(a0+pi/4,.66,3.5),p(a0,.66,3.5)], 'fairart', UVC(14,.5,1))
    k.lathe([(0,3.50),(3.0,3.50)],'wood',n=20); k.ball((0,0,5.15), .20, 'brass', 10); k.tube((0,0,5.3),(0,0,5.9),.025,'metal',n=5); k.face([(.02,0,5.88),(.62,.05,5.72),(.02,0,5.55)], 'canvT', [(0,0),(.25,0),(.25,.4)]); L8 = []
    for i in range(8): a = 2*pi*i/8+.2; L8.append((piece('horse', None if i%3 else 'f_horse2', 1000), T_(1.95*cos(a),1.95*sin(a),.02+.30*sin(i*2.4),a,.86) @ Matrix.Translation((0,0,.02))))
    [k.tube((1.95*cos(2*pi*i/8+.2),1.95*sin(2*pi*i/8+.2),.34),(1.95*cos(2*pi*i/8+.2),1.95*sin(2*pi*i/8+.2),3.5),.020,'brass',n=6,caps=False) for i in range(8)]; with_(k.done(), L8)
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
    k = K('t_cart'); k.box((0,0,.62), (1.25,.78,.62), 'paintred', b=.03, scale=1.2); [k.face([(-.60,e*.395,.36),(.60,e*.395,.36),(.60,e*.395,.90),(-.60,e*.395,.90)][::-e], 'fairart', (UVC(15,0,1,.24,.76) if e < 0 else UVC(15,0,1,.24,.76)[::-1])) for e in (-1,1)]; k.box((0,0,.97), (1.34,.86,.07), 'metal', b=.015); [k.tube((e*.60,f*.36,.98),(e*.60,f*.36,1.72),.022,'brass',n=6) for e in (-1,1) for f in (-1,1)]; k.box((0,0,1.75), (1.34,.86,.08), 'paintred', b=.02); k.box((-.30,0,1.50), (.34,.34,.26), 'metal', b=.06); k.tube((-.30,0,1.62),(-.30,0,1.75),.03,'metal',n=6); rr = np.random.default_rng(3); [k.ball((rr.uniform(-.54,.54),rr.uniform(-.31,.31),1.02+abs(rr.normal(0,.07))), rr.uniform(.035,.055), 'bone' if q%4 else 'cream', 5) for q in range(70)]; [k.face([(-.58,e*.37,1.0),(.58,e*.37,1.0),(.58,e*.37,1.34),(-.58,e*.37,1.34)][::-e], 'fairart', UVC(15,0,1,.0,.2)) for e in (1,)]
    for e in (-1,1): k.lathe([(.36,-.025),(.40,-.025),(.41,0),(.40,.025),(.36,.025),(.355,0),(.36,-.025)],'paintgreen',(e*.70,-.05,.41),axis='x',n=20); [k.tube((e*.70,-.05,.41),(e*.70,-.05+.37*cos(a),.41+.37*sin(a)),.016,'paintgreen',n=5,caps=False) for a in np.linspace(0,2*pi,11)[:-1]]; k.lathe([(0,-.05),(.06,-.05),(.06,.05),(0,.05)],'brass',(e*.70,-.05,.41),axis='x',n=9)
    k.tube((-.62,.40,.92),(-.62,.88,1.02),.022,'metal',n=6); k.tube((.62,.40,.92),(.62,.88,1.02),.022,'metal',n=6); k.tube((-.66,.88,1.02),(.66,.88,1.02),.030,'wood',n=7)
    R_, UZ = 1.02, 2.28; k.tube((0,0,1.78),(0,0,2.72),.022,'brass',n=6); [k.face([(R_*cos(a0),R_*sin(a0),UZ),(R_*cos(a1),R_*sin(a1),UZ),(0,0,UZ+.42)], 'canvR', [(i/8,0),((i+1)/8,0),((i+.5)/8,1)]) for i, (a0, a1) in enumerate(zip(np.linspace(0,2*pi,17), np.linspace(0,2*pi,17)[1:]))]; [k.face([(R_*cos(a0),R_*sin(a0),UZ),(R_*1.01*cos((a0+a1)/2),R_*1.01*sin((a0+a1)/2),UZ-.16),(R_*cos(a1),R_*sin(a1),UZ)], 'canvR', [(i/8,1),((i+.5)/8,.8),((i+1)/8,1)]) for i, (a0, a1) in enumerate(zip(np.linspace(0,2*pi,17), np.linspace(0,2*pi,17)[1:]))]; k.done()
    alone('t_bumper', piece('bumper'), T_(s=1.08)); alone('t_bumper2', piece('bumper','f_bumper2'), T_(s=1.08))
    k = K('t_bulbs'); P_ = [(-5.2+10.4*t,0,9.4-1.3*sin(pi*t)) for t in np.linspace(0,1,15)]; [k.tube(a,b,.016,'black',n=4,caps=False) for a, b in zip(P_, P_[1:])]; [k.ball((p[0],p[1],p[2]-.10), .075, BUL[i%5] if i not in (4,9) else 'dead', 6) for i, p in enumerate(P_)]; [(k.tube((s*5.2,0,0),(s*5.2,0,9.5),.055,'paintgreen',.035,n=8), k.box((s*5.2,0,.16), (.34,.34,.32), 'concrete', b=.05), k.ring((s*5.2,0,1.1),.06,.02,'brass',axis='z',n=10,k=4), k.lathe([(0,9.42),(.09,9.5),(0,9.66)],'brass',(s*5.2,0,0),n=8)) for s in (-1,1)]; k.done()
    k = K('t_balloons'); r = np.random.default_rng(8)
    for i in range(9): x, y, z = r.uniform(-.45,.45), r.uniform(-.45,.45), r.uniform(2.1,3.1); k.ball((x,y,z), .22, ['red','yel','teal','pink','blue'][i%5], 14, 1.2); k.lathe([(0,-.29),(.03,-.29),(.006,-.25)],['red','yel','teal','pink','blue'][i%5],(x,y,z),n=6); k.tube((x,y,z-.26),(0,0,.5),.006,'white',n=3,caps=False)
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
    paltex_(); gravel(); art(); bpy.ops.wm.read_factory_settings(use_empty=True); funfair(); gear(); graveyard()
    print({o.name: sum(len(p.vertices)-2 for p in o.data.polygons) for o in bpy.data.objects})
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/night_raw.glb', export_format='GLB', export_image_format='WEBP', export_image_quality=84, export_yup=True)
