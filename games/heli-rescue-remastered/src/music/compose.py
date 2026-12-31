"""Score and effects for Heli Rescue Remastered. Tools borrowed from Flock Remastered's compose.py. HELI_WORK=<scratch> python3 compose.py [A B C menu sfx]"""
import os, sys, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.environ.get('HELI_WORK', '/home/claude/w/hr'); os.environ['FLOCK_WORK'] = W
import importlib.util as _u; _s = _u.spec_from_file_location('compose_flock', os.path.join(HERE, '..', '..', '..', 'flock-remastered', 'src', 'music', 'compose.py')); F = _u.module_from_spec(_s); sys.modules['compose_flock'] = F; _s.loader.exec_module(F)
from compose_flock import *
F.OUT = os.path.join(HERE, '..', '..', 'assets'); F.W = W; TT = lambda x: np.arange(int(x*SR))/SR; RN = np.random.default_rng(3); nz = lambda s: RN.normal(size=int(s*SR)); one = lambda a, k, f, o=2: filt(a[:, None], k, f, o)[:, 0]
def lay(m, q, ev):
    o = np.zeros((m, 2))
    for b, x, v, p in ev:
        i = int(b*q*SR); w = min(len(x), m-i)
        if w > 0: o[i:i+w] += pan(np.stack([x, x], 1), p)[:w]*v
    return o
