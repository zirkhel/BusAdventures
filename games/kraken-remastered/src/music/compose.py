"""Score and effects for Kraken Remastered. Tools borrowed from Flock Remastered's compose.py. A tick of the game is an eighth note: 300, 250 and 210 ms.
KRAKEN_WORK=<scratch> python3 compose.py [A B C menu sfx]"""
import os, sys, json, subprocess, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.environ.get('KRAKEN_WORK', '/home/claude/w/kr'); os.environ['FLOCK_WORK'] = W; sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'flock-remastered', 'src', 'music'))
import importlib.util as _u; _s = _u.spec_from_file_location('compose_flock', os.path.join(HERE, '..', '..', '..', 'flock-remastered', 'src', 'music', 'compose.py')); F = _u.module_from_spec(_s); sys.modules['compose_flock'] = F; _s.loader.exec_module(F)
from compose_flock import *
F.OUT = os.path.join(HERE, '..', '..', 'assets'); F.W = W; TT = lambda x: np.arange(int(x*SR))/SR; nz = lambda s, r=np.random.default_rng(3): r.normal(size=int(s*SR)); one = lambda a, k, f, o=2: filt(a[:, None], k, f, o)[:, 0]; hz = lambda k: 440*2**((k-69)/12)
def lay(m, q, ev):
    o = np.zeros((m, 2))
    for b, x, v, p in ev:
        i = int(b*q*SR); w = min(len(x), m-i)
        if w > 0: o[i:i+w] += pan(np.stack([x, x], 1), p)[:w]*v
    return o
