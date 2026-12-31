"""Score, voices and effects for Chemtrails Remastered. Tools borrowed from Flock Remastered's compose.py, voices from Grizzly Remastered (eSpeak NG; pip install espeakng-loader). CHEM_WORK=<scratch> python3 compose.py [A B C menu engine sfx]"""
import os, sys, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.environ.get('CHEM_WORK', '/home/claude/w/ct'); os.environ['FLOCK_WORK'] = W; GM = os.path.join(HERE, '..', '..', '..')
import importlib.util as _u
def _load(n, p): s = _u.spec_from_file_location(n, os.path.join(GM, p)); m = _u.module_from_spec(s); sys.modules[n] = m; s.loader.exec_module(m); return m
F = _load('compose_flock', 'flock-remastered/src/music/compose.py')
from compose_flock import *
from scipy.signal import resample
F.OUT = os.path.join(HERE, '..', '..', 'assets'); F.W = W; TT = lambda x: np.arange(int(x*SR))/SR; RN = np.random.default_rng(3); nz = lambda s: RN.normal(size=int(s*SR)); one = lambda a, k, f, o=2: filt(a[:, None], k, f, o)[:, 0]; sw = lambda f: np.sin(2*np.pi*np.cumsum(f)/SR)
def lay(m, q, ev):
    o = np.zeros((m, 2))
    for b, x, v, p in ev:
        i = int(b*q*SR); w = min(len(x), m-i)
        if w > 0: o[i:i+w] += pan(np.stack([x, x], 1), p)[:w]*v
    return o
shk = lambda: one(nz(.07), 'high', 6000)*np.exp(-TT(.07)*70)*np.minimum(1, TT(.07)*200); rim = lambda: (np.sin(2*np.pi*1750*TT(.06))+.6*np.sin(2*np.pi*820*TT(.06)))*np.exp(-TT(.06)*110); kik = lambda: np.sin(2*np.pi*(52*TT(.3)+45*(1-np.exp(-TT(.3)*40))/40))*np.exp(-TT(.3)*13); brush = lambda: one(nz(.2), 'band', [1800, 8000])*np.exp(-TT(.2)*20); bongo = lambda f: np.sin(2*np.pi*(f*TT(.2)+f*.3*(1-np.exp(-TT(.2)*50))/50))*np.exp(-TT(.2)*24)
Q = {'M7':(0,4,7,11),'m7':(0,3,7,10),'7':(0,4,7,10),'6':(0,4,7,9),'d7':(0,3,6,9)}
PR = [('F','M7'),('D','m7'),('G','m7'),('C','7'),('F','M7'),('A','m7'),('Bb','M7'),('C','7'),('A','m7'),('D','7'),('G','m7'),('C','7'),('F','6'),('G#','d7'),('G','m7'),('C','7')]
# a tune for a lift that only goes one way
MEL = [(0,'A5',1),(1,'C6',.5),(1.5,'A5',1),(2.5,'G5',.5),(3,'F5',1),(4,'A5',.5),(4.5,'F5',2.5),(8,'Bb5',1),(9,'D6',.5),(9.5,'Bb5',1),(10.5,'A5',.5),(11,'G5',1),(12,'Bb5',.5),(12.5,'G5',2.5),(16,'A5',.75),(17,'C6',.75),(18,'E6',1.5),(20,'D6',.5),(20.5,'C6',.5),(21,'A5',2),(24,'F5',.5),(24.5,'G5',.5),(25,'A5',.5),(25.5,'Bb5',.5),(26,'D6',1.5),(28,'C6',2.5),
    (32,'E6',1),(33,'D6',.5),(33.5,'C6',1.5),(36,'F#5',.5),(36.5,'A5',.5),(37,'C6',1.5),(40,'D6',1),(41,'C6',.5),(41.5,'Bb5',1.5),(44,'E5',.5),(44.5,'G5',.5),(45,'Bb5',1.5),(48,'A5',1),(49,'F5',.5),(49.5,'D5',1.5),(52,'G#5',.5),(52.5,'B5',.5),(53,'D6',1.5),(56,'Bb5',.5),(56.5,'A5',.5),(57,'G5',.5),(57.5,'F5',.5),(58,'E5',1.5),(60,'F5',3)]
