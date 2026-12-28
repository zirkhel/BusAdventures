"""Score and effects for Periscope Remastered. Tools borrowed from Flock Remastered's compose.py. PERI_WORK=<scratch> python3 compose.py [A B C menu sfx]"""
import os, sys, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.environ.get('PERI_WORK', '/home/claude/w/ps'); os.environ['FLOCK_WORK'] = W
import importlib.util as _u; _s = _u.spec_from_file_location('compose_flock', os.path.join(HERE, '..', '..', '..', 'flock-remastered', 'src', 'music', 'compose.py')); F = _u.module_from_spec(_s); sys.modules['compose_flock'] = F; _s.loader.exec_module(F)
from compose_flock import *
F.OUT = os.path.join(HERE, '..', '..', 'assets'); F.W = W; TT = lambda x: np.arange(int(x*SR))/SR; RN = np.random.default_rng(3); nz = lambda s: RN.normal(size=int(s*SR)); one = lambda a, k, f, o=2: filt(a[:, None], k, f, o)[:, 0]
def lay(m, q, ev):
    o = np.zeros((m, 2))
    for b, x, v, p in ev:
        i = int(b*q*SR); w = min(len(x), m-i)
        if w > 0: o[i:i+w] += pan(np.stack([x, x], 1), p)[:w]*v
    return o
