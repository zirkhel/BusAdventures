"""Hand-keyed motion written as functions of time (0..1). Every clip is solved with IK in rig.Pose."""
from rig import *
S1 = lambda p, o=0: sin(2*pi*(p+o)); C1 = lambda p, o=0: cos(2*pi*(p+o))
sm = lambda x, a, b: (lambda t: t*t*(3-2*t))(min(max((x-a)/(b-a), 0), 1))
lerp = lambda a, b, t: a + (b-a)*t
def keys(ph, ks):
    """Interpolate a list of (time, value or tuple)."""
    for (t0, a), (t1, b) in zip(ks, ks[1:]):
        if ph <= t1:
            t = sm(ph, t0, t1); return tuple(lerp(x, y, t) for x, y in zip(a, b)) if isinstance(a, tuple) else lerp(a, b, t)
    return ks[-1][1]

def gait(P, J, ph, stride, lift, stance=.6, width=1.0, toeout=0, drag=None, heel=22):
    for S, o in (('L', 0), ('R', .5)):
        q = (ph + o) % 1; an = J['an'+S]; L = lift*(drag.get(S, 1) if drag else 1)
        if q < stance: t = q/stance; y = lerp(-stride, stride, t); z = 0; pit = lerp(-heel*.7, 0, min(t/.18, 1)) + heel*1.3*max(0, (t-.72)/.28); z = .055*max(0, (t-.72)/.28)
        else: t = (q-stance)/(1-stance); y = lerp(stride, -stride, sm(t, 0, 1)); z = L*sin(pi*t) + .055*(1-t); pit = lerp(heel*1.3, -heel*.7, t)
        P.feet(S, (an[0]*width, an[1]+y, an[2]+z), pit if not (drag and drag.get(S, 1) < .4) else 12)

