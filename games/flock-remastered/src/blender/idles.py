"""What they do when nobody is trying to eat them. One resting pose, a look around and one habit each. Skeleton and motion only. python3 idles.py"""
import os, sys, bpy, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from math import sin, cos, pi
from characters import *
from animate import keys
WHO = ['hero','raincoat','oldman','nurse','butcher','bouncer','cop','punk','hunter','ronin','prepper','collector','tourist','ninja']
S1 = lambda p, o=0: sin(2*pi*(p+o)); T = lambda *a: np.array(a, float)
hold = lambda ph, a=.18, b=.80: keys(ph, [(0,0.),(a,1.),(b,1.),(1,0.)])
def make(name):
    J, sc = CAST[name]()[:2]; enlarge(sc, J); habits(name, build_rig(name+'_rig', J), J)
def habits(name, rig, J):
    h = J['top'][2]/1.8 if name not in ('hero',) else 1.02; sx = J['shL'][0]
    hunch = {'oldman':9,'punk':5,'hunter':4,'prepper':8,'collector':7,'ninja':9}.get(name, 2); wide = {'ninja':1.55,'butcher':1.35,'bouncer':1.35,'hero':1.3,'punk':1.25,'ronin':1.2}.get(name, 1.12)
    side = lambda x: (T(x*(sx+.105), -.03, .84*h), T(x*.35,1,-.2), T(x*.05,-.25,-1))
    R = side(-1); L = side(1)
    if name == 'hero': R = (T(-.33,-.16,.90), T(-.6,1,-.2), T(-.10,-.42,-1)); L = (T(.31,-.02,.90), T(.5,1,-.2), T(0,-.2,-1))
    if name == 'cop': R = (T(-.10,-.25,.94*h), T(-1,.5,-.6), T(.25,-.5,-1)); L = (T(.03,-.26,.96*h), T(1,.5,-.6), T(-.5,-.6,-.7))
    if name == 'bouncer': R = (T(-.34*h,-.20,1.18*h), T(-1,.4,-.8), T(-.20,.30,1))
    if name == 'ronin': L = (T(.20,-.13,.97*h), T(1,.5,-.5), T(-.35,-.9,.25))
    if name == 'ninja': L = (T(.09,-.33,1.10*h), T(1,.4,-.8), T(-.45,-.8,.35)); R = (T(-.27,.13,.92*h), T(-1,.6,0), T(0,.4,-1))
    if name == 'collector': R = (T(-.12,-.23,1.30*h), T(-1,.2,-1), T(.1,-.2,1))
    if name == 'hunter': R = (T(-.13,-.21,1.24*h), T(-1,.3,-1), T(.2,-.5,.8))
    if name == 'tourist': R = (T(-.05,-.27,1.10*h), T(-1,.3,-1), T(.1,-1,-.1)); L = (T(.07,-.26,1.08*h), T(1,.3,-1), T(-.5,-.8,0))
    if name == 'prepper': R = (T(-.15,-.25,1.17*h), T(-1,.3,-1), T(.2,-.6,.7)); L = (T(.15,-.25,1.17*h), T(1,.3,-1), T(-.2,-.6,.7))
    if name == 'butcher': R = (T(.10,-.27,1.13*h), T(-1,-.2,-.6), T(1,.05,.15)); L = (T(-.08,-.30,1.19*h), T(1,-.2,-.6), T(-1,.1,.1))              # arms folded
    mixt = lambda a, b, k: tuple(a[i]*(1-k)+b[i]*k for i in range(3))
    def body(P, sway=0, sp=0, yaw=0, pit=0, head=(0,0,0), lift=0, r=None, l=None, bow=0, step=0):
        """sway: weight from foot to foot. yaw: how far he turns, shared down the spine. head: pitch, tilt, turn."""
        P.torso((.045*sway,0,-.030+lift), (bow*.35,-2.2*sway,yaw*.20), (hunch+sp+bow*.35+pit,2.6*sway,yaw*.30), (hunch*.8+bow*.3+pit,1.2*sway,yaw*.35), (0,0,yaw*.05), (-hunch*1.1+head[0],head[1]-1.2*sway,head[2]))
        for S, x in (('L',1),('R',-1)): P.feet(S, (J['an'+S][0]*wide, J['an'+S][1]+x*.035-.0*step, J['an'+S][2]+max(0,lift-.01)*.95+(max(0,x*step)*.10)), 26*max(0,x*step))
        sh = P.P['chest'] if 0 else None
        for S, q in (('R', r if r is not None else R), ('L', l if l is not None else L)): P.ik(S, 'arm', tuple(q[0]+T(.035*sway,0,max(0,lift)*.9)), tuple(q[1]), tuple(q[2]))
    def rest(P, ph): body(P, sway=.55+.45*S1(ph,.1), sp=1.1*S1(ph*2), head=(1.5*S1(ph,.3),0,9*S1(ph,.55)))
    def look(P, ph):                                                         # over the shoulder, a while, and back
        k = keys(ph,[(0,0.),(.20,1.),(.55,1.),(.72,-.55),(.86,-.55),(1,0.)]); body(P, sway=.55*(1-abs(k)), yaw=46*k, head=(2,0,52*k))
    def habit(P, ph):
        k = hold(ph); n = 6*pi*ph
        if name == 'hero':                                                   # sleeve across the forehead, then a breath
            q = keys(ph,[(0,0.),(.18,1.),(.48,1.),(.64,0.),(1,0.)]); w = keys(ph,[(0,.0),(.2,-1.),(.46,1.),(.6,.4),(1,0.)]); b = keys(ph,[(0,0.),(.62,0.),(.78,1.),(1,0.)]); body(P, sway=.5, pit=-3.5*b, head=(7*q-8*b,0,6*w*q), l=mixt(L,(T(.04+.07*w,-.20,1.665),T(1,-.1,-.4),T(-1,.05,.25)),q))
        elif name == 'raincoat':                                             # two hops, in case there is a puddle
            u = abs(sin(2*pi*ph))*(.25 < 1); z = max(0, sin(4*pi*ph))*hold(ph,.1,.9); body(P, sp=4*(1-z)*k, lift=.12*z-.04*k*(1-z), head=(8*k,0,0), r=mixt(R,(T(-.44,-.06,1.12*h),T(-.5,1,-.3),T(-.8,-.1,-.4)),k*(.4+.6*z)), l=mixt(L,(T(.44,-.06,1.12*h),T(.5,1,-.3),T(.8,-.1,-.4)),k*(.4+.6*z)))
        elif name == 'oldman':                                               # both hands to the small of his back
            body(P, pit=-9*k, head=(-6*k,0,5*sin(n)*k), r=mixt(R,(T(-.13,.17,1.02*h),T(-1,.5,.1),T(.6,.2,-.6)),k), l=mixt(L,(T(.13,.17,1.02*h),T(1,.5,.1),T(-.6,.2,-.6)),k))
        elif name == 'nurse':                                                # ties her hair up again
            body(P, head=(12*k,0,0), r=mixt(R,(T(-.07,.10+.015*sin(n*2),1.67*h),T(-1,.0,.3),T(.7,.3,.2)),k), l=mixt(L,(T(.07,.10-.015*sin(n*2),1.67*h),T(1,.0,.3),T(-.7,.3,.2)),k))
        elif name == 'butcher':                                              # cracks his neck, one side and then the other
            t = keys(ph,[(0,0.),(.2,1.),(.38,1.),(.56,-1.),(.74,-1.),(1,0.)]); body(P, sway=.4*t, head=(3,26*t,-8*t))
        elif name == 'bouncer':                                              # lets the bat bounce on his shoulder
            b = abs(sin(n*1.5))*k; body(P, sway=.6*S1(ph), head=(2*b,0,-14*k), r=(R[0]+T(0,0,.05*b), R[1], R[2]+T(0,-.55*b,0)))
        elif name == 'cop':                                                  # talks into the radio on his shoulder
            body(P, yaw=10*k, head=(9*k,10*k,26*k), l=mixt(L,(T(.15,-.17,1.44*h),T(1,-.1,-1),T(-.2,.2,1)),k), sway=.3*S1(ph*2)*k)
        elif name == 'punk':                                                 # there is always a song going
            b = max(0,sin(8*pi*ph))*k; d = sin(8*pi*ph)*k; body(P, sp=6*b, head=(17*b,0,0), sway=.5*S1(ph*2)*k+.5*(1-k), r=mixt(R,(T(-.20,-.36,1.06*h+.10*d),T(-1,.5,-.5),T(.15,-1,-.2-.3*d)),k), l=mixt(L,(T(.20,-.36,1.06*h-.10*d),T(1,.5,-.5),T(-.15,-1,-.2+.3*d)),k), step=.0)
        elif name == 'hunter':                                               # hand over the eyes, along the horizon
            y = keys(ph,[(0,0.),(.25,-1.),(.7,1.),(.82,1.),(1,0.)]); body(P, yaw=26*y, head=(-2,0,16*y), l=mixt(L,(T(.05,-.19,1.695*h),T(1,-.1,-.2),T(-1,-.15,.05)),k))
        elif name == 'ronin':                                                # one slow bow, thumb on the guard
            b = keys(ph,[(0,0.),(.28,1.),(.55,1.),(.85,0.),(1,0.)]); body(P, bow=34*b, head=(10*b,0,0), r=mixt(R,(T(-.13,-.20-.10*b,(.86-.03*b)*h),T(-1,.6,0),T(.1,-.5,-1)),b))
        elif name == 'ninja':                                                # both hands together, still as a stone, then two quick looks
            z = keys(ph,[(0,0.),(.55,0.),(.60,1.),(.70,1.),(.75,-1.),(.86,-1.),(.92,0.),(1,0.)]); body(P, pit=4*k, head=(6*k*(1-abs(z)),0,42*z), r=mixt(R,(T(-.018,-.27,1.27*h),T(-1,.2,-.7),T(.12,-.15,1)),k), l=mixt(L,(T(.030,-.28,1.22*h),T(1,.2,-.7),T(-.25,-.2,1)),k))
        elif name == 'prepper':                                              # looks up, and holds on to the tin hat
            body(P, pit=-5*k, head=(-24*k,0,12*sin(n*.7)*k), r=mixt(R,(T(-.10,-.05,1.79*h),T(-1,0,.1),T(.6,-.1,.5)),k))
        elif name == 'collector':                                            # counts what he has got
            c = abs(sin(n*1.3)); body(P, yaw=-8*k, head=(20*k,0,8*k), l=mixt(L,(T(.10,-.33,1.16*h+.025*c),T(1,.4,-.8),T(-.3,-.8,.5-.3*c)),k))
        else:                                                                # the tourist finds an angle: down in the knees, tries it upright too
            y = keys(ph,[(0,0.),(.2,-1.),(.45,-1.),(.62,1.),(.85,1.),(1,0.)]); body(P, yaw=30*y, head=(0,0,8*y), lift=0, pit=3*k, r=mixt(R,(T(-.05,-.27,1.53*h),T(-1,.2,-.8),T(.1,-1,.1)),k), l=mixt(L,(T(.07,-.27,1.52*h),T(1,.2,-.8),T(-.5,-.8,.2)),k))
    action(rig, J, name+'|rest', rest, 4.4, 16); action(rig, J, name+'|look', look, 3.4, 20, False); action(rig, J, name+'|habit', habit, {'raincoat':1.5,'ronin':3.4,'punk':3.0,'hero':3.4}.get(name,3.2), 40 if name in ('punk','raincoat','bouncer') else 24, False)
    if name not in ('hero','cop','ronin','ninja'):                                      # frightened in three more ways than hands on the head. Only the upper half is used: the legs go on walking
        # they are seen from behind, so each has an outline of its own: an arm thrown out, a back bent double, an arm pointing the other way
        def ward(P, ph): t = sin(6*pi*ph); body(P, yaw=20, pit=-5, head=(3+1.5*t,12,-32), l=(T(.47,-.34,(1.42+.014*t)*h),T(.4,.8,-.8),T(.25,-.35,1)), r=R if name in ('bouncer','collector','tourist') else (T(-.06,-.25,1.18*h),T(-1,.6,-.8),T(.5,-.4,.5)))
        def gasp(P, ph): t = sin(4*pi*ph); body(P, sp=15, pit=11+1.0*t, head=(4,0,6*sin(2*pi*ph)), l=(T(.05,-.36,1.27*h+.004*t),T(.8,.5,-1),T(-.55,.05,.8)), r=R if name in ('bouncer','tourist') else (T(-.05,-.37,1.25*h+.004*t),T(-.8,.5,-1),T(.55,.05,.8)))
        def point(P, ph): t = sin(6*pi*ph); body(P, yaw=-16, sp=2, pit=-2+2*t, head=(-6,-6,-20), r=(T(-.50,-.36-.03*t,(1.46+.012*t)*h),T(-.3,.8,-.8),T(-.62,-.75,.12)), l=(T(.27,-.06,1.02*h),T(1,.7,0),T(-.6,-.1,-.5)))
        action(rig, J, name+'|ward', ward, 1.3, 12); action(rig, J, name+'|gasp', gasp, 1.7, 14); action(rig, J, name+'|point', point, 1.1, 12)
    if name == 'hero':
        def gunrest(P, ph): body(P, sway=.55+.45*S1(ph,.1), sp=1.1*S1(ph*2), head=(1.5*S1(ph,.3),0,9*S1(ph,.55)), r=(T(-.13,-.26,1.02),T(-1,.5,-.9),T(.42,-.75,-.75)), l=(T(.10,-.47,.86),T(1,.2,-1),T(-.6,-.8,.1)))
        action(rig, J, 'hero|gunrest', gunrest, 4.4, 16)
