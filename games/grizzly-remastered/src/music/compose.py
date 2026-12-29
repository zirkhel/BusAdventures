"""Folk metal with a flute in it, and a hall that sings. Tools from Flock Remastered's compose.py. GRIZ_WORK=<scratch> python3 compose.py [fight menu stings sfx]"""
import os, sys, json, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.environ.get('GRIZ_WORK', '/home/claude/w/gz'); os.environ['FLOCK_WORK'] = W
import importlib.util as _u; _s = _u.spec_from_file_location('compose_flock', os.path.join(HERE, '..', '..', '..', 'flock-remastered', 'src', 'music', 'compose.py')); F = _u.module_from_spec(_s); sys.modules['compose_flock'] = F; _s.loader.exec_module(F)
from compose_flock import *
F.OUT = os.path.join(HERE, '..', '..', 'assets'); F.W = W; TT = lambda x: np.arange(int(x*SR))/SR; RN = np.random.default_rng(3); nz = lambda s: RN.normal(size=int(s*SR)); one = lambda a, k, f, o=2: filt(a[:, None], k, f, o)[:, 0]
def lay(m, q, ev):
    o = np.zeros((m, 2))
    for b, x, v, p in ev:
        i = int(b*q*SR); w = min(len(x), m-i); x = x if x.ndim == 2 else np.stack([x, x], 1)
        if w > 0: o[i:i+w] += pan(x, p)[:w]*v
    return o