def ping(f=1320, d=2.8): T = TT(d); return (np.sin(2*np.pi*(f*T+3*np.exp(-T*30)))+.28*np.sin(2*np.pi*f*2.01*T)*np.exp(-T*7))*np.exp(-T*2.0)*np.minimum(1, T*500)
bT = TT(.9); drum = lambda f, d: np.tanh((np.sin(2*np.pi*(f*bT+f*.8*(1-np.exp(-bT*26))/6))*np.exp(-bT*d)+one(nz(.9), 'low', 900)*np.exp(-bT*46)*.5)*2.2)
def snare(d=22): T = TT(.22); return one(nz(.22), 'band', [900, 7500])*np.exp(-T*d)+np.sin(2*np.pi*190*T)*np.exp(-T*30)*.6
MEL = [(0,'G4',1.5),(1.5,'D5',.5),(2,'Eb5',1),(3,'D5',1),(4,'Bb4',1.5),(5.5,'C5',.5),(6,'D5',2),(8,'G4',1.5),(9.5,'D5',.5),(10,'F5',1),(11,'Eb5',1),(12,'D5',4),(16,'G5',1.5),(17.5,'F5',.5),(18,'Eb5',1),(19,'D5',1),(20,'C5',1.5),(21.5,'Bb4',.5),(22,'A4',2),(24,'Bb4',1.5),(25.5,'A4',.5),(26,'G4',1),(27,'F#4',1),(28,'G4',4)]
PR = [('G','m'),('Eb','M'),('Bb','M'),('D','M'),('Eb','M'),('C','m'),('D','M'),('G','m')]; TR = {'m':(0,3,7),'M':(0,4,7)}
def patrol(name, BPM, mood):
    BARS = 24; q = 60/BPM; secs = BARS*4*q; m = int((secs+7)*SR); T = np.arange(m)/SR; B = Band(BPM, secs); low = lambda b: n(PR[b%8][0]+'2')-(12 if PR[b%8][0] in ('Bb',) else 0); tri = lambda b, o: [low(b)+o+i for i in TR[PR[b%8][1]]]
    hum = sum(np.sin(2*np.pi*f*T+a*np.sin(2*np.pi*.13*T))*v for f, a, v in ((49.0,.6,1),(49.3,.2,.7),(98.0,1.0,.42),(147.2,1.2,.12))); hum *= 1+.16*np.sin(2*np.pi*T/(q/2)); hum = np.stack([hum, np.roll(hum, 700)], 1); wash = filt(np.random.default_rng(5).normal(size=(m, 2)), 'band', [260, 1500 if mood < 2 else 3600])*(.35+.65*np.sin(np.pi*T/(8*q))[:, None]**2)
    tk = TT(.05); tick = one(nz(.05), 'band', [2600, 7000])*np.exp(-tk*120); sn = snare(); sn2 = snare(34); hat = one(nz(.05), 'high', 7000)*np.exp(-tk*90)
    for b in range(BARS):
        t = b*4; r = low(b); sec = b//8; tr = tri(b, 12)
        if mood == 0:
            for i, k in enumerate((tr[0], tr[1], tr[2], tr[1]+12, tr[2], tr[1], tr[2], tr[1])): B('hp', 46, human=.006).add(t+i*.5, k+12, .5, 82 if i%4 == 0 else 64)
            B('st', 48).add(t, tri(b, 12), 3.95, 62); B('cb', 43).add(t, r, 3.8, 84); [B('pz', 45, human=.004).add(t+x, r+12+o, .4, 80) for x, o in ((0,0),(1.5,7),(2,0),(3.5,7))]
        elif mood == 1:
            for i in range(8): B('sp', 48, human=.003).add(t+i*.5, [r+12, r+24] if i in (0,3,6) else r+12+(7 if i%2 else 0), .26, 108 if i in (0,3,6) else 78)
            [B('cb', 43).add(t+x, r, .8, 100) for x in (0,1,2,3)]; [B('bn', 70, human=.004).add(t+x, r+12+o, .4, 88) for x, o in ((0,0),(.5,0),(1.5,3 if PR[b%8][1] == 'm' else 4),(2,7),(3,0),(3.5,-1))]
        else:
            for i in range(16): B('sp', 48, human=.002).add(t+i*.25, r+12+(0,0,12,0,7,0,12,0,0,0,13 if b%4 == 3 else 12,0,7,0,3,2)[i], .16, 112 if i%4 == 0 else 84)
            [B('cb', 43).add(t+x, r, .4, 108) for x in np.arange(0,4,.5)]
    lead = {0:('cl',71,72),1:('hn',60,92),2:('hn',60,100)}[mood]; [B(lead[0], lead[1]).add(o+x, n(k)-(0 if mood == 0 else 12), d, lead[2]) for o in ((32,) if mood == 0 else (0, 64)) for x, k, d in MEL]
    if mood == 0: [B('hn', 60).add(64+x, n(k)-12, d, 74) for x, k, d in MEL]
    pg = ping(); base = norm(np.pad(hum, 0), .034)+norm(wash, .008 if mood < 2 else .016)+verb(lay(m, q, [(b*4+x, pg, v, p) for b in range(0, BARS, 4) for x, v, p in ((2,1,-.4),(3,.40,.4),(4,.16,-.2))])*(.032 if mood < 2 else .020), 3.6, .9)
    dr = []
    for b in range(BARS):
        if mood == 0: dr += [(b*4+i, tick, .7 if i%2 else .4, .2) for i in range(4)]
        elif mood == 1: dr += [(b*4+x, sn, v*.55, .12) for x, v in ((0,.9),(.75,.35),(1,.6),(1.5,.4),(1.75,.4),(2,.9),(2.75,.35),(3,.6),(3.25,.4),(3.5,.5),(3.75,.55))]
        else: dr += [(b*4+i*.25, hat, .5 if i%4 == 2 else .22, -.2) for i in range(16)]+[(b*4+x, sn2, .8, .1) for x in (1,3)]
    base += lay(m, q, dr)*(.05 if mood == 0 else .085)
    for k, g, p, s, w in (('hp',.020,.3,2.8,.6),('st',.022,0,2.8,.6),('cb',.030,0,1.2,.2),('pz',.022,-.3,1.4,.3),('sp',.036,-.2,1.3,.3),('bn',.016,.35,1.3,.3),('cl',.024,-.1,3.0,.7),('hn',.030,.1,2.8,.6)):
        if k in B.t: base += B.out(k, g, p, s, w)
    B = Band(BPM, secs); lo, hi = drum(58, 6), drum(104, 11); d2 = []                     # when it is going well, or when the clock is running out
    pat = [((0,lo,1),(2,lo,.7),(2.5,hi,.5),(3.5,hi,.4)),((0,lo,1),(1,hi,.5),(1.5,lo,.8),(2,hi,.6),(3,lo,.9),(3.5,hi,.6),(3.75,hi,.5)),((0,lo,1),(.5,hi,.5),(.75,hi,.4),(1,lo,.8),(1.5,hi,.6),(2,lo,1),(2.5,lo,.7),(2.75,hi,.5),(3,hi,.7),(3.25,hi,.5),(3.5,lo,.9))][mood]
    for b in range(BARS):
        t = b*4; r = low(b); d2 += [(t+x, d, v, -.25 if d is lo else .3) for x, d, v in pat]+([(t+2+i*.25, hi, .3+.08*i, .4) for i in range(8)] if b%8 == 7 else [])
        [B('tb', 57).add(t+x, [r, r+7, r+12], d, v) for x, d, v in (((0,1.8,100),(3,.8,90)) if mood == 0 else ((0,.9,112),(1.5,.4,104),(2.5,1.3,112)))]; B('ch', 52).add(t, tri(b, 24), 3.9, 96); B('tr', 44).add(t, [x+12 for x in tri(b, 24)], 3.9, 76)
        if mood: [B('br', 61, human=.003).add(t+x, tri(b, 24), .3, 108) for x in ((0,1.5,3) if mood == 1 else (0,.75,1.5,2.5,3.25))]
    [B('tp', 56).add(o+x, k, d*.96, 90) for o in (0, 64) for x, k, d in MEL]
    heat = lay(m, q, d2)*.24+B.out('tb', .046, .15, 1.6, .3)+B.out('ch', .028, -.1, 3.2, .7)+B.out('tr', .012, .3, 2.6, .6)+B.out('tp', .020, -.2, 2.4, .5)
    if mood: heat += B.out('br', .030, -.3, 1.4, .3)
    base = filt(loop(base, secs), 'high', 30); heat = filt(loop(heat, secs), 'high', 32)
    for x, s_, g in ((base, '_base', .112), (heat, '_heat', .100)): save(wrap(limit(np.tanh(x*g/np.sqrt((x**2).mean())*1.05), .8)), name+s_, 96)