def ping(f=1180, d=2.6): T = TT(d); return (np.sin(2*np.pi*f*T)+.35*np.sin(2*np.pi*f*2.01*T)*np.exp(-T*6))*np.exp(-T*2.2)*np.minimum(1, T*400)
def tide(name, ms, mood):
    BPM = 30000/ms; BARS = 24; q = 60/BPM; secs = BARS*4*q; m = int((secs+7)*SR); T = np.arange(m)/SR; B = Band(BPM, secs)
    pr = ['D','D','Eb','D','D','F','Eb','C#'] if mood < 2 else ['D','Eb','D','C','D','Eb','F#','Eb']; root = lambda b: n(pr[b//(1 if mood == 2 else 2)%8]+'2')+(-12 if pr[b//(1 if mood == 2 else 2)%8] in ('F','F#') and False else 0); third = {'D':3,'Eb':4,'F':4,'C#':3,'C':4,'F#':3}
    # what the deep does by itself: two tones that rub, and something that breathes
    dr = np.zeros(m); [dr.__iadd__(np.sin(2*np.pi*f*T+a*np.sin(2*np.pi*.11*T))*v) for f, a, v in ((36.71,1.2,1),(36.98,.4,.8),(73.4,2.0,.40),(110.3,1.4,.16))]; dr = np.stack([dr, np.roll(dr, 900)], 1); br = filt(np.random.default_rng(5).normal(size=(m, 2)), 'band', [140, 620])*(.5+.5*np.sin(2*np.pi*T/(8*q)-1.2))[:, None]**2
    kT = TT(.42); hb = np.tanh(np.sin(2*np.pi*(46*kT+34*(1-np.exp(-kT*34))/5))*np.exp(-kT*9)*2.4); lubdub = [(b*4+x, hb, v, 0) for b in range(BARS) for x, v in (((0,1),(.5,.62),(2,.9),(2.5,.55)) if mood == 0 else ((0,1),(.5,.6),(1.5,.5),(2,.95),(2.5,.6),(3.5,.5)) if mood == 1 else ((0,1),(.5,.6),(1,.8),(1.5,.55),(2,1),(2.5,.6),(3,.8),(3.5,.75)))]
    tk = TT(.05); tick = one(nz(.05), 'band', [2500, 7000])*np.exp(-tk*110); cT = TT(.5); creak = one(nz(.5), 'band', [300, 900])*np.sin(np.pi*cT/.5)**2*(.5+.5*np.sign(np.sin(2*np.pi*(18*cT+22*cT**2))))
    ost = [0,7,12,7,13,12,7,3] if mood < 2 else [0,12,1,12,7,13,6,12]; L_ = (0,4) if mood == 0 else (0,2)
    for b in range(BARS):
        t = b*4; r = root(b); sec = b//8
        for i in range(8):
            if mood == 0 and i%2 and sec == 0: continue
            B('pz', 45, human=.004).add(t+i*.5, r+12+ost[i], .4, 100 if i%4 == 0 else 80)
            if sec or mood: B('vc', 48, human=.004).add(t+i*.5, [r, r+12] if i%4 == 0 else r+12+(ost[i]%12 if mood else 0), .28, 104 if i in (0,3,6) else 74)
        B('cb', 43).add(t, r-12, 3.8, 96); B('hp', 46).add(t+3, r+24+third.get(pr[b//(1 if mood == 2 else 2)%8], 3), 1, 74) if b%2 else B('hp', 46).add(t+1.5, r+31, 1, 66)
    mel = [(0,'D5',3),(3,'Eb5',1),(4,'D5',2),(6,'A4',2),(8,'Bb4',3),(11,'A4',1),(12,'G#4',4),(16,'D5',2),(18,'F5',2),(20,'Eb5',3),(23,'D5',1),(24,'C#5',4),(28,'A4',4)]
    [B('ob', 68).add(32+x, k, d, 84) for x, k, d in mel]; [B('ob', 68).add(64+x, k, d*.98, 84) for x, k, d in mel]
    pg = ping(); pings = [(b*4+x, pg, v, p) for b in range(0, BARS, 4) for x, v, p in ((2,1,-.5),(3,.42,.5),(4,.18,-.3))]
    base = pan(norm(dr, .060), 0)+pan(norm(br, .010), 0)+lay(m, q, lubdub)*.22+verb(lay(m, q, pings)*.030, 3.4, .8)+lay(m, q, [(b*4+i*.5, tick, .9 if i%2 else .4, .3 if i%2 else -.3) for b in range(BARS) for i in range(8)])*.05+verb(lay(m, q, [(b*4+3.5, creak, 1, -.6 if b%8 else .6) for b in range(1, BARS, 4)])*.05, 2.5, .6)
    base += B.out('pz', .034, -.2, 1.6, .35)+B.out('vc', .026, .25, 1.2, .3)+B.out('cb', .030, 0, 1, .2)+B.out('hp', .016, .4, 2.8, .7)+B.out('ob', .015, -.3, 3.0, .7)
    # when it is close: drums, brass from below, and voices
    bT = TT(.9); drum = lambda f, d: np.tanh((np.sin(2*np.pi*(f*bT+f*.8*(1-np.exp(-bT*26))/6))*np.exp(-bT*d)+one(nz(.9), 'low', 900)*np.exp(-bT*46)*.5)*2.2); lo, hi = drum(62, 6), drum(108, 11); dr_ = []
    for b in range(BARS):
        pat = ((0,lo,1),(1.5,lo,.6),(2,hi,.5),(3,lo,.8),(3.5,hi,.6)) if mood == 0 else ((0,lo,1),(.75,hi,.45),(1.5,lo,.75),(2,hi,.6),(2.5,lo,.8),(3.25,hi,.5),(3.5,hi,.7)) if mood == 1 else ((0,lo,1),(.5,hi,.5),(.75,hi,.4),(1,lo,.7),(1.5,hi,.6),(2,lo,1),(2.5,lo,.7),(2.75,hi,.5),(3,hi,.7),(3.25,hi,.5),(3.5,lo,.9)); dr_ += [(b*4+x, d, v, -.25 if d is lo else .3) for x, d, v in pat]
        if b%8 == 7: dr_ += [(b*4+2+i*.25, hi, .35+.08*i, .4) for i in range(8)]
        r = root(b); t = b*4; B2 = B; B2('tb', 57).add(t, [r, r+7], .9, 112); B2('tb', 57).add(t+1.5, [r+1, r+8], .4, 104); B2('tb', 57).add(t+2.5, [r, r+7], 1.3, 112); B2('ch', 52).add(t, [r+12, r+12+third.get(pr[b//(1 if mood == 2 else 2)%8], 3), r+19], 3.9, 100); B2('tr', 44).add(t, [r+36, r+37], 3.9, 84)
        for i in range(8 if mood == 2 else 4): B2('sp', 48, human=.003).add(t+i*(.5 if mood == 2 else 1)+.0, [r+24+ost[i%8]], .3, 108)
    gT = T; gr = np.tanh(np.sin(2*np.pi*36.71*gT+3.2*(.5+.5*np.sin(2*np.pi*gT/(2*q)))*np.sin(2*np.pi*36.71*gT))*2); heat = lay(m, q, dr_)*.26+B.out('tb', .050, .15, 1.6, .3)+B.out('ch', .030, -.1, 3.2, .7)+B.out('tr', .012, .3, 2.6, .6)+B.out('sp', .026, -.3, 1.2, .3)+pan(np.stack([gr, gr], 1)*.045*(.6+.4*np.sin(2*np.pi*gT/(8*q)))[:, None], 0)
    base = filt(loop(base, secs), 'high', 28); heat = filt(loop(heat, secs), 'high', 32)
    for x, s_, g in ((base, '_base', .115), (heat, '_heat', .105)): save(wrap(limit(np.tanh(x*g/np.sqrt((x**2).mean())*1.05), .8)), name+s_, 96)
def menu():
    BPM, BARS = 100, 20; q = .6; secs = 48.; m = int((secs+7)*SR); T = np.arange(m)/SR; B = Band(BPM, secs); dr = sum(np.sin(2*np.pi*f*T+a*np.sin(2*np.pi*.07*T))*v for f, a, v in ((36.71,1.2,1),(36.95,.5,.8),(55.1,1.0,.45),(110.4,1.4,.12))); dr = np.stack([dr, np.roll(dr, 1300)], 1); kT = TT(.42); hb = np.tanh(np.sin(2*np.pi*(46*kT+34*(1-np.exp(-kT*34))/5))*np.exp(-kT*9)*2.2); br = filt(np.random.default_rng(6).normal(size=(m, 2)), 'band', [120, 700])*(.5+.5*np.sin(2*np.pi*T/9.6-1))[:, None]**3
    pr = ['D','Eb','D','C#','D']; [B('ch', 52).add(i*16, [n(k+'3'), n(k+'3')+7, n(k+'4')+3], 15.5, 78) for i, k in enumerate(pr)]; [B('st', 48).add(i*16, [n(k+'2'), n(k+'3')], 15.5, 74) for i, k in enumerate(pr)]
    for i, (x, k, d) in enumerate(((0,'D5',3),(3,'Eb5',1),(4,'D5',4),(12,'A4',4),(16,'Bb4',3),(19,'A4',1),(20,'G4',4),(28,'Eb5',4),(32,'D5',3),(35,'F5',1),(36,'Eb5',4),(44,'D5',4),(48,'C#5',6),(56,'E5',2),(58,'C#5',4),(64,'D5',8),(72,'A4',6))): B('ob', 68).add(x, k, d, 80); B('hp', 46).add(x+.02, k, 2, 72)
    x = norm(dr, .075)+norm(br, .014)+lay(m, q, [(b*4+a, hb, v, 0) for b in range(BARS) for a, v in ((0,1),(.55,.6))])*.13+verb(lay(m, q, [(b*4+a, ping(), v, p) for b in range(1, BARS, 5) for a, v, p in ((0,1,-.5),(1.2,.4,.5),(2.4,.17,-.2))])*.040, 3.6, .9)+B.out('ch', .026, 0, 3.6, .8)+B.out('st', .026, 0, 2.6, .5)+B.out('ob', .028, -.2, 3.6, .8)+B.out('hp', .022, .3, 3.2, .8)
    x = filt(loop(x, secs), 'high', 28); save(wrap(limit(np.tanh(x*.12/np.sqrt((x**2).mean())), .8)), 'menu', 96)

# ── effects ────────────────────────────────────────────────────────────────
def sfx():
    r = np.random.default_rng(9); S = {}; N_ = lambda s: r.normal(size=int(s*SR)); env = lambda T, a, d: np.minimum(1, T*a)*np.exp(-T*d); st = lambda x, w=.0: np.stack([x, np.roll(x, int(w*SR))], 1); rv = lambda x, s=1.6, w=.4, **k: verb(np.concatenate([st(x), np.zeros((int(s*.7*SR), 2))]), s, w, **k)
    def bubble(f, d, up=1.6): T = TT(d); return np.sin(2*np.pi*np.cumsum(f*(1+up*(T/d)**1.5))/SR)*np.sin(np.pi*np.minimum(1, T/d))**1.4*np.exp(-T*5)
    def bubs(sec, k, f0, f1, g=1): o = np.zeros(int(sec*SR)+SR//2); [o.__setitem__(slice(i, i+len(b)), o[i:i+len(b)]+b*r.uniform(.3, 1)) for b, i in ((bubble(r.uniform(f0, f1), r.uniform(.03, .11)), int(r.beta(1.2, 2.2)*sec*SR)) for _ in range(k))]; return o*g
    T = TT(.24); S['step'] = rv(one(N_(.24), 'band', [250, 1300])*np.sin(np.pi*T/.24)**2*.5+bubs(.12, 4, 500, 1200, .5)[:len(T)]+one(N_(.24), 'band', [1800, 3500])*np.exp(-((T-.05)/.012)**2)*.35, .7, .25)
    T = TT(1.1); S['splash'] = rv(one(N_(1.1), 'band', [300, 7000])*env(T, 300, 6)*1.1+one(N_(1.1), 'low', 400)*env(T, 200, 9)*2+bubs(.7, 40, 300, 1300, .5)[:len(T)], 1.2, .3)
    T = TT(.62); f = 74+34*(T/.62)**2; w = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.5+np.sin(2*np.pi*np.cumsum(f*2.02)/SR); S['warn'] = rv(np.tanh(one(w, 'band', [90, 900])*1.6)*np.sin(np.pi*T/.62)**1.2*(.6+.4*np.sin(2*np.pi*15*T))+one(N_(.62), 'band', [700, 2200])*(T/.62)**2*np.minimum(1, (.62-T)*30)*.30, 1.3, .4)
    T = TT(.62); S['strike'] = rv(np.tanh((np.sin(2*np.pi*(52*T+70*(1-np.exp(-T*30))/6))*env(T, 900, 7)*1.7+one(N_(.62), 'band', [180, 1600])*env(T, 700, 18)*1.4+one(N_(.62), 'band', [1200, 5200])*np.exp(-((T-.035)/.022)**2)*.8)*1.8), 1.5, .35)
    def ding(fs, d, L_=.9): T = TT(L_); return sum(np.sin(2*np.pi*f*T+i)*np.exp(-T*(d+i*2.4))/(1+i*.6) for i, f in enumerate(fs))*np.minimum(1, T*1500)
    c1 = ding((2637, 4186, 5930, 7480), 7); c2 = np.zeros(int(1.1*SR)); c2[:len(c1)] += c1; i = int(.055*SR); c2[i:i+len(c1)] += ding((3136, 4980, 7050, 8900), 8)*.7; S['coin'] = rv(c2*.6, 1.3, .35)
    o = np.zeros(int(1.6*SR))
    for k in range(22): x = ding(tuple(r.uniform(2300, 3600)*q for q in (1, 1.58, 2.25, 2.83)), 9, .5)*r.uniform(.3, .8); i = int((.02+.9*(k/22)**1.1+r.uniform(0, .03))*SR); o[i:i+len(x)] += x[:len(o)-i]
    for k, f in enumerate((587.3, 740, 880, 1174.7)): x = ding((f, f*2, f*3.01), 3.2, 1.0)*.55; i = int((.05+.09*k)*SR); o[i:i+len(x)] += x[:len(o)-i]
    S['bank'] = rv(o*.5, 1.5, .35); T = TT(.8); S['gasp'] = rv(one(N_(.8), 'band', [500, 3200])*(np.exp(-((T-.16)/.10)**2)+.55*np.exp(-((T-.55)/.13)**2))*.9, .5, .15)
    T = TT(1.0); S['grab'] = rv(np.tanh((one(N_(1.), 'band', [120, 900])*env(T, 500, 5)*2+np.sin(2*np.pi*(44*T+80*(1-np.exp(-T*24))/6))*env(T, 900, 5)*1.8+one(N_(1.), 'band', [900, 3600])*sum(np.exp(-((T-a)/.018)**2) for a in (.05, .17, .26, .41))*.9)*1.7)+bubs(.9, 34, 180, 700, .5)[:len(T)], 1.4, .35)
    T = TT(2.4); f = 58*(1+.35*np.sin(np.pi*T/2.4))*(1+.03*np.sin(2*np.pi*6.5*T)); ph = 2*np.pi*np.cumsum(f)/SR; v = sum(np.sin(ph*k+.4*k)/k**.8 for k in range(1, 16)); fo = one(v, 'band', [180, 520])*1.5+one(v, 'band', [700, 1200])*.8+one(v, 'low', 150)*1.3; S['roar'] = rv(np.tanh((fo*(.75+.25*np.sin(2*np.pi*31*T))+one(N_(2.4), 'band', [200, 1300])*.8)*np.sin(np.pi*np.minimum(1, T/2.4))**.8*1.3), 3.0, .55, bright=2600)
    T = TT(2.2); S['drown'] = rv(bubs(1.9, 60, 140, 600, .9)[:len(T)]+one(N_(2.2), 'low', 300)*env(T, 20, 1.6)*1.2+np.sin(2*np.pi*np.cumsum(190*np.exp(-T*.8))/SR)*env(T, 8, 1.4)*.3, 2.0, .4, bright=2000)
    T = TT(.52); b = lambda t0, a: np.sin(2*np.pi*(48*np.maximum(T-t0, 0)+36*(1-np.exp(-np.maximum(T-t0, 0)*34))/5))*np.where(T >= t0, np.exp(-(T-t0)*13), 0)*a; S['heart'] = st(np.tanh((b(0, 1)+b(.17, .68)+one(b(0, .6), 'high', 120))*2.4))
    T = TT(.30); S['alarm'] = rv((np.sin(2*np.pi*880*T)+.4*np.sin(2*np.pi*1760*T))*np.minimum(1, T*200)*np.exp(-T*14)*.6, .6, .25); T = TT(.10); S['click'] = rv(np.sin(2*np.pi*420*T)*env(T, 900, 55)+one(N_(.10), 'band', [1500, 5000])*env(T, 2000, 90)*.5, .5, .15)
    lvl = dict(step=.35, splash=.75, warn=.62, strike=.88, coin=.60, bank=.75, gasp=.45, grab=.95, roar=.90, drown=.80, heart=.85, alarm=.40, click=.45); out = []; idx = {}; t = .1; out.append(np.zeros((int(.1*SR), 2)))
    for k, x in S.items():
        e = np.abs(x).max(1); last = np.nonzero(e > e.max()*.006)[0][-1]; x = x[:last+1]*lvl[k]/np.abs(x).max(); x[-300:] *= np.linspace(1, 0, 300)[:, None]; idx[k] = [round(t, 4), round(len(x)/SR, 3)]; g = np.zeros((int(.12*SR), 2)); out += [x, g]; t += len(x)/SR+len(g)/SR
    save(np.concatenate(out), 'sfx', 112); json.dump(idx, open(f'{F.OUT}/sfx.json', 'w')); print(idx)
if __name__ == '__main__':
    for a in sys.argv[1:] or ['sfx','menu','A','B','C']: sfx() if a == 'sfx' else menu() if a == 'menu' else tide(a, *{'A':(300,0),'B':(250,1),'C':(210,2)}[a])