def animate(name, rig, J):
    h = J['top'][2]/1.8; V3 = Vector
    A = lambda n, f, d, k, loop=True: action(rig, J, n, f, d, k, loop)
    if name == 'hero':
        def body(P, ph, bob=1): P.torso((0.018*S1(ph,.0), 0, -.045+.016*C1(ph*2,.1)*bob), (3, 0, 5*S1(ph,.25)), (3, 1.5*S1(ph), -5*S1(ph,.25)), (2, -1.5*S1(ph), -4*S1(ph,.25)), (0,0,2*S1(ph,.25)), (-3,0,2*S1(ph,.25)))
        def armL(P, ph): s = S1(ph,.25); P.chain('L', 'arm', (.42, -.34*s+.05, -1), (.10, -.55*s-.42, -1))
        def walk(P, ph):
            body(P, ph); gait(P, J, ph, .24, .10); armL(P, ph)
            P.ik('R', 'arm', (-.36, -.27, 1.27+.018*C1(ph*2)), (-1,.5,-1), (-.42,-.38,.83))              # bat ready at the shoulder
        def swing(P, ph):
            yaw = keys(ph, [(0, 0.), (.16, -48.), (.42, 62.), (.62, 70.), (1, 0.)]); dip = keys(ph, [(0, 0.), (.4, 1.), (1, 0.)])
            P.torso((0, -.10*dip, -.05-.07*dip), (4+10*dip, 0, yaw*.35), (4*dip, 0, yaw*.3), (4*dip, 0, yaw*.4), (0,0,-yaw*.4), (-8*dip,0,-yaw*.4))
            P.feet('L', (J['anL'][0]*1.1, J['anL'][1]-.30*dip-.05, J['anL'][2])); P.feet('R', (J['anR'][0]*1.15, J['anR'][1]+.24*dip+.04, J['anR'][2]+.03*dip), 22*dip)
            hx, hy, hz = keys(ph, [(0, (-.36,-.27,1.27)), (.16, (-.50,.16,1.52)), (.30, (-.34,-.62,1.24)), (.42, (.26,-.60,1.08)), (.62, (.42,-.34,1.0)), (1, (-.36,-.27,1.27))])
            d = keys(ph, [(0, (-.42,-.38,.83)), (.16, (-.2,.75,.6)), (.30, (-.55,-.9,.1)), (.42, (.75,-.65,-.15)), (.62, (.95,.2,-.1)), (1, (-.42,-.38,.83))])
            P.ik('R', 'arm', (hx, hy, hz), (-1,.6,-1), d); P.ik('L', 'arm', (hx+.09, hy+.02, hz-.03) if .1 < ph < .55 else keys(ph, [(0,(.38,-.08,.98)),(.1,(-.41,.18,1.49)),(.55,(.45,-.38,.97)),(1,(.38,-.08,.98))]), (1,.6,-1), d if .1 < ph < .55 else (.1,-.3,-1))
        def hold(P, rec, ph):
            g = V3((-.115, -.36+.15*rec, 1.24+.05*rec)); P.ik('R', 'arm', g, (-1,.4,-.9), (.35,-1,-.12+.35*rec)); P.ik('L', 'arm', (.085, -.60+.13*rec, 1.235+.075*rec), (1,.1,-1), (-.55,-1,.35))
        def gun(P, ph): body(P, ph, .7); gait(P, J, ph, .24, .10); hold(P, 0, ph)
        def fire(P, ph):
            r = keys(ph, [(0, 0.), (.12, 1.), (.38, .35), (1, 0.)]); P.torso((0, .05*r, -.06-.02*r), (2-6*r,0,0), (-5*r,0,-4*r), (-7*r,0,-5*r), (0,0,4*r), (4*r,0,4*r))
            P.feet('L', (J['anL'][0]*1.1, J['anL'][1]-.20, J['anL'][2])); P.feet('R', (J['anR'][0]*1.2, J['anR'][1]+.2, J['anR'][2]+.02), 12); hold(P, r, ph)
        def fall(P, ph):
            k = keys(ph, [(0,0.),(.45,.55),(.75,1.),(1,1.)]); P.torso((0,-.05*k,-.05-.47*k), (12*k,0,0), (16*k,0,0), (18*k,0,0), (10*k,0,0), (22*k,0,0))
            P.feet('L', (J['anL'][0], J['anL'][1]-.14, J['anL'][2])); P.ik('R', 'leg', (J['anR'][0]*1.1, .42*k+.02, .09+.03*k), (-.15,-1,-.5), (0,.2,-1) if k>.5 else (0,-1,-.4))
            P.chain('L','arm',(.35,-.25,-1),(.05,-.5-.3*k,-1)); P.chain('R','arm',(-.35,-.3,-1),(-.05,-.35,-1),(0,-.9,-.4))
        def idle(P, ph):
            P.torso((.012*S1(ph),0,-.05+.008*C1(ph)), (2,0,4), (3+1.2*S1(ph),0,-3), (2,0,-3), (0,0,0), (-3,0,9*S1(ph,.1))); P.feet('L',(J['anL'][0]*1.25,J['anL'][1]-.12,J['anL'][2])); P.feet('R',(J['anR'][0]*1.3,J['anR'][1]+.14,J['anR'][2]),0)
            P.chain('L','arm',(.42,-.05,-1),(.10,-.45,-1)); P.ik('R','arm',(-.36,-.27,1.27+.008*S1(ph)),(-1,.5,-1),(-.42,-.38,.83))
        def ready(P, ph):                                                     # weighs the bat, then puts it on the shoulder
            k = keys(ph,[(0,0.),(.3,0.),(.75,1.),(1,1.)]); P.torso((0,0,-.05),(2,0,4),(8-5*k,0,-3),(4-2*k,0,-3),(0,0,0),(18-22*k,0,0)); P.feet('L',(J['anL'][0]*1.25,J['anL'][1]-.12,J['anL'][2])); P.feet('R',(J['anR'][0]*1.3,J['anR'][1]+.14,J['anR'][2]),0)
            hx,hy,hz = keys(ph,[(0,(-.16,-.40,1.0)),(.3,(-.16,-.42,1.03)),(.75,(-.36,-.27,1.29)),(1,(-.36,-.27,1.27))]); d = keys(ph,[(0,(.95,-.25,-.1)),(.3,(.95,-.25,-.05)),(.75,(-.42,-.38,.83)),(1,(-.42,-.38,.83))]); P.ik('R','arm',(hx,hy,hz),(-1,.5,-1),d); P.ik('L','arm',(.12+.2*k,-.42+.35*k,1.0-.05*k),(1,.4,-1),(-.6+.7*k,-.5,-.2-.8*k))
        A('idle', idle, 2.6, 16); A('ready', ready, 1.5, 18, False)
        A('walk', walk, 1.05, 20); A('swing', swing, .42, 14, False); A('gunwalk', gun, 1.05, 20); A('fire', fire, .34, 9, False); A('kneel', fall, 1.6, 16, False)
    elif name in ('raincoat', 'oldman', 'nurse', 'butcher', 'bouncer', 'cop', 'punk', 'hunter'):
        st = dict(raincoat=(.24,.95), oldman=(.17,1.1), nurse=(.23,1.0), butcher=(.22,1.1), bouncer=(.24,1.12), cop=(.24,1.0), punk=(.25,1.05), hunter=(.24,1.08))[name]; hunch = {'oldman':9,'punk':5,'hunter':4}.get(name,2)
        def pistol(P, up, k=0): P.ik('R','arm',(-.05,-.30-.22*up,(1.02+.42*up+.05*k)*h),(-1,.3,-1),(.05,-1,-.75*(1-up)+.35*k)); P.ik('L','arm',(.03,-.27-.22*up,(1.0+.42*up+.04*k)*h),(1,.3,-1),(-.45,-1,-.5*(1-up)+.2*k))
        def walk(P, ph):
            look = 16*sin(2*pi*ph) if name != 'oldman' else 7*sin(2*pi*ph)
            P.torso((.015*S1(ph),0,-.035+.014*C1(ph*2,.1)), (3+hunch*.4,0,5*S1(ph,.25)), (hunch,1.5*S1(ph),-5*S1(ph,.25)), (hunch*.8,-1.5*S1(ph),-4*S1(ph,.25)), (0,0,0), (-hunch*1.1,0,look)); gait(P, J, ph, st[0], .09)
            s = S1(ph,.25)
            if name == 'raincoat': P.ik('L','arm',(.11,-.20,1.17),(1,.3,-1),(-.2,-.6,.7)); P.ik('R','arm',(-.11,-.20,1.17),(-1,.3,-1),(.2,-.6,.7))    # holding the pack straps
            elif name == 'nurse': P.chain('L','arm',(.35,-.36*s,-1),(.08,-.5*s-.35,-1)); P.chain('R','arm',(-.35,.36*s,-1),(-.08,.5*s-.35,-1))
            elif name == 'butcher': P.chain('L','arm',(.55,-.30*s,-1),(.18,-.42*s-.3,-1)); P.chain('R','arm',(-.55,.30*s,-1),(-.18,.42*s-.3,-1))
            elif name == 'bouncer': P.chain('L','arm',(.62,-.24*s,-1),(.10,-.35*s-.35,-1)); P.ik('R','arm',(-.34*h,-.20+.03*s,1.18*h),(-1,.4,-.8),(-.20,.30,1))      # the bat over the shoulder
            elif name == 'cop': pistol(P, 0)
            elif name == 'punk': P.chain('L','arm',(.40,-.42*s,-1),(-.10,-.5*s-.55,-1)); P.chain('R','arm',(-.40,.42*s,-1),(.10,.5*s-.55,-1))
            elif name == 'hunter': P.ik('R','arm',(-.13,-.21,1.24*h),(-1,.3,-1),(.2,-.5,.8)); P.chain('L','arm',(.36,-.30*s,-1),(.08,-.42*s-.35,-1))        # a thumb under the rifle sling
            else: P.chain('L','arm',(.3,-.2*s,-1),(.05,-.3*s-.3,-1)); P.ik('R','arm',(-.03,-.27,1.22),(-1,.2,-1),(.7,-.3,.5))
        def scared(P, ph):
            t = 2*S1(ph*3); P.torso((0,.05,-.13), (6,0,t), (14,0,t), (16,0,-t), (0,0,0), (-6,0,4*S1(ph)))
            for S,x in (('L',1),('R',-1)): P.feet(S,(J['an'+S][0]*1.15,J['an'+S][1]+x*.08,J['an'+S][2])); P.ik(S,'arm',(x*.10,-.24,1.44*h+.008*t),(x,.1,-1),(-x*.35,-.2,.9))
        def taken(P, ph):
            k = keys(ph, [(0,0.),(.3,.3),(.72,1.),(1,1.)]); w = S1(ph*4)*(1-k*.7)
            P.torso((0,.35*k,-.035-.72*k), (-78*k,0,10*w), (-6*k+8*w,0,0), (-4*k,0,12*w), (10*k,0,0), (18*k,0,16*w))
            for S,x in (('L',1),('R',-1)): r = P.root(S,'leg')[1]; P.chain(S,'leg',(x*.25,-.8*k-.05,-1+.9*k-.15*w*x),(x*.15,-.9*k,-1+.75*k)); P.chain(S,'arm',(x*.9,-.6+.3*w*x,.5*(1-k)+.1),(x*.4,-.5,.8*(1-k)+.2+.3*w))
        def idle(P, ph):
            P.torso((.01*S1(ph),0,-.03+.006*C1(ph)),(1,0,0),(hunch,0,0),(hunch*.8,0,0),(0,0,0),(-hunch*1.1,0,24*S1(ph))); [P.feet(S,(J['an'+S][0]*1.1,J['an'+S][1]+x*.03,J['an'+S][2])) for S,x in (('L',1),('R',-1))]
            for S,x in (('L',1),('R',-1)): P.ik(S,'arm',(x*.07,-.23,1.12*h),(x,.2,-1),(-x*.6,-.4,.3))
        def shoot(P, ph):
            up = keys(ph,[(0,0.),(.30,1.),(.74,1.),(1,0.)]); k = keys(ph,[(0,0.),(.40,0.),(.45,1.),(.62,.1),(1,0.)]); P.torso((0,-.03*up,-.05-.03*up),(3,0,0),(4-4*k,0,0),(3-5*k,0,0),(0,0,0),(-4,0,0)); P.feet('L',(J['anL'][0]*1.2,J['anL'][1]-.16,J['anL'][2])); P.feet('R',(J['anR'][0]*1.3,J['anR'][1]+.16,J['anR'][2]+.01),8); pistol(P, up, k)
        if name == 'cop': A('shoot', shoot, 1.1, 24, False)
        A('idle', idle, 3.0, 18); A('walk', walk, st[1], 20); A('scared', scared, 1.2, 16); A('taken', taken, 1.3, 20, False)
    elif name == 'soldier':
        def guardfeet(P): P.feet('L',(J['anL'][0]*1.15,J['anL'][1]-.05,J['anL'][2])); P.feet('R',(J['anR'][0]*1.2,J['anR'][1]+.05,J['anR'][2]),4)
        def carry(P, o=0): P.ik('R','arm',(-.15,-.27,1.13*h+o),(-1,.3,-1),(.75,-.45,.35)); P.ik('L','arm',(.15,-.33,1.26*h+o),(1,.2,-1),(-.65,-.35,.3))
        def idle(P, ph):
            P.torso((.006*S1(ph),0,-.02+.005*C1(ph)),(1,0,3),(1+.8*S1(ph),0,-2),(1,0,-1),(0,0,0),(-1,0,5*S1(ph,.15))); guardfeet(P); carry(P, .004*S1(ph))
        def salute(P, ph):
            k = keys(ph,[(0,0.),(.16,1.),(.78,1.),(1,0.)]); P.torso((0,0,-.02),(0,0,3*(1-k)),(-1.5*k,0,0),(-2*k,0,0),(0,0,0),(-2*k,0,0)); guardfeet(P); carry(P); a = np.array((-.15,-.27,1.13*h)); b = np.array((-.115,-.155,1.70*h)); d0 = np.array((.75,-.45,.35)); d1 = np.array((.80,.10,.45)); P.ik('R','arm',tuple(a+(b-a)*k),(-1,.1,-.5),tuple(d0+(d1-d0)*k))
        def walk(P, ph):                                                      # what is left of a drill step
            P.torso((.05*S1(ph,.05),0,-.07+.02*C1(ph*2,.1)),(6,5*S1(ph),8*S1(ph,.25)),(10,-4*S1(ph),-6*S1(ph)),(9,7+4*S1(ph,.1),-8*S1(ph,.2)),(0,-5,0),(-8,-20+6*S1(ph,.3),8*S1(ph))); gait(P,J,ph,.20,.10,.62,1.0,drag={'R':.3},heel=15)
            P.chain('L','arm',(.30,-.95,-.10+.07*S1(ph)),(-.05,-1,.12+.10*S1(ph,.2)),(-.1,-.75,-.6)); P.chain('R','arm',(-.36,-.85+.1*S1(ph),-.35),(.05,-1,-.05+.12*S1(ph,.4)),(.1,-.6,-.8))
        A('idle', idle, 3.2, 14); A('salute', salute, 2.6, 22, False); A('walk', walk, 1.2, 20)
    elif name == 'crawler':
        def low(P, ph, side=0): P.torso((.05*S1(ph), 0, -.80), (82, 0, 9*S1(ph)), (-8, 0, 8*S1(ph)), (-22, 5*S1(ph), 7*S1(ph)), (-22,0,0), (-34, 10*S1(ph,.2), -8*S1(ph)))
        def legs(P, ph): P.chain('L','leg',(.2,.95,-.10+.03*S1(ph)),(.2,1,-.05)); P.chain('R','leg',(-.25,.95,-.10),(-.2,1,-.05))
        def crawl(P, ph):
            low(P, ph); legs(P, ph)
            for S,x,o in (('L',1,0),('R',-1,.5)):
                q = (ph+o)%1
                if q < .58: t = q/.58; y = lerp(-.98,-.42,t); z = .05
                else: t = (q-.58)/.42; y = lerp(-.42,-.98,sm(t,0,1)); z = .05+.2*sin(pi*t)
                P.ik(S,'arm',(x*(.33+.06*sin(pi*q)), y, z),(x*.9,.35,.9),(-x*.1,-1,-.25))
        def hit(P, ph): r = keys(ph,[(0,0.),(.25,1.),(1,0.)]); low(P,.0); P.Q['head'] = P.Q['head'] @ E3(-28*r,18*r,0); legs(P,0); [P.ik(S,'arm',(x*.38,-.55+.2*r,.05+.25*r),(x*.9,.35,.9),(0,-1,-.2)) for S,x in (('L',1),('R',-1))]
        def die(P, ph):
            k = sm(ph,0,.6); P.torso((0,.35*k,-.80+.12*sin(pi*min(ph/.6,1))), (82+0*k,170*k,0),(-8,0,0),(-22+18*k,0,0),(-22*(1-k),0,0),(-34+30*k,0,0)); legs(P,0)
            for S,x in (('L',1),('R',-1)): P.chain(S,'arm',(-x*.9 if k>.5 else x*.9,-.7+.3*k,.2*(1-k)-.05),(-x*.6 if k>.5 else x*.4,-.8,-.1))
        A('walk', crawl, 1.0, 20); A('hit', hit, .4, 8, False); A('die', die, .8, 14, False)
    else:
        run = name == 'runner'; bs = name == 'boss'; br = name in ('brute', 'boss'); gd = name == 'guard'; bd = name == 'bride'; ins = name == 'inspector'
        def walk(P, ph):
            if run:
                P.torso((.02*S1(ph),0,-.09+.035*C1(ph*2,.18)),(17,0,9*S1(ph,.25)),(12,2*S1(ph),-9*S1(ph,.25)),(10,0,-9*S1(ph,.25)),(-6,0,0),(-30,7*S1(ph*2),6*S1(ph,.25))); gait(P,J,ph,.40,.30,.42,.8,heel=36)
                for S,x,o in (('L',1,.25),('R',-1,.75)): s=S1(ph,o); P.chain(S,'arm',(x*(.62-.1*s),-.42-.45*s,-.45+.35*max(-s,0)),(x*.18,-.95,.25+.45*s),(-x*.2,-.8,-.45))
            elif br:
                P.torso((.075*S1(ph),0,-.10+.03*C1(ph*2,.12)),(8,5*S1(ph),8*S1(ph,.25)),(8,-4*S1(ph),-7*S1(ph,.25)),(8,-5*S1(ph),-10*S1(ph,.25)),(0,0,0),(-16,4*S1(ph),8*S1(ph,.25))); gait(P,J,ph,.27,.12,.64,1.1,heel=14)
                for S,x,o in (('L',1,.25),('R',-1,.75)): s=S1(ph,o); P.chain(S,'arm',(x*.72,-.38*s-.1,-1),(x*.10,-.42*s-.55,-1),(-x*.25,-.4,-1))
            elif gd:                                                          # shield up, marching
                P.torso((.02*S1(ph),0,-.08+.02*C1(ph*2,.1)),(4,0,14+4*S1(ph,.25)),(8,0,8),(8,0,4),(0,0,-8),(-12,0,-16)); gait(P,J,ph,.22,.11,.6,1.1,heel=18)
                P.ik('L','arm',(.10,-.44,1.22*h+.012*C1(ph*2)),(1,.1,-.8),(-.35,-.3,.9)); P.chain('R','arm',(-.4,-.2*S1(ph),-1),(-.15,-.7,-.5+.2*S1(ph)))
            elif bd:
                P.torso((.03*S1(ph),0,-.03+.015*C1(ph*2,.1)),(2,0,6*S1(ph,.25)),(4,3*S1(ph),-5*S1(ph)),(4,0,-5*S1(ph)),(0,10,0),(-4,20+4*S1(ph),8*S1(ph))); gait(P,J,ph,.18,.07,.62,.9,heel=12)
                for S,x,o in (('L',1,0),('R',-1,.4)): P.chain(S,'arm',(x*.22,-1,-.22+.08*S1(ph,o)),(-x*.10,-1,.18+.12*S1(ph,o)),(0,-.8,-.6))
            elif ins:                                                         # upright, one hand demanding your ticket
                P.torso((.02*S1(ph),0,-.05+.02*C1(ph*2,.1)),(2,0,6*S1(ph,.25)),(3,0,-5*S1(ph,.25)),(4,0,-5*S1(ph,.25)),(4,0,0),(2,-10,6*S1(ph))); gait(P,J,ph,.24,.10,.6,.95,heel=20)
                P.chain('L','arm',(.12,-1,-.12+.05*S1(ph)),(-.12,-1,.06),(0,-1,.35)); P.chain('R','arm',(-.4,.3*S1(ph),-1),(-.05,-.4,-1))
            else:
                P.torso((.045*S1(ph,.05),0,-.06+.02*C1(ph*2,.1)),(4,4*S1(ph),7*S1(ph,.25)),(8,-3*S1(ph),-5*S1(ph)),(11,6+4*S1(ph,.1),-9*S1(ph,.2)),(0,-6,0),(-8,-17+6*S1(ph,.3),10*S1(ph))); gait(P,J,ph,.21,.11,.62,1.0,drag={'R':.25},heel=16)
                P.chain('L','arm',(.32,-.95,-.32+.08*S1(ph)),(-.1,-1,.10+.12*S1(ph,.2)),(-.1,-.75,-.65)); P.chain('R','arm',(-.42,-.62+.1*S1(ph),-.75),(.05,-1,-.30+.14*S1(ph,.4)),(.1,-.5,-.9))
        def hit(P, ph):
            r = keys(ph,[(0,0.),(.22,1.),(.55,.6),(1,0.)]); P.torso((0,.16*r,-.06-.05*r),(4-16*r,0,12*r),(8-16*r,0,14*r),(8-18*r,0,16*r),(-10*r,0,0),(-10-22*r,0,28*r))
            P.feet('L',(J['anL'][0]*1.1,J['anL'][1]-.08,J['anL'][2])); P.feet('R',(J['anR'][0]*1.2,J['anR'][1]+.12+.16*r,J['anR'][2]),10*r)
            for S,x in (('L',1),('R',-1)): P.chain(S,'arm',(x*(.5+.4*r),-.6-.2*r,-.5+.5*r),(x*.2,-.9,.1+.5*r))
        def die(P, ph):          # thrown backwards, lands on the back
            k = keys(ph,[(0,0.),(.55,1.),(.68,.94),(.8,1.),(1,1.)]); z0 = -(J['hips'][2]-(.42 if bs else .24 if br else .15)); P.torso((0,.75*k,z0*k+.18*sin(pi*min(ph/.55,1))),(-88*k,0,24*k),(-8*sin(pi*min(ph/.6,1)),0,6*k),(-6*k,0,10*k),(-8*(1-k)-4,0,0),(-26*sin(pi*min(ph/.5,1)),0,34*k))
            fl = sin(pi*min(ph/.6,1))
            P.chain('L','leg',(.22,-.85*k-.5*fl,-1+k*.98+.4*fl),(.12,-.9*k+.2*fl,-1+.92*k)); P.chain('R','leg',(-.3,-.8*k-.6*fl,-1+k*1.25+.3*fl),(-.05,-.9*k,-1+.35*k))
            P.chain('L','arm',(.85,-.55*(1-k)+.35*k,.35*fl-.06),(.7,.1,.5*fl-.06)); P.chain('R','arm',(-.9,-.5*(1-k)-.1*k,.4*fl-.06),(-.45,-.7*k,.5*fl-.05))
        def grab(P, ph):
            a = S1(ph*2); P.torso((0,-.15,-.12),(22,0,0),(16,0,6*a),(12,0,8*a),(0,0,0),(-10+16*a,0,8*a)); P.feet('L',(J['anL'][0]*1.1,J['anL'][1]-.28,J['anL'][2])); P.feet('R',(J['anR'][0]*1.1,J['anR'][1]+.22,J['anR'][2]+.03),18)
            for S,x in (('L',1),('R',-1)): P.chain(S,'arm',(x*.3,-1,-.25+.1*a*x),(-x*.25,-1,-.35+.2*a*x))
        def idle(P, ph):
            P.torso((.03*S1(ph),0,-.05),(3,4*S1(ph),0),(8,-3*S1(ph),4*S1(ph)),(12,5*S1(ph),0),(4,-6,0),(16,-14+6*S1(ph,.2),6*S1(ph))); [P.feet(S,(J['an'+S][0]*1.1,J['an'+S][1]+x*.06,J['an'+S][2])) for S,x in (('L',1),('R',-1))]
            for S,x in (('L',1),('R',-1)): P.chain(S,'arm',(x*.22,-.1+.05*S1(ph),-1),(x*.05,-.3,-1))
        if bs:
            def throw(P, ph):
                k = keys(ph,[(0,0.),(.45,1.),(.62,-1.),(1,0.)]); P.torso((0,.08*k,-.14),(8-10*k,0,-16*k),(10-12*k,0,-18*k),(8-12*k,0,-22*k),(0,0,0),(-14,0,34*k)); P.feet('L',(J['anL'][0]*1.15,J['anL'][1]-.30,J['anL'][2])); P.feet('R',(J['anR'][0]*1.15,J['anR'][1]+.28,J['anR'][2]),14)
                y = keys(ph,[(0,(-.95,-.45,1.2)),(.45,(-.95,.55,2.45)),(.62,(-.45,-1.35,1.25)),(1,(-.95,-.45,1.2))]); P.ik('R','arm',y,(-1,.4,-.4)); P.chain('L','arm',(.8,-.5*k-.4,-.7),(.3,-.7,-.5))
            def roar(P, ph):
                k = keys(ph,[(0,0.),(.25,1.),(.75,1.),(1,0.)]); t = S1(ph*9)*k; P.torso((0,-.05*k,-.10),(10*k,0,0),(12-24*k,0,2*t),(8-18*k,0,2*t),(0,0,0),(-14-22*k,0,5*t)); [P.feet(S,(J['an'+S][0]*1.35,J['an'+S][1]+x*.1,J['an'+S][2])) for S,x in (('L',1),('R',-1))]; [P.chain(S,'arm',(x*(.6+.5*k),-.3+.4*k,-1+.8*k),(x*.5,-.6,-.6+1.2*k)) for S,x in (('L',1),('R',-1))]
            A('throw', throw, 1.0, 18, False); A('roar', roar, 1.7, 30, False)
        if run:                                                              # the courier, on his bike
            def ride(P, ph):
                P.torso((0,.12,.0),(34,0,3*S1(ph)),(12,0,0),(8,0,0),(-8,0,0),(-40,0,5*S1(ph)))
                for S,x,o in (('L',1,0),('R',-1,.5)): a = 2*pi*(ph+o); P.feet(S,(x*.11,.05-.17*sin(a),.30+.17*cos(a)),-10); P.ik(S,'arm',(x*.24,-.42,.98),(x,.3,-.6),(0,-1,-.3))
            A('ride', ride, .5, 14)
        A('idle', idle, 2.8, 16)
        A('walk', walk, .56 if run else 1.35 if br else 1.15, 20); A('hit', hit, .4, 9, False); A('die', die, .85, 18, False); A('grab', grab, .7, 12)