def kick(f=50): T = TT(.45); return np.tanh((np.sin(2*np.pi*(f*T+90*(1-np.exp(-T*38))/38))*np.exp(-T*9)+one(nz(.45), 'band', [1500, 6000])*np.exp(-T*190)*.35)*1.9)
def gated(): T = TT(.34); x = one(nz(.34), 'band', [700, 8000])*(T < .21)*(.55+.45*np.exp(-T*20))+np.sin(2*np.pi*(185*T+40*(1-np.exp(-T*40))/40))*np.exp(-T*16)*1.2; return np.tanh(x*1.1)*np.minimum(1, np.maximum(0, (.24-T)*60))
hat = lambda d=80: one(nz(.09), 'high', 7500)*np.exp(-TT(.09)*d); tomm = lambda f: np.sin(2*np.pi*(f*TT(.5)+f*.7*(1-np.exp(-TT(.5)*22))/22))*np.exp(-TT(.5)*8)*1.2
TR = {'m':(0,3,7),'M':(0,4,7)}; PR = [('A','m'),('F','M'),('C','M'),('G','M'),('A','m'),('F','M'),('D','m'),('E','M')]
# the tune: a call that climbs, and an answer that comes home
MEL = [(0,'E4',.75),(.75,'A4',.75),(1.5,'B4',.5),(2,'C5',1.5),(3.5,'B4',.5),(4,'A4',2.5),(6.5,'C5',.5),(7,'D5',1),(8,'E5',2.5),(10.5,'D5',.5),(11,'C5',1),(12,'B4',1.5),(13.5,'G4',.5),(14,'D5',2),(16,'E5',.75),(16.75,'C5',.75),(17.5,'A4',.5),(18,'E5',1.5),(19.5,'F5',.5),(20,'F5',2.5),(22.5,'E5',.5),(23,'D5',1),(24,'D5',1.5),(25.5,'E5',.5),(26,'F5',1),(27,'A5',1),(28,'G#5',4)]
def song(name, BPM, mood):
    BARS = 24; q = 60/BPM; secs = BARS*4*q; m = int((secs+7)*SR); B = Band(BPM, secs); low = lambda b: n(PR[b%8][0]+'2')-(12 if PR[b%8][0] in 'ABG' else 0); tri = lambda b, o: [low(b)+o+i for i in TR[PR[b%8][1]]]
    bass = []; dr = []; K_, S_, H_ = kick(), gated(), hat(); H2 = hat(26); arp = []
    for b in range(BARS):
        t = b*4; r = low(b); tr = tri(b, 24); brk = b in (8, 9, 10, 11) and mood < 2
        steps = {0:(0,None,12,0,None,0,12,None,0,None,12,0,None,7,12,None), 1:(0,0,12,0,0,12,0,0,0,0,12,0,0,12,7,12), 2:(0,0,0,12,0,0,0,12,0,0,0,12,0,7,10,12)}[mood]; bass += [(t+i*.25, r+(o or 0), .22, 1 if i%4 == 0 else .72) for i, o in enumerate(steps) if o is not None]
        pat = (0,1,2,1,3,1,2,1) if mood == 0 else (0,2,1,3,2,1,3,2); ch = tr+[tr[0]+12]; arp += [(t+i*.5/(1 if mood == 0 else 2), ch[pat[i%8]]+(12 if b >= 16 else 0), .2, .7 if i%4 else 1) for i in range(8 if mood == 0 else 16)]
        B('st', 50).add(t, tri(b, 24), 3.95, 66); B('gt', 28, human=.004).add(t, r+24, .2, 80); [B('gt', 28, human=.004).add(t+x, tr[1]+0, .18, 84) for x in (.75, 1.5, 2.75, 3.5)]
        if not brk: dr += [(t+x, K_, 1, 0) for x in ((0,2.5) if mood == 0 else (0,1.5,2.5) if mood == 1 else (0,.75,2,2.75))]+[(t+x, S_, .62, .05) for x in (1,3)]
        dr += [(t+i*.5, H2 if i%4 == 3 else H_, .20 if i%2 else .30, .25) for i in range(8)] if mood == 0 else [(t+i*.25, H_, .30 if i%4 == 2 else .15, .25) for i in range(16)]
        if b%8 == 7: dr += [(t+2+i*.25, tomm(170-16*i), .55, -.5+i*.14) for i in range(8)]
    for o in (0, 64): [B('ep', 81 if mood else 11).add(o+x, k, d*.96, 82) for x, k, d in MEL]
    base = synth(bass, BPM, secs+7, 620+160*mood, 1.0)[:m]; base = np.pad(base, ((0, max(0, m-len(base))), (0, 0)))[:m]; ar = synth(arp, BPM, secs+7, 1500, .8, .009)[:m]; ar = np.pad(ar, ((0, max(0, m-len(ar))), (0, 0)))[:m]; d = int(q*.75*SR); ec = np.zeros_like(ar); ec[d:, 0] = ar[:-d, 0]*.5; ec[2*d:, 1] = ar[:-2*d, 1]*.35
    base = norm(base, .070)+verb(norm(ar+ec, .020), 1.8, .35)+verb(lay(m, q, dr)*.16, .9, .16)
    for k, g, p, s, w in (('st',.024,0,2.6,.6),('gt',.016,.45,1.0,.2),('ep',.026,-.15,2.2,.45)): base += B.out(k, g, p, s, w)
    B = Band(BPM, secs); d2 = []; cong = [tomm(f) for f in (210, 280, 140)]                      # when somebody is on board, or something has you in its sights
    for b in range(BARS):
        t = b*4; r = low(b); B('ch', 52).add(t, tri(b, 24), 3.9, 86); d2 += [(t+x, cong[i], v, p) for x, i, v, p in ((0,2,.9,-.3),(.75,0,.5,.3),(1.25,1,.5,.4),(1.75,0,.4,.3),(2.25,2,.7,-.3),(2.75,1,.6,.4),(3.25,0,.5,.3),(3.5,1,.6,.4),(3.75,1,.4,.4))]
        [B('br', 61, human=.004).add(t+x, tri(b, 24), l, 112) for x, l in (((0,.5),(1.5,.3),(3.5,.3)) if mood == 0 else ((0,.35),(.75,.25),(1.5,.35),(3,.25),(3.5,.25)))]; [B('tb', 57).add(t+x, [r+12, r+19], l, 104) for x, l in ((0,1.4),(2.5,1.3))]; [B('sp', 48, human=.003).add(t+i*.25, tri(b, 36)[(0,1,2,1)[i%4]], .2, 96 if i%4 == 0 else 74) for i in range(16)]
    [B('hn', 60).add(o+x, k, d*.96, 104) for o in (0, 64) for x, k, d in MEL]
    heat = lay(m, q, d2)*.14+B.out('br', .040, -.25, 1.4, .3)+B.out('tb', .034, .2, 1.4, .3)+B.out('ch', .024, 0, 3.0, .7)+B.out('sp', .020, .3, 1.4, .3)+B.out('hn', .038, .05, 2.4, .5)
    base = filt(loop(base, secs), 'high', 32); heat = filt(loop(heat, secs), 'high', 45)
    for x, s_, g in ((base, '_base', .120), (heat, '_heat', .092)): save(wrap(limit(np.tanh(x*g/np.sqrt((x**2).mean())*1.05), .82)), name+s_, 96)
    print(name, 'LEN', secs)
