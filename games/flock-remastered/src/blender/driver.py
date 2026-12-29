"""The driver, with a head that started as a real one: MakeHuman's base head (base_head.npz, CC0), pushed into shape, painted and given a beard here. His body and clothes are the old ones.
FLOCK_WORK=<scratch> python3 driver.py, then pack.cjs. Three faces are left in the file for the game to use: shout, grin, blink."""
import os, sys, time; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import characters as C; from characters import *; from sculpt import raster, pad, save, noise, fbm, ridge; from scipy.spatial import cKDTree; from mathutils.bvhtree import BVHTree; from mathutils import Vector
from base_use import *
FACE=dict(macro(.62,.55,.78)); FACE.update({'head/head-fat-incr':.45,'head/head-square':.45,'head/head-age-incr':.55,'chin/chin-width-incr':.5,'chin/chin-prominent-incr':.25,'neck/neck-double-incr':.5,'nose/nose-scale-horiz-incr':.55,'nose/nose-scale-depth-incr':.55,'nose/nose-volume-incr':.6,'nose/nose-point-width-incr':.6,'nose/nose-hump-incr':.45,'nose/nose-flaring-incr':.4,'eyes/*-eye-bag-incr':.9,'eyes/*-eye-bag-out':.4,'eyes/*-eye-eyefold-down':.35,'eyes/*-eye-corner2-down':.3,'eyebrows/eyebrows-trans-down':.1,'eyes/*-eye-scale-incr':.7,'head/head-scale-horiz-incr':.55,'eyes/*-eye-height1-incr':.3,'eyes/*-eye-height3-incr':.3,'eyes/*-eye-height2-incr':.35,'eyebrows/eyebrows-trans-forward':.15,'eyebrows/eyebrows-trans-up':.25,'cheek/*-cheek-volume-incr':.5,'cheek/*-cheek-trans-down':.4,'mouth/mouth-laugh-lines-in':.7,'mouth/mouth-scale-horiz-incr':.25,'mouth/mouth-angles-down':.15,'ears/*-ear-scale-incr':.5})
FACE={k:w for k,w in FACE.items()}
U='expression/units/caucasian/'
EX={'rest':{}, 'shout':{U+'mouth-open':.55,U+'mouth-depression-retraction':.25,U+'eyebrows-#-down':.7,U+'nose-compression':.5,U+'eye-#-opened-up':.5,U+'mouth-upward-retraction':.3}, 'grin':{U+'mouth-corner-puller':.9,U+'mouth-part-later':.5,U+'eye-#-slit':.3,U+'mouth-elevation':.4}, 'blink':{U+'eye-#-closure':1}}
t0=time.time(); W_=OUT+'/'
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps=30
J, sc, paint, tris, N = C.cast('hero'); C.enlarge(sc, J); hd=J['head'].copy()
# ── the head: MakeHuman's, turned into him
base=v0+apply(v0,FACE); cen=lambda g,v: v[np.unique(F[g])].mean(0); L,R=cen('joint-l-eye',base),cen('joint-r-eye',base); S=.0765/np.linalg.norm(L-R); EY=hd+V(0,-.080,.142)
def mine(v): v=(v-(L+R)/2)*S; return np.stack([v[:,0],-v[:,2],v[:,1]],1)
rel=mine(base); dlt={n:mine(base+apply(v0,e))-rel for n,e in EX.items() if e}
def mask(n,k=1): 
    d=np.zeros(len(v0)); 
    for m in n: d=np.maximum(d,np.linalg.norm(apply(v0,{m:1.}),axis=1))
    return np.clip(d/np.percentile(d[d>0],80)*k,0,1)