# ── the knife: one way of using it for each passenger. `low` is the same thing against something that crawls. ──
STAB = dict(oldman=1.75, raincoat=1.5, nurse=1.35, butcher=1.5, bouncer=1.5, cop=1.4, punk=1.5, hunter=1.7)
def stab(name, rig, J):
    h = J['top'][2]/1.8
    def stand(P, lean, turn, low, sink=0, step=.30): P.torso((0,-.14*lean-.10*low,-.05-.06*lean-.34*low-sink), (10*lean+22*low,0,turn), (10*lean+16*low,0,turn*.6), (8*lean+10*low,0,turn*.5), (0,0,0), (-14*lean-14*low,0,-turn*1.1)); P.feet('L',(J['anL'][0]*1.2,J['anL'][1]-step,J['anL'][2])); P.feet('R',(J['anR'][0]*1.3,J['anR'][1]+.24,J['anR'][2]+.03),16)
    def T(P, S, p, d, low, pole=None): x = 1 if S == 'L' else -1; P.ik(S,'arm',(p[0], p[1]-.05*low, (p[2]-.72*low)*h), pole or (x,.5,-.8), (d[0], d[1], d[2]-.7*low))
    def oldman(P, ph, low):      # takes hold of the collar, puts it in under the ribs, lifts, and pulls it out again
        k = keys(ph,[(0,0.),(.20,.25),(.32,.2),(.42,1.),(.60,1.05),(.70,.5),(1,0.)]); tw = keys(ph,[(0,0.),(.30,-22.),(.42,16.),(.60,20.),(.72,-6.),(1,0.)]); stand(P, k, tw, low)
        T(P,'R', keys(ph,[(0,(-.12,-.20,1.0)),(.18,(-.20,-.08,.98)),(.32,(-.26,.06,.96)),(.42,(-.06,-.50,1.10)),(.50,(-.05,-.51,1.12)),(.62,(-.03,-.50,1.27)),(.72,(-.22,-.20,1.10)),(1,(-.20,-.12,.86))]), keys(ph,[(0,(0,-.6,-.6)),(.18,(0,-1,0)),(.32,(.1,-1,.1)),(.42,(.12,-1,.28)),(.62,(.1,-.9,.55)),(.72,(0,-1,.1)),(1,(0,-.5,-.9))]), low)
        T(P,'L', keys(ph,[(0,(.12,-.22,1.1)),(.22,(.10,-.50,1.40)),(.62,(.08,-.46,1.40)),(.74,(.12,-.56,1.36)),(1,(.18,-.14,.92))]), keys(ph,[(0,(0,-1,.2)),(.22,(-.3,-1,.1)),(.74,(-.1,-1,.2)),(1,(0,-.4,-1))]), low)
    def raincoat(P, ph, low):    # both hands over her head, eyes shut, again and again and again
        up = keys(ph,[(0,0.),(.12,1.),(.21,-1.),(.30,.9),(.38,-1.),(.46,.85),(.54,-1.),(.62,.8),(.70,-1.),(.84,-.2),(1,-.4)]); k = .5-.5*up; hop = .05*max(up,0); stand(P, .15+.95*k, 9*sin(ph*19), low, -hop, .24)
        y, z = lerp(-.02,-.50,k), lerp(1.66,1.16,k); d = (0, lerp(-.25,-.80,k), lerp(1.0,-.62,k)); T(P,'R',(-.035,y,z),d,low,(-1,.3,-.4)); T(P,'L',(.035,y+.015,z-.05),d,low,(1,.3,-.4))
    def nurse(P, ph, low):       # knows exactly where: one cut across, one straight in, done
        tw = keys(ph,[(0,0.),(.16,38.),(.30,-34.),(.44,-40.),(.60,26.),(.74,12.),(1,0.)]); k = keys(ph,[(0,0.),(.16,.2),(.30,.7),(.44,.3),(.60,1.1),(.72,.5),(1,0.)]); stand(P, k, tw, low)
        T(P,'R', keys(ph,[(0,(-.12,-.2,1.1)),(.16,(.20,-.26,1.40)),(.24,(0,-.52,1.40)),(.31,(-.40,-.40,1.38)),(.46,(-.32,.02,1.36)),(.60,(.0,-.56,1.42)),(.68,(.0,-.55,1.42)),(.80,(-.24,-.16,1.10)),(1,(-.20,-.10,.88))]), keys(ph,[(0,(0,-1,0)),(.16,(1,-.5,.05)),(.24,(.35,-1,0)),(.31,(-.8,-.8,0)),(.46,(.0,-1,.1)),(.68,(.05,-1,.08)),(.80,(0,-.8,-.4)),(1,(0,-.4,-1))]), low, (-1,.4,-.5))
        T(P,'L', keys(ph,[(0,(.14,-.2,1.1)),(.30,(.22,-.26,1.22)),(.60,(.28,-.06,1.12)),(1,(.18,-.10,.90))]), (-.1,-.7,.3), low)
    def butcher(P, ph, low):     # one chop, from as high as he can reach, and a second to get it out
        up = keys(ph,[(0,0.),(.30,1.),(.36,1.),(.44,-1.),(.60,-1.),(.70,-.2),(1,-.5)]); k = .5-.5*up; stand(P, .1+1.15*k, keys(ph,[(0,0.),(.34,-24.),(.44,14.),(.62,14.),(1,0.)]), low, 0, .26)
        T(P,'R',(lerp(-.16,-.02,k),lerp(.05,-.52,k),lerp(1.82,1.22,k)),(.05,lerp(-.1,-.85,k),lerp(1,-.55,k)),low,(-1,.3,-.3)); T(P,'L',keys(ph,[(0,(.2,-.2,1.1)),(.30,(.12,-.48,1.42)),(.60,(.14,-.42,1.30)),(1,(.24,-.12,.95))]),(-.2,-1,.1),low)
    def bouncer(P, ph, low):     # the bat, both hands: once across, once down
        tw = keys(ph,[(0,0.),(.18,-52.),(.30,46.),(.42,30.),(.56,-8.),(.66,6.),(1,0.)]); k = keys(ph,[(0,0.),(.18,.1),(.30,.8),(.54,-.2),(.66,1.2),(.80,.8),(1,0.)]); stand(P, k, tw, low)
        p = keys(ph,[(0,(-.30,-.2,1.18)),(.18,(-.42,.02,1.34)),(.24,(-.06,-.46,1.34)),(.30,(.30,-.36,1.34)),(.42,(.22,-.24,1.44)),(.54,(-.02,-.06,1.72)),(.66,(.0,-.50,1.20)),(.80,(.0,-.46,1.16)),(1,(-.30,-.18,1.16))]); d = keys(ph,[(0,(-.2,.3,1)),(.18,(-.7,.7,.4)),(.24,(-.25,-1,.1)),(.30,(.9,-.6,.1)),(.42,(.6,.3,.8)),(.54,(0,.5,1)),(.66,(0,-1,-.25)),(.80,(0,-1,-.35)),(1,(-.2,.3,1))])
        T(P,'R',p,d,low,(-1,.4,-.5)); L = keys(ph,[(0,1.),(.12,0.),(.82,0.),(1,1.)]); T(P,'L',(lerp(p[0]+.07,.30,L),lerp(p[1]+.03,-.1,L),lerp(p[2]-.07,1.0,L)),(d[0]-.3,d[1],d[2]) if L < .5 else (0,-.5,-1),low,(1,.4,-.5))
    def cop(P, ph, low):         # by the book: two short ones, elbow in
        a = keys(ph,[(0,0.),(.16,-.3),(.26,1.),(.38,0.),(.46,-.2),(.56,1.),(.70,.2),(1,0.)]); stand(P, .25+.65*max(a,0), 20*a-8, low); T(P,'R',(lerp(-.20,-.03,a),lerp(-.10,-.52,a),lerp(1.06,1.20,a)),(.05,-1,.12),low); T(P,'L',(.10,-.40,1.40),(-.3,-.8,.5),low)
    def punk(P, ph, low):        # a boot first, then the knife
        kick = keys(ph,[(0,0.),(.12,.3),(.24,1.),(.32,.9),(.44,0.),(1,0.)]); k = keys(ph,[(0,0.),(.24,-.5),(.44,.2),(.60,1.15),(.72,.8),(1,0.)]); tw = keys(ph,[(0,0.),(.24,-12.),(.46,-30.),(.60,28.),(.74,14.),(1,0.)]); stand(P, k, tw, low)
        if kick > .02 and not low: r = P.root('R','leg')[1]; P.ik('R','leg',(lerp(J['anR'][0]*1.3,-.06,kick),lerp(J['anR'][1]+.24,-.74,kick),lerp(J['anR'][2],.98,kick)),(0,-1,.4),(0,-.35-.2*kick,-.6+1.3*kick))
        T(P,'R',keys(ph,[(0,(-.2,-.15,1.05)),(.24,(-.34,.05,1.10)),(.46,(-.34,.14,1.22)),(.60,(-.02,-.56,1.28)),(.72,(-.02,-.54,1.26)),(1,(-.22,-.12,.92))]),keys(ph,[(0,(0,-1,-.3)),(.46,(.1,-1,.1)),(.72,(.1,-1,0)),(1,(0,-.5,-1))]),low); T(P,'L',keys(ph,[(0,(.2,-.2,1.1)),(.24,(.34,-.12,1.30)),(.60,(.30,.02,1.15)),(1,(.22,-.12,.95))]),(0,-.8,.4),low)
    def hunter(P, ph, low):      # a hand on the shoulder, one push, and he waits until it is over
        k = keys(ph,[(0,0.),(.24,.35),(.34,.25),(.46,1.),(.76,.95),(.86,.4),(1,0.)]); stand(P, k, keys(ph,[(0,0.),(.34,-20.),(.46,18.),(.76,18.),(1,0.)]), low)
        T(P,'R',keys(ph,[(0,(-.18,-.15,.98)),(.34,(-.27,.08,1.16)),(.46,(-.03,-.52,1.28)),(.76,(-.03,-.52,1.27)),(.88,(-.2,-.2,1.1)),(1,(-.2,-.12,.9))]),keys(ph,[(0,(0,-.7,-.7)),(.34,(.1,-1,.05)),(.76,(.1,-1,.05)),(1,(0,-.5,-1))]),low); T(P,'L',keys(ph,[(0,(.14,-.2,1.1)),(.22,(.16,-.50,1.44)),(.76,(.15,-.46,1.42)),(.88,(.16,-.52,1.32)),(1,(.2,-.12,.92))]),(-.2,-1,.1),low)
    f = dict(oldman=oldman, raincoat=raincoat, nurse=nurse, butcher=butcher, bouncer=bouncer, cop=cop, punk=punk, hunter=hunter)[name]
    for n, low in (('stab',0),('stablow',1)): action(rig, J, n, lambda P, ph: f(P, ph, low), STAB[name], 42, False)