def stomp(): T = TT(.8); return np.tanh((np.sin(2*np.pi*(46*T+46*(1-np.exp(-T*30))/7))*np.exp(-T*7)*1.8+one(nz(.8), 'low', 700)*np.exp(-T*26)*1.6)*1.5)
def claps(seed=1, k=26): r = np.random.default_rng(seed); o = np.zeros((int(.5*SR), 2)); T = TT(.10); [(lambda i, p, x: o.__setitem__(slice(i, i+len(x)), o[i:i+len(x)]+pan(np.stack([x, x], 1), p)))(int(max(0, r.normal(.02, .012))*SR), r.uniform(-1, 1), one(r.normal(size=len(T)), 'band', [r.uniform(700, 1300), r.uniform(2400, 5000)])*np.exp(-T*r.uniform(50, 90))*r.uniform(.4, 1)) for _ in range(k)]; return verb(o, .9, .35)/np.abs(o).max()
# D minor with a raised sixth, as fiddlers like it. The tune he plays, and the hall sings
TUNE = [(0,'D5',.75),(.75,'E5',.25),(1,'F5',.5),(1.5,'E5',.5),(2,'D5',.5),(2.5,'A4',.5),(3,'D5',1),(4,'F5',.75),(4.75,'G5',.25),(5,'A5',.5),(5.5,'G5',.5),(6,'F5',.5),(6.5,'E5',.5),(7,'F5',1),(8,'A5',.75),(8.75,'Bb5',.25),(9,'A5',.5),(9.5,'G5',.5),(10,'F5',.5),(10.5,'D5',.5),(11,'E5',.5),(11.5,'C5',.5),(12,'D5',.5),(12.5,'E5',.5),(13,'F5',.5),(13.5,'E5',.5),(14,'D5',2)]
RUN = [(i*.25, k, .25) for i, k in enumerate(['D5','F5','A5','F5','D5','F5','A5','D6','C6','A5','G5','F5','G5','A5','F5','E5','D5','F5','A5','F5','Bb5','A5','G5','F5','E5','G5','F5','E5','D5','E5','F5','A5'])]
PR = ['D','D','Bb','C','D','F','C','D']; T3 = {'D':'m','Bb':'M','C':'M','F':'M','G':'m','A':'M'}
def fight():
    BPM, BARS = 138, 32; q = 60/BPM; secs = BARS*4*q; m = int((secs+7)*SR); B = Band(BPM, secs); low = lambda b: n(PR[b%8]+'2')-(12 if PR[b%8] in ('F','Bb') else 0); dr, d2 = B('dr', 0, drum=True, human=.003), B('d2', 0, drum=True, human=.003); st, cl = stomp(), claps()
    for b in range(BARS):
        t = b*4; r = low(b); sec = b//8; riff = ((0,.5),(.5,.25),(.75,.25),(1,.5),(1.5,.5),(2,.25),(2.25,.25),(2.5,.5),(3,.5),(3.5,.5))
        for x, d in riff: B('bs', 34, human=.003).add(t+x, r, d*.9, 108 if x in (0,2) else 92)
        for x, d in riff: B('g1', 30, human=.003).add(t+x, [r+12, r+19] if x in (0,1.5,2.5,3.5) else r+12, d*(.8 if x in (0,1.5) else .5), 112 if x in (0,1.5) else 92)
        for x in (0,1.5,2,3.25) if sec%2 == 0 else (0,.75,1.5,2,2.75,3.5): dr.add(t+x, 36, .2, 118)
        for x in (1,3): dr.add(t+x, 38, .2, 118)
        for i in range(8): dr.add(t+i*.5, 42 if i%2 else 46 if sec == 3 else 42, .2, 88 if i%2 == 0 else 62)
        if b%8 == 0: dr.add(t, 49, 1, 110)
        if b%8 == 7: [dr.add(t+2+i*.25, (50,50,48,48,45,45,43,43)[i], .2, 90+4*i) for i in range(8)]
        tr = [r+24+i for i in ((0,3,7) if T3[PR[b%8]] == 'm' else (0,4,7))]; [B('ac', 21, human=.005).add(t+x, tr, .4, 82) for x in (.5,1.5,2.5,3.5)]
    [B('fi', 40).add(o+x, k, d*.95, 84) for o in (32, 96) for x, k, d in TUNE]; [B('fi', 40).add(o+x, k, d*.9, 80) for o in (56, 120) for x, k, d in RUN]
    kick = norm(B.out('dr', .080, 0, .7, .14), .080); gt = B.out('g1', .06, 0, 0, 0, fx=lambda a: drive(a, 7)); gt = np.stack([gt[:, 0], np.roll(gt[:, 1], int(.011*SR))], 1)
    base = kick+B.out('bs', .055)+norm(gt, .050)+B.out('ac', .014, .35, 1.2, .3)+B.out('fi', .026, -.3, 1.8, .4)+lay(m, q, [(b*4+x, st, v, 0) for b in range(BARS) for x, v in ((0,1),(.75,.7),(2,1),(2.75,.7))])*.10+lay(m, q, [(b*4+x, cl, 1, 0) for b in range(BARS) for x in (1,3)])*.16
    B = Band(BPM, secs)                                                       # when the hall is on its feet: more guitars, choir, and the flute on top of all of it
    d2 = B('d2', 0, drum=True, human=.003)
    for b in range(BARS):
        t = b*4; r = low(b); tr = [r+24+i for i in ((0,3,7) if T3[PR[b%8]] == 'm' else (0,4,7))]; B('g2', 29, human=.004).add(t, [r+12, r+19, r+24], 1.9, 108); B('g2', 29, human=.004).add(t+2, [r+12, r+19, r+24], 1.9, 104); B('ch', 52).add(t, tr, 3.9, 104); B('br', 61).add(t, [tr[0]-12, tr[0]], .9, 96); B('br', 61).add(t+2.5, [tr[0]-12, tr[0]], .4, 90)
        for i in range(16): d2.add(t+i*.25, 36, .1, 96 if i%4 == 0 else 74)
        [d2.add(t+x, 51, .2, 74) for x in range(4)]
    for o in range(0, 128, 32): [B('fl', 73, human=.006).add(o+x, k, d*.96, 108) for x, k, d in TUNE]; [B('fl', 73, human=.004).add(o+16+x, k, d*.92, 104) for x, k, d in (RUN if o%64 else TUNE[:0]+[(x, k, d) for x, k, d in TUNE])]; [B('fl', 73).add(o+24+x, k, d*.92, 104) for x, k, d in RUN]
    g2 = B.out('g2', .06, 0, 0, 0, fx=lambda a: drive(a, 9)); g2 = np.stack([np.roll(g2[:, 0], int(.015*SR)), g2[:, 1]], 1); heat = norm(g2, .052)+B.out('d2', .040, 0, .6, .12)+B.out('ch', .034, 0, 2.6, .6)+B.out('br', .020, .2, 1.6, .4)+B.out('fl', .046, .05, 1.8, .4)
    for x, s_, g in ((base, '_base', .130), (heat, '_heat', .115)): x = filt(loop(x, secs), 'high', 32); save(wrap(limit(np.tanh(x*g/np.sqrt((x**2).mean())*1.05), .85)), 'fight'+s_, 112)