lips=mask(['mouth/mouth-lowerlip-volume-incr','mouth/mouth-upperlip-volume-incr'])
hf=F['body'].tolist(); hf=[f for f in hf if min(rel[a][2] for a in f)>-.20 and max(abs(rel[a][0]) for a in f)<.112 and max(rel[a][2]-(-.150)-.35*max(0,rel[a][1]-.05) for a in f)>-.03]
ids=np.unique([a for f in hf for a in f]); re={a:i for i,a in enumerate(ids)}; hf=[[re[a] for a in f] for f in hf]
def mesh(n,v,f): me=bpy.data.meshes.new(n); me.from_pydata([list(map(float,a)) for a in v],[],f); me.update(); o=bpy.data.objects.new(n,me); bpy.context.collection.objects.link(o); [setattr(p,'use_smooth',True) for p in me.polygons]; return o
def sub(v,f,lv,extra=None):
    """Catmull-Clark, and whatever follows the points along."""
    o=mesh('t',v,f); K=extra or {}
    for k,x in K.items(): a=o.data.attributes.new(k,'FLOAT_VECTOR' if x.ndim>1 else 'FLOAT','POINT'); a.data.foreach_set('vector' if x.ndim>1 else 'value',x.astype(np.float32).ravel())
    m=o.modifiers.new('s','SUBSURF'); m.levels=lv; dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); n=len(me.vertices); co=np.zeros(n*3); me.vertices.foreach_get('co',co); no=np.zeros(n*3); me.vertices.foreach_get('normal',no); out={}
    for k,x in K.items(): b=np.zeros(n*(3 if x.ndim>1 else 1),np.float32); me.attributes[k].data.foreach_get('vector' if x.ndim>1 else 'value',b); out[k]=b.reshape(n,3) if x.ndim>1 else b
    fs=[list(p.vertices) for p in me.polygons]; bpy.data.objects.remove(o); return co.reshape(-1,3),no.reshape(-1,3),fs,out
EXT={'lips':lips[ids],**{k:d[ids] for k,d in dlt.items()}}
v1,n1,f1,x1=sub(rel[ids],hf,1,EXT); v3,n3,f3,x3=sub(rel[ids],hf,3,{'lips':lips[ids]}); print('head',len(hf),'quads',len(v3),'fine points')
# ── what the years have done, in metres outwards
G=lambda p,x,y,z,sx,sy,sz: np.exp(-((np.abs(p[:,0])-x)/sx)**2-((p[:,1]-y)/sy)**2-((p[:,2]-z)/sz)**2)
def detail(p):
    x,y,z=p.T; ax=np.abs(x); d=np.zeros(len(p)); w=noise(p,38,3)
    d-=.0011*step(np.sin((z+.004*w+.010*ax/.05*ax/.05)*640),.35,1)*step(z,.030,.040)*step(-z,-.082,-.066)*step(-ax,-.060,-.030)*(y<.02)                    # forehead
    a=np.arctan2(z+.004,ax-.052); r=np.hypot(ax-.052,z+.004); d-=.0010*step(np.sin(a*15+.8*w),.3,1)*step(r,.005,.010)*step(-r,-.034,-.018)*(ax>.050)*(y<.05)      # crow's feet
    d-=.0012*step(-np.abs(ax-.0065+.0012*w),-.0026,-.0008)*step(z,.010,.016)*step(-z,-.040,-.030)*(y<0)                                               # between the brows
    d+=.00022*fbm(p,210,3,5)*(1+1.2*G(p,.0,-.055,-.045,.03,.03,.02))+.00010*noise(p,1100,9)-.00020*step(noise(p,520,12),.45,.8)*G(p,.028,-.03,-.040,.04,.05,.03)
    d+=.0006*fbm(p,55,3,8)
    return d
BT=lambda p: np.interp(np.arctan2(np.abs(p[:,0]),-(p[:,1]-.075)),[0,.16,.33,.50,.66,.84,1.0,1.14,1.26,1.6],[-.0585,-.0590,-.0650,-.0720,-.0690,-.0560,-.0320,-.0100,.0100,.0300])      # where the beard starts
def bmask(p,lp): x,y,z=p.T; an=np.arctan2(np.abs(x),-(y-.075)); m=step(BT(p)-z+.0045*noise(p,90,4)+.0025*noise(p*V(1,1,.4),260,8),-.003,.011)*step(-an,-1.46,-1.34)*step(z,-.180,-.150)*step(-y,-.080,-.050); m=m*(1-((np.abs(x)<.036)&(z>-.101)&(z<-.058)&(y>-.019))); return m*(1-step(lp,.60,.85))*((np.hypot(x/.0315,(z+.0832)/.0085)>1)|(y>.02))
def browm(p): x,y,z=p.T; ax=np.abs(x); zc=np.interp(ax,[.010,.022,.040,.058],[.0165,.0205,.0235,.0150]); return step(-np.abs(z-zc-.0012*noise(p,160,3)),-.0078,-.0032)*step(ax,.009,.017)*step(-ax,-.062,-.052)*(y<.03)
# ── light that does not get in
bv=BVHTree.FromPolygons([Vector(a) for a in v1],[f for f in f1]); rng=np.random.default_rng(3)
def occl(p,n,k=40,R=.06):
    o=np.zeros(len(p)); dirs=rng.normal(size=(k,3)); dirs/=np.linalg.norm(dirs,axis=1)[:,None]
    for i in range(len(p)):
        q=Vector(p[i]+n[i]*.0015); s=0
        for d in dirs:
            e=d if d@n[i]>0 else -d; h=bv.ray_cast(q,Vector(e),R); s+=0 if h[0] is None else 1-h[3]/R
        o[i]=1-s/k
    return o