def menu():
    BPM, BARS = 92, 16; q = 60/BPM; secs = BARS*4*q; m = int((secs+7)*SR); B = Band(BPM, secs); low = lambda b: n(PR[b%8][0]+'2')-(12 if PR[b%8][0] in 'ABG' else 0); arp = []; dr = []; bass = []; K_, H_ = kick(44), hat()
    for b in range(BARS):
        t = b*4; r = low(b); tr = [r+24+i for i in TR[PR[b%8][1]]]; B('st', 50).add(t, tr+[r+12], 3.98, 66); arp += [(t+i*.5, (tr+[tr[0]+12])[(0,2,1,3,2,1,3,2)[i]], .3, .8) for i in range(8)]; bass += [(t, r, 1.4, 1), (t+1.5, r, .4, .7), (t+2.5, r+12, .4, .7), (t+3, r, .9, .8)]
        if b >= 8: dr += [(t+x, K_, .8, 0) for x in (0, 2.5)]+[(t+i, H_, .25, .3) for i in (1,3)]; B('ch', 52).add(t, tr, 3.98, 60)
    [B('hn', 60).add(x, k, d, 78) for x, k, d in MEL]; [B('fl', 73).add(32+x, n(k)+12, d, 66) for x, k, d in MEL]; [B('hn', 60).add(32+x, n(k)-12, d, 66) for x, k, d in MEL]
    p2 = lambda x: np.pad(x[:m], ((0, max(0, m-len(x))), (0, 0))); x = norm(p2(synth(bass, BPM, secs+7, 420, .5)), .050)+verb(norm(p2(synth(arp, BPM, secs+7, 1100, .7, .009)), .016), 2.6, .7)+verb(lay(m, q, dr)*.14, 1.2, .2)+B.out('st', .036, 0, 3.0, .7)+B.out('hn', .036, .1, 3.0, .7)+B.out('fl', .022, -.25, 3.0, .7)+B.out('ch', .020, 0, 3.4, .8)
    save(wrap(limit(np.tanh(filt(loop(x, secs), 'high', 30)*.115/np.sqrt((x**2).mean())), .8)), 'menu', 96); print('menu LEN', secs)