def menu():
    BPM, BARS = 84, 16; q = 60/BPM; secs = BARS*4*q; m = int((secs+7)*SR); T = np.arange(m)/SR; B = Band(BPM, secs); hum = sum(np.sin(2*np.pi*f*T+a*np.sin(2*np.pi*.09*T))*v for f, a, v in ((49.0,.8,1),(49.25,.3,.8),(98.0,1.1,.35))); hum = np.stack([hum, np.roll(hum, 900)], 1); wash = filt(np.random.default_rng(8).normal(size=(m, 2)), 'band', [200, 1300])*(.3+.7*np.sin(np.pi*T/(6*q))[:, None]**2)
    for b in range(BARS): r = n(PR[b%8][0]+'2')-(12 if PR[b%8][0] == 'Bb' else 0); B('st', 48).add(b*4, [r+12+i for i in TR[PR[b%8][1]]]+[r], 3.98, 66); B('ch', 52).add(b*4, [r+24, r+31], 3.98, 58) if b > 7 else None; [B('hp', 46).add(b*4+x, r+24+o, 1, 66) for x, o in ((0,0),(1,7),(2,12),(3,7))]
    [B('hn', 60).add(x, n(k)-12, d, 78) for x, k, d in MEL]; [B('cl', 71).add(32+x, k, d, 68) for x, k, d in MEL]
    x = norm(hum, .050)+norm(wash, .014)+verb(lay(m, q, [(b*4+a, ping(), v, p) for b in range(0, BARS, 4) for a, v, p in ((0,1,-.5),(1,.4,.5),(2,.16,-.2))])*.036, 3.8, .9)+B.out('st', .034, 0, 3.0, .6)+B.out('ch', .020, 0, 3.6, .8)+B.out('hp', .020, .3, 3.0, .7)+B.out('hn', .032, .1, 3.2, .7)+B.out('cl', .026, -.2, 3.2, .7)
    save(wrap(limit(np.tanh(filt(loop(x, secs), 'high', 28)*.115/np.sqrt((x**2).mean())), .8)), 'menu', 96)