ao1=occl(v1,n1); T1,T3=cKDTree(v1),cKDTree(v3); near=lambda T,p,k=6: T.query(p,k=k)
def blend(T,X,p,k=6): d,i=T.query(p,k=k); w=1/(d+1e-5)**2; w/=w.sum(1)[:,None]; return (X[i]*(w[...,None] if X.ndim>1 else w)).sum(1)
OWN=[]
def finish(n,ob,Nt,colour,height,smooth=None,alpha=None):
    I,p,nn,t,b=raster(ob,Nt); g=nn if smooth is None else smooth(p); g=g/np.linalg.norm(g,axis=1)[:,None]
    if height is not None:
        h=height; e=.0005; dh=np.stack([h(p+a)-h(p-a) for a in np.eye(3)*e],1)/(2*e); dh-=g*(dh*g).sum(1)[:,None]; g=g-dh; g/=np.linalg.norm(g,axis=1)[:,None]
    c,r,m=colour(p,g); mask_=np.zeros(Nt*Nt,bool); mask_[I]=True; mask_=mask_.reshape(Nt,Nt)
    def img(x): z=np.zeros((Nt*Nt,x.shape[1])); z[I]=x; return pad(z.reshape(Nt,Nt,-1),mask_)
    tn=np.stack([(g*t).sum(1),(g*b).sum(1),np.maximum((g*nn).sum(1),.05)],1); tn/=np.linalg.norm(tn,axis=1)[:,None]
    save(img(c),W_+n+'_col.jpg',90); ext='_col.jpg' if alpha is None else '_col.png'; None if alpha is None else save(np.concatenate([img(c),img(alpha(p)[:,None])],2),W_+n+'_col.png'); save(img(tn*.5+.5),W_+n+'_nrm.jpg',88); save(img(np.stack([np.ones(len(r)),r,m],1)),W_+n+'_orm.jpg',84); mt=material(n,W_+n); ob.data.materials.append(mt)
    if alpha is not None: t_=[q for q in mt.node_tree.nodes if q.type=='TEX_IMAGE' and '_col' in q.image.filepath][0]; t_.image=bpy.data.images.load(W_+n+'_col.png'); mt.node_tree.links.new(t_.outputs[1],mt.node_tree.nodes['Principled BSDF'].inputs['Alpha'])
    OWN.append(ob); print(n,sum(len(q.vertices)-2 for q in ob.data.polygons),'tris',round(time.time()-t0),'s',flush=True)
def unwrap(ob,ang=1.2):
    activate(ob); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=ang,island_margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
def shapes(ob,X):
    ob.shape_key_add(name='Basis')
    for k,d in X.items(): s=ob.shape_key_add(name=k); co=np.array([q.co[:] for q in ob.data.vertices])+d; s.data.foreach_set('co',co.ravel()); s.value=0
