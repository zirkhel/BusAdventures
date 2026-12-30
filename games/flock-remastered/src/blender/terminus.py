"""The last stop: platforms, canopies, the terminal and the hall The Last Bus comes out of. Run after world.py and lastbus.py.
FLOCK_WORK=… python3 terminus.py, then slim.py and pack.cjs to assets/end.glb."""
import os, sys, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import nightshift as N_; from nightshift import *
FLAT.update(line=('#b9b4a2',.75,0,0), lineY=('#c9982a',.7,0,0), cool=('#e6f2ff',.3,0,5.5), warm=('#ffca86',.4,0,2.2), glassb=('#0f1a22',.08,.4,0), clockf=('#f3e8c8',.4,0,3.2), bluep=('#1d3f73',.4,.1,0), oslo=('#8f1f1c',.4,.1,0), paper=('#cfc8b0',.9,0,0), steelg=('#7d868c',.35,.8,0), tile=('#a8a498',.5,0,0), tileD=('#6f6c64',.6,0,0), redL=('#ff2f1c',.4,0,5)); KEY[:] = list(FLAT)
r = np.random.default_rng(31)
def main():
    # twelve metres of apron: bays painted across it, a kerb, and the platform with its yellow edge
    k = K('e_yard'); L_ = 12
    for i in range(6): y0, y1 = -6+2*i, -4+2*i; k.face([(-3.35,y0,0),(3.35,y0,0),(3.35,y1,0),(-3.35,y1,0)], 'asphalt', [(x/6+.5,y/6) for x,y in ((-3.35,y0),(3.35,y0),(3.35,y1),(-3.35,y1))])
    for s in (-1,1):
        for i in range(6): y0, y1 = -6+2*i, -4+2*i; a, b = sorted((s*3.52,s*7.6)); k.face([(a,y0,.13),(b,y0,.13),(b,y1,.13),(a,y1,.13)], 'paving', [(x/3,y/3) for x,y in ((a,y0),(b,y0),(b,y1),(a,y1))]); a, b = sorted((s*7.6,s*13.5)); k.face([(a,y0,0),(b,y0,0),(b,y1,0),(a,y1,0)], 'asphalt', [(x/6,y/6) for x,y in ((a,y0),(b,y0),(b,y1),(a,y1))])
        [k.box((s*3.43,-5.25+1.5*i,.065), (.17,1.485,.14), 'concrete', b=.018, scale=1) for i in range(8)]; k.box((s*7.62,0,.065), (.17,12,.14), 'concrete', scale=1, skip='ufb')
        [k.box((s*3.78,-5.75+.5*i,.137), (.36,.44,.014), 'lineY' if (i*7)%11 else 'tileD', skip='u') for i in range(24)]; [[k.lathe([(.022,.144),(.012,.152),(0,.152)],'lineY',(s*(3.68+.10*j),-5.88+.5*i+.12*q,0),n=5) for j in range(3) for q in range(3)] for i in range(0,24,6)]
        [k.box((s*3.02,-5.4+1.2*i,.004), (.10,.78,.006), 'line', skip='u') for i in range(10) if i not in (3,8)]
    for y in (-3,3): [k.box((x,y,.004), (.95,.11,.006), 'line', skip='u') for x in (-2.1,-.85,.4,1.65)]                       # where the bays used to end
    k.box((0,0,.004), (.10,1.6,.006), 'line', skip='u'); [k.box((x*.18,-.95+.18*0,.0045), (.42,.10,.006), 'line', skip='u') for x in (-1,1)]
    k.done()
    # the roof over the platform: two trees of steel, glass that has mostly come down, and a line number that still swings
    k = K('e_canopy'); W, D = 7.6, 3.3
    for x in (-2.5,2.5):
        k.box((x,0,.06), (.62,.62,.12), 'concrete', b=.02); k.tube((x,0,.1),(x,0,2.75),.105,'bluep',.085,n=12); [k.ring((x,0,z),.11,.018,'steelg',axis='z',n=12,k=4) for z in (.35,2.6)]
        for s in (-1,1): Q_ = [(x,0,2.7),(x,s*.45,3.10),(x,s*1.0,3.32),(x,s*1.62,3.42)]; [k.tube(a,b,.070-.012*i,'bluep',.060-.012*i,n=8) for i, (a, b) in enumerate(zip(Q_, Q_[1:]))]
        k.tube((x,-.35,3.02),(x,.35,3.02),.022,'steelg',n=6)
    for y in (-1.62,-.82,0,.82,1.62): z = 3.46-.10*(1-abs(y)/1.62); k.box((0,y,z), (W,.075,.09), 'steelg', b=.012)
    for i in range(9): x = -W/2+W*i/8; k.box((x,0,3.44), (.06,D,.06), 'steelg', b=.01)
    for i in range(8):
        for j, (y0, y1) in enumerate(((-1.62,-.82),(-.82,0),(0,.82),(.82,1.62))):
            x0, x1 = -W/2+W*i/8, -W/2+W*(i+1)/8; q = (i*5+j*3)%7
            if q in (0,3): continue
            if q == 5: k.face([(x0+.04,y0+.04,3.50),(x1-.3,y0+.04,3.50),(x0+.04,y1-.2,3.50)], 'glassb'); k.face([(x0+.04,y1-.2,3.495),(x1-.3,y0+.04,3.495),(x0+.04,y0+.04,3.495)], 'glassb'); continue
            c = 'glassb' if q != 2 else 'corrugated'; k.face([(x0+.04,y0+.04,3.50),(x1-.04,y0+.04,3.50),(x1-.04,y1-.04,3.50),(x0+.04,y1-.04,3.50)], c); k.face([(x0+.04,y1-.04,3.49),(x1-.04,y1-.04,3.49),(x1-.04,y0+.04,3.49),(x0+.04,y0+.04,3.49)], c)
    k.box((0,-1.70,3.38), (W+.1,.06,.26), 'bluep', b=.012); k.box((0,-1.735,3.38), (W-.4,.012,.05), 'cream'); [k.box((x,0,3.36), (1.25,.13,.07), 'steelg', b=.015) for x in (-1.25,1.25,3.2)]; k.box((-1.25,0,3.318), (1.1,.09,.02), 'cool'); k.box((3.2,0,3.318), (.9,.09,.02), 'cool')
    k.at(1.25,0,0,0,1,0,.0); [k.tube((x,0,3.35),(x+.05,-.05,2.95),.008,'iron',n=4) for x in (-.4,.4)]; k.at()
    # a bench with one leg gone, a ticket machine that has been opened with a crowbar, the timetable, a bin
    for z, y in ((.46,-.02),(.80,.21)): [k.box((0,y+(.11*i if z < .6 else .0),z+(.0 if z < .6 else .11*i)), (1.9,.085,.035) if z < .6 else (1.9,.030,.085), 'wood', b=.008) for i in range(3)]
    [k.box((x,.10,.30), (.05,.40,.34), 'iron', b=.01) for x in (-.8,.8)]
    k.at(-3.35,.15,0,.12); k.box((0,0,.86), (.66,.52,1.72), 'oslo', b=.03); k.box((0,-.265,1.22), (.44,.02,.34), 'glassb'); k.box((.0,-.27,.86), (.30,.02,.10), 'steelg'); k.box((0,-.27,.42), (.36,.03,.20), 'hole'); k.box((0,-.268,1.52), (.52,.016,.14), 'cream'); k.at(-3.62,-.12,0,-.75); k.box((.0,-.30,.86), (.60,.03,1.60), 'oslo', b=.01); k.at()
    k.at(3.35,.0,0,0); [k.tube((x,0,0),(x,0,2.15),.035,'steelg',n=8) for x in (-.42,.42)]; k.box((0,0,1.45), (.92,.06,1.25), 'steelg', b=.015); k.box((0,-.035,1.45), (.80,.012,1.12), 'paper'); [k.box((-.18+.36*(i%2),-.043,1.90-.085*(i//2)), (.30,.006,.030), 'dark' if i%5 else 'oslo') for i in range(22)]; k.box((0,-.036,2.06), (.86,.016,.09), 'bluep'); k.at()
    k.done()
    # number board: a drum of cold light on a pole at each bay
    k = K('e_bay'); k.box((0,0,.06), (.34,.34,.12), 'concrete', b=.02); k.tube((0,0,.1),(0,0,3.0),.045,'steelg',n=8); k.box((0,0,2.62), (.62,.16,.62), 'bluep', b=.03); [k.box((0,s*.084,2.62), (.50,.012,.50), 'cool') for s in (-1,1)]; k.box((0,-.03,1.55), (.40,.05,.56), 'steelg', b=.01); k.box((0,-.06,1.55), (.34,.01,.50), 'paper'); [k.box((0,-.067,1.72-.07*i), (.26,.004,.025), 'dark') for i in range(6)]; k.done()
    # the sign bridge over the road: JS writes on the board
    k = K('e_gantry')
    for s in (-1,1): k.box((s*4.4,0,.2), (.7,.7,.4), 'concrete', b=.04); [k.tube((s*4.4+x*.17,y*.17,.3),(s*4.4+x*.17,y*.17,6.4),.045,'steelg',n=6) for x in (-1,1) for y in (-1,1)]; [k.tube((s*4.4-.17,-.17,z),(s*4.4+.17,-.17,z+.55),.02,'steelg',n=4) for z in np.arange(.5,5.8,.55)]; [k.tube((s*4.4-.17,.17,z),(s*4.4-.17,-.17,z+.55),.02,'steelg',n=4) for z in np.arange(.5,5.8,.55)]
    [k.tube((-4.6,y*.2,z),(4.6,y*.2,z),.05,'steelg',n=6) for y in (-1,1) for z in (5.9,6.4)]; [k.tube((x,y*.2,5.9),(x+.46,y*.2,6.4),.022,'steelg',n=4) for y in (-1,1) for x in np.arange(-4.4,4.1,.46)]
    k.box((0,-.02,5.15), (5.5,.34,1.42), 'black', b=.04); [k.tube((x,0,5.8),(x,0,6.0),.04,'iron',n=6) for x in (-2.4,0,2.4)]; k.box((0,-.20,5.92), (5.6,.10,.10), 'steelg', b=.02); [k.box((x,.1,6.5), (.30,.36,.16), 'iron', b=.03) for x in (-3.4,3.4)]; [k.box((x,-.09,6.46), (.24,.03,.10), 'redL') for x in (-3.4,3.4)]; [k.tube((x,-.1,4.45),(x+.1*sin(x*3),-.05,3.9-.2*abs(sin(x*5))),.012,'iron',n=4) for x in (-2.0,-.6,1.4,2.3)]; k.done()
    # a stretch of the terminal: tiles, long windows, a gallery, people used to wait in there
    k = K('e_term'); W, H_ = 14.0, 9.2; k.box((0,2.0,H_/2), (W,4.0,H_), 'concrete', scale=3); k.box((0,-.08,1.75), (W,.20,3.5), 'tileD', scale=2)
    for i in range(7):
        x = -6+2*i; k.box((x-1,-.30,H_/2), (.30,.50,H_), 'concrete', b=.03, scale=2); lit = (i*5)%7
        k.box((x,-.19,1.62), (1.62,.05,2.75), 'warm' if lit == 2 else 'glassb'); [k.box((x+q,-.225,1.62), (.05,.05,2.75), 'steelg') for q in (-.54,0,.54)]; k.box((x,-.225,2.15), (1.62,.05,.06), 'steelg')
        if lit in (1,4): [k.box((x,-.26,z), (1.9,.06,.24), 'wood', b=.01) for z in (.8,1.5,2.3)]
        for z in (4.6,7.2): k.box((x,-.06,z), (1.62,.10,1.70), 'warm' if (i*3+int(z))%8 == 1 else 'glassb'); k.box((x,-.13,z), (1.62,.05,.06), 'steelg'); k.box((x,-.13,z), (.05,.05,1.70), 'steelg'); k.box((x,-.16,z-.95), (1.8,.24,.12), 'tile', b=.02)
    k.box((0,-.95,3.50), (W,1.9,.20), 'concrete', b=.03, scale=2); k.box((0,-1.90,3.62), (W,.06,.36), 'oslo', b=.01); [k.box((x,-1.0,3.37), (1.3,.14,.05), 'cool' if j != 1 else 'dark') for j, x in enumerate((-5,-1.7,1.7,5))]; k.box((0,-.2,H_+.05), (W+.1,.9,.40), 'tile', b=.04, scale=2)
    for x in np.arange(-6.6,6.7,.55): k.box((x,-1.90,4.15), (.03,.03,.70), 'iron')
    k.box((0,-1.90,4.52), (W,.05,.05), 'iron'); k.box((3.4,.6,H_+1.0), (2.2,1.6,1.6), 'corrugated', scale=2); k.tube((-3.8,1,H_),(-3.8,1,H_+2.6),.28,'steelg',n=12); [k.tube((-5.6,-.3,H_-.2),(-5.55,-.32,.2),.06,'iron',n=6)]; k.done()
    # the hall at the end of everything
    k = K('e_hall'); A = [(cos(t),sin(t)) for t in np.linspace(0,pi,25)]; R0, R1, z0, dep = 5.6, 6.5, 4.6, 1.6
    for s in (-1,1): k.box((s*6.05,.8,z0/2), (.95,dep,z0), 'concrete', b=.05, scale=2); k.box((s*11.5,1.4,5.2), (10.0,2.0,10.4), 'concrete', scale=3); [k.box((s*(8.0+2.4*i),.30,z), (1.5,.12,h), 'glassb' if (i+j)%3 else 'warm') for i in range(3) for j, (z, h) in enumerate(((2.1,3.0),(5.6,1.9),(8.2,1.9)))]; [k.box((s*(6.8+2.4*i),.22,5.2), (.34,.50,10.4), 'tile', b=.04, scale=2) for i in range(5)]; k.box((s*11.5,.35,10.5), (10.2,1.2,.5), 'tile', b=.05, scale=2); k.box((s*11.5,.12,3.9), (10,.10,.42), 'oslo')
    for (a0,b0),(a1,b1) in zip(A, A[1:]):
        P_ = lambda R,a,b,y: (R*a,y,z0+R*b)
        k.face([P_(R0,a1,b1,0),P_(R0,a0,b0,0),P_(R1,a0,b0,0),P_(R1,a1,b1,0)], 'tile'); k.face([P_(R0,a0,b0,0),P_(R0,a1,b1,0),P_(R0,a1,b1,dep),P_(R0,a0,b0,dep)], 'tileD'); k.face([P_(R1,a1,b1,.25),P_(R1,a0,b0,.25),P_(9.2,a0,b0,.25),P_(9.2,a1,b1,.25)], 'concrete', scale=3); k.tube(P_(R1,a0,b0,-.04),P_(R1,a1,b1,-.04),.09,'oslo',n=6,caps=False); k.tube(P_(R0+.45,a0,b0,-.05),P_(R0+.45,a1,b1,-.05),.05,'brass',n=5,caps=False)
        k.face([P_(9.2,a1,b1,.25),P_(9.2,a0,b0,.25),P_(9.2,a0,b0,2.4),P_(9.2,a1,b1,2.4)], 'tile'); k.tube(P_(9.2,a0,b0,.2),P_(9.2,a1,b1,.2),.18,'tile',n=6,caps=False)
    for i in range(1,24,2): a, b = A[i]; k.tube((R0*a,.7,z0+R0*b),(1.9*a,.7,z0+1.9*b),.055,'iron',n=5); (k.face([(R0*a,.75,z0+R0*b),(1.9*a,.75,z0+1.9*b),(1.9*A[min(24,i+2)][0],.75,z0+1.9*A[min(24,i+2)][1]),(R0*A[min(24,i+2)][0],.75,z0+R0*A[min(24,i+2)][1])], 'glowR') if i%4 == 1 and i < 22 else None)
    k.ring((0,.7,z0),1.9,.08,'iron',axis='y',n=30,k=5); k.box((0,.7,z0-.05), (11.2,.30,.30), 'iron', b=.03)
    k.lathe([(0,-.35),(1.45,-.35),(1.55,-.25),(1.55,.05),(1.35,.10),(1.35,.02),(0,.02)][::-1],'oslo',(0,-.35,z0+7.75),axis='y',n=32); k.lathe([(0,0),(1.34,0)],'clockf',(0,-.74,z0+7.75),axis='y',n=32)
    [k.box((1.12*cos(t),-.76,z0+7.75+1.12*sin(t)), (.07 if i%3 else .13,.02,.07 if i%3 else .13), 'dark') for i, t in enumerate(np.linspace(0,2*pi,13)[:-1])]; k.tube((0,-.78,z0+7.75),(-.32,-.78,z0+8.50),.045,'dark',.02,n=5); k.tube((0,-.79,z0+7.75),(-.30,-.79,z0+8.72),.030,'dark',.012,n=5); k.ball((0,-.79,z0+7.75), .08, 'oslo', 8)       # a few minutes to midnight
    for s in (-1,1): [k.lathe([(0,0),(.42,0),(.38,.5),(.20,.9),(.12,1.5),(0,1.9)],'tile',(s*x,.6,10.7),n=8) for x in (7.0,11.6,16.2)]; k.tube((s*3.2,-.6,.0),(s*3.2,-.6,2.4),.05,'steelg',n=6); [k.box((s*(3.9+.8*i),-.5,.5), (.7,.05,.9), 'steelg') for i in range(2)]
    k.box((0,3.4,5), (13,.2,13), 'hole'); [k.box((s*6.2,2.4,4.5), (.2,2.2,9), 'hole') for s in (-1,1)]; k.done()
    # lamps on tall masts, dead or cold
    k = K('e_mast'); k.box((0,0,.15), (.5,.5,.3), 'concrete', b=.03); k.tube((0,0,.2),(0,0,7.2),.09,'steelg',.06,n=8); k.box((0,-.75,7.2), (.09,1.9,.09), 'steelg', b=.01); [k.box((0,y,7.10), (.40,.55,.14), 'iron', b=.03) for y in (-1.45,-.5)]; [k.box((0,y,7.02), (.32,.45,.03), 'cool') for y in (-1.45,-.5)]; k.box((0,0,2.2), (.24,.20,.5), 'steelg', b=.02); k.done()
    # what is left from every line, thrown together: a tram stop roof, a ghost-train ghost, suitcases, a cross
    k = K('e_heap'); r2 = np.random.default_rng(8); k.lathe([(1.9,0),(1.5,.35),(.9,.62),(0,.75)],'tileD',n=11)
    for i in range(26): a, d = r2.uniform(0,6.28), r2.uniform(.2,1.75); k.at(d*cos(a),d*sin(a),.62*(1-d/2)+r2.uniform(0,.2),r2.uniform(0,3),1,r2.uniform(-.7,.7),r2.uniform(-.7,.7)); q = i%6; k.box((0,0,.12), [(.62,.24,.42),(.9,.10,.30),(.40,.40,.40),(1.5,.09,.09),(.5,.34,.16),(.28,.28,.55)][q], ['brown','oslo','tile','rust','teal','stone'][q], b=.02)
    k.at(-.5,.1,.45,.4,1,.28,.12); k.box((0,0,.85), (.14,.10,1.9), 'stoneL', b=.015); k.box((0,0,1.35), (.85,.10,.14), 'stoneL', b=.015); k.at(.8,-.3,.5,-.5,1,-.5,.35); [k.tube((x,0,0),(x,0,2.3),.04,'steelg',n=6) for x in (-.5,.5)]; k.box((0,0,2.0), (1.1,.05,.5), 'bluep', b=.01); k.box((0,-.03,2.0), (.9,.01,.30), 'cream'); k.at(); k.done()
    import pickle, lastbus; hm = bpy.data.materials.new('f_lheads'); hm.use_nodes = True; nt = hm.node_tree; bs = nt.nodes['Principled BSDF']
    def tex(k, data): x = nt.nodes.new('ShaderNodeTexImage'); x.image = bpy.data.images.load(f'{OUT}/f_lheads_{k}.png'); x.image.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; return x
    q = tex('col',0); nt.links.new(q.outputs[0],bs.inputs['Base Color']); nt.links.new(q.outputs[1],bs.inputs['Alpha']); nm = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(tex('nrm',1).outputs[0],nm.inputs['Color']); nt.links.new(nm.outputs[0],bs.inputs['Normal']); sp = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(tex('orm',1).outputs[0],sp.inputs[0]); nt.links.new(sp.outputs[1],bs.inputs['Roughness']); nt.links.new(sp.outputs[2],bs.inputs['Metallic']); nt.links.new(tex('emi',0).outputs[0],bs.inputs['Emission Color']); bs.inputs['Emission Strength'].default_value = 1
    for i_, (n, p) in enumerate((('lb_body','lbody'),('lb_upper','lupper'),('lb_fore','lfore'),('lb_curl','lcurl'))):              # and the faces on it, the same as on the street
        o = alone(n, piece(p)); v, f, u = lastbus.seat(pickle.load(open(f'{OUT}/fair_{p}.pkl','rb'))['heads'], i_*2); me = bpy.data.meshes.new(n+'_h'); me.from_pydata(v,[],f); uv = me.uv_layers.new(name='UVMap').data; [setattr(a,'uv',b) for a, b in zip(uv, [c for q in u for c in q])]; [setattr(q,'use_smooth',True) for q in me.polygons]; me.materials.append(hm); w = bpy.data.objects.new(n+'_h', me); bpy.context.collection.objects.link(w); w.parent = o
if __name__ == '__main__':
    N_.paltex_(); bpy.ops.wm.read_factory_settings(use_empty=True); main(); print({o.name: sum(len(p.vertices)-2 for p in o.data.polygons) for o in bpy.data.objects})
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/end_raw.glb', export_format='GLB', export_image_format='WEBP', export_image_quality=84, export_yup=True)