def main():
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30
    for n in WHO: make(n)
    f = f'{OUT}/idles_raw.glb'; bpy.ops.export_scene.gltf(filepath=f, export_format='GLB', export_animation_mode='NLA_TRACKS', export_optimize_animation_size=True, export_def_bones=False, export_yup=True, export_force_sampling=True, export_frame_step=2)
    # A clip is seventeen turning bones and one moving hip: twelve pictures a second, sixteen bits a number. Read by src/idle.js.
    import json, struct
    b = open(f, 'rb').read(); l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20+l]); B = b[28+l:]; order = [q[0] for q in BONES]; head = []; out = b''
    def acc(i): a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; n = {'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']]; return np.frombuffer(B, np.float32, a['count']*n, v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1, n)
    for a in j['animations']:
        tr = {(j['nodes'][c['target']['node']]['name'], c['target']['path']): (acc(a['samplers'][c['sampler']]['input'])[:,0], acc(a['samplers'][c['sampler']]['output'])) for c in a['channels']}; dur = max(float(t[-1]) for t, _ in tr.values()); n = max(2, round(dur*12)+1); at = np.linspace(0, dur, n)
        def sample(b, p): t, v = tr[(b,p)]; v = v.copy(); [v.__setitem__(k, -v[k]) for k in range(1, len(v)) if p == 'rotation' and v[k]@v[k-1] < 0]; q = np.stack([np.interp(at, t, v[:,k]) for k in range(v.shape[1])], 1); return q/np.linalg.norm(q, axis=1, keepdims=True) if p == 'rotation' else q
        head.append([a['name'], round(dur, 4), n]); out += np.concatenate([sample(b, 'rotation') for b in order], 1).__mul__(32767).round().astype('<i2').tobytes() + (sample('hips', 'translation')*16384).round().astype('<i2').tobytes()
    h = json.dumps(dict(bones=order, clips=head), separators=(',',':')).encode(); h += b' '*(-(len(h)+4) % 2); open(f'{ASSETS}/idles.bin', 'wb').write(struct.pack('<I', len(h)) + h + out); print('KB', os.path.getsize(f'{ASSETS}/idles.bin')/1024)
if __name__ == '__main__': main()