def rotor():
    """Four blades, one second, no seam: the game changes its speed."""
    m = SR; t = np.arange(m)/SR; r = np.random.default_rng(2); spec = lambda lo, hi: np.fft.irfft(np.where((np.fft.rfftfreq(m, 1/SR) > lo)&(np.fft.rfftfreq(m, 1/SR) < hi), np.exp(2j*np.pi*r.random(m//2+1)), 0), m); nrm = lambda x: x/np.abs(x).max()
    ph = (t*11)%1; ch = np.exp(-ph*9)+.35*np.exp(-((ph-.5)%1)*12); x = nrm(spec(60, 900))*ch*.9+nrm(spec(900, 5000))*ch**2*.28+sum(np.sin(2*np.pi*11*k*t)*(1/k) for k in (3,4,5,6,8))*.22*ch+sum(np.sin(2*np.pi*f*t)*v for f, v in ((740,.018),(1481,.014),(2210,.009)))+nrm(spec(400, 7000))*.05
    x = np.tanh(x*1.4); a = np.stack([x, np.roll(x, 90)], 1); p = int(.15*SR); save(np.concatenate([a[-p:], a, a[:p]])*.6, 'rotor', 96)
def sfx():
    r = np.random.default_rng(9); S = {}; N_ = lambda s: r.normal(size=int(s*SR)); env = lambda T, a, d: np.minimum(1, T*a)*np.exp(-T*d); st = lambda x: np.stack([x, x], 1); rv = lambda x, s=1.6, w=.4, **k: verb(np.concatenate([st(x), np.zeros((int(s*.7*SR), 2))]), s, w, **k); sw = lambda f: np.sin(2*np.pi*np.cumsum(f)/SR)
    clank = lambda f, d=9, L=.7: sum(np.sin(2*np.pi*f*k*TT(L)+i)*np.exp(-TT(L)*(d+i*3))/(1+i*.7) for i, k in enumerate((1,1.51,2.27,2.93,4.1)))*np.minimum(1, TT(L)*2500)
    def put(o, x, t, v=1): i = int(t*SR); w = min(len(x), len(o)-i); o[i:i+w] += x[:w]*v
    def boom(L, f, d, g=1, tail=2.4): T = TT(L); q = np.sin(2*np.pi*(f*T+f*1.7*(1-np.exp(-T*14))/8))*env(T, 1200, d)*2+one(N_(L), 'low', 500)*env(T, 900, d*1.2)*4+one(N_(L), 'band', [300, 3800])*env(T, 1500, d*3)*1.6; cr = one(N_(L), 'band', [500, 6000])*(r.random(len(T)) < .004*np.exp(-T*2.2)); q += one(np.convolve(cr, np.exp(-TT(.02)*300), 'same'), 'band', [300, 6000])*3.5; return rv(np.tanh(q*g), tail, .4, bright=3800)
    def bells(fs, gap, L=1.6): o = np.zeros(int(L*SR)); [put(o, sum(np.sin(2*np.pi*f*k*TT(1.1)+i)*np.exp(-TT(1.1)*(4+i*3))/(1+i) for i, k in enumerate((1,2.01,3.02,5.4)))*np.minimum(1, TT(1.1)*1500), i_*gap, .6) for i_, f in enumerate(fs)]; return o
    T = TT(.13); S['gun'] = rv(np.tanh((one(N_(.13), 'band', [500, 6500])*env(T, 4000, 42)*1.6+np.sin(2*np.pi*(95*T+120*(1-np.exp(-T*60))/60))*env(T, 3000, 30))*1.5), .5, .16)
    S['boom'] = boom(1.7, 46, 3.4, 1.5); S['big'] = boom(3.2, 34, 1.6, 2.1, 3.2); T = TT(1.0); S['fall'] = rv(sw(1500*np.exp(-T*1.0))*np.minimum(1, T*12)*np.minimum(1, (1-T)*8)*.5, .8, .2)
    T = TT(1.1); S['rocket'] = rv(one(N_(1.1), 'band', [400, 6500])*np.minimum(1, T*30)*np.exp(-T*2.6)*1.4+sw(300+500*np.exp(-T*5))*env(T, 40, 4)*.3, 1.2, .3); T = TT(.8); S['shell'] = rv(np.tanh((np.sin(2*np.pi*(60*T+110*(1-np.exp(-T*30))/30))*env(T, 1500, 8)*2+one(N_(.8), 'band', [300, 5000])*env(T, 2000, 14)*1.6)*1.4), 1.8, .5, bright=3200)
    T = TT(.22); S['spark'] = rv(clank(1900, 40, .22)*.6+one(N_(.22), 'high', 4000)*env(T, 3000, 60)*.5, .5, .15); o = np.zeros(int(.85*SR)); [put(o, (np.sign(np.sin(2*np.pi*1180*TT(.075)))*.35+np.sin(2*np.pi*2360*TT(.075))*.3)*np.minimum(1, TT(.075)*600)*np.minimum(1, (.075-TT(.075))*400), .11*i) for i in range(7)]; S['lock'] = rv(one(o, 'low', 6500), .4, .08)
    T = TT(2.6); g = np.exp(-((T-1.25)/.42)**2); S['jet'] = rv((one(N_(2.6), 'band', [180, 1600])*g*1.6+one(N_(2.6), 'band', [1600, 7000])*np.exp(-((T-1.1)/.26)**2)*.8+sw(900-420/(1+np.exp(-(T-1.25)*9)))*g*.10), 2.0, .4)
    T = TT(.30); S['in'] = rv(np.sin(2*np.pi*(120*T+60*(1-np.exp(-T*40))/40))*env(T, 1500, 20)*.9+bells((880,), 0, .3)*.55, .8, .2); S['home'] = rv(bells((659, 880), .07, 1.0), 1.2, .3); S['score'] = rv(bells((1175, 1568), .06, 1.0)*.7, 1.0, .3); S['full'] = rv(bells((659, 880, 1109, 1319), .08, 1.6), 1.6, .4)
    br = lambda f, L, a=40: one(sum(np.sin(2*np.pi*f*k*TT(L)+.02*np.sin(2*np.pi*5.5*TT(L))*k)/k**.9 for k in range(1, 12)), 'low', 3800)*np.minimum(1, TT(L)*a)*np.minimum(1, (L-TT(L))*14); o = np.zeros(int(2.6*SR)); [[put(o, br(f*z, L), t, .4) for z in (1, 1.5, 2)] for f, t, L in ((220,0,.18),(220,.2,.18),(294,.4,.34),(330,.76,1.5))]; put(o, br(554, 1.5), .76, .3); S['clear'] = rv(o, 2.4, .5)
    o = np.zeros(int(1.6*SR)); [[put(o, br(f*z, L, 25), t, .4) for z in (1, 1.19, 1.5)] for f, t, L in ((220,0,.4),(196,.42,.4),(165,.84,.7))]; S['over'] = rv(o, 2.6, .6, bright=2600)
    T = TT(1.9); v = 24+90*(1-np.exp(-T*1.4)); S['spin'] = rv(sw(v*6)*.25*np.minimum(1, T*3)*np.minimum(1, (1.9-T)*4)+one(N_(1.9), 'band', [200, 2600])*(.5+.5*sw(np.minimum(v/9, 11)))**4*np.minimum(1, T*3)*np.minimum(1, (1.9-T)*4), 1.0, .2)
    T = TT(1.8); S['whine'] = rv(sw(900-560*T/1.8+90*np.sin(2*np.pi*4.5*T))*.35*np.minimum(1, T*20)*np.minimum(1, (1.8-T)*3)+one(N_(1.8), 'band', [150, 1200])*(np.sin(2*np.pi*7*T) > .2)*.6*np.minimum(1, (1.8-T)*3), 1.0, .25)
    T = TT(.5); S['land'] = rv(np.sin(2*np.pi*(58*T+40*(1-np.exp(-T*20))/20))*env(T, 400, 9)+one(N_(.5), 'band', [300, 3000])*env(T, 20, 8)*.5+np.pad(clank(240, 14, .4), (0, int(.5*SR)-int(.4*SR)))*.22, .8, .2); T = TT(.10); S['click'] = rv(clank(900, 60, .10)+one(N_(.10), 'band', [1500, 5000])*env(T, 2000, 90)*.5, .5, .15); T = TT(.5); S['squash'] = rv(np.sin(2*np.pi*(90*T))*env(T, 900, 12)+one(N_(.5), 'low', 700)*env(T, 600, 11)*2, .6, .2)
    T = TT(.95); f = 330*(1+.10*np.sin(2*np.pi*8.5*T)-.12*T); ph = 2*np.pi*np.cumsum(f)/SR; v = sum(np.sin(ph*k)*a for k, a in ((1,.4),(2,.7),(3,1),(4,.7),(5,.5),(6,.35),(7,.3),(9,.15))); S['goat'] = rv(np.tanh(one(v*(.55+.45*np.sin(2*np.pi*8.5*T+1)), 'band', [350, 3200])*1.1)*np.minimum(1, T*18)*np.minimum(1, (.95-T)*7), .9, .25)
    lvl = dict(gun=.42, boom=.85, big=.98, fall=.30, rocket=.55, shell=.72, spark=.30, lock=.42, jet=.70, home=.45, score=.34, full=.60, clear=.62, over=.60, spin=.50, whine=.55, land=.48, click=.45, squash=.60, goat=.50); lvl['in'] = .50; out = [np.zeros((int(.1*SR), 2))]; idx = {}; t = .1
    for k, x in S.items(): e = np.abs(x).max(1); last = np.nonzero(e > e.max()*.006)[0][-1]; x = x[:last+1]*lvl[k]/np.abs(x).max(); x[-300:] *= np.linspace(1, 0, 300)[:, None]; idx[k] = [round(t, 4), round(len(x)/SR, 3)]; g = np.zeros((int(.12*SR), 2)); out += [x, g]; t += len(x)/SR+len(g)/SR
    save(np.concatenate(out), 'sfx', 112); json.dump(idx, open(f'{F.OUT}/sfx.json', 'w'))
if __name__ == '__main__':
    for a in sys.argv[1:] or ['rotor','sfx','menu','A','B','C']: dict(sfx=sfx, menu=menu, rotor=rotor)[a]() if a in ('sfx','menu','rotor') else song(a, *{'A':(104,0),'B':(124,1),'C':(144,2)}[a])