KEYS=list(dlt)
# skin
TC=rel[np.unique(F['helper-upper-teeth'])].mean(0)*.5+rel[np.unique(F['helper-lower-teeth'])].mean(0)*.5
hob=mesh('head',rel[ids],hf); unwrap(hob)
def skin_(p,g):
    x,y,z=p.T; ax=np.abs(x); n_,n2=fbm(p,26,4,5),fbm(p,120,3,7); ao=blend(T1,ao1,p); lp=blend(T1,x1['lips'],p); c=mix(np.tile(H('#c08c6a'),(len(p),1)),H('#a06c4e'),.45+.9*n_); r=.50+.10*n2
    red=.9*G(p,.0,-.058,-.050,.018,.03,.018)+.75*G(p,.044,-.012,-.040,.022,.03,.020)+.6*(ax>.085)+.25*G(p,.0,-.04,.05,.05,.04,.03); c=mix(c,c*V(1.10,.66,.60),np.clip(red*(.75+.6*n_),0,1)*.75)
    sock=G(p,.036,-.028,.002,.024,.02,.017); c=mix(c,c*V(.70,.52,.52),sock*.22); c=mix(c,c*V(.62,.50,.56),.38*G(p,.038,-.030,-.0215,.017,.02,.0055))                                   # tired eyes
    spot=step(noise(p,170,21),.60,.80)*step(z,-.05,.0); c=mix(c,c*V(.74,.60,.52),spot*.40); ve=step(ridge(p,95,33),.90,1.)*(G(p,.040,-.015,-.045,.02,.03,.015)+G(p,.012,-.05,-.052,.01,.02,.01)); c=mix(c,H('#8c2f2c'),ve*.45)
    lm=step(lp,.35,.75); c=mix(c,H('#a35a4e')*(1+.25*n2)[:,None],lm*.85); r=np.where(lm>.5,.36,r); bm=np.maximum(bmask(p,lp),browm(p)); c=mix(c,H('#4a3428'),bm*.75); sh=step(step(z,.03,.10)+step(y,.03,.12),.5,1.2)*(z>-.10)*(ax<.092); c=mix(c,H('#6a5040'),sh*.65*np.clip(.8+.7*noise(p,900,3),0,1)); r=r-.10*G(p,.0,-.058,-.045,.02,.03,.02)-.06*(z>.03)
    d=-detail(p)/.0011; c*=(1-.22*np.clip(d,0,1))[:,None]; c=c*(.34+.66*ao**1.15)[:,None]; r=np.clip(r,.25,.9); return c, r, np.zeros(len(p))
finish('head',hob,1024,skin_,detail,lambda p: blend(T3,n3,p,5)); shapes(hob,{k:dlt[k][ids] for k in KEYS})
# beard and brows: a coat of hair that grows out of the same face, and goes with it when he shouts
def fur(n,m1,thick,down,Nt,cols,f_=(420,1100)):
    keep=[f for f in f1 if max(m1[a] for a in f)>.03]; i=np.unique([a for f in keep for a in f]); q={a:k for k,a in enumerate(i)}; w=m1[i]; p=v1[i]; lock=noise(p*V(1,1,.55),70,6)
    t=thick(p)*w**.85*(1+.38*lock); pos=p+n1[i]*(t-.0016*(1-w))[:,None]+V(0,0,-1)*(down(p)*w)[:,None]; ob=mesh(n,pos,[[q[a] for a in f] for f in keep]); unwrap(ob,1.3); T=cKDTree(pos)
    def col(p,g): k1,k2=noise(p*V(1,1,.16),f_[0],3),noise(p*V(1,1,.12),f_[1],4); tt=np.clip(.45+.45*k1+.35*k2,0,1); c=mix(np.tile(H(cols[0]),(len(p),1)),H(cols[1]),tt); gr=step(noise(p*V(1,1,.10),f_[1]*.8,11),.30,.60)*np.clip(.35+G(p,.0,-.03,-.125,.03,.05,.04),0,1); c=mix(c,H(cols[2]),gr*.75); ao=blend(T,np.clip(.55+.45*t/.012,0,1),p); return c*ao[:,None], np.full(len(p),.62), np.zeros(len(p))
    al=lambda p: np.clip(.5+(blend(T,w,p)-.36)*2.6+.95*noise(p*V(1,1,.16),f_[0]*1.25,13)+.35*noise(p*V(1,1,.10),f_[1],14),0,1)
    finish(n,ob,Nt,col,lambda p: .0012*noise(p*V(1,1,.16),f_[0],3)+.0004*noise(p*V(1,1,.12),f_[1],4),None,al); shapes(ob,{k:x1[k][i] for k in KEYS})