def theremin(notes, q, secs):
    m = int(secs*SR); f = np.zeros(m); g = np.zeros(m); last = 69
    for b, k, d in notes: i = int(b*q*SR); j = min(m, int((b+d)*q*SR)); k = n(k) if isinstance(k, str) else k; f[i:] = k; g[i:j] = 1
    f[f == 0] = notes[0][1] if not isinstance(notes[0][1], str) else n(notes[0][1]); w = int(.09*SR); ker = np.hanning(w); ker /= ker.sum(); f = fftconvolve(np.pad(f, (w, w), 'edge'), ker, 'same')[w:-w]; g = fftconvolve(g, ker, 'same'); t = np.arange(m)/SR; f += .34*np.sin(2*np.pi*5.6*t)*g; hz = 440*2**((f-69)/12); ph = 2*np.pi*np.cumsum(hz)/SR; x = (np.sin(ph)+.22*np.sin(2*ph)+.08*np.sin(3*ph))*g; return np.stack([x, np.roll(x, 160)], 1)
def song(name, BPM, mood):
    BARS = 32; q = 60/BPM; secs = BARS*4*q; m = int((secs+7)*SR); B = Band(BPM, secs); dr = []; S_, R_, K_, U_ = shk(), rim(), kik(), brush()
    for b in range(BARS):
        t = b*4; r0, qu = PR[b%16]; r = n(r0+'2'); r -= 12 if r0 in ('A','Bb','G','G#') else 0; ch = [r+24+i for i in Q[qu]]; ch = [k-12 if k > 65 else k for k in ch]
        if mood == 0:
            [B('ba', 32).add(t+x, r+o, d, 96) for x, o, d in ((0,0,1.4),(1.5,7,.5),(2,7,1.4),(3.5,0,.5))]; [B('gt', 24, human=.004).add(t+x, ch, .35, 74) for x in ((0,1,1.5,2.5,3) if b%2 == 0 else (.5,1,2,2.5,3.5))]; dr += [(t+i*.5, S_, .55 if i%2 else .35, .3) for i in range(8)]+[(t+x, R_, .30, -.25) for x in ((0,1.5,3) if b%2 == 0 else (1,2.5))]+[(t+x, K_, .55, 0) for x in (0,1.5,2,3.5)]
        elif mood == 1:
            [B('ba', 32).add(t+x, r+o, .8, 100) for x, o in ((0,0),(1,4 if qu in ('M7','7','6') else 3),(2,7),(3,9 if qu != 'm7' else 10))]; [B('pn', 0, human=.004).add(t+x, ch, .22, 80) for x in ((.5,1.5,2.5,3.5) if b%2 else (.5,1.5,2,3.5))]; dr += [(t+x, U_, v, .2) for x, v in ((0,.35),(1,.6),(1.66,.3),(2,.35),(3,.6),(3.66,.3))]+[(t+x, K_, .55, 0) for x in (0,2)]+[(t+x, R_, .34, -.3) for x in (1,3)]
        else:
            [B('ba', 58 if False else 32).add(t+x, r+o, .4, 106) for x, o in ((0,0),(1,7-12),(2,0),(3,7-12))]; [B('pn', 0, human=.003).add(t+x, ch, .16, 88) for x in (.5,1.5,2.5,3.5)]; [B('pz', 45, human=.003).add(t+i*.5, ch[(0,1,2,3,2,1,2,3)[i]]+12, .2, 74) for i in range(8)]; dr += [(t+x, U_, .55, .2) for x in (.5,1.5,2.5,3.5)]+[(t+x, K_, .75, 0) for x in range(4)]+[(t+i*.25, S_, .3, .35) for i in range(16)]
        B('st', 49).add(t, ch, 3.95, 56); B('cl', 9).add(t+3.5, ch[2]+36, .4, 40) if b%4 == 3 else None
    [B('vb', 11).add(x, k, d, 86) for x, k, d in MEL]; [B('wh', 78 if mood == 0 else 73 if mood == 1 else 71).add(64+x, k if mood < 2 else n(k)-12, d*.94, 80) for x, k, d in MEL]; [B('vb', 11).add(64+x+.5, n(k)-12, d*.5, 58) for x, k, d in MEL]
    base = verb(lay(m, q, dr)*.085, .9, .15)
    for k, g, p, s, w in (('ba',.046,0,.8,.1),('gt',.022,-.35,1.2,.3),('pn',.022,-.3,1.2,.25),('pz',.018,.4,1.2,.3),('st',.020,0,2.8,.6),('vb',.034,.2,2.4,.5),('wh',.024 if mood == 0 else .028,-.1,2.4,.5),('cl',.010,.4,2.4,.7)):
        if k in B.t: base += B.out(k, g, p, s, w)
    B = Band(BPM, secs); d2 = []; bo = [bongo(f) for f in (330, 440, 220)]                       # when people begin to ask questions
    for b in range(BARS):
        t = b*4; r0, qu = PR[b%16]; r = n(r0+'2'); r -= 12 if r0 in ('A','Bb','G','G#') else 0; d2 += [(t+x, bo[i], v, p) for x, i, v, p in ((0,2,.8,-.3),(.75,0,.6,.3),(1.25,1,.5,.4),(1.5,0,.6,.3),(2.25,2,.7,-.3),(2.75,1,.6,.4),(3,0,.6,.3),(3.5,1,.7,.4),(3.75,1,.4,.4))]; [B('ts', 44).add(t+i*.5, [r+24, r+25+(i%2)*2], .4, 78) for i in range(8)]; [B('mt', 59, human=.003).add(t+x, [r+24+i for i in Q[qu][:3]], .25, 104) for x in ((0,1.5) if b%2 == 0 else (2.5,3,3.5))]; B('bc', 70).add(t, r+12, 1.4, 90); B('bc', 70).add(t+2, r+11, 1.4, 84)
    th = theremin([(o+x, n(k)-0, d*1.02) for o in (0, 64) for x, k, d in MEL], q, secs+7)[:m]
    heat = lay(m, q, d2)*.13+B.out('ts', .020, .1, 2.2, .5)+B.out('mt', .026, -.3, 1.3, .3)+B.out('bc', .026, .25, 1.4, .3)+verb(norm(th, .034), 3.0, .7)
    base = filt(loop(base, secs), 'high', 32); heat = filt(loop(heat, secs), 'high', 60)
    for x, s_, g in ((base, '_base', .112), (heat, '_heat', .088)): save(wrap(limit(np.tanh(x*g/np.sqrt((x**2).mean())*1.05), .82)), name+s_, 96)
    print(name, 'LEN', secs)