def menu():
    BPM, BARS = 92, 16; q = 60/BPM; secs = BARS*4*q; m = int((secs+7)*SR); B = Band(BPM, secs); st, cl = stomp(), claps(); low = lambda b: n(PR[b%8]+'2')-(12 if PR[b%8] in ('F','Bb') else 0)
    for b in range(BARS): r = low(b); t = b*4; tr = [r+12+i for i in ((0,7,12))]; B('ch', 52).add(t, [r+12, r+19, r+24], 3.95, 84); B('st', 48).add(t, tr, 3.95, 70); B('cb', 43).add(t, r, 3.8, 90); [B('hp', 24, human=.006).add(t+x, r+24+o, .8, 76) for x, o in ((0,0),(.5,7),(1,12),(1.5,7),(2,12),(2.5,7),(3,15 if T3[PR[b%8]] == 'm' else 16),(3.5,12))]
    [B('fl', 73, human=.008).add(o+x, k, d*.97, 96) for o in (0, 32) for x, k, d in TUNE]; [B('fl', 73, human=.008).add(o+x, n(k), d*.97, 92) for o in (16, 48) for x, k, d in TUNE]; [B('fi', 40).add(48+x, n(k)-12, d*.97, 76) for x, k, d in TUNE]
    x = lay(m, q, [(b*4+a, st, v, 0) for b in range(BARS) for a, v in ((0,1),(.75,.8),(2,1),(2.75,.8))])*.15+lay(m, q, [(b*4+a, cl, 1, 0) for b in range(BARS) for a in (1,3)])*.20+B.out('ch', .034, 0, 3.4, .7)+B.out('st', .026, 0, 2.6, .5)+B.out('cb', .034)+B.out('hp', .026, .3, 2.0, .4)+B.out('fl', .060, -.05, 3.0, .6)+B.out('fi', .020, -.3, 2.6, .6)
    save(wrap(limit(np.tanh(filt(loop(x, secs), 'high', 32)*.125/np.sqrt((x**2).mean())), .85)), 'menu', 112)