fur('beard',bmask(v1,x1['lips'])*(1-((np.abs(v1[:,0])<.036)&(v1[:,2]>-.104)&(v1[:,2]<-.066)&((n1[:,1]>-.12)|(np.hypot(v1[:,0]/.0315,(v1[:,2]+.0832)/.0085)<1)))),lambda p: .0020+.0036*step(-p[:,2],.020,.062)+.0135*step(-p[:,2],.060,.120)+.006*G(p,.0,-.03,-.115,.035,.04,.03),lambda p: .044*step(-p[:,2],.085,.135)*step(-p[:,1],-.05,.02)+.003,1024,('#2e1f16','#6b4a33','#a59a8c'))
fur('brows',browm(v1),lambda p: .0050*(.75+.5*noise(p*V(1,.5,1),260,5)),lambda p: np.full(len(p),-.0012),256,('#2b1d14','#5c4030','#8f8478'))
# eyes, and what is in his mouth
def ball():
    vs=[];fs=[];uv=[];n,m=20,12; r_=np.ptp(rel[np.unique(F['helper-l-eye'])][:,0])/2*.985
    for x in (1,-1):
        c=mine(np.array([L if x>0 else R]))[0]; b=len(vs)
        for i in range(m+1):
            for j in range(n): t=i/m*pi*.62; a=j/n*2*pi; vs.append(c+r_*V(np.sin(t)*np.cos(a),-np.cos(t),np.sin(t)*np.sin(a)))
        for i in range(m):
            for j in range(n): fs.append([b+i*n+j,b+i*n+(j+1)%n,b+(i+1)*n+(j+1)%n,b+(i+1)*n+j])
    return np.array(vs),fs,r_
ev,ef,er=ball(); eob=mesh('eyes',ev,ef); unwrap(eob,1.5); ec=[mine(np.array([q]))[0] for q in (L,R)]
def iris(p,g):
    c=np.tile(H('#fbf6ee'),(len(p),1)); r=np.full(len(p),.08)
    for q in ec:
        w=np.linalg.norm(p-q,axis=1)<er*1.3; d=np.hypot(p[:,0]-q[0],p[:,2]-q[2]+.0008); a=np.arctan2(p[:,2]-q[2],p[:,0]-q[0]); fr=(p[:,1]<q[1]); c=np.where((w&fr)[:,None],mix(c,H('#c98b80'),step(d,.0085,.0140)*.6),c); k=w&fr&(d<.0078); cc=mix(np.tile(H('#7a4a24'),(len(p),1))*(1+.28*noise(np.stack([a*9,d*300,d*0],1),1.,3))[:,None],H('#22130a'),step(d,.0062,.0078)); cc=mix(cc,H('#a8702e'),step(-d,-.0045,-.0032)*.6); c=np.where(k[:,None],cc,c); c=np.where((w&fr&(d<.0034))[:,None],H('#08080a'),c)
        sh=step(p[:,2]-q[2],.0010,.0085); c=np.where(w[:,None],c*(1-.25*sh)[:,None],c)
    return c,r,np.zeros(len(p))
finish('eyes',eob,512,iris,None)
mg=['helper-upper-teeth','helper-lower-teeth','helper-tongue']; mf=[(g,f) for g in mg for f in F[g].tolist()]; mi=np.unique([a for _,f in mf for a in f]); mq={a:i for i,a in enumerate(mi)}; tong=set(a for g,f in mf if 'tongue' in g for a in f); mob=mesh('mouth',rel[mi]+V(0,.0075,0),[[mq[a] for a in f] for _,f in mf]); unwrap(mob); TT=cKDTree(rel[mi]); isT=np.array([a in tong for a in mi])
def mouth_(p,g):
    d,i=TT.query(p); t=isT[i]; z=p[:,2]; k=step(np.cos(p[:,0]*900),-.98,-.80); c=np.where(t[:,None],H('#9c4a46'),H('#d9cba8')*(.62+.38*k)[:,None]); up=z>-.079; gum=np.where(up,z>-.0655,z<-.0925)&~t; c=np.where(gum[:,None],H('#a04c48'),c); dp=step(-p[:,1],-.045,.004); return c*(.18+.82*dp)[:,None],np.full(len(p),.28),np.zeros(len(p))