def menu():
    BPM, BARS = 104, 16; q = 60/BPM; secs = BARS*4*q; m = int((secs+7)*SR); B = Band(BPM, secs); dr = []; S_, R_, K_ = shk(), rim(), kik()
    for b in range(BARS): t = b*4; r0, qu = PR[b%16]; r = n(r0+'2'); r -= 12 if r0 in ('A','Bb','G','G#') else 0; ch = [r+24+i for i in Q[qu]]; ch = [k-12 if k > 65 else k for k in ch]; [B('ba', 32).add(t+x, r+o, d, 88) for x, o, d in ((0,0,1.4),(1.5,7,.5),(2,7,1.4),(3.5,0,.5))]; [B('gt', 24, human=.005).add(t+x, ch, .4, 66) for x in ((0,1.5,3) if b%2 == 0 else (1,2.5))]; B('st', 49).add(t, ch, 3.95, 58); dr += [(t+i*.5, S_, .4 if i%2 else .25, .3) for i in range(8)]+[(t+x, R_, .25, -.25) for x in ((0,1.5,3) if b%2 == 0 else (1,2.5))]
    [B('wh', 78).add(x, k, d*.94, 76) for x, k, d in MEL]; [B('vb', 11).add(x+.5, n(k)-12, d*.5, 52) for x, k, d in MEL]; th = theremin([(28,'C5',3.5),(44,'Bb4',2),(60,'F5',3.6)], q, secs+7)[:m]; x = verb(lay(m, q, dr)*.08, .9, .2)+B.out('ba', .042, 0, .8, .1)+B.out('gt', .022, -.35, 1.4, .3)+B.out('st', .024, 0, 3.0, .7)+B.out('wh', .030, 0, 2.8, .6)+B.out('vb', .018, .3, 2.6, .5)+verb(norm(th, .009), 3.2, .9)
    save(wrap(limit(np.tanh(filt(loop(x, secs), 'high', 32)*.105/np.sqrt((x**2).mean())), .8)), 'menu', 96); print('menu LEN', secs)