def stings():
    q = .5; m = int(15*SR); B = Band(120, 9); T = TT(15); ch = [n('D3'), n('A3'), n('D4'), n('F4'), n('A4')]                      # the eclipse: the light goes, one note is left, and then he lands
    B('ch', 52).add(.2, [n('D3'), n('A3'), n('D4')], 9, 88); B('ch', 52).add(9.4, [n('Bb2'), n('F3'), n('D4'), n('F4')], 4.4, 110); B('st', 44).add(.2, [n('D2'), n('D3')], 9, 90); B('st', 44).add(9.4, [n('Bb1'), n('Bb2'), n('F3')], 4.4, 112); B('fl', 73).add(2, 'D5', 3, 80); B('fl', 73).add(5, 'F5', 2, 86); B('fl', 73).add(7, 'A5', 2.2, 92); B('fl', 73).add(9.4, 'D6', 4.2, 100)
    r = one(np.random.default_rng(4).normal(size=m), 'band', [200, 5000])*np.clip((T-2.2)/4.6, 0, 1)**2.5*(T < 6.85); sub = np.sin(2*np.pi*(36*T+3*np.clip(T-3, 0, 4)**2))*np.clip(T/3, 0, 1)*(T < 6.85); bt = np.exp(-np.clip(T-7, 0, 99)*.9)*(T > 7); hit = np.tanh((np.sin(2*np.pi*(30*T+60*(1-np.exp(-np.clip(T-7, 0, 9)*9))/9))*bt*2.4+one(np.random.default_rng(5).normal(size=m), 'low', 900)*np.exp(-np.clip(T-7, 0, 99)*3)*(T > 7)*4)*1.4)
    x = (B.out('ch', .06, 0, 4, .9)[:m] if False else np.pad(B.out('ch', .06, 0, 4, .9), ((0, max(0, m-int(16*SR))), (0, 0)))[:m]); x = x+B.out('st', .05, 0, 3, .6)[:m]+B.out('fl', .05, 0, 4, .9)[:m]; x = x*(1-.9*((T > 6.80)&(T < 7.0)))[:, None]+np.stack([r, np.roll(r, 300)], 1)*.10+np.stack([sub, sub], 1)*.20+verb(np.stack([hit, hit], 1), 4, .6)*.55; x[-SR:] *= np.linspace(1, 0, SR)[:, None]; save(limit(x*.9/np.percentile(np.abs(x), 99.7)*.7, .92), 'eclipse', 128)
    BPM = 120; secs = 13; B = Band(BPM, secs); pr = [('D',0),('Bb',4),('C',8),('D',12),('F',16),('C',18),('D',20)]                        # the belt
    for k, t in pr: r = n(k+'2')-(12 if k in ('F','Bb') else 0); d = 3.9 if t < 16 else 1.9 if t < 20 else 5; tr = [r+12+i for i in ((0,4,7,12) if k != 'D' or t == 20 else (0,3,7,12))]; B('g', 29).add(t, [r+12, r+19, r+24], d, 110); B('ch', 52).add(t, [x+12 for x in tr], d, 108); B('br', 61).add(t, tr, d, 104); B('bs', 34).add(t, r, d, 110)
    [B('fl', 73).add(x, k, d, 110) for x, k, d in TUNE]; [B('fl', 73).add(16+x, k, d, 112) for x, k, d in ((0,'A5',1),(1,'C6',1),(2,'G5',1),(3,'C6',1),(4,'D6',5))]; dr = B('dr', 0, drum=True); [dr.add(b, 36, .2, 120) for b in range(20)]; [dr.add(b+1, 38, .2, 118) for b in range(0, 20, 2)]; [dr.add(b*.5, 42, .1, 80) for b in range(40)]; [dr.add(b, 49, 2, 118) for b in (0, 8, 16, 20)]
    x = norm(drive(B('g', 29).render(secs+7), 8), .05)+B.out('ch', .04, 0, 3, .7)+B.out('br', .04, .2, 2.4, .5)+B.out('bs', .05)+B.out('fl', .055, 0, 2.6, .6)+B.out('dr', .07, 0, 1, .2); x = x[:int(secs*SR)]; x[-2*SR:] *= np.linspace(1, 0, 2*SR)[:, None]; save(limit(x*.13/np.sqrt((x**2).mean()), .9), 'belt', 112)
