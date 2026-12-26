"""Original score for Flock Remastered. Sampled instruments (FluidR3 GM, MIT licence) played by
fluidsynth, plus an analogue-style synth bass, mixed here. Output: seamless loops + stings + effects."""
import numpy as np, subprocess, os, struct, sys
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
import soundfile as sf
SR = 44100; SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'; W = os.environ.get('FLOCK_WORK', '/home/claude/w'); OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets')
rng = np.random.default_rng(11)
N = {n: i for i, n in enumerate(['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'])}
def n(s): return N[s[:-1]] + 12*(int(s[-1])+1)

class Track:
    def __init__(s, prog, bpm, drum=False, human=.006): s.p, s.bpm, s.drum, s.h, s.ev = prog, bpm, drum, human, []
    def add(s, beat, note, dur, vel=90):
        for k in (note if isinstance(note, (list, tuple)) else [note]):
            k = n(k) if isinstance(k, str) else k; t = max(beat*60/s.bpm + rng.normal(0, s.h), 0); s.ev.append((t, k, t + dur*60/s.bpm*.97, int(np.clip(vel + rng.normal(0, 5), 5, 127))))
    def render(s, secs):
        q = []; T = 480; f = 2*T
        for t, k, e, v in s.ev: q += [(int(t*f), 1, k, v), (int(e*f), 0, k, 0)]
        q.sort(); ch = 9 if s.drum else 0; b = bytearray(b'\x00\xff\x51\x03\x07\xa1\x20'); b += bytes([0, 0xC0|ch, s.p, 0, 0xB0|ch, 91, 0, 0, 0xB0|ch, 93, 0]); last = 0
        def vl(x): o = [x & 127]; x >>= 7; 
        def var(x):
            o = [x & 127]; x >>= 7
            while x: o.append(x & 127 | 128); x >>= 7
            return bytes(o[::-1])
        for t, on, k, v in q: b += var(t-last) + bytes([(0x90 if on else 0x80)|ch, k, v]); last = t
        b += var(2*f) + b'\xff\x2f\x00'; fn = f'{W}/t{os.getpid()}'
        open(fn+'.mid', 'wb').write(b'MThd'+struct.pack('>IHHH', 6, 0, 1, T)+b'MTrk'+struct.pack('>I', len(b))+bytes(b))
        subprocess.run(['fluidsynth', '-ni', '-q', '-g', '0.7', '-r', str(SR), '-R', '0', '-C', '0', '-F', fn+'.wav', SF2, fn+'.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        a, _ = sf.read(fn+'.wav'); m = int(secs*SR); o = np.zeros((m, 2)); o[:min(m, len(a))] = a[:m]; return o

def filt(a, kind, f, o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), a, axis=0)
def ir(sec, bright=5000, seed=1, pre=.012):
    r = np.random.default_rng(seed); m = int(sec*SR); t = np.arange(m)/SR; x = r.normal(size=(m, 2))*np.exp(-t*6.9/sec)[:, None]; x = filt(x, 'low', bright); x = filt(x, 'high', 180); x[:int(pre*SR)] *= .0; return x/np.sqrt((x**2).sum(0))
def verb(a, sec, wet, **k): i = ir(sec, **k); return a + wet*np.stack([fftconvolve(a[:, c], i[:, c])[:len(a)] for c in (0, 1)], 1)
def pan(a, p): return a*np.array([np.cos((p+1)*np.pi/4), np.sin((p+1)*np.pi/4)])*1.414
def drive(a, g, tone=4200): x = np.tanh(filt(a, 'high', 110)*g); x = np.tanh(x*1.5 + .12); x = filt(filt(x, 'low', tone, 4), 'high', 80); pk = filt(x, 'band', [900, 2600], 1); return (x + .5*pk)*.4
def norm(a, rms): return a*(rms/np.sqrt((a**2).mean()+1e-12))
def limit(a, ceil=.89):
    e = np.abs(a).max(1); w = int(.004*SR); from_ = np.maximum.reduceat(e, np.arange(0, len(e), w)); from_ = np.maximum(np.maximum(from_, np.roll(from_, 1)), np.roll(from_, -1)); g = np.minimum(1, ceil/np.maximum(from_, 1e-6))
    for i in range(1, len(g)): g[i] = min(g[i], g[i-1] + .035)
    return a*np.interp(np.arange(len(e)), np.arange(len(g))*w+w/2, g)[:, None].clip(0, 1)
def loop(a, secs):
    """Fold the ringing tail back onto the start so the loop is seamless."""
    m = int(round(secs*SR)); o = a[:m].copy(); t = a[m:m*2]; o[:len(t)] += t; return o
def synth(notes, bpm, secs, cut=900, res=1.0, det=.006):
    """Three detuned saws through an enveloped low-pass: the pulse of the street."""
    o = np.zeros(int(secs*SR)+SR)
    for b, k, d, v in notes:
        k = n(k) if isinstance(k, str) else k; f = 440*2**((k-69)/12); m = int(d*60/bpm*SR); t = np.arange(m)/SR; x = sum(2*((f*(1+q)*t+i*.31) % 1)-1 for i, q in enumerate((-det, 0, det)))/3 + .5*np.sign(np.sin(np.pi*f*t))
        lo = sosfilt(butter(4, cut*.45, fs=SR, output='sos'), x); hi = sosfilt(butter(2, min(cut*3.2, 9000), fs=SR, output='sos'), x); e = np.exp(-t*11); y = lo + hi*e*res; y *= np.minimum(1, t*400)*np.minimum(1, (t[-1]-t)*150)*v; i = int(b*60/bpm*SR); o[i:i+m] += y
    return np.stack([o, o], 1)[:int(secs*SR)]
def save(a, name, kb=128):
    """Loops get 0.15 s of wrapped audio on both sides; the player loops inside it, so encoder padding never shows."""
    sf.write(f'{W}/{name}.wav', a, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{W}/{name}.wav', '-c:a', 'libmp3lame', '-b:a', f'{kb}k', f'{OUT}/{name}.mp3'], check=True); print(name, round(len(a)/SR, 3), 's', os.path.getsize(f'{OUT}/{name}.mp3')//1024, 'KB', 'peak', round(np.abs(a).max(), 2), 'rms', round(np.sqrt((a**2).mean()), 3))
def wrap(a): p = int(.15*SR); return np.concatenate([a[-p:], a, a[:p]])

CH = {'Dm':('D','F','A'),'Bb':('Bb','D','F'),'Gm':('G','Bb','D'),'A':('A','C#','E'),'F':('F','A','C'),'C':('C','E','G'),'Eb':('Eb','G','Bb'),'Dm9':('D','F','E'),'Am':('A','C','E'),'E':('E','G#','B')}
def voice(ch, lo): 
    o = []
    for x in CH[ch]:
        k = N[x]
        while k < lo: k += 12
        o.append(k)
    return sorted(o)

def game():
    BPM = 116; BARS = 48; secs = BARS*4*60/BPM; R = secs + 6; T = lambda p, **k: Track(p, BPM, **k)
    prog = (['Dm','Dm','Bb','Bb','Gm','Gm','A','A'] + ['Dm','Dm','Bb','Bb','Gm','Gm','Eb','A'] + ['Dm','Bb','F','C','Dm','Bb','Gm','A']
          + ['Dm','Dm','Eb','Eb','Dm','Dm','E','A'] + ['Dm','Dm','Eb','Dm','Dm','Dm','Bb','A'] + ['Dm','Bb','F','C','Gm','Bb','Eb','A'])
    S = lambda b: b//8                                                         # 0 stalk, 1 gather, 2 chorus, 3 breakdown, 4 riff, 5 last chorus
    pulse, piano, pad, cel, kit, tomt, bell, harp = [], T(0), T(48), T(42), T(0, drum=True), T(47), T(14), T(46)
    gL, gR, gm, choir, brass, vln, big, lead, bassg = T(30, human=.009), T(29, human=.011), T(28), T(52), T(61), T(48), T(0, drum=True), T(30), T(34)
    for b in range(BARS):
        t = b*4; c = prog[b]; s = S(b); r = N[CH[c][0]]; root = 36+r-(12 if r > 7 else 0); v = voice(c, 57); lastbar = b % 8 == 7
        # ── base layer: synth pulse, piano figure, pad, tight kit
        pat = {0:[0,0,12,0,0,0,10,12],1:[0,0,12,0,0,7,10,12],2:[0,0,0,12,0,0,12,7],3:[0,None,None,0,None,None,12,None],4:[0,0,1,0,0,0,6,5],5:[0,0,0,12,0,0,12,7]}[s]
        for i in range(8):
            if pat[i] is not None: q = pat[i] if c not in ('A','E') or pat[i] != 10 else 10; pulse.append((t+i*.5, root+q, .42, (1 if i%4 == 0 else .72)))
        if s in (0,1,3):
            m = [v[2]+12, v[1]+12, v[0]+12, v[1]+12]
            for i in range(8): 
                if s != 3 or i%2 == 0: piano.add(t+i*.5, m[i%4]+(12 if s == 1 and i in (3,7) else 0), .9 if s == 3 else .5, 78 if i%4 == 0 else 58)
            if b % 2 == 0: piano.add(t, [root, root+12], 3.8, 74)
        else:
            for i in (0,1.5,3): piano.add(t+i, [v[0], v[1], v[2]], .8, 82)
        if s >= 1: pad.add(t, v, 4, 62 if s != 3 else 50); cel.add(t, root+12, 4, 70)
        if s == 0 and b >= 4: pad.add(t, [v[0]+12], 4, 40)
        if s == 3: harp.add(t, [v[0]+12], 1, 80); harp.add(t+1.5, [v[1]+12], 1, 66); harp.add(t+3, [v[2]+12], 1, 72); (bell.add(t, 'D4' if c != 'Eb' else 'Eb4', 4, 88) if b % 2 == 0 else None)
        if s != 3:
            for i in range(4): kit.add(t+i, 36, .3, 104 if i%2 == 0 else 78) if s in (2,4,5) or i % 2 == 0 else None
            [kit.add(t+i, 38 if s > 1 else 37, .3, 100) for i in (1,3)]
            [kit.add(t+i*.5, 42, .2, 74 if i%2 else 54) for i in range(8)]; kit.add(t+3.5, 46, .4, 66) if b % 2 else None
            if s == 1: [kit.add(t+i*.25, 70, .1, 46 if i%4 else 62) for i in range(16)]
        else: [tomt.add(t+i, 'D2' if i < 3 else 'A1', 1, 96) for i in (0,.75,2.5)]; kit.add(t+2, 37, .3, 70)
        if lastbar:
            for i in range(8): kit.add(t+2+i*.25, (45,45,43,43,41,41,38,38)[i], .3, 76+i*6)
        # ── heat layer: twin guitars, choir, brass, strings, heavy drums
        g = 38+r if r < 5 else 26+r; g += 12 if g < 38 else 0; P = [g, g+7, g+12]
        if s in (0,1):
            for i in range(8): gm.add(t+i*.5, [g, g+7], .3, 100 if i%4 == 0 else 80)
            for x in (gL, gR): x.add(t, P, 1.4 if s == 0 else .9, 100); x.add(t+2.5, P, .5, 92); x.add(t+3, P, .9, 98)
        elif s in (2,5):
            for x in (gL, gR): [x.add(t+i, P, d, 108) for i, d in ((0,1.4),(1.5,.45),(2,.95),(3,.45),(3.5,.45))]
        elif s == 3:
            for x in (gL, gR): x.add(t, P, 3.8, 96)
        else:                                                                 # the riff
            rf = [(0,0,.45),(.5,0,.2),(.75,0,.2),(1,1,.45),(1.5,0,.45),(2,6,.45),(2.5,5,.45),(3,3,.45),(3.5,1,.45)] if b % 4 != 3 else [(0,0,.45),(.5,0,.2),(.75,0,.2),(1,3,.45),(1.5,5,.45),(2,6,.95),(3,8,.45),(3.5,6,.45)]
            for x in (gL, gR): [x.add(t+a, [g+k, g+k+7], d, 112) for a, k, d in rf]
            [bassg.add(t+a, g+k-12, d, 105) for a, k, d in rf]
        if s != 4: [bassg.add(t+i*.5, g-12, .45, 98) for i in range(8)]
        [big.add(t+i, 36, .3, 118) for i in ((0,1.5,2,3.5) if s != 4 else (0,.5,.75,1.5,2,2.5,3.5))]; [big.add(t+i, k, .3, 116) for i in (1,3) for k in (38,40)]
        [big.add(t+i, 51 if s in (2,5) else 46, .4, 82) for i in range(4)]
        if b % 8 == 0: big.add(t, 49, 2, 118); big.add(t, 57, 2, 104)
        elif b % 4 == 0: big.add(t, 57, 2, 96)
        if s == 3: [big.add(t+i*.25, 41 if i%8 < 5 else 45, .3, 60+i*3) for i in range(16)] if b % 2 else None
        if s in (1,2,3,5): choir.add(t, [v[0], v[1], v[2]]+([v[0]+12] if s != 1 else []), 4, 100 if s != 1 else 78)
        if s == 4: [choir.add(t+i, [62,65,69], .5, 112) for i in (0,2)]
        if s in (1,3): [vln.add(t+i*.25, (v+[v[0]+12])[(0,1,2,3,2,1,2,1)[i%8]]+12, .24, 78) for i in range(16)]
    # the theme: brass and lead guitar, chorus twice, second time higher
    th = [(0,'D5',1.5),(1.5,'C5',.5),(2,'D5',1),(3,'F5',1),(4,'D5',2.5),(6.5,'C5',.5),(7,'Bb4',1),(8,'A4',1.5),(9.5,'Bb4',.5),(10,'C5',1),(11,'F5',1),(12,'E5',3),(15,'C5',1),
          (16,'D5',1.5),(17.5,'E5',.5),(18,'F5',1),(19,'A5',1),(20,'G5',1.5),(21.5,'F5',.5),(22,'D5',2),(24,'Bb5',1.5),(25.5,'A5',.5),(26,'G5',1),(27,'F5',1),(28,'E5',2),(30,'C#5',2)]
    for a, k, d in th: brass.add(64+a, [n(k)-12, n(k)-24], d, 104); lead.add(64+a, k, d, 96); vln.add(64+a, [n(k), n(k)+12], d, 92)
    th2 = th[:13]+[(16,'G5',1.5),(17.5,'F5',.5),(18,'D5',1),(19,'G5',1),(20,'F5',1.5),(21.5,'D5',.5),(22,'Bb4',2),(24,'Eb5',1),(25,'G5',1),(26,'Bb5',2),(28,'A5',2),(30,'C#5',1),(31,'E5',1)]
    for a, k, d in th2: brass.add(160+a, [n(k)-12, n(k)], d, 110); lead.add(160+a, n(k)+(12 if a < 16 else 0), d, 100); vln.add(160+a, [n(k)+12, n(k)], d, 100); choir.add(160+a, n(k), d, 90)
    for a, k, d in [(0,'A5',3),(3,'F5',1),(4,'D5',4),(8,'Bb5',3),(11,'A5',1),(12,'G5',4),(16,'A5',2),(18,'D6',2),(20,'A5',4),(24,'G#5',3),(27,'B5',1),(28,'C#6',4)]: lead.add(96+a, k, d, 88)     # breakdown solo
    for a, k, d in [(0,'D4',3),(3,'E4',1),(4,'F4',4),(8,'F4',2),(10,'D4',2),(12,'D4',4),(16,'Bb4',3),(19,'A4',1),(20,'G4',4),(24,'G4',4),(28,'E4',2),(30,'C#4',2)]: cel.add(32+a, k, d, 88)
    m = lambda tr, rms, p=0: pan(norm(tr.render(R), rms), p)
    duck = np.ones(int(R*SR)); 
    for i in range(BARS*4):
        j = int(i*60/BPM*SR); k = int(.22*SR); duck[j:j+k] = np.minimum(duck[j:j+k], .62+.38*np.linspace(0,1,k)[:len(duck[j:j+k])]) if S(i//4) != 3 else 1
    ps = norm(synth(pulse, BPM, R, 760, 1.1), .075)*duck[:, None]; delay = np.zeros_like(ps); d = int(60/BPM*.75*SR); hp = filt(ps, 'high', 700); delay[d:] += hp[:-d]*np.array([.5,.15]); delay[2*d:] += hp[:-2*d]*np.array([.1,.32])
    base = ps + delay + verb(m(piano,.030,-.2), 2.4, .5) + verb(m(pad,.024,.1), 3, .7)*duck[:, None] + verb(m(cel,.030,.25), 2.2, .5) + verb(m(kit,.050), .9, .22) + verb(m(tomt,.021,-.1), 2.6, .6) + verb(m(bell,.013,.4), 4, .9) + verb(m(harp,.016,.45), 3, .8)
    heat = pan(norm(drive(gL.render(R), 9), .050), -.85) + pan(norm(drive(gR.render(R), 10, 3900), .050), .85) + pan(norm(drive(gm.render(R), 6), .020), .3) + norm(filt(np.tanh(bassg.render(R)*4), 'low', 1800), .040)
    ld = norm(drive(lead.render(R), 5, 5200), .036); e = np.zeros_like(ld); e[d:] = ld[:-d]*.35; heat += verb(ld + e, 2.2, .45) + verb(m(choir,.042), 3.2, .7) + verb(m(brass,.036,-.3), 2.2, .5) + verb(m(vln,.030,.3), 2.4, .5) + verb(filt(m(big,.060), 'high', 35), 1.1, .28)
    sec = np.interp(np.arange(len(heat))/SR*BPM/60/4, [0,8,16,24,24.2,31.9,32.1,39.9,40.1,99], [1.1,1.1,1,1,.92,.92,1.4,1.4,1,1]); heat *= sec[:, None]
    base = filt(loop(base, secs), 'high', 28); heat = filt(loop(heat, secs), 'high', 32); g = .115/np.sqrt((base**2).mean()); h = .125/np.sqrt((heat**2).mean())
    save(wrap(limit(np.tanh(base*g*1.05), .8)), 'music_base'); save(wrap(limit(np.tanh(heat*h*1.05), .8)), 'music_heat'); print('LOOP', secs)
    sf.write(f'{W}/preview.wav', limit(base*g + heat*h*.8), SR)

def menu():
    BPM = 66; BARS = 16; secs = BARS*4*60/BPM; R = secs+8; T = lambda p, **k: Track(p, BPM, human=.012, **k); pn, st, ch, cb, bl, vl_, tb = T(0), T(49), T(52), T(43), T(14), T(40), T(10)
    pr = ['Dm','Dm','Bb','Bb','Gm','Gm','A','A','Dm','Bb','F','C','Gm','Dm','Eb','A']
    for b, c in enumerate(pr):
        t = b*4; v = voice(c, 57); r = N[CH[c][0]]; lo = 26+r+(12 if r < 2 else 0); [pn.add(t+i*.5, (v[0], v[2], v[1]+12, v[2], v[0]+12, v[2], v[1]+12, v[2])[i], 1.2, 62 if i else 76) for i in range(8)]; pn.add(t, [lo+12, lo+24], 4, 66); cb.add(t, lo+12, 4, 84); st.add(t, v, 4, 60 if b < 8 else 78)
        if b >= 8: ch.add(t, [v[0], v[2], v[1]+12], 4, 74)
        if b % 4 == 0: bl.add(t, 'D4', 4, 70)
        if b in (3,7,11,15): [tb.add(t+2+i*.5, (v[2]+24, v[1]+24, v[0]+24, v[2]+12)[i], .5, 66) for i in range(4)]
    for a, k, d in [(0,'A5',3),(3,'F5',1),(4,'D5',4),(8,'F5',3),(11,'E5',1),(12,'D5',4),(16,'Bb5',3),(19,'A5',1),(20,'G5',4),(24,'E5',4),(28,'C#5',4),(32,'D5',3),(35,'E5',1),(36,'F5',3),(39,'G5',1),(40,'A5',4),(44,'G5',2),(46,'E5',2),(48,'Bb5',3),(51,'G5',1),(52,'A5',4),(56,'G5',2),(58,'Bb5',2),(60,'A5',4)]: vl_.add(a, k, d, 84)
    m = lambda tr, rms, p=0: pan(norm(tr.render(R), rms), p)
    a = verb(m(pn,.040,-.15), 3, .7) + verb(m(st,.032,.15), 3.5, .8) + verb(m(ch,.030), 4, .9) + verb(m(cb,.030,.2), 2.5, .4) + verb(m(bl,.012,.4), 5, 1) + verb(m(vl_,.030,-.25), 3.2, .8) + verb(m(tb,.012,.5), 4, 1); a = filt(loop(a, secs), 'high', 30); save(wrap(limit(a*.11/np.sqrt((a**2).mean()))), 'music_menu', 112); print('LOOP', secs)

def over():
    T = lambda p, **k: Track(p, 60, **k); a, b, c, d, e = T(48), T(52), T(43), T(0, drum=True), T(0); [a.add(0, [62,65,69,74], 1.4, 110), a.add(1.4, [61,64,67,73], 1.4, 104), a.add(2.8, [57,62,65], 3.6, 92)]; [b.add(0, [62,69], 1.4, 110), b.add(1.4, [61,67], 1.4, 100), b.add(2.8, [50,57,62], 3.6, 90)]; [c.add(0,38,1.4,120), c.add(1.4,33,1.4,116), c.add(2.8,26,3.6,120)]; [d.add(0,49,2,120), d.add(0,36,1,120), d.add(2.8,41,1,120), d.add(2.8,36,1,120), d.add(2.8,57,2,90)]; [e.add(2.8,[26,38],4,116), e.add(4.2,'A5',2,60), e.add(4.7,'F5',2,56), e.add(5.2,'D5',2,60)]
    m = lambda t, r: norm(t.render(9), r); x = verb(m(a,.05)+m(b,.045)+m(c,.05)+m(d,.045)+m(e,.04), 3.6, .7); save(limit(x*np.minimum(1, (9-np.arange(len(x))/SR)/2)[:, None]*1.7), 'music_over', 112)

# ── sound effects, one sprite ──────────────────────────────────────────────
def fx():
    t = lambda s: np.arange(int(s*SR))/SR; wn = lambda s: rng.normal(size=int(s*SR)); bp = lambda x, a, b, o=2: sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x); lp = lambda x, f, o=2: sosfilt(butter(o, f, fs=SR, output='sos'), x); hp = lambda x, f, o=2: sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x); pk = lambda x, g=.9: x/np.abs(x).max()*g
    def room(x, s, w): y = np.concatenate([x, np.zeros(int(s*SR))]); return y + w*fftconvolve(y, ir(s, seed=5)[:, 0])[:len(y)]
    def groan(s, f0, f1, seed, rough=.5, scream=0):                          # glottal pulses through moving formants
        r = np.random.default_rng(seed); T = t(s); f = np.interp(T, np.linspace(0, s, 6), f0+(f1-f0)*np.linspace(0,1,6)+r.normal(0, f0*.10, 6)); f *= 1+.03*np.sin(2*np.pi*5.5*T)+rough*.25*np.interp(T, np.linspace(0, s, int(s*38)), r.normal(size=int(s*38))); ph = np.cumsum(f)/SR; g = ((ph % 1) < .42)*np.sin(np.pi*np.minimum((ph % 1)/.42, 1))**2 - .3; g = np.diff(g, prepend=0)*8 + r.normal(size=len(T))*.12*(1+scream*3)*(1+g); g *= 1+rough*np.sin(2*np.pi*np.cumsum(f/2)/SR)
        out = np.zeros(len(T)); B = 24; w = np.hanning(2*(len(T)//B)+1); h = len(T)//B
        for i in range(B+1):
            a = max(0, i*h-h); b = min(len(T), i*h+h+1); q = i/B; o = np.sin(q*np.pi)**.7; F = [(300+380*o+scream*500, 90), (850+330*o+scream*700, 130), (2350+scream*600, 220), (3300, 300)]; seg = g[max(0, a-800):b]; y = sum(sosfilt(butter(1, [c-w_, c+w_], 'band', fs=SR, output='sos'), seg)*k for (c, w_), k in zip(F, (1,.75,.35,.2)))[-(b-a):]; out[a:b] += y*w[(a-(i*h-h)):(a-(i*h-h))+b-a]
        return pk(room(np.tanh(pk(out)*1.8)*np.minimum(1, T*14)*np.minimum(1, (s-T)*5), .5, .25), .8)
    X = {}
    T = t(.30); X['swing'] = pk(sum(bp(wn(.3), c, c*1.8)*np.exp(-((T-p)/.045)**2) for c, p in ((500,.10),(900,.14),(1500,.17))), .5)
    for i in range(3):                                                       # wood on bone, wet finish
        T = t(.5); x = 1.2*np.sin(2*np.pi*(150+i*14)*T*np.exp(-T*5))*np.exp(-T*24) + bp(wn(.5), 700, 2600)*np.exp(-T*60)*1.3 + sum(bp(wn(.5), 1500+500*j, 5200)*np.exp(-np.maximum(T-.012*j-.01, 0)*160)*(T > .012*j+.01)*.7 for j in range(4)) + bp(wn(.5), 250, 900)*np.exp(-np.maximum(T-.05, 0)*17)*(T > .05)*np.abs(np.sin(2*np.pi*(19+i*3)*T))*1.0; X[f'hit{i}'] = pk(room(np.tanh(x*1.4), .25, .12))
    T = t(.5); X['thud'] = pk(np.tanh(2*np.sin(2*np.pi*85*T*np.exp(-T*4))*np.exp(-T*16) + bp(wn(.5), 200, 1400)*np.exp(-T*38)), .8)
    T = t(1.1); X['shotgun'] = pk(room(np.tanh((wn(1.1)*np.exp(-T*42)*2.6 + lp(wn(1.1), 900)*np.exp(-T*9)*2.4 + 2*np.sin(2*np.pi*62*T*np.exp(-T*3))*np.exp(-T*11))*1.6), 1.4, .55), .95)
    a = np.zeros(int(.55*SR)); 
    for p, f in ((.02,1900),(.05,2600),(.24,1500),(.27,3000)): j = int(p*SR); q = t(.07); a[j:j+len(q)] += (bp(rng.normal(size=len(q)), f, f*1.9)*np.exp(-q*80) + .3*np.sin(2*np.pi*f*.7*q)*np.exp(-q*90))
    X['pump'] = pk(room(a, .2, .15), .6); T = t(.35); X['rifle'] = pk(room(np.tanh((wn(.35)*np.exp(-T*75)*2.4 + lp(wn(.35), 1300)*np.exp(-T*26)*2 + 1.4*np.sin(2*np.pi*95*T*np.exp(-T*8))*np.exp(-T*26))*1.7), .7, .35), .8)
    for i, (a, b, s) in enumerate(((95,70,1.5),(78,92,1.3),(110,64,1.7),(88,60,1.2))): X[f'moan{i}'] = groan(s, a, b, 20+i)
    X['runner'] = groan(1.0, 150, 230, 31, .8, .55); X['brute'] = groan(1.7, 58, 44, 33, .9); X['scream'] = groan(1.3, 430, 300, 35, .25, 1.0); X['scream2'] = groan(1.2, 260, 170, 37, .35, .7)
    T = t(4.5); th_ = lp(wn(4.5), 180, 2)*6 + lp(wn(4.5), 700)*np.exp(-T*3)*2.2 + hp(wn(4.5), 1200)*np.exp(-T*20)*.8; env = np.interp(T, [0,.03,.5,1.1,1.6,2.6,4.5], [0,1,.5,.75,.35,.22,0]); X['thunder'] = pk(np.tanh(th_*env*1.2), .85)
    T = t(.9); X['pickup'] = pk(room(sum(np.sin(2*np.pi*f*np.maximum(T-p,0))*np.exp(-np.maximum(T-p,0)*7)*(T > p) for f, p in ((587,0),(880,.07),(1175,.14))) + .4*bp(wn(.9), 2500, 6000)*np.exp(-T*60), .5, .3), .5)
    X['heal'] = pk(room(sum(np.sin(2*np.pi*f*np.maximum(T-p,0))*np.exp(-np.maximum(T-p,0)*5)*(T > p) for f, p in ((440,0),(554,.08),(659,.16),(880,.24))), .8, .5), .5)
    T = t(.8); X['perfect'] = pk(room(sum(np.sin(2*np.pi*f*T)*np.exp(-T*(6+i*2))/(i+1) for i, f in enumerate((1318,1976,2637,3520))) , .6, .4), .4)
    for i in range(2): T = t(.16); X[f'step{i}'] = pk(lp(wn(.16), 700+200*i)*np.exp(-T*55) + bp(wn(.16), 2200, 7000)*np.exp(-T*38)*.16, .45)
    T = t(.12); X['click'] = pk(np.sin(2*np.pi*900*T)*np.exp(-T*70), .4); off = 0; parts = []; idx = {}
    for k, v in X.items(): idx[k] = [round(off/SR, 4), round(len(v)/SR, 4)]; parts += [v, np.zeros(int(.12*SR))]; off += len(v)+int(.12*SR)
    a = np.concatenate(parts); save(np.stack([a, a], 1)[:, :1], 'sfx', 96); import json; json.dump(idx, open(f'{OUT}/sfx.json', 'w'))
    s = 8; m = int(s*SR); T = np.arange(m)/SR; r2 = np.stack([bp(rng.normal(size=m), 500, 7500, 1)*.6 + lp(rng.normal(size=m), 400)*.5 for _ in (0,1)], 1)
    for _ in range(500): j = rng.integers(0, m-900); q = np.arange(800)/SR; r2[j:j+800, rng.integers(0,2)] += np.sin(2*np.pi*rng.uniform(1200,4200)*q)*np.exp(-q*260)*rng.uniform(.2,1.4)
    f = int(.5*SR); w = np.linspace(0,1,f)[:, None]; r3 = r2[f:].copy(); r3[-f:] = r3[-f:]*np.sqrt(1-w) + r2[:f]*np.sqrt(w); save(wrap(r3/np.abs(r3).max()*.5), 'rain', 80); print('LOOP', len(r3)/SR)
if __name__ == '__main__':
    for w in sys.argv[1:] or ['game','menu','over','fx']: globals()[w]()