def engine():
    m = SR; t = np.arange(m)/SR; r = np.random.default_rng(2); fr = np.fft.rfftfreq(m, 1/SR); spec = lambda lo, hi: np.fft.irfft(np.where((fr > lo)&(fr < hi), np.exp(2j*np.pi*r.random(m//2+1)), 0), m); nr = lambda x: x/np.abs(x).max(); x = nr(spec(90, 700))*.7+nr(spec(700, 4500))*.20+sum(np.sin(2*np.pi*f*t)*v for f, v in ((98,.25),(196,.12),(1240,.020),(1860,.012))); x *= 1+.10*np.sin(2*np.pi*3*t); x = np.tanh(x); a = np.stack([x, np.roll(x, 200)], 1); p = int(.15*SR); save(np.concatenate([a[-p:], a, a[:p]])*.6, 'engine', 96)
def sfx():
    V_ = _load('voices', 'grizzly-remastered/src/music/voices.py'); r = np.random.default_rng(9); S = {}; N_ = lambda s: r.normal(size=int(s*SR)); env = lambda T, a, d: np.minimum(1, T*a)*np.exp(-T*d); st = lambda x: np.stack([x, x], 1); rv = lambda x, s=1.6, w=.4, **k: verb(np.concatenate([st(x), np.zeros((int(s*.7*SR), 2))]), s, w, **k)
    def put(o, x, t, v=1): i = int(t*SR); w = min(len(x), len(o)-i); o[i:i+w] += x[:w]*v
    def talk(txt, v, pitch, rate, q=1.0, rng=60): x = V_.say(txt, v, pitch, rate, rng); return resample(x, int(len(x)*SR/V_.RATE*q))
    def bells(fs, gap, L=1.4, d=5): o = np.zeros(int(L*SR)); [put(o, sum(np.sin(2*np.pi*f*k*TT(1.0)+i)*np.exp(-TT(1.0)*(d+i*4))/(1+i) for i, k in enumerate((1,2.76,5.4)))*np.minimum(1, TT(1.0)*1500), i_*gap, .6) for i_, f in enumerate(fs)]; return o
    T = TT(.95); S['spray'] = rv(one(N_(.95), 'band', [1400, 9500])*np.minimum(1, T*28)*np.exp(-T*3.4)+one(N_(.95), 'band', [300, 1200])*env(T, 60, 7)*.8, .9, .2); T = TT(.5); S['land'] = rv(one(N_(.5), 'band', [300, 3200])*np.sin(np.pi*T/.5)**1.4, .8, .25)
    T = TT(.42); S['fold'] = rv(sw(240+620*(T/.42)**.6)*np.exp(-T*7)*np.minimum(1, T*200)*.9+one(N_(.42), 'band', [900, 7000])*env(T, 300, 16)*.8, .8, .25); T = TT(.5); S['hat'] = rv(bells((1960, 2637, 3136), .035, .5, 12)+one(N_(.5), 'high', 3500)*env(T, 400, 22)*.6+sw(500+900*T)*env(T, 100, 9)*.3, .8, .25)
    T = TT(.30); S['dry'] = rv(np.concatenate([one(N_(.10), 'band', [900, 5000])*env(TT(.10), 800, 40), sw(190-60*TT(.24))*env(TT(.24), 200, 14)*.8]), .5, .2)
    for i, (f, L, v_) in enumerate(((330,.72,8.5),(262,.95,7.2),(410,.55,10),(294,1.15,7.8))):                   # four opinions
        T = TT(L); ph = 2*np.pi*np.cumsum(f*(1+.055*np.sin(2*np.pi*v_*T)-.10*T/L+.05*np.minimum(1, T*12)))/SR; x = sum(np.sin(ph*k)*a for k, a in ((1,.35),(2,.7),(3,1),(4,.85),(5,.5),(6,.35),(7,.35),(8,.2),(10,.12)))*(.66+.34*np.sin(2*np.pi*v_*T+1)); m_ = np.minimum(1, T/.10)*np.minimum(1, (L-T)*9); lo = one(x, 'low', 700); S[f'baa{i}'] = rv(np.tanh((lo*np.exp(-T*16)*1.5+one(x, 'band', [420, 2900])*np.minimum(1, T*9))*.8)*m_, .7, .18)
    met = lambda x: np.tanh(one(x/np.abs(x).max(), 'band', [600, 3400])*4)
    for i, (t_, v, p, sp) in enumerate((('Wake up!','en+m3',46,150),('Look up!','en+m7',40,150),('Open your eyes!','en+m5',52,165),('Do your own research!','en+m3',44,170))): S[f'shout{i}'] = rv(met(talk(t_, v, p, sp, 1.0, 90)), 1.1, .30)
    for i, (t_, v, p) in enumerate((('Huh?','en+f3',60),('Wait... what?','en+m2',55),('Hang on.','en+f4',60),('Hm?','en+m4',40))): S[f'huh{i}'] = rv(talk(t_, v, p, 150, 1.0, 99), .6, .15)
    def radio(x): x = np.tanh(one(x/np.abs(x).max(), 'band', [420, 2600])*3)*.8; x += one(r.normal(size=len(x)), 'band', [600, 4000])*.05; c = lambda f: np.sin(2*np.pi*f*TT(.07))*.35; k = one(N_(.05), 'band', [800, 5000])*.5; return np.concatenate([k, c(1180), np.zeros(1200), x, np.zeros(900), c(880), k])
    for i, t_ in enumerate(('Headquarters. You are cleared to spray.','Good work. Nobody suspects a thing.','Remember. It is only water.','The pigeons are charged. Carry on.','They are reading. Spray more.','Excellent. Sales of grass are up.','Somebody on Main Street has a podcast.','Abort. Abort. They have looked up.','Pre flight. Start the mixer.','That is water. Say it is water.')): S[f'hq{i}'] = rv(radio(talk(t_, 'en+m1', 30, 158, 1.03, 40)), .4, .06)
    S['score'] = rv(bells((1047, 1319), .05, .9, 7), .8, .25); S['multi'] = rv(bells((1047, 1319, 1568, 2093), .055, 1.2, 6), 1.2, .3); S['home'] = rv(bells((784, 1047), .08, 1.0, 6), 1.0, .3); S['wave'] = rv(bells((659, 880, 1047), .16, 1.6, 4), 1.6, .4); T = TT(.10); S['click'] = rv(sw(700+300*T)*env(T, 900, 45), .4, .15)
    T = TT(.8); S['left'] = rv(sum(np.sin(2*np.pi*np.cumsum(f*(1-.12*T))/SR)*env(T, 60, 4) for f in (311, 370))*.5+one(sum(np.sin(2*np.pi*f*T*(1-.06*T)) for f in (155.6, 220)), 'low', 900)*env(T, 80, 4)*.6, 1.2, .35)
    crowd = V_.shout('Wake up!', 34, 1.4, 150, .10, 4, 4); x = np.concatenate([crowd, np.zeros((int(.2*SR), 2))]); S['mob'] = verb(x, 1.8, .35); T = TT(2.8); x = sw(520*2**(-1.7*T/2.8)*(1+.02*np.sin(2*np.pi*6*T)))*np.minimum(1, T*10)*np.minimum(1, (2.8-T)*3)*.4+one(N_(2.8), 'band', [200, 2200])*np.minimum(1, T*2)*np.minimum(1, (2.8-T)*3)*.6; S['broke'] = rv(x, 1.6, .4)
    T = TT(.7); S['valve'] = rv(one(sw(620+260*np.sin(2*np.pi*3.1*T)+180*T)*np.sin(np.pi*T/.7)*(.5+.5*np.sin(2*np.pi*23*T)), 'band', [500, 3800])*.7+one(N_(.7), 'band', [700, 3000])*np.sin(np.pi*T/.7)*.25, .7, .25)
    T = TT(1.6); g = np.zeros(len(T)); [put(g, np.sin(2*np.pi*(f*TT(.09)+f*2.2*TT(.09)**2))*np.sin(np.pi*TT(.09)/.09)**2, x, .55) for x, f in zip(np.sort(r.uniform(0, 1.45, 46)), r.uniform(260, 900, 46))]; S['pour'] = rv((g+one(N_(1.6), 'band', [500, 4200])*.55)*np.minimum(1, T*8)*np.minimum(1, (1.6-T)*4), .9, .25)
    T = TT(.55); g = np.zeros(len(T)); [put(g, np.sin(2*np.pi*(f*TT(.12)+f*1.6*TT(.12)**2))*np.sin(np.pi*TT(.12)/.12)**2, x, .7) for x, f in zip(np.sort(r.uniform(0, .42, 9)), r.uniform(120, 340, 9))]; S['stir'] = rv(g+one(N_(.55), 'low', 500)*np.sin(np.pi*T/.55)*.9, .7, .25); S['ready'] = rv(bells((1319, 1319, 1760), .13, 1.6, 3), 1.6, .4)
    T = TT(.32); S['press'] = rv(one(N_(.32), 'band', [900, 5200])*np.exp(-((T-.10)/.05)**2)+one(N_(.32), 'low', 260)*env(T, 300, 22)*2.4, .5, .15)
    lvl = dict(valve=.42, pour=.50, stir=.55, ready=.50, press=.45, spray=.52, land=.26, fold=.62, hat=.52, dry=.45, score=.34, multi=.55, home=.40, wave=.46, click=.42, left=.58, mob=.72, broke=.60); out = [np.zeros((int(.1*SR), 2))]; idx = {}; t = .1
    for k, x in S.items(): l = lvl.get(k, .50 if k[:3] == 'baa' else .44 if k[:5] == 'shout' else .48 if k[:3] == 'huh' else .52); e = np.abs(x).max(1); last = np.nonzero(e > e.max()*.006)[0][-1]; x = x[:last+1]*l/np.abs(x).max(); x[-300:] *= np.linspace(1, 0, 300)[:, None]; idx[k] = [round(t, 4), round(len(x)/SR, 3)]; g = np.zeros((int(.12*SR), 2)); out += [x, g]; t += len(x)/SR+len(g)/SR
    save(np.concatenate(out), 'sfx', 112); json.dump(idx, open(f'{F.OUT}/sfx.json', 'w')); print(list(idx))
if __name__ == '__main__':
    for a in sys.argv[1:] or ['engine','sfx','menu','A','B','C']: dict(sfx=sfx, menu=menu, engine=engine)[a]() if a in ('sfx','menu','engine') else song(a, *{'A':(112,0),'B':(132,1),'C':(160,2)}[a])