def sfx():
    from voices import shout; r = np.random.default_rng(9); S = {}; N_ = lambda s: r.normal(size=int(s*SR)); env = lambda T, a, d: np.minimum(1, T*a)*np.exp(-T*d); st = lambda x: np.stack([x, x], 1) if x.ndim == 1 else x; rv = lambda x, s=1.6, w=.4, **k: verb(np.concatenate([st(x), np.zeros((int(s*.7*SR), 2))]), s, w, **k); hall = lambda x, w=.55: verb(filt(x, 'high', 160)+filt(x, 'band', [900, 3200])*.6, 2.4, w)
    S['tid1'] = hall(shout('Tid for deng!', 54, 1.8, 128, .045, 1, up=14, stretch=1.12)); S['tid2'] = hall(shout('Tid for deng!', 54, 1.8, 134, .06, 2, up=22, stretch=1.05)); S['deng1'] = hall(shout('Deng!', 60, 1.0, 120, .030, 3, up=20, stretch=1.25)); S['deng2'] = hall(shout('Deng!', 60, 1.0, 110, .038, 4, up=30, stretch=1.18)); S['griz1'] = hall(shout('Grissli!', 54, 1.3, 115, .05, 5, up=14, stretch=1.25)); S['griz2'] = hall(shout('Grissli! Grissli! Grissli!', 54, 3.4, 128, .06, 6, up=18, stretch=1.15)); S['boo'] = hall(shout('Buuuuuuu!', 50, 2.0, 95, .16, 7, up=-26, stretch=1.35)); S['ooh'] = hall(shout('Åååååååh!', 50, 1.8, 100, .12, 8, up=0, stretch=1.2)); c = np.zeros((int(3.6*SR), 2)); [(lambda x, i: c.__setitem__(slice(i, i+len(x)), c[i:i+len(x)]+x))(shout(w_, 56, .5, 105, .035, 9+i_, up=16+4*i_, stretch=1.3)[:int(1.4*SR)], int(i_*SR)) for i_, w_ in enumerate(('En!','To!','Tre!'))]; S['count'] = hall(c)
    def cheer(L, seed, a=6):
        R_ = np.random.default_rng(seed); T = TT(L); e = (np.minimum(1, T*a)*np.clip((L-T)*.8, 0, 1)); x = filt(R_.normal(size=(len(T), 2)), 'band', [450, 3200])*(e*(1+.22*np.sin(T*8)))[:, None]*.42; v = shout('Jaaaaaaa!', 44, L, 90, .30, seed, up=26, stretch=1.5); v = np.pad(v, ((0, max(0, len(x)-len(v))), (0, 0)))[:len(x)]*np.clip((L-T)*1.4, 0, 1)[:, None]
        for _ in range(int(5*L)): i = int(R_.uniform(.1, L*.75)*SR); d = R_.uniform(.25, .6); t = TT(d); f = R_.uniform(1700, 3000); w = np.sin(2*np.pi*np.cumsum(f*(1+.25*np.sin(np.pi*t/d)))/SR)*np.sin(np.pi*t/d)*.05*R_.uniform(.3, 1); k = min(len(w), len(x)-i); x[i:i+k] += pan(np.stack([w, w], 1), R_.uniform(-1, 1))[:k]
        return verb(x+v*.55, 2.2, .4)
    S['cheer'] = cheer(2.6, 11, 9); S['roar'] = cheer(4.6, 12, 5)
    def body(f, d, L=.7, g=1.6, slap=1): T = TT(L); return np.tanh((np.sin(2*np.pi*(f*T+f*1.3*(1-np.exp(-T*28))/7))*env(T, 900, d)*1.8+one(N_(L), 'band', [120, 1100])*env(T, 1500, d*2.2)*1.6+one(N_(L), 'band', [1200, 6500])*env(T, 3000, 55)*slap)*g)
    S['smack'] = rv(body(74, 13, .5, 2, 2.6), 1.0, .28); S['wham'] = rv(body(56, 8, .9, 2.4, 2.2), 1.6, .35); mat = lambda f: body(f, 5.5, 1.1, 2.0, .6)+np.pad(one(nz(.35), 'band', [180, 700])*np.exp(-TT(.35)*14)*.8, (0, int(1.1*SR)-int(.35*SR)))
    S['mat'] = rv(mat(48), 1.4, .32); S['quake'] = rv(np.tanh(body(33, 1.9, 3.2, 2.8, 1.4)*1.5), 3.6, .55, bright=3200); T = TT(.42); S['whoosh'] = rv(one(N_(.42), 'band', [350, 2600])*np.exp(-((T-.22)/.075)**2), .7, .2); S['oof'] = rv(body(92, 15, .45, 1.6, 1.2), .8, .25)
    T = TT(2.6); bell = sum(np.sin(2*np.pi*f*T+i)*np.exp(-T*(1.6+i*.9))/(1+i*.55) for i, f in enumerate((1046, 1568, 2093, 2794, 3520, 4400)))*np.minimum(1, T*3000); b1 = np.zeros((int(3.6*SR), 2)); [b1.__setitem__(slice(int(a*SR), int(a*SR)+len(T)), b1[int(a*SR):int(a*SR)+len(T)]+st(bell)*v) for a, v in ((0,1),(.26,1),(.52,1))]; S['bell'] = rv(b1, 1.6, .3); S['bell1'] = rv(bell, 1.6, .3)
    T = TT(1.6); S['pyro'] = rv(np.tanh(one(N_(1.6), 'low', 1200)*env(T, 2000, 5)*3+one(N_(1.6), 'band', [2500, 9000])*env(T, 60, 2.6)*.9), 2.4, .5); T = TT(.8); S['swish'] = rv(one(N_(.8), 'band', [200, 1600])*np.exp(-((T-.35)/.16)**2), .8, .2); T = TT(.5); S['switch'] = rv(np.tanh(body(120, 30, .5, 2, 2)), 2.6, .6); T = TT(.12); S['click'] = rv(np.sin(2*np.pi*520*T)*env(T, 900, 50)+one(N_(.12), 'band', [1500, 5000])*env(T, 2000, 90)*.5, .5, .15); T = TT(.30); S['ready'] = rv(sum(np.sin(2*np.pi*f*T)*np.exp(-T*9)/(i+1) for i, f in enumerate((587, 880, 1175)))*np.minimum(1, T*600), 1.2, .35)
    for i, ph in enumerate(([(0,'D5',.5),(.5,'E5',.25),(.75,'F5',.25),(1,'A5',.5),(1.5,'G5',.25),(1.75,'F5',.25),(2,'D5',1.4)],[(0,'A5',.25),(.25,'Bb5',.25),(.5,'A5',.25),(.75,'G5',.25),(1,'F5',.5),(1.5,'E5',.25),(1.75,'C5',.25),(2,'D5',1.4)],[(0,'D5',.25),(.25,'F5',.25),(.5,'A5',.25),(.75,'D6',.75),(1.5,'C6',.25),(1.75,'A5',.25),(2,'D6',1.4)])): B = Band(104, 3); [B('f', 73, human=.004).add(x, k, d, 112) for x, k, d in ph]; x = B.out('f', .1, 0, 2.6, .7)[:int(3.4*SR)]; x[-SR//2:] *= np.linspace(1, 0, SR//2)[:, None]; S[f'flute{i+1}'] = x
    lvl = dict(tid1=.80, tid2=.80, deng1=.85, deng2=.85, griz1=.75, griz2=.75, boo=.55, ooh=.55, count=.85, cheer=.55, roar=.72, smack=.85, wham=.95, mat=.85, quake=.98, whoosh=.40, oof=.70, bell=.55, bell1=.5, pyro=.75, swish=.4, switch=.6, click=.4, ready=.45, flute1=.60, flute2=.60, flute3=.60); out = [np.zeros((int(.1*SR), 2))]; idx = {}; t = .1
    for k, x in S.items(): e = np.abs(x).max(1); last = np.nonzero(e > e.max()*.008)[0][-1]; x = x[:last+1]*lvl[k]/np.abs(x).max(); x[-400:] *= np.linspace(1, 0, 400)[:, None]; idx[k] = [round(t, 4), round(len(x)/SR, 3)]; g = np.zeros((int(.10*SR), 2)); out += [x, g]; t += len(x)/SR+len(g)/SR
    save(np.concatenate(out), 'sfx', 112); json.dump(idx, open(f'{F.OUT}/sfx.json', 'w')); print(idx)
    L = 16; T = TT(L+3); R_ = np.random.default_rng(20); x = filt(R_.normal(size=(len(T), 2)), 'band', [220, 2000])*(1+.25*np.sin(2*np.pi*T/5.3))[:, None]*.5; m = len(T)                                              # the hall when nobody is doing anything
    for i in range(26): w = shout(['Kom igjen!','Hei!','Ja!','Grissli!','Oi!','Heia!'][i%6], int(R_.integers(1, 4)), 1.4, 130, .2, 30+i, up=int(R_.integers(0, 30))); a = int(R_.uniform(0, L)*SR); k = min(len(w), m-a); x[a:a+k] += w[:k]*R_.uniform(.05, .20)
    x = verb(x, 2.4, .5); x = loop(x, L); save(wrap(limit(x*.07/np.sqrt((x**2).mean()), .7)), 'hall', 80)
if __name__ == '__main__':
    for a in sys.argv[1:] or ['fight','menu','stings','sfx']: globals()[a]()
