"""The army base of the ending: wall, gate, towers, tents and trucks. Run after world.py (shares its textures): python3 base.py"""
import os, sys, numpy as np, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from world import *
import world as W_

r = np.random.default_rng(4)
def cloth_tex():
    out('canvas', L(L(C('#5b6144'), C('#474d34'), .5+per(6,201,5)), C('#2d3122'), sst(per(5,202,4,3,.6),.1,.5)*.6), per(90,203,2)*.35+per(8,204,3)*.6, 1.2, .93)
    out('army', L(L(C('#4a5138'), C('#3a402b'), .5+per(6,211,5)), C('#4b2f1c'), sst(per(9,212,5),.24,.38)*.8), per(50,213,2)*.2, 1, .7, .1)
    out('sand', L(C('#8d7c58'), C('#6f6145'), .5+per(9,221,4)), per(120,222,2)*.5, 1.4, .95)
def coil(k, a, b, z, y, R=.24):                                              # razor wire
    n = int((b-a)*9); prev = None
    for i in range(n+1): t = i/9*2*pi*1.0; q = (a+(b-a)*i/n, y+R*cos(t*1.3), z+R*sin(t*1.3)); k.tube(prev, q, .012, 'steel', n=3, caps=False) if prev else None; prev = q
def main():
    cloth_tex(); bpy.ops.wm.read_factory_settings(use_empty=True)
    k = Kit('b_wall'); k.box((0,0,2.3), (4.0,.42,4.6), 'concrete', b=.03, scale=3); k.box((0,-.05,.35), (4.0,.75,.7), 'concrete', b=.06, scale=2); [k.box((x,-.24,2.5), (.16,.10,4.0), 'concrete', b=.02) for x in (-1.9,1.9)]; [k.tube((x,0,4.55),(x,-.28,5.25),.03,'metal',n=5) for x in (-1.6,1.6)]; [k.tube((-2,-.10-.10*i,4.75+.2*i),(2,-.10-.10*i,4.75+.2*i),.010,'steel',n=3,caps=False) for i in range(3)]; coil(k,-2,2,5.05,-.16); k.done()
    k = Kit('b_posts')                                                        # the frame the leaves hang in
    for s in (-1,1): k.box((s*3.75,0,3.1), (.9,1.1,6.2), 'concrete', b=.06, scale=3); [k.box((s*3.75,-.56,z), (.92,.03,.34), 'lineyellow' if i%2 else 'black') for i, z in enumerate(np.arange(.5,3.2,.34))]; k.box((s*3.75,-.62,5.4), (.34,.2,.34), 'metal', b=.03); k.box((s*3.75,-.73,5.4), (.24,.03,.24), 'redglow')
    k.box((0,0,6.5), (8.6,.9,.8), 'metal', b=.04, scale=2); k.box((0,-.25,7.55), (6.4,.14,1.5), 'army', b=.03, scale=3); [k.box((x,-.1,6.95), (.14,.2,.9), 'metal') for x in (-2.6,2.6)]; [(k.box((x,-.75,8.42), (.5,.3,.12), 'metal', b=.02), k.tube((x,-.2,8.4),(x,-.7,8.4),.025,'metal',n=5), k.box((x,-.75,8.35), (.42,.22,.03), 'lamp')) for x in (-2.0,0,2.0)]; k.done()
    for n, s in (('b_leafL',-1),('b_leafR',1)):                               # origin on the hinge side; slides or swings
        k = Kit(n); w = 3.3; X = lambda x: -s*x
        k.box((X(w/2),0,2.95), (w,.10,5.5), 'corrugated', scale=2.4); [k.box((X(w/2),-.07,z), (w,.10,.20), 'army', b=.015) for z in (.35,2.0,3.9,5.6)]; [k.box((X(x),-.07,2.95), (.18,.11,5.5), 'army', b=.015) for x in (.1,w-.1)]; k.tube((X(.2),-.10,.4),(X(w-.2),-.10,3.9),.05,'army',n=6); k.box((X(w-.32),-.14,2.9), (.12,.08,.5), 'steel', b=.02); [k.tube((X(x),0,5.7),(X(x),0,6.0),.022,'steel',.002,n=4) for x in np.arange(.2,w,.3)]; k.done()
    k = Kit('b_tower')
    for x in (-1,1):
        for y in (-1,1): k.box((x*1.25,y*1.25,3.6), (.2,.2,7.2), 'wood', b=.015)
        for z in (.4,2.8,5.2): k.tube((x*1.25,-1.25,z),(x*1.25,1.25,z+2.2),.05,'wood',n=5); k.tube((x*1.25,1.25,z),(x*1.25,-1.25,z+2.2),.05,'wood',n=5)
    for y in (-1,1): [k.tube((-1.25,y*1.25,z),(1.25,y*1.25,z+2.2),.05,'wood',n=5) for z in (.4,2.8,5.2)]
    k.box((0,0,7.25), (3.3,3.3,.18), 'wood', scale=2)
    for a, b_ in (((0,-1.55),(3.2,.1)),((0,1.55),(3.2,.1)),((-1.55,0),(.1,3.2)),((1.55,0),(.1,3.2))): k.box((a[0],a[1],7.9), (b_[0],b_[1],1.1), 'army', scale=2)
    [k.box((x,y,9.0), (.12,.12,2.2), 'wood') for x in (-1.5,1.5) for y in (-1.5,1.5)]; k.lathe([(2.75,10.0),(.0,11.2)],'corrugated',n=4) ; k.lathe([(0,9.98),(2.75,9.98)],'metal',n=4)
    [k.box((-1.25+.0,-1.42,z), (.5,.05,.05), 'metal') for z in np.arange(.4,7.2,.35)]; [k.box((-1.25+x,-1.42,3.7), (.05,.06,7.0), 'metal') for x in (-.27,.27)]
    k.lathe([(.0,-.18),(.22,-.16),(.30,.16),(.27,.17)],'metal',(0,-1.75,8.75),axis='y',n=14); k.done()
    k = Kit('b_tent'); w, d, h = 5.2, 7.0, 1.7; rg = 3.2
    for s in (-1,1): q = [(s*w/2,-d/2,h),(s*w/2,d/2,h),(0,d/2,rg),(0,-d/2,rg)]; k.face(q if s > 0 else q[::-1], 'canvas', scale=2); q2 = [(s*(w/2+.15),-d/2,0),(s*(w/2+.15),d/2,0),(s*w/2,d/2,h),(s*w/2,-d/2,h)]; k.face(q2 if s > 0 else q2[::-1], 'canvas', scale=2); [k.tube((s*w/2,y,h),(s*(w/2+1.3),y,.0),.012,'steel',n=3,caps=False) for y in (-d/2,0,d/2)]
    for y, n in ((-d/2,1),(d/2,-1)):
        for s in (-1,1): q = [(s*w/2+s*.15,y,0),(s*.75,y,0),(s*.55,y,h+.45),(0,y,rg),(s*w/2,y,h)]; k.face(q[::-1] if (s > 0) == (n > 0) else q, 'canvas', scale=2)
        k.face([(-.75,y+n*.25,0),(.75,y+n*.25,0),(.55,y+n*.25,h+.4),(-.55,y+n*.25,h+.4)][::1 if n > 0 else -1], 'black')
    k.box((0,-d/2-.02,2.55), (.62,.03,.62), 'white'); [k.box((0,-d/2-.04,2.55), d_, 'red') for d_ in ((.46,.02,.15),(.15,.02,.46))]; k.done()
    k = Kit('b_sand')
    for j in range(5):
        for i in range(6 if j%2 else 7): k.box(((i-3+(.5 if j%2 else 0))*.52,r.uniform(-.03,.03),.11+j*.195), (.54,.36,.21), 'sand', b=.07, scale=1)
    k.done()
    k = Kit('b_truck'); k.box((0,0,.92), (1.9,6.4,.22), 'metal'); k.box((0,-2.35,1.55), (2.1,1.5,1.05), 'army', b=.08); k.box((0,-2.25,2.35), (2.0,1.25,.75), 'army', b=.08); k.box((0,-2.89,2.38), (1.76,.04,.5), 'glassd'); [k.box((s*1.01,-2.25,2.38), (.03,.85,.46), 'glassd') for s in (-1,1)]; k.box((0,-3.35,1.25), (2.0,.7,.75), 'army', b=.07); [k.box((x,-3.71,1.25), (.07,.03,.5), 'black') for x in np.arange(-.45,.5,.15)]; k.box((0,-3.82,.8), (2.2,.16,.24), 'metal', b=.03); [k.lathe([(0,-.05),(.13,-.04),(.14,.03),(0,.03)],'headl',(s*.8,-3.72,1.32),axis='y',n=12) for s in (-1,1)]
    a = [(1.1*cos(t), 2.0+.95*sin(t)) for t in np.linspace(0,pi,9)]
    for (x0,z0),(x1,z1) in zip(a,a[1:]): k.face([(x0,-1.5,z0),(x0,3.2,z0),(x1,3.2,z1),(x1,-1.5,z1)], 'canvas', scale=2, smooth=True)
    for y, n in ((-1.5,1),(3.2,-1)): k.face(([(-1.1,y,2.0)]+[(x,y,z) for x,z in a[::-1]][1:-1]+[(1.1,y,2.0)])[::1 if n < 0 else -1], 'canvas', scale=2)
    k.box((0,.85,1.5), (2.2,4.7,1.0), 'army', scale=2); [k.lathe([(0,-.16),(.30,-.16),(.50,-.14),(.54,-.08),(.54,.08),(.50,.14),(.30,.16),(0,.16)],'rubber',(s*.98,y,.54),axis='x',n=18) for s in (-1,1) for y in (-2.6,1.2,2.45)]; [k.lathe([(0,.17*s),(.27,.165*s),(.28,.1*s)][::s],'army',(s*.98,y,.54),axis='x',n=12) for s in (-1,1) for y in (-2.6,1.2,2.45)]; k.done()
    k = Kit('b_crate'); k.box((0,0,.32), (1.2,.7,.64), 'army', b=.02); [k.box((x,0,.32), (.07,.74,.68), 'wood') for x in (-.45,.45)]; k.M = Matrix.Translation((.15,.05,.66)) @ Matrix.Rotation(.3,4,'Z'); k.box((0,0,.27), (1.0,.6,.52), 'wood', b=.015, scale=1); k.done()
    k = Kit('b_mast'); k.box((0,0,.15), (.9,.9,.3), 'concrete', b=.03); k.tube((0,0,.3),(0,0,7.6),.09,'metal',.06,n=8); k.box((0,0,7.6), (2.0,.1,.1), 'metal'); [(k.box((x,-.1,7.85), (.55,.22,.42), 'metal', b=.03), k.box((x,-.22,7.85), (.46,.02,.34), 'lamp')) for x in (-.7,0,.7)]; k.done()
    k = Kit('b_pole'); k.tube((0,0,0),(0,0,8.4),.05,'white',.03,n=8); k.lathe([(0,8.38),(.07,8.45),(0,8.52)],'goldc',n=8); k.done()
    k = Kit('b_yard'); k.face([(-9,-6,0),(9,-6,0),(9,6,0),(-9,6,0)], 'asphalt', [(x/6+.5,y/6) for x,y in ((-9,-6),(9,-6),(9,6),(-9,6))]); k.done()
    k = Kit('b_field'); k.face([(-2.6,-6,0),(2.6,-6,0),(2.6,6,0),(-2.6,6,0)], 'asphalt', [(x/6+.5,y/6) for x,y in ((-2.6,-6),(2.6,-6),(2.6,6),(-2.6,6))])
    for s in (-1,1):
        a, b_ = sorted((s*2.6,s*22)); k.face([(a,-6,-.02),(b_,-6,-.02),(b_,6,-.02),(a,6,-.02)], 'grass', [(x/4,y/4) for x,y in ((a,-6),(b_,-6),(b_,6),(a,6))]); k.box((s*2.35,0,.004), (.10,12,.008), 'linepaint', skip='u')
    [k.box((0,-4.5+3*i,.004), (.11,1.5,.008), 'linepaint', skip='u') for i in range(4)]; k.done()
    print({o.name: len(o.data.polygons) for o in bpy.data.objects})
    bpy.ops.export_scene.gltf(filepath=f'{ASSETS}/base.glb', export_format='GLB', export_image_format='WEBP', export_image_quality=80, export_yup=True); print('KB', os.path.getsize(f'{ASSETS}/base.glb')//1024)
main()