def sfx():
    r = np.random.default_rng(9); S = {}; N_ = lambda s: r.normal(size=int(s*SR)); env = lambda T, a, d: np.minimum(1, T*a)*np.exp(-T*d); st = lambda x: np.stack([x, x], 1); rv = lambda x, s=1.6, w=.4, **k: verb(np.concatenate([st(x), np.zeros((int(s*.7*SR), 2))]), s, w, **k)
    clank = lambda f, d=9, L=.7: sum(np.sin(2*np.pi*f*k*TT(L)+i)*np.exp(-TT(L)*(d+i*3))/(1+i*.7) for i, k in enumerate((1,1.51,2.27,2.93,4.1)))*np.minimum(1, TT(L)*2500)
    def put(o, x, t, v=1): i = int(t*SR); w = min(len(x), len(o)-i); o[i:i+w] += x[:w]*v
    T = TT(1.5); o = one(N_(1.5), 'band', [160, 1100])*env(T, 60, 3.4)*2.0+np.sin(2*np.pi*(46*T+70*(1-np.exp(-T*18))/6))*env(T, 700, 6)*1.6+one(N_(1.5), 'band', [1200, 5200])*env(T, 30, 5)*.7; put(o, clank(210, 14), 0, .5); o += np.sin(2*np.pi*np.cumsum(150+60*T)/SR)*np.sin(np.pi*np.minimum(1, T/1.5))*.22; S['fire'] = rv(np.tanh(o*1.2), 1.4, .35)
    def boom(L, f, d, g=1, tail=2.4, seed=1): T = TT(L); q = np.sin(2*np.pi*(f*T+f*1.7*(1-np.exp(-T*14))/8))*env(T, 1200, d)*2.0+one(N_(L), 'low', 500)*env(T, 900, d*1.2)*4+one(N_(L), 'band', [300, 3800])*env(T, 1500, d*3.0)*1.6; cr = one(N_(L), 'band', [500, 6000])*(r.random(len(T)) < .004*np.exp(-T*2.2)).astype(float); q += one(np.convolve(cr, np.exp(-TT(.02)*300), 'same'), 'band', [300, 6000])*3.5; return rv(np.tanh(q*g), tail, .5, bright=3600)
    S['hit'] = boom(2.2, 40, 2.6, 1.5); S['big'] = boom(3.8, 31, 1.35, 2.2, 3.8); S['mine'] = boom(1.6, 58, 4.2, 1.4, 1.8)
    T = TT(1.6); S['spray'] = rv(one(N_(1.6), 'band', [500, 8000])*np.minimum(1, T*7)*np.exp(-T*2.6), 1.2, .3); T = TT(1.4); S['rise'] = rv(one(N_(1.4), 'band', [250, 6000])*np.exp(-((T-.55)/.24)**2)*1.2+one(N_(1.4), 'low', 260)*np.minimum(1, T*3)*np.exp(-T*2)*1.6+np.sin(2*np.pi*np.cumsum(70+45*T)/SR)*.25*np.minimum(1, T*8)*np.minimum(1, (1.4-T)*5), 1.2, .3)
    o = np.zeros(int(1.0*SR)); put(o, clank(170, 11), 0, .9); put(o, one(N_(.3), 'band', [700, 4000])*np.exp(-TT(.3)*16), .10, .5); put(o, clank(260, 16), .30, .7); S['breech'] = rv(o, .9, .3); o = np.zeros(int(1.1*SR)); put(o, clank(150, 9), 0, 1); put(o, clank(310, 13), .10, .6); put(o, clank(980, 7), .20, .28); S['loaded'] = rv(o, 1.1, .35)
    S['ping'] = rv(ping(1320, 2.0), 3.2, .9); T = TT(.10); S['click'] = rv(clank(900, 60, .10)+one(N_(.10), 'band', [1500, 5000])*env(T, 2000, 90)*.5, .5, .15); T = TT(.16); S['dry'] = rv(clank(420, 34, .16), .5, .2); S['tick'] = rv(clank(1500, 50, .12)*.8+clank(2600, 70, .12)*.4, .5, .2)
    T = TT(2.6); f = 92*(1+.22*np.sin(2*np.pi*.55*T+.6)+.06*np.sin(2*np.pi*2.3*T)); ph = 2*np.pi*np.cumsum(f)/SR; v = sum(np.sin(ph*k*(1+.004*k)+k)/k**.7 for k in range(1, 12)); S['groan'] = rv(np.tanh((one(v, 'band', [140, 900])+one(N_(2.6), 'band', [120, 700])*.5)*np.sin(np.pi*T/2.6)**.7*(.6+.4*np.sin(2*np.pi*7*T+3*np.sin(2*np.pi*.8*T)))*1.1), 3.0, .6, bright=2400)
    T = TT(1.8); ph = lambda f: np.sign(np.sin(2*np.pi*f*T))*.4+np.sin(2*np.pi*f*T); S['horn'] = rv(one(ph(116)+ph(138.6)+ph(174)*.6, 'low', 900)*np.minimum(1, T*9)*np.minimum(1, (1.8-T)*5), 3.4, .9, bright=1500)
    def bells(fs, gap, L=1.6): o = np.zeros(int(L*SR)); [put(o, sum(np.sin(2*np.pi*f*k*TT(1.1)+i)*np.exp(-TT(1.1)*(4+i*3))/(1+i) for i, k in enumerate((1,2.01,3.02,5.4)))*np.minimum(1, TT(1.1)*1500), i_*gap, .6) for i_, f in enumerate(fs)]; return o
    S['time'] = rv(bells((784, 988, 1175), .10), 1.6, .4); S['spread'] = rv(bells((784, 988, 1175, 1568, 1976), .085, 1.9), 2.0, .45); S['score'] = rv(bells((1175, 1568), .06, 1.2)*.7, 1.0, .3)
    T = TT(.9); S['alarm'] = rv(one(np.sign(np.sin(2*np.pi*np.cumsum(420+90*np.sign(np.sin(2*np.pi*2.2*T)))/SR)), 'low', 1600)*np.minimum(1, T*40)*np.minimum(1, (.9-T)*12)*.6, 1.0, .3); T = TT(2.6); S['thunder'] = rv(np.tanh(one(N_(2.6), 'low', 240)*env(T, 60, 1.5)*(.6+.4*np.sin(2*np.pi*3.1*T+2*np.sin(T*5)))*5), 3.6, .7, bright=1800)
    lvl = dict(fire=.72, hit=.92, big=.98, mine=.85, spray=.40, rise=.70, breech=.55, loaded=.62, ping=.35, click=.45, dry=.35, tick=.35, groan=.55, horn=.42, time=.55, spread=.65, score=.36, alarm=.42, thunder=.75); out = [np.zeros((int(.1*SR), 2))]; idx = {}; t = .1
    for k, x in S.items():
        e = np.abs(x).max(1); last = np.nonzero(e > e.max()*.006)[0][-1]; x = x[:last+1]*lvl[k]/np.abs(x).max(); x[-300:] *= np.linspace(1, 0, 300)[:, None]; idx[k] = [round(t, 4), round(len(x)/SR, 3)]; g = np.zeros((int(.12*SR), 2)); out += [x, g]; t += len(x)/SR+len(g)/SR
    save(np.concatenate(out), 'sfx', 112); json.dump(idx, open(f'{F.OUT}/sfx.json', 'w')); print(idx)
if __name__ == '__main__':
    for a in sys.argv[1:] or ['sfx','menu','A','B','C']: sfx() if a == 'sfx' else menu() if a == 'menu' else patrol(a, *{'A':(96,0),'B':(120,1),'C':(144,2)}[a])