finish('mouth',mob,256,mouth_,None); shapes(mob,{k:dlt[k][mi] for k in KEYS})
# the base head has no throat: a dark bag behind the teeth, or you look straight down into his collar
bv_,bf_=[],[]
for i in range(9):
    for j in range(16): t=.25+i/8*(pi/2+.30); a=j/16*2*pi; bv_.append(TC+V(.034*np.sin(t)*np.cos(a),.040*np.cos(t)-.004,.030*np.sin(t)*np.sin(a)))
for i in range(8):
    for j in range(16): bf_.append([i*16+j,i*16+(j+1)%16,(i+1)*16+(j+1)%16,(i+1)*16+j])
gob=mesh('throat',np.array(bv_),bf_+[list(range(16))[::-1]]); unwrap(gob); finish('throat',gob,64,lambda p,g:(np.tile(H('#0c0404'),(len(p),1)),np.full(len(p),1.),np.zeros(len(p))),None)
for o in OWN:                                                                      # onto his shoulders
    for q in (o.data.shape_keys.key_blocks if o.data.shape_keys else [o.data]): 
        d=q.data if hasattr(q,'data') and not hasattr(q,'vertices') else q.vertices; co=np.zeros(len(d)*3); d.foreach_get('co',co); d.foreach_set('co',(co.reshape(-1,3)+EY).ravel())
    if o.data.shape_keys: co=np.zeros(len(o.data.vertices)*3); o.data.shape_keys.key_blocks[0].data.foreach_get('co',co); o.data.vertices.foreach_set('co',co)
    o.data.update()
# ── the rest of him, as he was. the cap gets a finer cut
capm=('cap','band','visor','brass'); isC=[sc.mats[q.mat] in capm and 'head' in str(q.bone) for q in sc.P]; own=['head' in str(q.bone) or (sc.mats[q.mat]=='skin' and 'neck' in str(q.bone)) for q in sc.P]; caps=[q for q,k in zip(sc.P,isC) if k]; mats=sc.mats; folds=sc.folds
keepi=[not o for o in own]
for q in sc.cuts: q.at=sum(keepi[:q.at])
sc.cuts=[q for q in sc.cuts if q.c[2]<hd[2]-.03]; sc.P=[q for q,k in zip(sc.P,keepi) if k]; paint.eyes=[hd]; paint.mouth=hd; pts=np.array(list(J.values())); lo=pts.min(0)-V(.2,.38,.06); hi=pts.max(0)+V(.2,.36,.17)
cp=Sculpt(); cp.P=caps; cp.mats=mats; cp.folds={'cap':folds['cap']}; off=V(0,.000,.036)
for q in cp.P: q.c=q.c+off
rig=build_rig('hero_rig',J)
def part(n,s,lo,hi,vox,tr,Nt): v,t=mesh_from(s,lo,hi,vox); o=bl_mesh(n,v,t); reduce_unwrap(o,tr); em=bake(s,o,Nt,paint,W_+n); o.data.materials.append(material(n,W_+n,em,1.6)); C.skin(o,rig,s) if hasattr(C,'skin') else None; print(n,len(o.data.polygons),'tris',round(time.time()-t0),'s',flush=True); return o
part('body',sc,lo,hi,.0046,7600,1024); part('cap',cp,hd-V(.22,.32,-.08),hd+V(.22,.24,.42),.0032,3200,512)
for o in OWN:
    co=np.array([q.co[:] for q in o.data.vertices]); w=step(co[:,2]-EY[2]-.25*(co[:,1]-EY[1]),-.165,-.115) if o.name=='head' else np.ones(len(co)); a,b=o.vertex_groups.new(name='head'),o.vertex_groups.new(name='neck')
    for i,k in enumerate(w): a.add([i],float(k),'REPLACE') if k>0 else None; b.add([i],float(1-k),'REPLACE') if k<1 else None
    o.parent=rig; m=o.modifiers.new('a','ARMATURE'); m.object=rig
from animate import animate; animate('hero',rig,J)
bpy.ops.export_scene.gltf(filepath=W_+'driver.glb',export_format='GLB',export_animation_mode='NLA_TRACKS',export_image_format='WEBP',export_image_quality=80,export_optimize_animation_size=True,export_def_bones=False,export_yup=True,export_force_sampling=True); print('DONE',os.path.getsize(W_+'driver.glb')//1024,'KB',round(time.time()-t0))
