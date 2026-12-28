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

CH = {'Dm':('D','F','A'),'Bb':('Bb','D','F'),'Gm':('G','Bb','D'),'A':('A','C#','E'),'F':('F','A','C'),'C':('C','E','G'),'Eb':('Eb','G','Bb'),'Dm9':('D','F','E'),'Am':('A','C','E'),'E':('E','G#','B'),'G':('G','B','D'),'Em':('E','G','B'),'B':('B','Eb','F#'),'D':('D','F#','A'),'Bm':('B','D','F#')}
def voice(ch, lo): 
    o = []
    for x in CH[ch]:
        k = N[x]
        while k < lo: k += 12
        o.append(k)
    return sorted(o)

def busbits(BPM, BARS, R, wip=.016, bell=True):
    """Windscreen wipers on two and four, and the stop bell at the end of every phrase."""
    o = np.zeros((int(R*SR), 2)); q = 60/BPM
    for b in range(BARS*2):
        for k, (f0, f1, p) in enumerate(((900,2600,-.5),(1500,4200,.5))):
            m = int(.34*SR); x = filt(rng.normal(size=(m,1)).repeat(2,1), 'band', [f0,f1])*np.sin(np.pi*np.arange(m)/m)[:, None]**2; i = int((b*2+k)*q*SR); o[i:i+m] += pan(x, p)*wip*2.2
    if bell:
        t = np.arange(int(1.6*SR))/SR; x = sum(np.sin(2*np.pi*f*t)*np.exp(-t*d)*a for f, d, a in ((1174,3.2,1),(2348,5,.4),(3527,8,.25)))*.05
        for b in range(7, BARS, 8): i = int((b*4+3)*q*SR); o[i:i+len(x)] += pan(np.stack([x,x],1), .25)
    return verb(o, 1.4, .3)

def finish(name, base, heat, secs, gb=.115, gh=.125, kb=96):
    base = filt(loop(base, secs), 'high', 28); heat = filt(loop(heat, secs), 'high', 32)
    for x, n_, g in ((base, name+'_base', gb), (heat, name+'_heat', gh)): save(wrap(limit(np.tanh(x*g/np.sqrt((x**2).mean())*1.05), .8)), n_, kb)
    print('LOOP', name, secs)

class Band:
    """Shorthand: tracks by name, rendered to a level, pan and reverb."""
    def __init__(s, bpm, secs): s.bpm, s.R, s.t = bpm, secs+7, {}
    def __call__(s, name, prog, drum=False, human=.007):
        if name not in s.t: s.t[name] = Track(prog, s.bpm, drum=drum, human=human)
        return s.t[name]
    def out(s, name, rms, p=0, rev=0, wet=.4, fx=None):
        a = s.t[name].render(s.R); a = fx(a) if fx else a; a = pan(norm(a, rms), p); return verb(a, rev, wet) if rev else a
def pw(root): return [root, root+7, root+12]

def tunnel():
    """Level 2. 84 bpm, E minor: half-time dub under the city. Metal, drips, low choir."""
    BPM, BARS = 84, 24; secs = BARS*4*60/BPM; B = Band(BPM, secs); pr = ['Em','Em','C','C','Am','Am','B','B','Em','Em','F','F','Am','C','F#d','B','Em','G','C','B','Em','G','F','B']
    CH.update({'Em':('E','G','B'),'B':('B','Eb','F#'),'G':('G','B','D'),'F#d':('F#','A','C')}); sub = []
    for b, c in enumerate(pr):
        t = b*4; r = N[CH[c][0]]; lo = 24+r+(12 if r < 4 else 0); v = voice(c, 52); s = b//8
        for q, d, k in ((0,1.4,0),(1.75,.5,0),(2.5,.9,7 if b%2 else 12),(3.5,.4,10)): sub.append((t+q, lo+k, d, 1 if q == 0 else .7))
        k = B('kit', 0, True); k.add(t, 36, .4, 116); k.add(t+2.5, 36, .3, 84); k.add(t+2, 38, .4, 112); [k.add(t+i*.5, 42, .2, 60 if i%2 else 40) for i in range(8)]; k.add(t+3.75, 46, .2, 56)
        m = B('metal', 0, True); [m.add(t+a, n_, .4, vv) for a, n_, vv in ((.75,56,58),(1.5,81,44),(2.75,53,62),(3.25,76,54))] if b%2 else [m.add(t+a, n_, .4, vv) for a, n_, vv in ((1.25,77,50),(3,58,64))]
        e = B('epi', 4); [e.add(t+a, [v[1]+12, v[2]+12], .3, 64) for a in ((.5,1.5) if b%2 else (.5,3.5))]
        dr = B('drip', 11); [dr.add(t+a, x, .3, 52) for a, x in zip((.25,1.75,3.25), (v[2]+24, v[0]+24, v[1]+24))] if s != 1 else None
        B('low', 52).add(t, [v[0]-12, v[0]], 4, 82); B('pad', 95).add(t, v, 4, 70); h = B('hk', 0, True); [h.add(t+a, 36, .3, 120) for a in (0,1.5,2.5,3.25)]; h.add(t+2, 40, .3, 122); [h.add(t+i*.25, 51 if i%4 == 0 else 42, .2, 78) for i in range(16)]
        if b % 8 == 0: h.add(t, 49, 2, 116)
        gt = 28+r+(12 if r < 4 else 0); [B(x, 30, human=.01).add(t+a, pw(gt+kk), d, 110) for x in ('gl','gr') for a, kk, d in ((0,0,1.4),(1.5,1 if c != 'B' else 3,.45),(2,0,.95),(3.25,6 if b%4 == 3 else 3,.7))]
        if b % 4 == 3: [B('tom', 0, True).add(t+2+i*.25, (50,48,47,45,43,41,41,36)[i], .3, 80+5*i) for i in range(8)]
    for a, k, d in [(0,'B4',3),(3,'C5',1),(4,'B4',2),(6,'G4',2),(8,'E5',3),(11,'D5',1),(12,'C5',4),(16,'A4',2),(18,'C5',2),(20,'E5',3),(23,'F#5',1),(24,'Eb5',6)]: [B('tpt', 59).add(32*o+a, k, d, 92 if o else 78) for o in (0,1)]; B('str', 48).add(64+a, [n(k), n(k)+12], d, 100); B('ld', 81).add(64+a, k, d, 90)
    sb = norm(synth(sub, BPM, B.R, 300, .5, .003), .085); d = int(60/BPM*.75*SR)
    def echo(a, k=.55): o = a.copy(); [o.__iadd__(np.concatenate([np.zeros((d*i,2)), a[:-d*i]*k**i*np.array([1,.5] if i%2 else [.5,1])])) for i in (1,2,3)]; return o
    base = sb + B.out('kit',.05,0,1.2,.3) + echo(B.out('metal',.016,.4,3.5,.8)) + echo(B.out('epi',.02,-.3,2,.4)) + echo(B.out('drip',.011,.5,4,1)) + B.out('low',.034,0,4,.8) + B.out('pad',.014,-.2,3,.6) + echo(B.out('tpt',.022,.15,3,.8), .4) + busbits(BPM, BARS, B.R, .008)
    heat = B.out('gl',.05,-.85,fx=lambda a: drive(a,10,3300)) + B.out('gr',.05,.85,fx=lambda a: drive(a,11,3100)) + B.out('hk',.055,0,1.6,.4) + B.out('tom',.03,.1,2,.5) + B.out('str',.034,.2,3,.6) + B.out('ld',.02,-.2,2,.5); finish('s2', base, heat, secs)

def bridge():
    """Level 3. 12/8 gallop at 138, G minor: strings, horns and big drums in the wind."""
    BPM, BARS = 138, 32; secs = BARS*4*60/BPM; B = Band(BPM, secs); T3 = 1/3; CH.update({'Cm':('C','Eb','G'),'D':('D','F#','A'),'Eb':('Eb','G','Bb'),'Ab':('G#','C','Eb')})
    pr = ['Gm','Gm','Eb','Eb','Cm','Cm','D','D','Gm','Bb','Eb','F','Cm','Gm','Ab','D','Gm','Gm','Ab','Ab','Gm','Eb','Cm','D','Gm','Bb','F','Cm','Eb','F','D','D']
    for b, c in enumerate(pr):
        t = b*4; r = N[CH[c][0]]; lo = 24+r+(12 if r < 4 else 0); v = voice(c, 55); s = b//8
        for i in range(4):
            for j, (o, vv) in enumerate(((0,96),(T3,58),(2*T3,72))): B('sp', 48).add(t+i+o, v[(i+j)%3]+12, .28, vv); B('vc', 42).add(t+i+o, lo+12+(7 if j == 2 and i%2 else 0), .28, vv)
            B('tk', 0, True).add(t+i, 36 if i%2 == 0 else 41, .3, 104 if i%2 == 0 else 86); B('tk', 0, True).add(t+i+2*T3, 45, .2, 62)
            if s: B('kit', 0, True).add(t+i, 51, .3, 70); B('kit', 0, True).add(t+i+2*T3, 51, .2, 48)
        B('timp', 47).add(t, lo+12, 1, 104); B('timp', 47).add(t+3+2*T3, lo+12, .3, 76) if b%2 else None; B('pad', 48).add(t, v, 4, 60); B('hp', 46).add(t+3, [v[0]+12], 1, 60) if s != 2 else None
        if s == 2: B('fl', 73).add(t, v[2]+12, 2, 70); B('fl', 73).add(t+2, v[1]+12, 2, 66)
        g = 28+r+(12 if r < 4 else 0); [B(x, 30, human=.009).add(t+i+o, pw(g) if o == 0 else [g, g+7], .26 if o else .3, 112 if o == 0 else 92) for x in ('gl','gr') for i in range(4) for o in (0, 2*T3)]
        h = B('hk', 0, True); [h.add(t+i+o, 36, .2, 116 if o == 0 else 88) for i in range(4) for o in ((0,2*T3) if s%2 else (0,))]; [h.add(t+i, 38, .3, 118) for i in (1,3)]; [h.add(t+i, 49 if b%4 == 0 and i == 0 else 46, .4, 88) for i in range(4)]
        B('ch', 52).add(t, v+[v[0]+12], 4, 96) if s in (1,3) else B('ch', 52).add(t, [v[0]], 4, 70)
    th = [(0,'D5',2),(2,'G5',1),(3,'A5',1),(4,'Bb5',3),(7,'A5',1),(8,'G5',2),(10,'Bb5',2),(12,'A5',3),(15,'F5',1),(16,'G5',2),(18,'Eb5',1),(19,'F5',1),(20,'G5',2),(22,'D5',2),(24,'C5',2),(26,'Eb5',2),(28,'D5',2),(30,'F#5',2)]
    for o in (32, 96): [B('hn', 60).add(o+a, [n(k)-12, n(k)], d, 104) for a, k, d in th]; [B('ld', 30).add(o+a, k, d, 92) for a, k, d in th]; [B('vh', 48).add(o+a, [n(k), n(k)+12], d, 96) for a, k, d in th]
    [B('hn', 60).add(a, k, d, 78) for a, k, d in ((8,'G4',3),(11,'Bb4',1),(12,'C5',4),(24,'F#4',4),(28,'A4',4))]; [B('ld', 30).add(64+a, k, d, 88) for a, k, d in ((0,'G5',3),(3,'Bb5',1),(4,'D6',4),(8,'C6',3),(11,'Eb6',1),(12,'C6',4),(16,'D6',3),(19,'Bb5',1),(20,'G5',4),(24,'Eb5',4),(28,'F#5',4))]
    base = B.out('sp',.036,.35,2,.4) + B.out('vc',.04,-.3,1.8,.3) + B.out('tk',.05,0,2.2,.5) + B.out('kit',.012,.3,1,.2) + B.out('timp',.034,-.1,2.6,.5) + B.out('pad',.024,0,3,.6) + B.out('hp',.012,.5,3,.8) + B.out('fl',.016,-.4,3,.8) + B.out('hn',.034,.2,2.8,.6) + busbits(BPM, BARS, B.R, .007)
    heat = B.out('gl',.045,-.85,fx=lambda a: drive(a,10)) + B.out('gr',.045,.85,fx=lambda a: drive(a,11,3800)) + B.out('hk',.055,0,1.2,.3) + B.out('ch',.042,0,3.4,.7) + B.out('ld',.032,.1,2.2,.5,fx=lambda a: drive(a,5,5200)) + B.out('vh',.034,-.2,2.6,.5); finish('s3', base, heat, secs)

def suburb():
    """Level 4. A crooked waltz in A minor: music box, organ, twangy guitar, tuba. Something is wrong with the ice-cream van."""
    BPM, BARS = 156, 48; secs = BARS*3*60/BPM; B = Band(BPM, secs); CH.update({'E7':('E','G#','D'),'Bbm':('Bb','C#','F')})
    pr = ['Am','Am','Dm','Dm','E','E','Am','Am','F','F','C','C','Bb','E','Am','E7'] + ['Am','Am','Bb','Bb','E','E','Am','Am','Dm','Dm','Am','Am','F','E','Am','Am'] + ['Dm','Dm','G','G','C','C','F','F','Bb','Bb','E','E','Am','F','E','E7']
    for b, c in enumerate(pr):
        t = b*3; r = N[CH[c][0]]; lo = 28+r+(12 if r < 0 else 0); v = voice(c, 57); s = b//16
        B('tuba', 58).add(t, lo+(0 if b%2 == 0 else 7 if lo+7 < 46 else -5), 1.1, 100); [B('acc', 21).add(t+i, v, .4, 70) for i in (1,2)]; [B('org', 19).add(t+i, v, .35, 60) for i in (1,2)] if s else None
        k = B('kit', 0, True); k.add(t, 36, .3, 88); [k.add(t+i, 37 if s != 1 else 40, .2, 66) for i in (1,2)]; [k.add(t+i*.5, 42 if i else 51, .2, 44) for i in range(6)] if s else None
        if b%4 == 3: B('wh', 0, True).add(t+2, 81, .4, 50); B('wh', 0, True).add(t+1, 80, .3, 46)
        g = 33+r-(12 if r > 9 else 0); g += 12 if g < 33 else 0
        [B(x, 30, human=.01).add(t+i, pw(g) if i == 0 else [g, g+7], .8 if i == 0 else .35, 112 if i == 0 else 92) for x in ('gl','gr') for i in (0,1,2)]
        h = B('hk', 0, True); h.add(t, 36, .3, 120); h.add(t+1.5, 36, .3, 96); [h.add(t+i, 38, .3, 112 if i == 2 else 88) for i in (1,2)]; [h.add(t+i, 46, .3, 78) for i in range(3)]; h.add(t, 49, 2, 112) if b%8 == 0 else None
        B('chr', 52).add(t, v, 3, 88)
    mel = [(0,'E5',1),(1,'A5',1),(2,'G#5',1),(3,'A5',2),(5,'E5',1),(6,'F5',1),(7,'D5',1),(8,'F5',1),(9,'A5',3),(12,'G#5',1),(13,'E5',1),(14,'B4',1),(15,'G#4',2),(17,'B4',1),(18,'C5',1),(19,'B4',1),(20,'A4',1),(21,'A4',3),(24,'C5',1),(25,'F5',1),(26,'A5',1),(27,'C6',2),(29,'A5',1),(30,'G5',1),(31,'E5',1),(32,'C5',1),(33,'E5',3),(36,'F5',1),(37,'D5',1),(38,'Bb4',1),(39,'B4',1),(40,'E5',1),(41,'G#5',1),(42,'A5',3),(45,'E5',2)]
    for a, k, d in mel: B('box', 10).add(a, n(k)+12, d, 84); B('box', 10).add(48+a, n(k)+12, d, 70); B('tw', 26).add(48+a, n(k)-12, d, 100); B('cl', 71).add(96+a+.02, n(k)-(1 if a in (13,31) else 0), d, 84); B('hvln', 48).add(48+a, n(k), d, 96); B('hvln', 48).add(96+a, [n(k), n(k)+12], d, 104); B('hld', 30).add(96+a, k, d, 92)
    trem = lambda a: a*(1+.55*np.sin(2*np.pi*6.2*np.arange(len(a))/SR))[:, None]
    base = B.out('tuba',.046,-.1,1.4,.25) + B.out('acc',.03,.35,1.6,.35) + B.out('org',.02,-.35,3,.6) + B.out('kit',.03,0,1.2,.3) + B.out('wh',.006,.5,2,.5) + verb(pan(norm(trem(B.t['tw'].render(B.R)), .032), -.25), 3, .7) + B.out('box',.026,.15,3.4,.9) + B.out('cl',.026,.2,2.4,.5)
    heat = B.out('gl',.05,-.85,fx=lambda a: drive(a,10)) + B.out('gr',.05,.85,fx=lambda a: drive(a,11,3800)) + B.out('hk',.052,0,1.2,.3) + B.out('chr',.034,0,3.2,.7) + B.out('hvln',.034,.25,2.4,.5) + B.out('hld',.03,-.1,2,.5,fx=lambda a: drive(a,5,5000)); finish('s4', base, heat, secs)

def depot():
    """Level 5 and the Dispatcher. 152 bpm, C sharp minor: double kick, brass stabs, anvils."""
    BPM, BARS = 152, 40; secs = BARS*4*60/BPM; B = Band(BPM, secs); CH.update({'C#m':('C#','E','G#'),'Am':('A','C','E'),'G#':('G#','C','Eb'),'F#m':('F#','A','C#'),'Dd':('D','F','G#'),'E':('E','G#','B')}); pul = []
    pr = ['C#m']*4+['Dd','Dd','C#m','G#'] + ['C#m','C#m','A','A','F#m','F#m','G#','G#'] + ['C#m','A','E','G#','C#m','A','Dd','G#'] + ['C#m','C#m','Dd','C#m','C#m','C#m','F#m','G#'] + ['C#m','A','E','B','F#m','A','Dd','G#']
    CH.setdefault('B', ('B','Eb','F#'))
    for b, c in enumerate(pr):
        t = b*4; r = N[CH[c][0]]; lo = 24+r+(12 if r < 1 else 0); v = voice(c, 56); s = b//8
        for i in range(8): pul.append((t+i*.5, lo+12+((0,0,1,0,0,6,0,3) if s in (0,3) else (0,0,12,0,0,0,12,7))[i], .4, 1 if i%2 == 0 else .7))
        k = B('kit', 0, True); [k.add(t+i, 36, .3, 112) for i in range(4)]; [k.add(t+i, 38, .3, 104) for i in (1,3)]; [k.add(t+i*.5, 42, .2, 70 if i%2 else 48) for i in range(8)]; B('anv', 0, True).add(t+3.5, 56, .3, 92) if b%2 else B('anv', 0, True).add(t+2.5, 80, .3, 84)
        [B('br', 61).add(t+a, [v[0]-12, v[0], v[1]], .4, 108) for a in ((0,1.5) if b%2 else (0,))]; B('dbs', 43).add(t, lo+12, 4, 88); B('cho', 52).add(t, [v[0], v[2]], 4, 80) if s else None; [B('stc', 48).add(t+i*.25, (v+[v[0]+12])[(0,2,1,3)[i%4]]+12, .22, 82) for i in range(16)] if s in (1,2,4) else None
        g = 25+r+(12 if r < 1 else 0); g = g if g > 24 else g+12
        rf = [(0,0),(.25,0),(.5,0),(.75,0),(1,1),(1.5,0),(1.75,0),(2,6),(2.5,5),(3,3),(3.5,1)] if s in (0,3) else [(i*.5+o, 0) for i in range(8) for o in ((0,.25) if i%2 else (0,))]
        for x in ('gl','gr'):
            if s in (2,4): [B(x, 30, human=.008).add(t+a, pw(g), d, 112) for a, d in ((0,.9),(1,.9),(2,.45),(2.5,.45),(3,.9))]
            else: [B(x, 30, human=.006).add(t+a, [g+q, g+q+7], .22, 112 if a%1 == 0 else 98) for a, q in rf]
        [B('bg', 34).add(t+i*.5, g, .4, 104) for i in range(8)]; h = B('hk', 0, True); [h.add(t+i*.25, 36, .15, 112 if i%4 == 0 else 96) for i in range(16) if s in (0,1,3) or i%4 in (0,3)]; [h.add(t+i, kk, .3, 122) for i in (1,3) for kk in (38,40)]; [h.add(t+i, 49 if i == 0 and b%4 == 0 else 51, .4, 88) for i in range(4)]
        if b%8 == 7: [h.add(t+2+i*.125, (50,48,45,43)[i//4], .2, 90+i*2) for i in range(16)]
    th = [(0,'G#5',1.5),(1.5,'F#5',.5),(2,'E5',1),(3,'G#5',1),(4,'A5',2),(6,'G#5',1),(7,'E5',1),(8,'B5',1.5),(9.5,'A5',.5),(10,'G#5',2),(12,'Eb5',2),(14,'G#5',2),(16,'C#6',2),(18,'B5',1),(19,'G#5',1),(20,'A5',2),(22,'E5',2),(24,'F5',1),(25,'G#5',1),(26,'B5',2),(28,'C6',2),(30,'G#5',2)]
    for o in (64, 128): [B('tb', 57).add(o+a, [n(k)-12, n(k)-24], d, 112) for a, k, d in th]; [B('ld', 30).add(o+a, k, d, 100) for a, k, d in th]; [B('vv', 48).add(o+a, [n(k), n(k)+12], d, 104) for a, k, d in th]; [B('cc', 52).add(o+a, [n(k)-12, n(k)], d, 104) for a, k, d in th]
    for i in range(64): k = ('C#6','G#5','E5','G#5','D6','G#5','F5','G#5')[i%8]; B('ld', 30).add(96+i*.25, k, .24, 92)
    base = norm(synth(pul, BPM, B.R, 900, 1.2), .07) + B.out('kit',.05,0,.9,.2) + B.out('anv',.014,.3,2.4,.6) + B.out('br',.034,-.2,1.8,.4) + B.out('dbs',.034,.1,1.6,.3) + B.out('cho',.024,0,3,.7) + B.out('stc',.024,.35,1.8,.4) + B.out('tb',.03,.1,2,.4) + busbits(BPM, BARS, B.R, .005)
    heat = B.out('gl',.052,-.85,fx=lambda a: drive(a,12)) + B.out('gr',.052,.85,fx=lambda a: drive(a,13,3900)) + B.out('bg',.04,fx=lambda a: filt(np.tanh(a*4),'low',1700)) + B.out('hk',.062,0,1,.25) + B.out('ld',.034,0,1.8,.4,fx=lambda a: drive(a,6,5200)) + B.out('vv',.03,.3,2.2,.5) + B.out('cc',.034,0,3,.6); finish('s5', base, heat, secs)

def night():
    """The Night Bus. 118 bpm synthwave in F sharp minor: arpeggios, gated snare, endless motorway."""
    BPM, BARS = 118, 32; secs = BARS*4*60/BPM; B = Band(BPM, secs); CH.update({'F#m':('F#','A','C#'),'Dj':('D','F#','A'),'E':('E','G#','B'),'A':('A','C#','E'),'Bm':('B','D','F#'),'C#':('C#','F','G#')}); bs, ar = [], []
    pr = ['F#m','F#m','Dj','Dj','A','A','E','E'] + ['F#m','Dj','A','E','F#m','Dj','Bm','C#'] + ['Dj','E','F#m','A','Dj','E','C#','C#'] + ['F#m','Dj','A','E','Dj','E','F#m','C#']
    for b, c in enumerate(pr):
        t = b*4; r = N[CH[c][0]]; lo = 24+r+(12 if r < 3 else 0); v = voice(c, 57); s = b//8; a4 = v+[v[0]+12]
        [bs.append((t+i*.25, lo+(12 if i%4 == 2 else 0), .22, 1 if i%4 == 0 else .75)) for i in range(16)]; [ar.append((t+i*.25, a4[(0,1,2,3,2,1,3,2)[i%8]]+12+(12 if i%16 > 11 else 0), .2, .8 if i%4 == 0 else .55)) for i in range(16)]
        k = B('kit', 25, True); [k.add(t+i, 36, .3, 112) for i in range(4)]; [k.add(t+i*.5+.0, 42, .2, 70 if i%2 else 46) for i in range(8)]; sn = B('sn', 16, True); [sn.add(t+i, 38, .3, 118) for i in (1,3)]; B('pad', 50).add(t, v, 4, 74); B('bell', 98).add(t+2.5, v[2]+12, 1, 58)
        if b%8 == 7: [B('tom', 16, True).add(t+2+i*.25, (50,50,48,48,47,45,43,41)[i], .3, 96) for i in range(8)]
        g = 30+r-(12 if r > 9 else 0); [B(x, 29, human=.008).add(t+a, pw(g), d, 104) for x in ('gl','gr') for a, d in ((0,1.9),(2,.9),(3,.45),(3.5,.45))]; h = B('hk', 0, True); [h.add(t+a, 36, .3, 116) for a in (0,.75,2,2.75)]; [h.add(t+i, 40, .3, 118) for i in (1,3)]; [h.add(t+i*.5, 46 if i%2 else 51, .3, 80) for i in range(8)]; h.add(t, 49, 2, 110) if b%4 == 0 else None
    th = [(0,'C#5',1.5),(1.5,'F#5',1.5),(3,'G#5',1),(4,'A5',2),(6,'F#5',2),(8,'E5',1.5),(9.5,'A5',1.5),(11,'B5',1),(12,'G#5',4),(16,'A5',1.5),(17.5,'C#6',1.5),(19,'B5',1),(20,'A5',2),(22,'F#5',2),(24,'D5',2),(26,'F#5',2),(28,'F5',2),(30,'G#5',2)]
    for o in (32, 96): [B('ld', 81).add(o+a, k, d, 92) for a, k, d in th]; [B('hl', 30).add(o+a, k, d, 92) for a, k, d in th]; [B('hs', 50).add(o+a, [n(k), n(k)-12], d, 96) for a, k, d in th]
    [B('sax', 65).add(64+a, k, d, 92) for a, k, d in ((0,'F#5',2),(2,'E5',1),(3,'D5',1),(4,'E5',3),(7,'G#5',1),(8,'A5',4),(12,'C#6',2),(14,'B5',2),(16,'A5',3),(19,'F#5',1),(20,'G#5',4),(24,'F5',4),(28,'G#5',4))]
    gate = np.ones(int(B.R*SR)); d = int(60/BPM*.75*SR); arp = norm(synth(ar, BPM, B.R, 1500, 1.3, .004), .034); ec = arp.copy(); ec[d:] += arp[:-d]*np.array([.5,.12]); ec[2*d:] += arp[:-2*d]*np.array([.1,.35])
    def gated(a): v_ = verb(a, 1.2, 1.4); q = np.zeros(len(a)); [q.__setitem__(slice(int(i*60/BPM*SR), int((i+.55)*60/BPM*SR)), 1) for i in range(1, BARS*4, 2)]; return v_*filt(q[:, None], 'low', 60)
    base = norm(synth(bs, BPM, B.R, 620, .9), .07) + verb(ec, 2, .3) + B.out('kit',.045,0,.7,.15) + gated(B.out('sn',.036)) + B.out('pad',.032,0,3,.6) + B.out('bell',.010,.5,4,1) + B.out('ld',.028,.1,2.6,.6) + B.out('sax',.026,-.15,3,.7) + gated(B.out('tom',.014)) + busbits(BPM, BARS, B.R, .007)
    heat = B.out('gl',.045,-.85,fx=lambda a: drive(a,7)) + B.out('gr',.045,.85,fx=lambda a: drive(a,8,3900)) + B.out('hk',.05,0,1,.25) + B.out('hl',.034,0,2.2,.5,fx=lambda a: drive(a,5,5200)) + B.out('hs',.034,.2,2.6,.5); finish('s6', base, heat, secs)

def funfair():
    """Hidden place on the night shift. A circus gallop at 172 in C minor, played by a band organ nobody has tuned since they shut the gates."""
    BPM, BARS = 172, 40; secs = BARS*4*60/BPM; B = Band(BPM, secs); CH.update({'Cm':('C','Eb','G'),'Fm':('F','G#','C'),'G7':('G','B','F'),'Ab':('G#','C','Eb'),'Bb7':('Bb','D','G#'),'Db':('C#','F','G#'),'Eb':('Eb','G','Bb'),'Bo':('B','D','G#'),'C7':('C','E','Bb')})
    pr = ['Cm','Cm','G7','Cm','Fm','Cm','Bo','G7'] + ['Cm','Cm','G7','Cm','Ab','Db','G7','Cm'] + ['Eb','Bb7','Eb','C7','Fm','Bo','Cm','G7'] + ['Fm','Fm','Cm','Cm','Db','Db','G7','G7'] + ['Cm','C7','Fm','Bo','Ab','Db','G7','Cm']
    for b, c in enumerate(pr):
        t = b*4; r = N[CH[c][0]]; lo = 24+r+(12 if r < 3 else 0); v = voice(c, 58); s = b//8; brk = s == 3
        [B('tuba', 58).add(t+i, lo+12+((0,7,0,-5)[i] if lo > 30 else (0,7,12,7)[i]), .5, 108 if i%2 == 0 else 96) for i in range(4)]; [B('acc', 20).add(t+i+.5, v, .3, 82) for i in range(4)]; [B('hn', 60).add(t+i+.5, [v[0],v[2]], .25, 74) for i in range(4)] if s in (1,4) else None
        k = B('kit', 0, True); [k.add(t+i, 36, .2, 104) for i in range(4)] if not brk else [k.add(t+i, 36, .2, 84) for i in (0,2)]; [k.add(t+i+.5, 38, .15, 84) for i in range(4)]; [k.add(t+i+o, 38, .1, 46) for i in (1,3) for o in (.75,)]; k.add(t, 49, 1.5, 96) if b%8 == 0 else None
        if b%8 == 7: [k.add(t+2+i*.125, 38, .1, 50+4*i) for i in range(16)]
        B('tri', 0, True).add(t+3.5, 81, .4, 44) if b%2 else B('tri', 0, True).add(t+1.5, 76, .2, 58)
        g = 28+r-(12 if r > 8 else 0); g += 12 if g < 28 else 0
        for x in ('gl','gr'): [B(x, 30, human=.006).add(t+i+.5, pw(g), .28, 116) for i in range(4)] if s in (0,1,4) else [B(x, 30, human=.006).add(t+i*.5, [g,g+7], .22, 114 if i%2 == 0 else 98) for i in range(8)] if s == 2 else [B(x, 30, human=.008).add(t+a, pw(g), d, 116) for a, d in ((0,1.4),(1.5,1.4),(3,.9))]
        [B('bg', 34).add(t+i*.5, g+(0 if i%4 < 2 else 7), .4, 104) for i in range(8)]; h = B('hk', 0, True); [h.add(t+i, 36, .2, 118) for i in range(4)]; [h.add(t+i+.5, 40, .2, 114) for i in range(4)] if not brk else [h.add(t+2, 40, .3, 124)]; [h.add(t+i*.5, 46 if i%2 else 51, .2, 78) for i in range(8)]; h.add(t, 49, 2, 112) if b%4 == 0 else None
        [h.add(t+i*.25, 36, .1, 96) for i in range(16)] if b%8 in (6,7) else None
    q = lambda b, ns: [(b*4+i*.5, x, .45) for i, x in enumerate(ns.split()) if x != '-']
    A = q(0,'G5 F#5 G5 Ab5 G5 Eb5 C5 Eb5')+q(1,'D5 C#5 D5 Eb5 C5 - G4 -')+q(2,'F5 E5 F5 G5 F5 D5 B4 D5')+q(3,'Eb5 D5 C5 B4 C5 - C6 -')+q(4,'Ab5 G5 Ab5 Bb5 Ab5 F5 C5 F5')+q(5,'G5 F#5 G5 Ab5 G5 Eb5 C5 Eb5')+q(6,'F5 Ab5 B5 D6 B5 Ab5 F5 D5')+q(7,'G5 Ab5 G5 F#5 F5 E5 Eb5 D5')
    A2 = q(8,'G5 F#5 G5 Ab5 G5 Eb5 C5 Eb5')+q(9,'D5 C#5 D5 Eb5 C5 - G5 -')+q(10,'B5 A5 G5 F5 D5 B4 G4 B4')+q(11,'C5 Eb5 G5 C6 Eb6 - C6 -')+q(12,'C6 B5 C6 Ab5 Eb5 Ab5 C6 Eb6')+q(13,'F6 E6 F6 C#6 Ab5 C#6 F6 -')+q(14,'D6 C#6 C6 B5 Bb5 A5 Ab5 G5')+q(15,'C6 - G5 Ab5 C6 - - -')
    A3 = q(16,'Bb5 - G5 - Eb5 F5 F#5 G5')+q(17,'Ab5 - F5 - D5 Eb5 E5 F5')+q(18,'G5 - Bb5 - Eb6 D6 C#6 C6')+q(19,'Bb5 Ab5 G5 F5 E5 F5 G5 C5')+q(20,'F5 E5 F5 G5 Ab5 G5 Ab5 C6')+q(21,'B5 Bb5 B5 C6 D6 B5 Ab5 F5')+q(22,'Eb5 G5 C6 G5 Eb6 C6 G5 Eb5')+q(23,'D5 Eb5 F5 F#5 G5 Ab5 A5 B5')
    fx_ = {'Ab':'G#'}; nn = lambda x: n(x.replace('Ab','G#'))
    for a, x, d in A+A2+A3+[(a+128, x, d) for a, x, d in A2[:0]]: B('xyl', 13).add(a, nn(x)+12, d, 96); B('cal', 82, human=.012).add(a, nn(x), d*.9, 88); B('pic', 72).add(a, nn(x)+12, d*.9, 82) if a >= 32 else None; B('hld', 30).add(a, nn(x), d, 96); B('hvl', 48).add(a, [nn(x),nn(x)+12], d, 96)
    # the clowns come on: a trombone that slides, answered by the xylophone
    for a, x, d in [(96,'F3',2),(98,'G#3',1),(99,'G3',1),(100,'F3',3),(104,'Eb3',2),(106,'G3',1),(107,'F#3',1),(108,'G3',3),(112,'C#4',2),(114,'C4',1),(115,'Bb3',1),(116,'G#3',3),(120,'G3',2),(122,'B3',2),(124,'D4',2),(126,'F4',2)]: B('tb', 57).add(a, n(x), d, 112); B('tb', 57).add(a-.18, n(x)-1, .2, 88); B('hch', 52).add(a, [n(x)+12,n(x)+24], d, 104); B('lau', 30).add(a, n(x)+24, d, 96)
    for o, ch_ in ((103,'C6 B5 Bb5 A5'),(111,'G5 F#5 F5 E5'),(119,'F6 E6 Eb6 D6')): [B('xyl', 13).add(o+i*.25, n(x), .2, 104) for i, x in enumerate(ch_.split())]
    for a, x, d in [(128+a, x, d) for a, x, d in [(0,'G5',1.5),(1.5,'Eb5',.5),(2,'C6',2),(4,'Bb5',1.5),(5.5,'G5',.5),(6,'E5',2),(8,'Ab5',1.5),(9.5,'C6',.5),(10,'F6',2),(12,'D6',1),(13,'B5',1),(14,'Ab5',1),(15,'F5',1),(16,'Eb5',1),(17,'Ab5',1),(18,'C6',1),(19,'Eb6',1),(20,'F6',3),(23,'Eb6',1),(24,'D6',2),(26,'B5',2),(28,'C6',3)]]:
        B('cal', 82, human=.012).add(a, nn(x), d, 96); B('pic', 72).add(a, nn(x)+12, d, 86); B('trp', 56).add(a, nn(x)-12, d, 98); B('hld', 30).add(a, nn(x), d, 100); B('hvl', 48).add(a, [nn(x),nn(x)+12], d, 104); B('hch', 52).add(a, nn(x)-12, d, 96)
    [B('xyl', 13).add(128+i*.5, voice(pr[32+i//8],70)[(0,2,1,2)[i%4]], .3, 84) for i in range(64)]
    def sick(a, k=.0045, hz=.55): m = len(a); t_ = np.arange(m)/SR; q_ = np.clip(np.arange(m)+SR*k*(np.sin(2*np.pi*hz*t_)+.4*np.sin(2*np.pi*hz*3.7*t_)), 0, m-1); return np.stack([np.interp(q_, np.arange(m), a[:, c]) for c in (0,1)], 1)      # a tired motor turns the roll
    base = B.out('tuba',.046,-.1,1.2,.25) + B.out('acc',.034,.35,1.6,.35,fx=sick) + B.out('hn',.016,-.4,1.8,.4) + B.out('kit',.036,0,1.1,.3) + B.out('tri',.007,.5,2,.5) + B.out('xyl',.026,.25,1.8,.4) + B.out('cal',.030,-.2,2.4,.5,fx=lambda a: sick(a,.006,.7)) + B.out('pic',.014,.1,2,.4) + B.out('tb',.032,-.3,1.8,.4) + B.out('trp',.018,.3,1.8,.4) + busbits(BPM, BARS, B.R, .004)
    heat = B.out('gl',.05,-.85,fx=lambda a: drive(a,11)) + B.out('gr',.05,.85,fx=lambda a: drive(a,12,3900)) + B.out('bg',.034,fx=lambda a: filt(np.tanh(a*4),'low',1700)) + B.out('hk',.058,0,1,.25) + B.out('hld',.026,.1,1.8,.4,fx=lambda a: drive(a,5,5200)) + B.out('hvl',.022,.3,2.2,.5) + B.out('hch',.030,0,2.6,.6) + B.out('lau',.02,-.2,2,.5,fx=lambda a: drive(a,6,4800)); finish('s7', base, heat, secs)

def acid(notes, bpm, secs, cut, res=.90, dr=3.0):
    """One saw through a four-pole filter that nearly sings. notes: (beat, key, beats, accent, slide). cut(t): where the knob stands, in Hz."""
    m = int(secs*SR); f = np.zeros(m); amp = np.zeros(m); env = np.zeros(m); q = 60/bpm; last = None
    for b, k, d, ac, sl in notes:
        i = int(b*q*SR); j = min(m, i+int(d*q*SR)); 
        if i >= m: continue
        T = np.arange(j-i)/SR; hz = 440*2**((k-69)/12); f[i:j] = hz if not (sl and last) else hz+(last-hz)*np.exp(-T*55); last = hz
        amp[i:j] = (1.25 if ac else .85)*np.minimum(1, T*500 if not sl else 1)*np.minimum(1, (T[-1]-T)*260)*np.exp(-T*2.2); env[i:j] = np.exp(-T*(9 if ac else 17))*(1.0 if ac else .55)
    ph = np.cumsum(f)/SR; x = 2*(ph % 1)-1; H = 32; o = np.zeros(m); z = np.zeros((2, 2)); tt = np.arange(0, m, H)/SR; C = np.clip(np.array([cut(t) for t in tt])*(1+env[::H]*3.4), 90, 9000)
    for w, i in enumerate(range(0, m-H, H)):                                   # two resonant pairs, the knob moved every 32 samples
        g = 2*np.pi*C[w]/SR; cs, sn = np.cos(g), np.sin(g); y = x[i:i+H]
        for p_, Q in enumerate((.62, 1/(2*(1-res)))):
            al = sn/(2*Q); a0 = 1+al; bb = np.array([(1-cs)/2, 1-cs, (1-cs)/2])/a0; aa = np.array([1, -2*cs/a0, (1-al)/a0]); y, z[p_] = lfilter(bb, aa, y, zi=z[p_])
        o[i:i+H] = y
    o = np.tanh(o*amp*dr); return np.stack([o, o], 1)

def hoover(notes, bpm, secs):
    """A flock of saws that falls into the note, with the pulse width swimming: the big dirty stab."""
    m = int(secs*SR); o = np.zeros((m, 2)); q = 60/bpm
    for b, ks, d, v in notes:
        i = int(b*q*SR); w = int(d*q*SR)
        if i+w > m: continue
        T = np.arange(w)/SR; bend = 2**((-5*np.exp(-T*26)+.10*np.sin(2*np.pi*5.5*T))/12); e = np.minimum(1, T*300)*np.minimum(1, (T[-1]-T)*60)*v
        for k in ks:
            for c, dt in enumerate((-.13, .04, .15, -.05, .09, -.17)):
                ph = np.cumsum(440*2**((k-69+dt)/12)*bend)/SR+rng.random(); pw_ = .5+.32*np.sin(2*np.pi*(3.1+c*.2)*T+c); y = (2*(ph % 1)-1)*.6+np.where(ph % 1 < pw_, .6, -.6)+.5*(2*((ph*.5) % 1)-1); o[i:i+w, c%2] += y*e; o[i:i+w, 1-c%2] += y*e*.35
    return filt(filt(o, 'high', 150), 'low', 5200)

def terminus():
    """The last stop of all: a rave in a bus station, long after closing. 126 bpm, F minor with a flat second. Four on the floor, one saw on acid, a hoover, a siren. The strobes in the game run on this beat."""
    BPM, BARS = 126, 36; q = 60/BPM; secs = BARS*4*q; R = secs+7; m = int(R*SR); TT = lambda x: np.arange(int(x*SR))/SR
    calm = lambda b: 16 <= b < 20                                              # four bars where the lights go out
    def lay(events):
        o = np.zeros((m, 2))
        for b, x, v, p in events:
            i = int(b*q*SR); w = min(len(x), m-i)
            if w > 0: o[i:i+w] += pan(np.stack([x, x], 1) if x.ndim == 1 else x, p)[:w]*v
        return o
    nz = lambda s_: rng.normal(size=int(s_*SR)); one = lambda a, k, f: filt(a[:, None], k, f)[:, 0]
    T = TT(.42); kick = np.tanh((np.sin(2*np.pi*(47*T+34*(1-np.exp(-T*38))/6.2))*np.exp(-T*7.5)*1.5+one(nz(.42), 'high', 1500)*np.exp(-T*260)*.5)*2.4)*np.minimum(1, (.42-T)*40)
    T = TT(.30); clap = sum(np.where(T >= d, one(nz(.30), 'band', [900, 5200])*np.exp(-np.maximum(T-d, 0)*(17 if d > .02 else 190)), 0) for d in (0, .011, .023)); T = TT(.05); hat = one(nz(.05), 'high', 8200)*np.exp(-T*95); T = TT(.24); open_ = one(nz(.24), 'high', 7200)*np.exp(-T*15)
    T = TT(.5); anvil = sum(np.sin(2*np.pi*f*T)*np.exp(-T*d) for f, d in ((417,16),(683,20),(1131,26),(1787,34),(2961,46)))*.35+one(nz(.5), 'high', 3000)*np.exp(-T*90)*.6; T = TT(.2); snare = one(nz(.2), 'band', [600, 7000])*np.exp(-T*24)+np.sin(2*np.pi*190*T)*np.exp(-T*30)
    K = [(b*4+i, kick, 1, 0) for b in range(BARS) for i in range(4) if not calm(b) or (b == 16 and i == 0)] + [(b*4+3.5, kick, .8, 0) for b in range(BARS) if b%8 == 7 and not calm(b)]; ks = lay(K)
    pump = np.ones(m); T = TT(.40); dip = 1-.78*np.exp(-T*9.5)                 # everything ducks under the kick
    for b, *_ in K: i = int(b*q*SR); w = min(len(dip), m-i); pump[i:i+w] = np.minimum(pump[i:i+w], dip[:w]) if w > 0 else pump[i:i+w]
    pump = pump[:, None]
    hs = lay([(b*4+i*.25, hat, .5 if i%4 else .8, -.25 if i%2 else .2) for b in range(BARS) for i in range(16) if i%4 != 2 and (not calm(b) or b > 17)] + [(b*4+i+.5, open_, .9, .1) for b in range(BARS) for i in range(4) if not calm(b)])
    cl = lay([(b*4+i, clap, 1, 0) for b in range(BARS) for i in (1,3) if not calm(b) and b >= 4]); mt = lay([(b*4+x, anvil, v, p) for b in range(BARS) for x, v, p in ((.75,.8,-.6),(2.25,.6,.6),(3.25,1,-.2)) if b%2 == 1 and not calm(b)])
    rl = lay([(16*4+8+i*.25, snare, .25+.75*i/32, 0) for i in range(24)] + [(16*4+14+i*.125, snare, .8+.4*i/16, 0) for i in range(16)] + [(b*4+3+i*.25, snare, .5+.15*i, 0) for b in (7,15,27,35) for i in range(4)])
    # the saw on acid: sixteen steps, root F, the flat second G flat is where it hurts
    F1 = n('F1'); A_ = [0,0,12,0,1,0,None,12,0,15,0,None,1,0,10,12]; B_ = [0,12,0,3,None,0,1,0,12,0,13,12,0,None,6,5]; ro = lambda b: (0,0,0,0,0,0,3,1)[b%8] if b < 28 else (0,0,-4,-4,0,0,3,1)[b%8]; seq = []
    for b in range(BARS):
        pt = A_ if b%4 != 3 else B_
        for i, x in enumerate(pt):
            if x is not None: seq.append((b*4+i*.25, F1+12+x+ro(b), .25 if i not in (6,11) else .3, i in (2,7,9,14) or (b%2 == 1 and i == 4), i in (4,8,10,15)))
    knob = lambda t: (lambda b: (240+330*b/8 if b < 8 else 520+420*np.sin((b-8)/8*np.pi) if b < 16 else 200+1300*((b-16)/4)**2 if b < 20 else 760+460*np.sin((b-20)/8*2*np.pi) if b < 28 else 1000+600*np.sin((b-28)/8*np.pi)))((t/q/4)%BARS)
    ac = acid(seq, BPM, R, knob, .91, 3.2); sub = synth([(b*4+i+.5, F1+ro(b), .42, 1) for b in range(BARS) for i in range(4) if not calm(b)] + [(b*4+i+.25*(j+2), F1+ro(b), .2, .8) for b in range(BARS) for i in range(4) for j in (1,) if not calm(b)], BPM, R, 420, .4)
    # the riff: short, short, long, and down
    f = n('F3'); mi = lambda r: [f+r, f+r+7, f+r+12]; r1 = [(0,0,.42),(.75,0,.42),(1.5,3,.7),(2.5,1,.42),(3.25,0,.55)]; r2_ = [(0,0,.42),(.75,0,.42),(1.5,6,.7),(2.5,5,.42),(3,3,.42),(3.5,1,.42)]; hv = []
    for b in range(BARS):
        if calm(b) or b < 4: continue
        if b < 8: hv.append((b*4, mi(ro(b)), .6, .8)) if b%2 == 0 else None
        else: hv += [(b*4+x, mi(k), d, 1) for x, k, d in (r2_ if b%4 == 3 else r1)]
    hv += [(16*4+i*4, [f+x, f+x+7], 3.8, .35+.12*i) for i, x in enumerate((0,1,-4,-2))]; ho = hoover(hv, BPM, R)
    # siren in the roof, up and down over two bars, and a lead for the last eight
    sr = np.zeros(m); T = np.arange(int(8*q*SR))/SR; w = np.sin(np.pi*T/T[-1])
    for b in (6,14,18,26,34): i = int(b*4*q*SR); ph = np.cumsum(520+620*w**2+14*np.sin(2*np.pi*6*T))/SR; sr[i:i+len(T)] += (np.sin(2*np.pi*ph)+.4*np.sign(np.sin(2*np.pi*ph)))*w*.8
    sr = verb(np.stack([sr, sr], 1), 2.4, .6)
    ld = [(80+16*k+x, y, d) for k in (0,2) for x, y, d in ((0,'F5',.75),(.75,'Ab5',.75),(1.5,'C6',1),(2.5,'B5',.5),(3,'C6',1),(4,'Eb6',1.5),(5.5,'C6',.5),(6,'Gb5',2),(8,'F5',.75),(8.75,'Ab5',.75),(9.5,'Db6',1.5),(11,'C6',1),(12,'Ab5',1),(13,'Gb5',1),(14,'E5',1),(15,'Gb5',1))] + [(112+x, y, d) for x, y, d in ((0,'C6',1.5),(1.5,'Db6',.5),(2,'F6',2),(4,'Eb6',1),(5,'C6',1),(6,'Ab5',2),(8,'Db6',1.5),(9.5,'F6',.5),(10,'Ab6',2),(12,'Gb6',2),(14,'E6',2))]
    fl = {'Ab':'G#','Db':'C#','Gb':'F#'}; nn = lambda y: n(fl.get(y[:-1], y[:-1])+y[-1]); lead = synth([(b, nn(y), d, 1) for b, y, d in ld]+[(b, nn(y)-12, d, .7) for b, y, d in ld], BPM, R, 2600, .7, .009); lead = verb(lead+.35*np.roll(lead, int(.75*q*SR), 0)[:, ::-1], 1.6, .35)
    B = Band(BPM, secs)                                                        # and the ones who never got home, singing along
    for b in range(BARS):
        t = b*4; r = ro(b) if not calm(b) else (0,1,-4,-2)[b-16]; v = [n('F3')+r, n('C4')+r, n('G#4')+r if r not in (1,3) else n('A4')+r]
        if b >= 8: B('cho', 52).add(t, [x+12 for x in v], 3.9, 100 if calm(b) else 76)
        if b%8 == 0 or calm(b): B('bell', 14).add(t, n('F2')+r, 6, 112)
        if calm(b): [B('org', 19).add(t+i*.5, v[(0,2,1,2)[i%4]]+12+(12 if i > 5 else 0), .5, 84) for i in range(8)]
    T = np.arange(int(8*q*SR))/SR; up = rng.normal(size=(len(T), 2)); rise = np.zeros((m, 2)); hi, lo_ = filt(up, 'high', 5000), filt(up, 'band', [500, 2500]); g = (T/T[-1])[:, None]
    for b in (6,14,18,26,34): i = int(b*4*q*SR); rise[i:i+len(T)] += (lo_*(1-g)+hi*g)*g**2
    lv = lambda a, rms, p=0: pan(norm(a, rms), p)
    base = lv(ks,.135) + lv(hs,.018)*pump + lv(cl,.026) + verb(lv(mt,.014), 1.8, .5) + lv(ac,.064)*pump + lv(np.tanh(sub*2.4),.092)*pump + lv(filt(np.tanh(sub*7), 'band', [95, 420]),.062)*pump + lv(rl,.016) + lv(rise,.010) + B.out('bell',.016,.3,4.5,.9) + B.out('cho',.022,0,3.2,.6)*pump + B.out('org',.016,-.2,3,.6) + lv(sr,.010)
    heat = verb(lv(np.tanh(ho*.5),.062), .9, .18)*pump + lv(verb(lead, .8, .2),.036)*pump + verb(lv(drive(ac, 2.5, 6500),.026), .7, .25)*pump + lv(sr,.016) + lv(cl,.030); finish('s9', base, heat, secs, .185, .118, 112)

def stand():
    """The stand at the bus stop: the doors are open and somebody has to stay outside. 140 bpm, E minor. Drums, strings in sixteenths, low brass, and a tune for horns that will not give in.
    It is only heard for twenty seconds at a time, so it starts at full height, and the base layer has to manage alone."""
    BPM, BARS = 140, 20; secs = BARS*4*60/BPM; B = Band(BPM, secs); CH.update({'Em':('E','G','B'),'C':('C','E','G'),'G':('G','B','D'),'D':('D','F#','A'),'Am':('A','C','E'),'F':('F','A','C'),'B7':('B','Eb','A')})
    pr = ['Em']*4 + ['Em','C','G','D','Am','Em','F','B7'] + ['Em','C','Am','F','C','D','B7','B7']
    for b, c in enumerate(pr):
        t = b*4; r = N[CH[c][0]]; lo = 24+r+(12 if r < 4 else 0); v = voice(c, 59); s = 0 if b < 4 else 1 if b < 12 else 2; root = v[0]-12
        o_ = (0,12,0,7,0,12,3 if c in ('Em','Am') else 4,7) if b%2 == 0 else (0,12,7,12,0,12,10 if c != 'F' else 9,7)   # the saw blade: strings, short and hard
        for i in range(16): B('os', 48, human=.004).add(t+i*.25, 40+(r-4)%12+o_[i%8], .16, 122 if i%8 in (0,3,6) else 88); B('oc', 45, human=.004).add(t+i*.25, 28+(r-4)%12+(12 if i%8 in (1,5) else 0), .2, 118 if i%8 in (0,3,6) else 84)
        if s: [B('oh', 48, human=.005).add(t+i*.25, sorted(v+[x+12 for x in v])[(0,2,1,3,2,4,3,5,4,3,5,4,3,2,4,1)[i]]+(12 if s == 2 else 0), .16, 104 if i%4 == 0 else 78) for i in range(16)]
        k = B('tk', 0, True); [k.add(t+a, 41, .4, v_) for a, v_ in ((0,127),(.75,96),(1.5,118),(2,104),(2.75,92),(3,120),(3.5,100))]; [k.add(t+a, 43, .4, v_) for a, v_ in ((.5,84),(1.25,78),(2.25,88),(3.25,92),(3.75,96))]; k.add(t, 36, .5, 127); k.add(t+1.5, 36, .4, 116); k.add(t+3, 36, .4, 116)
        B('tp', 47).add(t, lo+12, .8, 118); B('tp', 47).add(t+3.5, lo+12, .4, 96)
        if s: k.add(t+1, 38, .4, 112); k.add(t+3, 38, .4, 122); [k.add(t+i*.5, 42, .1, 84 if i%2 else 100) for i in range(8)]
        if b in (0,2,4,8,12,16): k.add(t, 49, 3, 124); k.add(t, 57, 3, 110)
        if b%4 == 3: [k.add(t+2+i*.25, (50,50,48,48,45,45,41,41)[i], .3, 96+4*i) for i in range(8)]
        B('br', 57).add(t, [lo, lo+7, lo+12], 3.4 if b%2 == 0 or s else 1.4, 122); B('tu', 58).add(t, lo, 3.6, 120)
        if not s and b%2: B('br', 57).add(t+2, [lo+1, lo+8, lo+13], 1.8, 124)                                         # the half step that leans on the door
        B('cb', 43).add(t, lo+12, 4, 92); B('cho', 52).add(t, v if s < 2 else [x+12 for x in v], 3.9, 84 if s else 70)
        g = 28+(r-4)%12; g -= 0 if g < 36 else 12
        for x in ('gl','gr'): [B(x, 30, human=.009).add(t+a, pw(g+(12 if g < 26 else 0)), d, 116) for a, d in ((0,.65),(.75,.65),(1.5,.45),(2,.65),(2.75,.2),(3,.45),(3.5,.45))]
        [B('bg', 34).add(t+i*.5, g, .42, 110) for i in range(8)]; h = B('hk', 0, True); [h.add(t+a, 36, .2, 122) for a in ((0,.75,1.5,2,2.75,3.5) if s < 2 else [i*.25 for i in range(16) if i%4 != 3])]; [h.add(t+a, 40, .3, 126) for a in (1,3)]; [h.add(t+i*.5, 49 if s == 2 and i%4 == 0 else 46, .4, 92) for i in range(8)]
    th = [(0,'E4',1.5),(1.5,'B4',.5),(2,'B4',2),(4,'C5',1.5),(5.5,'B4',.5),(6,'G4',2),(8,'D5',1.5),(9.5,'C5',.5),(10,'B4',2),(12,'A4',1),(13,'F#4',1),(14,'D4',2),(16,'C5',1.5),(17.5,'E5',.5),(18,'E5',2),(20,'D5',1),(21,'B4',1),(22,'G4',2),(24,'A4',1.5),(25.5,'C5',.5),(26,'F5',2),(28,'Eb5',2),(30,'F#5',2)]
    hi = [(0,'E5',1),(1,'G5',1),(2,'B5',2),(4,'C6',1.5),(5.5,'B5',.5),(6,'G5',2),(8,'A5',1),(9,'C6',1),(10,'E6',2),(12,'F6',1.5),(13.5,'E6',.5),(14,'C6',2),(16,'E6',3),(19,'D6',1),(20,'F#6',2),(22,'D6',2),(24,'Eb6',2),(26,'F#6',2),(28,'B5',1),(29,'Eb6',1),(30,'F#6',2)]
    for a, k, d in th: B('hn', 60).add(16+a, n(k), d*.96, 118); B('hn2', 61).add(16+a, n(k)-12, d*.96, 108); B('hld', 30).add(16+a, n(k), d, 100)
    for a, k, d in hi: B('hn', 60).add(48+a, n(k)-12, d*.96, 124); B('hn2', 61).add(48+a, [n(k)-12, n(k)-24], d*.96, 118); B('vl', 48).add(48+a, [n(k), n(k)+12], d, 112); B('hch', 52).add(48+a, [n(k)-12, n(k)], d, 118); B('hld', 30).add(48+a, n(k), d, 104)
    m_ = int(B.R*SR); q = 60/BPM; hit = np.zeros((m_, 2)); T = np.arange(int(2.4*SR))/SR; bo = np.sin(2*np.pi*(38*T+46*(1-np.exp(-T*16))/6.3))*np.exp(-T*2.6)                      # one great drum under the start of every phrase
    for b in (0,2,4,8,12,16): i = int(b*4*q*SR); hit[i:i+len(bo)] += bo[:, None]*(1 if b in (0,4,12) else .7)
    base = B.out('os',.046,-.25,1.2,.22) + B.out('oc',.026,.2,1.0,.2) + B.out('oh',.024,.35,1.5,.3) + B.out('tk',.062,0,2.2,.35) + B.out('tp',.024,-.1,2.4,.4) + B.out('br',.040,.12,2.4,.4) + B.out('tu',.026,0,2,.3) + B.out('cb',.018,.1,2,.3) + B.out('cho',.022,0,3.6,.7) + B.out('hn',.046,-.1,2.8,.5) + B.out('hn2',.028,.2,2.4,.4) + B.out('vl',.020,.3,2.6,.5) + norm(hit,.030)
    heat = B.out('gl',.052,-.85,fx=lambda a: drive(a,11,3600)) + B.out('gr',.052,.85,fx=lambda a: drive(a,12,3400)) + B.out('bg',.040,fx=lambda a: filt(np.tanh(a*4),'low',1300)) + B.out('hk',.056,0,1.2,.3) + B.out('hch',.034,0,3.4,.7) + B.out('hld',.026,.1,2.4,.5,fx=lambda a: drive(a,5,4600)); finish('s0', base, heat, secs, .135, .118, 112)

def rampage():
    """Rampage: the horde in the graveyard, as hard house. 146 bpm, G minor with a flat second. A kick with teeth, a bass that never stops rolling, hoovers, a saw on acid, sirens. It holds its breath for two bars at a time, never longer."""
    BPM, BARS = 146, 40; q = 60/BPM; secs = BARS*4*q; R = secs+7; m = int(R*SR); TT = lambda x: np.arange(int(x*SR))/SR; B = Band(BPM, secs)
    brk = lambda b: b in (14, 15, 30, 31); drop = lambda b: b >= 16; last = lambda b: b >= 32
    def lay(events):
        o = np.zeros((m, 2))
        for b, x, v, p_ in events:
            i = int(b*q*SR); w = min(len(x), m-i)
            if w > 0: o[i:i+w] += pan(np.stack([x, x], 1) if x.ndim == 1 else x, p_)[:w]*v
        return o
    nz = lambda s_: rng.normal(size=int(s_*SR)); one = lambda a, k, f: filt(a[:, None], k, f)[:, 0]; hz = lambda k: 440*2**((k-69)/12)
    T = TT(.38); kick = np.tanh((np.sin(2*np.pi*(49*T+52*(1-np.exp(-T*36))/5.6))*np.exp(-T*6.5)*1.9+one(nz(.38), 'high', 1700)*np.exp(-T*260)*.7)*4.2)*np.minimum(1, (.38-T)*30)
    T = TT(.32); clap = np.tanh(sum(np.where(T >= d, one(nz(.32), 'band', [800, 7000])*np.exp(-np.maximum(T-d, 0)*(14 if d > .02 else 190)), 0) for d in (0, .009, .021))*1.6); T = TT(.20); snare = np.tanh((one(nz(.20), 'band', [900, 8000])*np.exp(-T*22)+np.sin(2*np.pi*200*T)*np.exp(-T*26))*2)
    T = TT(.05); hat = one(nz(.05), 'high', 8400)*np.exp(-T*90); T = TT(.20); open_ = one(nz(.20), 'high', 6800)*np.exp(-T*12); T = TT(.30); ride = one(nz(.30), 'high', 6400)*np.exp(-T*10); T = TT(2.2); crash = one(nz(2.2), 'high', 3600)*np.exp(-T*2.3)
    T = TT(2.0); boom = np.tanh(np.sin(2*np.pi*(38*T+120*(1-np.exp(-T*5))/4))*np.exp(-T*1.9)*2.2)
    K = [(b*4+i,kick,1,0) for b in range(BARS) for i in range(4) if not brk(b)] + [(b*4+3.5,kick,.85,0) for b in range(BARS) if b%4 == 3 and not brk(b)] + [(b*4+x,kick,.7,0) for b in range(32, BARS) if b%2 for x in (2.5,3.5,3.75)]
    cl = lay([(b*4+i,clap,1,0) for b in range(BARS) if not brk(b) for i in (1,3)])
    hs = lay([(b*4+i+.5,open_,1.1,.1) for b in range(BARS) if not brk(b) for i in range(4)]+[(b*4+i*.25,hat,(.8,.45,.3,.6)[i%4],-.3 if i%2 else .25) for b in range(BARS) if not brk(b) for i in range(16)]+[(b*4+i,ride,.8,-.3) for b in range(16, BARS) if not brk(b) for i in range(4)])
    rl = lay([(b0*4+i*.25,snare,.45+.03*i,0) for b0 in (14,30) for i in range(16)]+[(b0*4+4+i*.125,snare,.8+.015*i,0) for b0 in (14,30) for i in range(26)]+[(b*4+2+i*.25,snare,.5+.07*i,(-.3,.3)[i%2]) for b in (7,23,39) for i in range(8)])
    hits = (0,4,8,16,20,24,32,36); cr = lay([(b*4,crash,1,(-.4,.4)[b//4%2]) for b in hits]); ks = lay(K); bm = lay([(b*4,boom,1,0) for b in (0,16,32)]+[(b*4+3,boom,.6,0) for b in (13,29)])
    pump = np.ones(m); T = TT(.36); dip = 1-.86*np.exp(-T*11)
    for b, *_ in K: i = int(b*q*SR); w = min(len(dip), m-i); pump[i:i+w] = np.minimum(pump[i:i+w], dip[:w]) if w > 0 else pump[i:i+w]
    pump = pump[:, None]; ro = lambda b: ((0,0,0,1) if b < 16 else (0,0,-2,1) if b < 32 else (0,3,-2,1))[b//2%4]; G = 31
    # the roll: three sixteenths between every kick, sub and dirt both. The floor should shake
    def sub_(k, d): T = TT(d*q); return np.sin(2*np.pi*hz(k)*T)*np.minimum(1, T*300)*np.minimum(1, (T[-1]-T)*120)
    def dirt(k, d, v): T = TT(d*q); f = hz(k); ph = 2*np.pi*f*T; return np.tanh((np.sin(ph)+.8*np.sin(2*ph+2.2*np.exp(-T*30)*np.sin(ph))+.55*np.sin(3*ph)+.35*np.sin(5*ph)*np.exp(-T*12))*2.6)*np.minimum(1, T*500)*np.minimum(1, (T[-1]-T)*150)*np.exp(-T*2.2)*v
    def growl(k, d, rate, v): T = TT(d*q); w = .5-.5*np.cos(2*np.pi*rate*T/q); I = .8+6*w**1.3; ph = 2*np.pi*hz(k)*T; return np.tanh((np.sin(ph+I*np.sin(ph)+.6*I*np.sin(2*ph+.7))+.8*np.sin(ph))*(1.5+2*w))*np.minimum(1, T*300)*np.minimum(1, (T[-1]-T)*120)*v
    D = []; S = []; W_ = []; seq = []; hv = []
    for b in range(BARS):
        t = b*4; r = G+ro(b)
        if brk(b):
            W_ += [(t+i*(.5 if b%2 == 0 else .25), growl(G+(i//2 if b%2 else 0), .45 if b%2 == 0 else .22, 2, .6+.05*i), 1, 0) for i in range(8 if b%2 == 0 else 12)]; seq += [(t+i*.25, G+12+(b%2)*12+(0,0,12,0)[i%4], .25, i%4 == 0, False) for i in range(16 if b%2 == 0 else 13)]; continue
        for i in range(4):
            for j, v in ((1,.8),(2,1),(3,.9)): S.append((t+i+j*.25, sub_(r, .25), v, 0)); D.append((t+i+j*.25, dirt(r+(12 if (i, j) in ((1,3),(3,2)) else 0), .24, v), 1, 0))
        for x, d, rate, k in (((1.5,.5,2,0),(2.5,.5,3,0),(3.5,.5,4,1)) if b%2 == 0 else ((.5,.5,2,0),(1.5,.5,4,6),(2.5,1.5,(3,6)[b%4 == 3],5))) if drop(b) else (((3,1,3,0),) if b%2 else ()): W_.append((t+x, growl(r+k, d, rate, 1), 1, 0))
        for i, x in enumerate((0,0,12,0,1,0,12,0,0,15,0,12,0,1,13,12) if b%4 != 3 else (0,12,0,3,0,12,1,0,12,0,13,12,6,5,3,1)): seq.append((t+i*.25, r+12+x, .25, i%4 == 2 or i in (9,14), i in (5,11,15)))
        for x, k, d in (((0,0,.4),(.75,0,.4),(1.5,3,.6),(2.5,1,.4),(3.25,0,.5)) if b%4 != 3 else ((0,0,.4),(.75,0,.4),(1.5,6,.6),(2.5,5,.4),(3,3,.4),(3.5,1,.4))): 
            if b >= 4: hv.append((t+x, [r+24+k, r+31+k, r+36+k], d, 1)); [B(g_, 30, human=.004).add(t+x, pw(r-(0 if r < 33 else 12)+k), d, 118) for g_ in ('gl','gr')] if drop(b) else None
        B('cho', 52).add(t, [r+36, r+43, r+48], 3.9, 108) if last(b) else None
    knob = lambda t: (lambda b: 300+700*(b/14)**1.5 if b < 14 else 300+2600*((b-14)/2)**2 if b < 16 else 800+650*np.sin((b-16)/14*3*np.pi) if b < 30 else 300+2800*((b-30)/2)**2 if b < 32 else 1500+800*np.sin((b-32)*np.pi/2))((t/q/4)%BARS)
    ac = acid(seq, BPM, R, knob, .90, 4.2); ho = hoover(hv, BPM, R); dt, sb, gw = lay(D), lay(S), lay(W_)
    # one line to shout along with, and it only has five notes
    rf = [(0,'G5',.5),(.5,'G5',.5),(1,'Bb5',.5),(1.5,'G5',.5),(2,'C6',1),(3,'Bb5',.5),(3.5,'G#5',.5),(4,'G5',.5),(4.5,'G5',.5),(5,'Bb5',.5),(5.5,'D6',.5),(6,'C#6',1),(7,'C6',.5),(7.5,'Bb5',.5)]
    ld = synth([(b0*4+x, n(k)+tp-o_, d, v_) for b0, tp in ((20,0),(22,0),(24,0),(26,0),(32,0),(34,0),(36,0),(38,0)) for x, k, d in rf for o_, v_ in ((0,1),(12,.8))], BPM, R, 3000, .8, .012); ld = np.tanh(ld*2.5); ld = verb(ld+.3*np.roll(ld, int(.75*q*SR), 0)[:, ::-1], .8, .18)
    sr = np.zeros(m); T = TT(8*q); w = np.sin(np.pi*T/T[-1])
    for b in (6,14,22,30,34,38): i = int(b*4*q*SR); ph = np.cumsum(500+800*w**2+16*np.sin(2*np.pi*7*T))/SR; sr[i:i+len(T)] += (np.sin(2*np.pi*ph)+.5*np.sign(np.sin(2*np.pi*ph)))*w
    sr = verb(np.stack([sr, sr], 1), 2.0, .5); up = rng.normal(size=(len(T), 2)); rise = np.zeros((m, 2)); hi, lo_ = filt(up, 'high', 5000), filt(up, 'band', [500, 2500]); g = (T/T[-1])[:, None]
    for b in (6,14,22,30): i = int(b*4*q*SR); rise[i:i+len(T)] += (lo_*(1-g)+hi*g)*g**2
    lv = lambda a, rms, p_=0: pan(norm(a, rms), p_)
    base = lv(ks,.140) + lv(cl,.036) + lv(hs,.024)*pump + lv(rl,.022) + lv(cr,.012) + lv(rise,.012) + lv(bm,.035) + lv(sb,.125)*pump + lv(filt(dt, 'low', 1800),.090)*pump + lv(filt(np.tanh(dt*2), 'band', [90, 420]),.070)*pump + lv(gw,.040)*pump + lv(ac,.036)*pump + verb(lv(ho,.026), .8, .18)*pump
    heat = lv(gw,.078)*pump + lv(filt(gw, 'band', [90, 500]),.062)*pump + verb(lv(np.tanh(ho*.6),.050), .8, .16)*pump + lv(drive(ac, 3, 6500),.030)*pump + lv(ld,.040)*pump + B.out('cho',.016,0,2.4,.5)*pump + (B.out('gl',.026,-.85,fx=lambda a: drive(a,13,3400)) + B.out('gr',.026,.85,fx=lambda a: drive(a,14,3200)))*pump + lv(sr,.013) + lv(cl,.022)
    finish('sa', base, heat, secs, .225, .135, 112)

def ride():
    """The last ride (RAMPAGE won on HARD), 21.6 s at 146 bpm, cut to the picture in RD (main.js): hard house while the bus runs them over, held breath for the last one, and then the same tempo in G major, into the sun."""
    BPM = 146; q = 60/BPM; L_ = 23.0; m = int(L_*SR); T_ = np.arange(m)/SR; TT = lambda x: np.arange(int(x*SR))/SR; B = Band(BPM, L_-7)
    def lay(ev):
        o = np.zeros((m, 2))
        for b, x, v, p_ in ev:
            i = int(b*q*SR); w = min(len(x), m-i)
            if w > 0: o[i:i+w] += pan(np.stack([x, x], 1) if x.ndim == 1 else x, p_)[:w]*v
        return o
    nz = lambda s_: rng.normal(size=int(s_*SR)); one = lambda a, k, f: filt(a[:, None], k, f)[:, 0]; hz = lambda k: 440*2**((k-69)/12)
    T = TT(.38); kick = np.tanh((np.sin(2*np.pi*(49*T+52*(1-np.exp(-T*36))/5.6))*np.exp(-T*6.5)*1.9+one(nz(.38), 'high', 1700)*np.exp(-T*260)*.7)*4.2)*np.minimum(1, (.38-T)*30)
    T = TT(.32); clap = np.tanh(sum(np.where(T >= d, one(nz(.32), 'band', [800, 7000])*np.exp(-np.maximum(T-d, 0)*(14 if d > .02 else 190)), 0) for d in (0, .009, .021))*1.6); T = TT(.2); snare = np.tanh((one(nz(.2), 'band', [900, 8000])*np.exp(-T*22)+np.sin(2*np.pi*200*T)*np.exp(-T*26))*2)
    T = TT(.2); open_ = one(nz(.2), 'high', 6800)*np.exp(-T*12); T = TT(3.2); crash = one(nz(3.2), 'high', 3400)*np.exp(-T*1.5); T = TT(2.6); boom = np.tanh(np.sin(2*np.pi*(36*T+130*(1-np.exp(-T*5))/4))*np.exp(-T*1.5)*2.4)
    beat = [i for i in range(20)]+[i for i in range(28, 44)]; K = [(b, kick, 1, 0) for b in beat]; ks = lay(K); bm = lay([(b, boom, v, 0) for b, v in ((0,.8),(20,.7),(25,1.2),(28,1.2),(44,1.2))]); cr = lay([(b, crash, 1, 0) for b in (0,12,25,28,36,44)])
    cl = lay([(b, clap, 1, 0) for b in beat if b%2]); hs = lay([(b+.5, open_, 1, .1) for b in beat]); hb = lay([(b, one(kick[:, None][:, 0], 'low', 160), .9, 0) for b in (21, 21.4, 23, 23.4)]); rl = lay([(26+i*.125, snare, .3+.05*i, 0) for i in range(15)]+[(18+i*.25, snare, .4+.07*i, 0) for i in range(8)])
    pump = np.ones(m); T = TT(.36); dip = 1-.84*np.exp(-T*11)
    for b, *_ in K: i = int(b*q*SR); w = min(len(dip), m-i); pump[i:i+w] = np.minimum(pump[i:i+w], dip[:w])
    pump = pump[:, None]; dirt = lambda k, d, v: (lambda T: np.tanh((np.sin(2*np.pi*hz(k)*T)+.8*np.sin(4*np.pi*hz(k)*T)+.5*np.sin(6*np.pi*hz(k)*T))*2.4)*np.minimum(1, T*500)*np.minimum(1, (T[-1]-T)*150)*np.exp(-T*2)*v)(TT(d*q)); sub = lambda k, d: (lambda T: np.sin(2*np.pi*hz(k)*T)*np.minimum(1, T*300)*np.minimum(1, (T[-1]-T)*100))(TT(d*q))
    D = []; S = []; hv = []; major = [(31, 'maj'), (26, 'maj'), (28, 'min'), (36, 'maj')]; saws = []
    for b in range(20):
        r = 31+(0,0,0,1,3)[b//4]
        for j in (1,2,3): D.append((b+j*.25, dirt(r+(12 if j == 3 and b%2 else 0), .24, 1), 1, 0)); S.append((b+j*.25, sub(r, .25), 1, 0))
        if b%4 == 0: hv += [(b+x, [r+24+k, r+31+k, r+36+k], d, 1) for x, k, d in ((0,0,.4),(.75,0,.4),(1.5,3,.6),(2.5,1,.4),(3.25,0,.5))]
    for i, (r, k) in enumerate(major):                                         # and then the sun
        t = 28+i*4; ch = [r+24, r+(28 if k == 'maj' else 27), r+31, r+36, r+(40 if k == 'maj' else 39)]; ch = [x+(12 if x < 53 else 0) for x in ch]
        for b in range(4):
            for j in (1,2,3): D.append((t+b+j*.25, dirt(r, .24, 1), 1, 0)); S.append((t+b+j*.25, sub(r, .25), 1, 0))
        saws += [(t+x, c, d, .8) for c in ch for x, d in ((0,.7),(.75,.7),(1.5,.9),(2.5,.45),(3,.9))]; B('cho', 52).add(t, ch, 4, 104); B('str', 48).add(t, [c+12 for c in ch[:3]], 4, 100); B('hn', 60).add(t, [ch[0]-12, ch[2]-12], 4, 100)
    end = [43, 47, 50, 55, 59, 62, 67]; saws += [(44, c, 7, .7) for c in end]; S.append((44, sub(31, 7), .8, 0)); D.append((44, dirt(31, 6, .6), 1, 0)); [B(x, p_).add(44, [c+(12 if x == 'str' else 0) for c in end], 8, 110) for x, p_ in (('cho',52),('str',48),('hn',60))]
    ld = [(28,'B5',1.5),(29.5,'D6',.5),(30,'G6',2),(32,'F#6',1.5),(33.5,'E6',.5),(34,'D6',2),(36,'E6',1.5),(37.5,'G6',.5),(38,'B6',2),(40,'A6',1),(41,'G6',1),(42,'E6',1),(43,'F#6',1),(44,'G6',7)]; le = synth([(b, n(k)-o_, d, 1) for b, k, d in ld for o_ in (0, 12)], BPM, L_, 2800, .7, .010); le = verb(le+.35*np.roll(le, int(.75*q*SR), 0)[:, ::-1], 1.8, .35); [B('br', 61).add(b, [n(k)-12, n(k)-24], d, 118) for b, k, d in ld]
    lo = lay([(20, dirt(31, 4.8, .5), 1, 0)]); B('tr', 44).add(20, ['G5','G#5'], 4.9, 96)
    lv = lambda a, rms, p_=0: pan(norm(a, rms), p_); fit = lambda a: np.concatenate([a, np.zeros((max(0, m-len(a)), 2))])[:m]; BO = lambda *a, **k: fit(B.out(*a, **k))
    x = lv(ks,.105)+lv(cl,.028)+lv(hs,.018)*pump+lv(hb,.030)+lv(rl,.018)+lv(cr,.022)+lv(bm,.050)+lv(lay(S),.085)*pump+lv(filt(lay(D),'low',1900),.075)*pump+lv(lo,.014)+verb(lv(hoover(hv, BPM, L_),.045), .8, .2)*pump+verb(lv(synth(saws, BPM, L_, 2600, .8, .013),.066), 1.4, .3)*pump+lv(le,.046)+BO('cho',.040,0,3,.6)+BO('str',.034,-.2,2.6,.5)+BO('hn',.030,.2,2.4,.4)+BO('br',.036,.1,1.8,.35)+BO('tr',.014,.2,2.2,.5)
    x *= np.interp(T_, [0,.02,20.4,L_-.1], [0,1,1,0])[:, None]; save(limit(np.tanh(x*1.7), .86), 'music_ride', 144)
    if not hasattr(bus, 'diesel'): bus()
    d = bus.diesel(L_-.5, ([0,8,11.4,11.6,16,L_],[74,78,84,56,62,66]), ([0,11.4,11.6,L_],[.9,1,.6,.7])); d = fit(d[:, None].repeat(2, 1)); cab = filt(d, 'band', [40, 1700]); cab /= np.abs(cab).max(); o = cab*.5+filt(rng.normal(size=(m, 2)), 'band', [250, 1800])*.05; o *= np.interp(T_, [0,.1,11.5,20.2,L_-.4,L_], [0,1,.7,.12,0,0])[:, None]; save(limit(o), 'ride_amb', 96)

def graveyard():
    """Hidden place on the night shift. 92 bpm, D minor: a church organ that will not stop, bells, a choir, and underneath it doom."""
    BPM, BARS = 92, 24; secs = BARS*4*60/BPM; B = Band(BPM, secs); CH.update({'Dm':('D','F','A'),'Gm':('G','Bb','D'),'A7':('A','C#','G'),'Bb':('Bb','D','F'),'Eb':('Eb','G','Bb'),'C#o':('C#','E','Bb'),'F':('F','A','C'),'C':('C','E','G'),'E7':('E','G#','D')})
    pr = ['Dm','Dm','Gm','A7','Dm','Bb','Eb','A7'] + ['Dm','C','Bb','A7','F','Dm','Gm','A7'] + ['Bb','C','Dm','F','Gm','Eb','C#o','A7']
    for b, c in enumerate(pr):
        t = b*4; r = N[CH[c][0]]; lo = 24+r+(12 if r < 2 else 0); v = voice(c, 57); s = b//8; up = sorted(v+[x+12 for x in v]+[x+24 for x in v])
        if s != 1:                                                             # toccata: hand over hand, never twice the same turn
            pt = [(0,2,4,2,1,3,5,3,2,4,6,4,3,5,7,5),(7,5,6,4,5,3,4,2,3,1,2,0,1,2,3,4),(0,4,1,5,2,6,3,7,8,7,6,5,4,3,2,1)][b%3]; [B('org', 19, human=.004).add(t+i*.25, up[p_]+(0 if s == 0 else 12), .24, 92 if i%4 == 0 else 74) for i, p_ in enumerate(pt)]
        else: [B('hrp', 6, human=.006).add(t+i*.5, up[(0,3,1,4,2,5,4,3)[i]]+12, .5, 82) for i in range(8)]; B('org', 19).add(t, v, 3.9, 70)
        B('ped', 19).add(t, [lo, lo+12], 3.9, 104); B('ped', 19).add(t+3, [lo+(-1 if lo > 26 else 2)], .9, 90) if b%4 == 3 else None
        B('cb', 43).add(t, lo+12, 4, 80); B('cho', 52).add(t, v, 4, 72 if s != 1 else 88); B('pad', 95).add(t, [v[0], v[2]], 4, 50)
        if b%2 == 0: B('bell', 14).add(t, n('D3') if c in ('Dm','Gm','Bb') else n('A2'), 6, 112)
        k = B('kit', 0, True); k.add(t, 41, .5, 96); k.add(t+2.5, 41, .3, 60); k.add(t+2, 43, .4, 84) if s else None; [k.add(t+3+i*.25, 41, .2, 50+12*i) for i in range(4)] if b%4 == 3 else None
        g = 26+r-(12 if r > 9 else 0); g += 0 if g >= 26 else 12
        for x in ('gl','gr'): [B(x, 30, human=.011).add(t+a, pw(g+kk), d, 114) for a, kk, d in (((0,0,1.9),(2,0,.7),(2.75,1,.7),(3.5,0,.5)) if b%2 == 0 else ((0,0,1.4),(1.5,6,.5),(2,5,.95),(3,3,.95)))]
        [B('bg', 34).add(t+a, g, d, 108) for a, d in ((0,1.9),(2,1.9))]; h = B('hk', 0, True); [h.add(t+a, 36, .3, 122) for a in ((0,1.5,2.75) if b%2 else (0,.75,1.5,3.5))]; h.add(t+2, 40, .4, 126); h.add(t+2, 38, .4, 118); [h.add(t+i, 51 if s != 2 else 49, .5, 84) for i in range(4)]; h.add(t, 49, 2, 118) if b%2 == 0 else None
        [h.add(t+2+i*.25, (50,48,47,45,43,43,41,41)[i], .3, 92+4*i) for i in range(8)] if b%8 == 7 else None; [h.add(t+i*.25, 36, .1, 104) for i in range(16)] if s == 2 and b%2 else None
        B('str', 48).add(t, [v[0]+12, v[2]+12], 4, 84)
    th = [(0,'D5',2),(2,'F5',1),(3,'E5',1),(4,'A5',3),(7,'G5',1),(8,'Bb5',2),(10,'A5',1),(11,'G5',1),(12,'C#5',2),(14,'E5',2),(16,'F5',2),(18,'A5',2),(20,'D6',3),(23,'C6',1),(24,'Bb5',2),(26,'G5',2),(28,'A5',2),(30,'C#6',2)]
    for a, k, d in th: B('vc', 42).add(32+a, n(k)-12, d, 96); B('fem', 54).add(32+a, n(k), d, 84); B('hld', 30).add(a, n(k)-12, d, 100); B('hld', 30).add(32+a, n(k), d, 100)
    for a, k, d in [(0,'D6',3),(3,'F6',1),(4,'E6',3),(7,'C6',1),(8,'A5',2),(10,'D6',2),(12,'F6',4),(16,'D6',2),(18,'Bb5',2),(20,'G5',2),(22,'Bb5',2),(24,'C#6',3),(27,'E6',1),(28,'A5',4)]: B('fem', 54).add(64+a, n(k), d, 96); B('hch', 52).add(64+a, [n(k)-12,n(k)], d, 112); B('hld', 30).add(64+a, n(k), d, 104); B('tb', 57).add(64+a, n(k)-24, d, 108)
    m_ = int(B.R*SR); w_ = filt(rng.normal(size=(m_,2)), 'band', [220,900])*(.5+.5*np.sin(2*np.pi*np.arange(m_)/SR/ (secs/4)))[:, None]**2*.010
    base = B.out('org',.034,.15,4.2,.7) + B.out('ped',.046,0,3.4,.4) + B.out('hrp',.022,-.35,2.8,.6) + B.out('cb',.020,.1,2,.3) + B.out('cho',.026,0,4.2,.8) + B.out('pad',.010,-.3,3,.6) + B.out('bell',.022,.3,5,.9) + B.out('kit',.030,-.05,3,.6) + B.out('vc',.024,-.25,3,.6) + B.out('fem',.018,.2,4,.9) + w_ + busbits(BPM, BARS, B.R, .004, bell=False)
    heat = B.out('gl',.056,-.85,fx=lambda a: drive(a,13,3300)) + B.out('gr',.056,.85,fx=lambda a: drive(a,14,3100)) + B.out('bg',.044,fx=lambda a: filt(np.tanh(a*5),'low',1300)) + B.out('hk',.060,0,1.8,.4) + B.out('hld',.030,.1,3,.6,fx=lambda a: drive(a,6,4600)) + B.out('hch',.030,0,4,.8) + B.out('str',.022,.25,3,.6) + B.out('tb',.022,-.2,2.6,.5); finish('s8', base, heat, secs)

def stings():
    B = Band(116, 5); [B('b', 61).add(a, k, d, 110) for a, k, d in ((0,['D4','A4','D5'],.45),(.5,['D4','A4','D5'],.45),(1,['F4','C5','F5'],.9),(2,['G4','D5','G5'],.45),(2.5,['A4','E5','A5'],3.2))]; [B('t', 47).add(a, 'D2', .5, 110) for a in (0,.5,1,2,2.5)]; B('d', 0, True).add(2.5, 49, 2, 116); B('d', 0, True).add(0, 49, 2, 100); [B('d', 0, True).add(2+i*.125, 38, .1, 70+i*12) for i in range(4)]; B('s', 48).add(2.5, ['D4','A4','F#5','A5'], 3.4, 96); [B('g', 9).add(2.5+i*.25, k, .5, 80) for i, k in enumerate(('A5','D6','F#6','A6'))]
    x = B.out('b',.06,0,2.2,.5)+B.out('t',.04,0,2,.4)+B.out('d',.04,0,1.6,.4)+B.out('s',.035,0,2.6,.6)+B.out('g',.016,.3,3,.8)+busbits(116, 0, B.R); x = x[:int(5.5*SR)]*np.minimum(1, (5.5-np.arange(int(5.5*SR))/SR)/1.2)[:, None]; save(limit(x*2.0), 'music_stop', 112)
    B = Band(72, 30); pr = ['D','D','G','G','Bm','A','G','A','D']; CH.update({'D':('D','F#','A'),'G':('G','B','D'),'Bm':('B','D','F#'),'A':('A','C#','E')})
    for b, c in enumerate(pr):
        t = b*4; v = voice(c, 57); r = N[CH[c][0]]; [B('p', 0, human=.012).add(t+i*.5, (v[0],v[2],v[1]+12,v[2],v[0]+12,v[2],v[1]+12,v[2])[i], 1.2, 60+b*2) for i in range(8)] if b < 8 else B('p', 0).add(t, [v[0]-12]+v+[v[0]+12], 6, 84); B('s', 49).add(t, v, 4 if b < 8 else 7, 56+b*5); B('c', 42).add(t, 36+r-(12 if r > 9 else 0), 4 if b < 8 else 7, 80); B('h', 60).add(t, v[0], 4 if b < 8 else 7, 50+b*6) if b > 2 else None; B('ch', 52).add(t, v, 4 if b < 8 else 7, 90) if b > 4 else None
    for a, k, d in ((4,'A4',2),(6,'B4',2),(8,'D5',3),(11,'B4',1),(12,'A4',4),(16,'F#5',3),(19,'E5',1),(20,'E5',3),(23,'C#5',1),(24,'D5',2),(26,'G5',2),(28,'E5',2),(30,'A5',2),(32,'F#5',7)): B('v', 40, human=.012).add(a, k, d, 88)
    x = B.out('p',.045,-.15,3,.6)+B.out('s',.035,.1,3.4,.7)+B.out('c',.035,.2,2.4,.4)+B.out('h',.022,-.3,3,.6)+B.out('ch',.02,0,3.6,.8)+B.out('v',.03,-.1,3,.7); m = int(34*SR); x = x[:m]*np.minimum(1, (34-np.arange(m)/SR)/3)[:, None]; save(limit(x*1.9), 'music_dawn', 112)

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
    base = base + loop(busbits(BPM, BARS, R), secs); save(wrap(limit(np.tanh(base*g*1.05), .8)), 's1_base', 96); save(wrap(limit(np.tanh(heat*h*1.05), .8)), 's1_heat', 96); print('LOOP', secs)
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

# ── the bus: sampled brass for the horn, a diesel built from single ignitions ──
def bus():
    r = np.random.default_rng(77); X = {}; tt = lambda s: np.arange(int(s*SR))/SR; nz = lambda m: r.normal(size=m); pk = lambda x, g=.9: x/np.abs(x).max()*g
    band = lambda x, a, b, o=2: sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x); low = lambda x, f, o=2: sosfilt(butter(o, f, fs=SR, output='sos'), x); high = lambda x, f, o=2: sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
    def street(x, sec, w): y = np.concatenate([x, np.zeros(int(sec*SR))]); return y + w*fftconvolve(y, ir(sec, bright=3800, seed=9)[:, 0])[:len(y)]
    def warp(x, speed): p = np.cumsum(speed); return np.interp(p, np.arange(len(x)), x, right=0)          # doppler: read faster coming, slower going
    def diesel(sec, hz, load):                                                # six cylinders, no two bangs alike
        m = int(sec*SR); T = np.arange(m)/SR; ph = np.cumsum(np.interp(T, *hz))/SR; at = np.searchsorted(ph, np.arange(1, int(ph[-1]))); cyl = r.uniform(.72, 1.15, 6); imp = np.zeros(m); rat = np.zeros(m)
        for i, j in enumerate(at):
            j = min(m-1, max(0, j+int(r.normal(0, .0006*SR)))); a = cyl[i%6]*r.uniform(.8, 1.15); imp[j] += a; k = min(m-j, 330); rat[j:j+k] += nz(k)*np.exp(-np.arange(k)/70)*a
        q = tt(.09); pipe = sum(np.sin(2*np.pi*f*q+p)*np.exp(-q*d)*a for f, d, a, p in ((58,26,1.5,0),(97,34,1.2,.6),(163,46,.9,1.1),(241,60,.6,.3),(388,85,.4,.9),(610,120,.22,.2))) + low(nz(len(q)), 900)*np.exp(-q*70)*1.6
        ld = np.interp(T, *load); body = fftconvolve(imp, pipe)[:m]; body = np.tanh(pk(body, 1)*(1.6+1.8*ld)); clat = band(rat, 1100, 4200); air = band(nz(m), 500, 2600)*(.5+.5*ld)
        return body*(.6+.5*ld) + pk(clat, 1)*.16 + pk(air, 1)*.13*ld + pk(low(nz(m), 120), 1)*.25*ld
    def brass(notes, sec, prog, v): a = Track(prog, 60, human=.004); a.add(0, notes, sec, v); y = a.render(sec+.6).mean(1); return pk(y, 1)
    def horn(sec, press=1):                                                   # two trumpets a rough third apart, driven hard
        y = brass(['Eb4','G4'], sec, 61, 124)*.8 + brass(['Eb3','G3'], sec, 57, 120)*.7 + brass(['Eb4'], sec, 56, 118)*.4; m = len(y); T = np.arange(m)/SR; y = np.tanh(y*3.2*press); y = band(y, 210, 3600, 1) + .5*band(y, 700, 1700, 1)
        return pk(y*np.minimum(1, T*45)*np.clip((sec+.03-T)*16, 0, 1) + band(nz(m), 900, 4200)*.05*(T < sec), 1)
    def metal(sec, n, lo, hi, dec):                                           # sheet metal: many short, inharmonic modes
        T = tt(sec); return sum(np.sin(2*np.pi*r.uniform(lo, hi)*T+r.uniform(0, 6))*np.exp(-T*r.uniform(dec*.5, dec*2))*r.uniform(.2, 1) for _ in range(n))/n**.5
    def smash(sec):
        T = tt(sec); m = len(T); x = nz(m)*np.exp(-T*30)*2 + low(nz(m), 320)*np.exp(-T*7)*5 + 2.2*np.sin(2*np.pi*52*T*np.exp(-T*3))*np.exp(-T*8)
        for p, g, a, b, d in ((0,1.5,180,1400,11),(.05,1.1,300,2600,14),(.13,.9,140,1100,10),(.27,.6,400,3200,16),(.42,.4,250,1900,14)): j = int(p*SR); q = metal(.7, 26, a, b, d); e = min(m, j+len(q)); x[j:e] += q[:e-j]*g; k = int(.05*SR); x[j:j+k] += band(nz(k), 600, 5000)*np.exp(-np.arange(k)/500)*g
        for _ in range(130):                                                  # glass: grains of noise, not tones
            j = int((.03+r.exponential(.26))*SR); k = int(r.uniform(.006, .022)*SR)
            if j+k < m: x[j:j+k] += high(nz(k+200), 3200)[200:]*np.exp(-np.arange(k)/(k*.25))*r.uniform(.05, .35)
        return np.tanh(x*1.3)
    y = horn(1.05); X['horn'] = pk(np.tanh(pk(street(y, 1.1, .34), 1)*1.9), .9)
    X['engine'] = pk(street(diesel(4.0, ([0,.5,1.7,2.1,4],[30,36,82,50,96]), ([0,.4,1.6,1.9,2.3,4],[.2,.9,1,.3,.8,1]))*np.minimum(1, tt(4.0)*6)*np.minimum(1, (4-tt(4.0))*1.6), .5, .2), .8)
    T = tt(1.6); m = len(T); g = 1+.5*np.interp(T, np.linspace(0, 1.6, 90), r.normal(size=90)); sq = sum(band(nz(m), c*.985, c*1.015, 1)*a for c, a in ((1180,1.0),(1795,.8),(2420,.6),(3130,.35)))*g; X['brake'] = pk(street((pk(sq, 1)*.75 + pk(band(nz(m), 250, 1900), 1)*.5*np.exp(-T*1.4) + pk(low(nz(m), 140), 1)*.5)*np.minimum(1, T*12)*np.minimum(1, (1.6-T)*3.5), .6, .28), .75)
    X['crash'] = pk(street(smash(2.0), .9, .32), .95)
    # BACKUP: it comes from behind, lands at .48 s, ploughs through and is gone
    S_ = 3.1; T = tt(S_); m = len(T); sp = np.interp(T, [0,.4,.62,1.5,S_], [1.14,1.12,.98,.84,.80]); lv = np.interp(T, [0,.25,.48,.9,1.5,2.4,S_], [.18,.55,1,.9,.45,.14,0]); far = np.interp(T, [0,.4,.9,2.2,S_], [.25,0,0,.85,1])
    e = warp(np.concatenate([diesel(4.0, ([0,.5,1.4,4],[62,84,104,112]), ([0,4],[1,1])), np.zeros(SR)]), sp)[:m]; h = warp(np.concatenate([np.zeros(int(.03*SR)), horn(1.25, 1.2), np.zeros(4*SR)]), sp)[:m]; wind = band(nz(m), 160, 1500)*np.interp(T, [0,.4,.55,1.4,2.4], [0,.5,1,.4,0]); x = pk(e, 1)*lv*.9 + h*lv*.95 + pk(wind, 1)*.45
    j = int(.46*SR); c = smash(1.7); x[j:j+len(c)] += c[:m-j]*.95
    for p in (.60,.71,.79,.92,1.03,1.17,1.33): j = int((p+r.uniform(-.02,.02))*SR); q = tt(.16); x[j:j+len(q)] += (1.5*np.sin(2*np.pi*78*q*np.exp(-q*8))*np.exp(-q*26) + band(nz(len(q)), 260, 1700)*np.exp(-q*38)*1.5)*np.interp(p, [.6,1.4], [.9,.35])   # what it hits
    x = x*(1-far) + low(x, 1100)*far; X['backup'] = pk(street(np.tanh(x*1.15), 1.0, .26), .97); bus.diesel = diesel; return X

# ── the intro film: a score and an ambience, cut to the picture (times as ST in main.js) ──
def intro():
    HIT, OUT, UP, END = 8.35, 9.25, 14.4, 17.6; L_ = 20.0; m = int(L_*SR); T = np.arange(m)/SR; r = np.random.default_rng(5); K = lambda p, **k: Track(p, 60, **k)
    pad = K(48, human=.02); low = K(43, human=.02); trem = K(44, human=.01); pno = K(0, human=.01); timp = K(47); tai = K(116); brs = K(61, human=.004); drm = K(0, drum=True, human=.004); bas = K(38, human=.003); cho = K(52, human=.02)
    pad.add(0, ['D3','A3'], 5.6, 62); pad.add(5.5, ['D3','Eb4','A4'], 2.75, 78); low.add(0, ['D2'], 8.2, 92); low.add(5.6, ['Eb2'], 2.6, 88); cho.add(3.0, ['D4','F4'], 4.4, 50)
    for t, k, v in ((.7,'A4',66),(1.5,'F4',54),(2.3,'E4',58),(3.9,'A4',62),(4.6,'Bb4',66),(5.7,'Eb5',84),(5.7,'D3',80)): pno.add(t, k, 2.2, v)
    for i in range(9): t = 5.7+i*(.30-.012*i); timp.add(t, 'D2', .3, 62+6*i) if t < 7.6 else None
    trem.add(5.7, ['D5','Eb5'], 1.0, 70); trem.add(6.6, ['F5','F#5'], .7, 92); trem.add(7.15, ['A5','Bb5','B5'], 1.15, 120)
    brs.add(7.15, ['D3','Eb3','A3'], 1.15, 118); [tai.add(HIT, x, 2.5, 127) for x in ('C2','G2')]; brs.add(HIT, ['D2','D3','G#3'], .9, 127); drm.add(HIT, 49, 2, 127); drm.add(HIT, 36, 1, 127)
    low.add(9.6, ['D2'], 4.7, 74); pad.add(9.8, ['D3','F3'], 4.4, 54); pno.add(10.3, ['D5'], 2, 50)
    for t, v in ((10.9,112),(12.7,124)): tai.add(t, 'C2', 2, v); timp.add(t, 'D2', 1.5, v); brs.add(t, ['D2','A2','D3'], .8, v-12)
    q = 60/145; b0 = 12.7; n_ = int((END-b0)/q*2)                             # the tempo of the first song, so the cut into it is on the beat
    for i in range(n_+1):
        t = b0+i*q/2; u = i/n_; bas.add(t, ['D2','D2','D3','D2','F2','D2','D3','C2'][i%8], q*.42, 70+44*u)
        if i%2 == 0: drm.add(t, 36, .2, 84+38*u)
        if i%4 == 2 and t > UP: drm.add(t, 38, .2, 80+40*u)
        if t > UP: drm.add(t, 42, .1, 54+44*u)
        if t > END-1.0: tai.add(t, ['C3','A2','F2','D2'][i%4], .4, 96+28*u); drm.add(t, 38, .1, 90+34*u)
    trem.add(UP, ['D4','A4'], 1.7, 80); trem.add(UP+1.6, ['F4','Bb4'], .9, 100); trem.add(UP+2.4, ['A4','C#5','E5'], .85, 122); brs.add(UP, ['D3','A3'], 1.5, 98); brs.add(UP+1.6, ['Bb2','F3','Bb3'], .8, 108); brs.add(UP+2.4, ['A2','E3','A3','C#4'], .8, 124)
    parts = [(pad,.06,-.2),(low,.09,.1),(trem,.045,.3),(pno,.05,-.3),(timp,.085,0),(tai,.10,0),(brs,.075,.1),(drm,.075,0),(bas,.07,0),(cho,.03,.2)]
    x = sum(pan(norm(t.render(L_), g), p) for t, g, p in parts); x = verb(x, 3.0, .42)
    ris = filt(r.normal(size=(m, 2)), 'band', [900, 6500])*np.interp(T, [0,5.7,8.3,8.36,16.2,END-.02,END+.01,L_], [0,0,.09,0,0,.11,0,0])[:, None]; x += ris
    x *= np.interp(T, [0,.4,HIT+.02,HIT+.35,OUT,END,END+.5,END+1.6,L_], [0,1,1,.8,.8,1,.55,0,0])[:, None]; save(limit(x*1.5), 'music_intro', 128)
    # ambience: inside the bus until the crash, out on the street after it
    if not hasattr(bus, 'diesel'): bus()
    d = bus.diesel(9.0, ([0,6.9,7.3,8.4,9],[46,54,58,24,20]), ([0,6.9,7.15,7.3,9],[.55,.7,.7,.1,.1])); d = np.concatenate([d, np.zeros(m)])[:m]; cab = filt(d[:, None].repeat(2, 1), 'low', 520); cab /= np.abs(cab).max(); inside = np.interp(T, [0,.5,HIT,HIT+.03,L_], [0,1,1,0,0])[:, None]
    n2 = lambda: r.normal(size=(m, 2)); roof = filt(n2(), 'band', [260, 2100])*.5; road = filt(n2(), 'low', 260)*1.4; o = (cab*.5 + roof*.13 + road*.10*(1+.3*np.sin(2*np.pi*.7*T))[:, None])*inside
    for k in range(7):                                                        # wipers: over and back, rubber on glass
        for j, (a, b, p) in enumerate(((500,1900,-.45),(800,2900,.45))): t = .5+k*1.15+j*.5; i = int(t*SR); w = int(.36*SR); o[i:i+w] += pan(filt(r.normal(size=(w,1)).repeat(2,1), 'band', [a,b])*(np.sin(np.pi*np.arange(w)/w)**2)[:, None], p)*.12*(t < 8)
    for _ in range(26): i = int(r.uniform(.3, 8)*SR); w = int(.05*SR); o[i:i+w] += filt(r.normal(size=(w,2)), 'band', [140, 900])*np.exp(-np.arange(w)/500)[:, None]*r.uniform(.08, .3)   # rattling seats
    out = np.interp(T, [0,HIT+.25,OUT+.1,L_-1.5,L_], [0,0,1,1,0])[:, None]; o += (filt(n2(), 'band', [500, 7000])*.085 + filt(n2(), 'low', 300)*.05)*out
    for t in np.cumsum(r.uniform(.16, .5, 30))+9.4:                           # a hot engine, ticking
        i = int(t*SR); w = int(.03*SR)
        if i+w < m: o[i:i+w] += pan(filt(r.normal(size=(w,1)).repeat(2,1), 'band', [1700, 4200])*np.exp(-np.arange(w)/160)[:, None], -.5)*r.uniform(.12, .3)
    st = np.interp(T, [0,8.5,8.7,10.6,L_], [0,0,.17,0,0])[:, None]*filt(n2(), 'high', 3000); o += st; save(limit(verb(o, 1.2, .16)*1.5), 'intro_amb', 112)

# ── the ending: hope, then the gate shuts (times as EN in main.js) ─────────
def outro():
    ROAD, GATE, YARD, SHUT, FACE, ALL, END = 5.2, 10.4, 15.4, 19.0, 21.6, 25.4, 28.6; L_ = 31.0; m = int(L_*SR); T = np.arange(m)/SR; r = np.random.default_rng(15); K = lambda p, **k: Track(p, 60, **k)
    st = K(48, human=.02); lo = K(43, human=.02); hn = K(60, human=.02); pno = K(0, human=.012); fl = K(73, human=.02); trem = K(44, human=.01); cho = K(52, human=.02); tai = K(116); timp = K(47); brs = K(61, human=.004); drm = K(0, drum=True, human=.004); bas = K(38, human=.003)
    for t, ch, b, d in ((0,['D4','F#4','A4'],'D2',2.6),(2.6,['B3','D4','G4'],'G2',2.6),(5.2,['A3','D4','F#4'],'D2',2.6),(7.8,['C#4','E4','A4'],'A2',2.6),(10.4,['D4','F#4','A4','D5'],'D2',2.5),(12.9,['B3','D4','G4'],'G2',2.5)): st.add(t, ch, d+.2, 70+int(t*1.4)); lo.add(t, [b], d+.1, 78)
    for t, n, d, v in ((.6,'A4',.9,70),(1.5,'D5',1.0,76),(2.6,'B4',1.2,72),(3.9,'G4',1.0,68),(5.2,'F#4',.6,76),(5.85,'A4',.6,78),(6.5,'D5',1.2,86),(7.8,'C#5',.6,84),(8.45,'E5',1.7,90),(10.4,'F#5',1.3,92),(11.7,'E5',.6,84),(12.3,'D5',.6,80),(12.9,'G4',2.2,80)): hn.add(t, n, d, v); fl.add(t, n, d, max(40, v-22)) if t > 5 else None
    for i in range(24): t = i*.65; c = [('D3','A3','F#4','A3'),('G2','D3','B3','D3'),('D3','A3','F#4','A3'),('A2','E3','C#4','E3'),('D3','A3','D4','A3'),('G2','D3','B3','D3')][min(5, int(t/2.6))]; pno.add(t, c[i%4], .9, 48+i) if t < 15 else None
    st.add(15.4, ['D4','G4'], 1.4, 60); lo.add(15.5, ['Eb2'], 3.6, 82); trem.add(15.9, ['D5','Eb5'], 2.2, 52); pno.add(16.9, ['A4'], 1.6, 52); trem.add(18.1, ['F5','F#5'], 1.0, 74)
    timp.add(18.15, 'D2', 1.5, 118); tai.add(18.15, 'C2', 2, 118)
    lo.add(19.0, ['D2','Eb2'], 2.6, 86); cho.add(19.2, ['D4','Eb4','A4'], 2.5, 70); trem.add(19.4, ['A5','Bb5'], 2.25, 82); [timp.add(19.4+i*.32, 'D2', .3, 64+7*i) for i in range(7)]
    tai.add(FACE, ['C2','G2'], 2.5, 127); brs.add(FACE, ['D2','D3','G#3'], .8, 127); drm.add(FACE, 49, 2, 122); q = 60/150; n_ = int((ALL-FACE)/q*2)
    for i in range(n_):
        t = FACE+i*q/2; u = i/n_; bas.add(t, ['D2','D2','Eb2','D2','F2','D2','G2','G#2'][i%8], q*.42, 84+34*u); drm.add(t, 36, .2, 100+20*u) if i%2 == 0 else None; drm.add(t, 38, .2, 92+28*u) if i%4 == 2 or t > ALL-.9 else None; drm.add(t, 42, .1, 58+36*u)
    trem.add(FACE+.4, ['D4','A4'], 1.8, 88); trem.add(FACE+2.2, ['F4','Bb4','C#5'], 1.6, 118); brs.add(FACE+2.2, ['Bb2','F3','C#4'], 1.4, 116)
    tai.add(ALL, ['C2','G2'], 3, 127); brs.add(ALL, ['D2','A2','D3','F3'], 1.6, 127); drm.add(ALL, 49, 3, 124); drm.add(ALL, 36, 1, 127); lo.add(ALL, ['D2'], 4.2, 92); st.add(ALL+.5, ['D3','A3','D4'], 3.4, 66); pno.add(ALL+.9, ['A4'], 2.5, 60); pno.add(ALL+1.8, ['F4'], 2.5, 52)
    parts = [(st,.07,-.2),(lo,.085,.1),(hn,.07,.15),(pno,.05,-.3),(fl,.028,.35),(trem,.045,.3),(cho,.04,.1),(tai,.10,0),(timp,.085,0),(brs,.075,.1),(drm,.075,0),(bas,.065,0)]
    x = verb(sum(pan(norm(t.render(L_), g), p) for t, g, p in parts), 3.0, .4); x *= np.interp(T, [0,.5,END+.6,L_], [0,1,1,0])[:, None]; save(limit(x*1.5), 'music_outro', 128)
    if not hasattr(bus, 'diesel'): bus()                                      # engine, morning birds, wind over the yard
    d = bus.diesel(11.0, ([0,5.6,7.3,9.0,10.4,11],[48,50,24,23,34,26]), ([0,5.6,6,9,9.6,11],[.6,.6,.1,.15,.6,.2])); d = np.concatenate([d*np.interp(np.arange(len(d))/SR, [0,.4,10.3,10.5,11], [0,1,1,.35,.2]), np.zeros(m)])[:m]; cab = filt(d[:, None].repeat(2, 1), 'band', [40, 1500]); cab /= np.abs(cab).max(); n2 = lambda: r.normal(size=(m, 2))
    o = cab*.42 + filt(n2(), 'band', [250, 1800])*.05*(1+.4*np.sin(2*np.pi*.13*T))[:, None]
    for _ in range(26):                                                       # birds go quiet when the gate shuts
        t0 = r.uniform(.5, 17.6); f0 = r.uniform(2600, 4600); p = r.uniform(-.8, .8); a = r.uniform(.02, .06)
        for j in range(int(r.integers(2, 6))):
            w = int(r.uniform(.05, .11)*SR); i = int((t0+j*r.uniform(.11, .15))*SR); q_ = np.arange(w)/w; f = f0*(1+.16*np.sin(q_*np.pi*r.uniform(1, 2.5))); y = np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*q_)**1.5*(1+.3*r.normal(size=w))*a; o[i:i+w] += pan(y[:, None].repeat(2, 1), p)
    o *= np.interp(T, [0,.3,ALL,ALL+.05,L_], [0,1,1,0,0])[:, None]; save(limit(verb(o, 1.4, .2)*1.5), 'outro_amb', 104)

# ── when everything lands at once ──────────────────────────────────────────
def slams():
    X = {}; r = np.random.default_rng(8)
    for i, (notes, sec) in enumerate(((['D3','A3','D4'],1.1),(['D2','D3','A3','F4'],1.4),(['D2','A2','D3','F#4','A4'],2.0))):
        a, b, c, d = Track(61, 60, human=.003), Track(116, 60), Track(0, 60, drum=True, human=.002), Track(47, 60); a.add(.05, notes, .34+.22*i, 127); [b.add(.05, x, 1.5, 127) for x in ('C2','G2')[:1+(i > 0)]]; c.add(.05, 36, .5, 127); c.add(.05, 49 if i else 57, 1.5, 100+9*i); d.add(.05, 'D2', 1.2, 124)
        if i == 2: [c.add(.32+.09*k, 38, .1, 96+8*k) for k in range(4)]; a.add(.72, ['D3','A3','D4','F#4','A4'], .9, 127); b.add(.72, 'C2', 1.5, 127); c.add(.72, 49, 1.8, 127); c.add(.72, 36, .5, 127)
        y = sum(norm(t.render(sec+.5), g) for t, g in ((a,.13),(b,.14),(c,.11),(d,.09))).mean(1); m = len(y); T = np.arange(m)/SR; y += np.sin(2*np.pi*np.cumsum(38+70*np.exp(-np.maximum(T-.05,0)*9))/SR)*np.exp(-np.maximum(T-.05,0)*5)*(T > .05)*.45; y += filt(r.normal(size=m), 'band', [1500, 8000])*np.exp(-np.maximum(T-.05,0)*16)*(T > .05)*.2; y = np.tanh(y*1.9); y = y + .3*fftconvolve(y, ir(1.3, seed=4)[:, 0])[:m]; X[f'slam{i}'] = y/np.abs(y).max()*.95
    return X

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
    def wet(seed, sec, grains, spread, patter, cracks):                       # a hard slap, torn meat, wet grains and spray. Noise only: tones sound like water
        r = np.random.default_rng(seed); T = t(sec); m = len(T); q = lambda: r.normal(size=m)
        x = bp(q(), 1100, 5200)*np.exp(-T*70)*2.0 + bp(q(), 260, 1250)*np.exp(-T*(3.4/spread))*3.4 + 1.3*np.sin(2*np.pi*120*T*np.exp(-T*9))*np.exp(-T*30)
        x += bp(q(), 1700, 5200)*np.exp(-np.maximum(T-.03, 0)*(3.4/spread))*(T > .012)*.55*np.interp(T, np.linspace(0, sec, int(sec*130)), r.uniform(0, 1, int(sec*130))**3*2)
        def grain(p, c, l, a):
            j = int(p*SR); n_ = int(l*SR); y = bp(r.normal(size=n_+400), c*.62, min(c*1.7, 15000))[400:]; y *= np.minimum(1, np.arange(n_)/(.0012*SR))*np.exp(-np.arange(n_)/SR*(5/l)); e = min(m, j+n_); x[j:e] += y[:max(0, e-j)]*a
        for _ in range(grains): p = .006+min(sec*.7, r.exponential(spread*.45)); grain(p, r.uniform(480, 2900), r.uniform(.010, .036), r.uniform(1.0, 2.7)*np.exp(-p/spread))
        for _ in range(patter): grain(r.uniform(spread*.8, sec-.05), r.uniform(1300, 4200), r.uniform(.004, .012), r.uniform(.15, .55))
        for k in range(cracks): j = int((.003+.013*k+r.uniform(0, .006))*SR); d = t(.03); x[j:j+len(d)] += bp(r.normal(size=len(d)), 1800, 6000)*np.exp(-d*260)*1.5
        return pk(room(np.tanh(x*1.35)*np.minimum(1, (sec-T)*18), .16, .07), .95)
    for i in range(3): X[f'splat{i}'] = wet(200+i*7, .42, 22+5*i, .16, 5, 2+i)
    for i in range(2): X[f'gore{i}'] = wet(240+i*9, 1.1, 90, .42, 38, 6)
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
    X.update(bus()); X.update(slams())
    def mush(seed, sec, weight, crush, tear, suck):                           # rotten meat giving way: a dull blow, bones and pulp being ground, a skin tearing, the club pulled out again
        r = np.random.default_rng(seed); T = t(sec); m = len(T); q = lambda: r.normal(size=m)
        x = filt(q(), 'band', [55, 260])*np.exp(-T*21)*weight*3.4 + filt(q(), 'band', [700, 3600])*np.exp(-T*95)*2.2
        def grain(p, lo, hi, l, a):
            j = int(p*SR); n_ = int(l*SR); y = filt(r.normal(size=n_+500), 'band', [lo, hi])[500:]*np.sin(np.pi*np.linspace(0, 1, n_)**.45)**1.5; e = min(m, j+n_); x[j:e] += y[:max(0, e-j)]*a
        for _ in range(crush): p = .012+r.beta(1.2, 2.6)*sec*.55; f = r.uniform(260, 1500); grain(p, f*.7, f*1.8, r.uniform(.012, .05), r.uniform(.9, 2.6)*np.exp(-p*3.2))          # pulp
        for _ in range(crush//4): p = .008+r.exponential(.045); grain(min(p, sec*.5), 2200, 7600, r.uniform(.003, .008), r.uniform(.6, 1.5))                                           # small bones
        if tear: s0 = .05; g = np.interp(T, np.linspace(0, sec, int(sec*95)), r.uniform(0, 1, int(sec*95))**2.2); x += filt(q(), 'band', [420, 2300])*g*np.exp(-np.maximum(T-s0, 0)*9)*(T > s0)*tear*2.4
        if suck: c = sec*.62; w_ = np.exp(-((T-c)/.055)**2); x += (filt(q(), 'band', [350, 1100])*w_*(T < c+.02) + filt(q(), 'band', [900, 3200])*np.exp(-((T-c-.035)/.016)**2)*1.5)*suck
        return pk(room(np.tanh(x*1.2)*np.minimum(1, (sec-T)*16), .14, .06), .95)
    for i, a_ in enumerate(((.46, 3.6, 30, .5, 0), (.60, 2.6, 46, 1.1, .9), (.52, 4.4, 24, .3, 1.5), (.68, 3.2, 60, 1.6, 0))): X[f'mush{i}'] = mush(500+i*13, *a_)
    for i in range(3):                                                        # in, and out again
        T = t(.4); y_ = wet(300+i*11, .4, 15+4*i, .10, 4, 1)*.95; e_ = np.random.default_rng(77+i).normal(size=len(T)); y_[:len(T)] += filt(e_, 'band', [2600, 9500])*np.exp(-((T-.016)/.011)**2)*.9; X[f'stab{i}'] = pk(y_, .9)
    T = t(.7); X['shing'] = pk(room(sum(np.sin(2*np.pi*f*(1+.012*T)*T)*np.exp(-T*d)*a for f,d,a in ((3120,7,.5),(4710,9,.4),(6890,12,.3),(8230,15,.2)))*np.minimum(1,T*40) + bp(np.random.default_rng(88).normal(size=len(T)),3500,11000)*np.exp(-((T-.05)/.045)**2)*1.1, .4, .2), .6)
    q_ = np.random.default_rng(41); T = t(.9); m_ = len(T); n_ = q_.normal(size=m_); X['flare'] = pk(room(np.tanh((filt(n_, 'band', [300, 2600])*np.exp(-T*32)*3.2 + 1.4*np.sin(2*np.pi*95*T*np.exp(-T*6))*np.exp(-T*20) + filt(n_, 'band', [1800, 7000])*np.minimum(1, T*30)*np.exp(-T*3.6)*(.55+.45*np.interp(T, np.linspace(0, .9, 70), q_.uniform(0, 1, 70))))*1.4), .5, .2), .9)
    T = t(1.9); m_ = len(T); n_ = q_.normal(size=m_); y_ = np.tanh((filt(n_, 'low', 420)*np.exp(-T*3.4)*5 + filt(n_, 'band', [500, 4200])*np.exp(-T*11)*1.8 + 2.6*np.sin(2*np.pi*np.cumsum(30+75*np.exp(-T*9))/SR)*np.exp(-T*4.2))*1.7)
    for _ in range(46): j_ = int((.12+q_.exponential(.35))*SR); w_ = int(q_.uniform(.004, .018)*SR); y_[j_:j_+w_] += (filt(q_.normal(size=w_+300), 'band', [900, 5200])[300:]*np.exp(-np.arange(w_)/(w_*.3))*q_.uniform(.1, .5))[:max(0, m_-j_)] if j_+w_ < m_ else 0
    def blast(seed, sec, deep, body, crack, rumble, bits):                    # crack, punch in the chest, a long roll, and what went up coming down again
        r = np.random.default_rng(seed); T = t(sec); m = len(T); q = lambda: r.normal(size=m); g = np.interp(T, np.linspace(0, sec, int(sec*26)), r.uniform(.35, 1, int(sec*26)))
        y = filt(q(), 'band', [1200, 9000])*np.exp(-T*60)*crack + filt(q(), 'band', [150, 950])*np.exp(-T*8)*body*2.1 + 3.2*np.sin(2*np.pi*np.cumsum(deep+95*np.exp(-T*13))/SR)*np.exp(-T*4.6) + 1.7*np.sin(2*np.pi*np.cumsum(2.02*deep+150*np.exp(-T*15))/SR)*np.exp(-T*7)
        y = np.tanh(y*1.9) + np.tanh(filt(q(), 'band', [45, 380])*4)*g*np.exp(-T*2.1)*np.minimum(1, T*14)*rumble + filt(q(), 'band', [380, 2400])*g**2*np.exp(-T*4)*np.minimum(1, T*9)*rumble*.5
        for _ in range(bits): j_ = int((.18+r.exponential(.42))*SR); w_ = int(r.uniform(.004, .022)*SR); e_ = min(m, j_+w_); y[j_:e_] += (filt(r.normal(size=w_+300), 'band', [700, 5200])[300:]*np.exp(-np.arange(w_)/(w_*.3))*r.uniform(.08, .42))[:max(0, e_-j_)]
        return pk(np.tanh(room(y*np.minimum(1, (sec-T)*3), 1.3, .34)*1.15), .985)
    # The officer's 9 mm: a hard crack, a short punch with body, then the street answering. Its own noise, so the rest of the sprite stays as it was.
    r_ = np.random.default_rng(77); T = t(1.0); m_ = len(T); q = lambda: r_.normal(size=m_)
    y = filt(q(), 'band', [1500, 11000])*np.exp(-T*75)*7.5 + filt(q(), 'band', [320, 1500])*np.exp(-T*30)*5.0 + filt(q(), 'band', [130, 520])*np.exp(-T*19)*3.0 + 1.9*np.sin(2*np.pi*np.cumsum(88+190*np.exp(-T*42))/SR)*np.exp(-T*17); y = np.tanh(y*2.1)
    for d_, g_, f_ in ((.074, .26, 2600), (.131, .19, 1900), (.223, .12, 1300)): k_ = int(d_*SR); y[k_:] += filt(y[:-k_].copy(), 'low', f_)*g_
    X['pistol'] = pk(np.tanh(room(y*np.minimum(1, (1.0-T)*8), .9, .30)*1.25), .97)
    # The legendary two: steel out of a scabbard, the cut, a lighter, a bottle that breaks and catches, and the card.
    # The ninja's: three thin blades through the air, one going in, and a smoke bomb.
    n_ = np.random.default_rng(301); N_ = lambda s_: n_.normal(size=int(s_*SR)); b_ = lambda x_, a_, c_: filt(x_, 'band', [a_, c_]); T = t(.55); y = np.zeros(len(T))
    for d_ in (0, .045, .085): u = np.maximum(T-d_, 0); y += (T >= d_)*(b_(N_(.55), 2400, 9000)*np.minimum(1, u/.02)*np.exp(-u*11)*(.35+.65*np.maximum(0, np.sin(2*np.pi*(34*u+20*u*u)))**2)*1.5+.10*np.sin(2*np.pi*(5200-1500*u)*u)*np.exp(-u*16)*np.minimum(1, u/.01))
    X['star'] = pk(room(y, .5, .14), .72)
    T = t(.8); X['xbow'] = pk(room(np.tanh(b_(N_(.8), 900, 6000)*np.exp(-T*95)*4.5+np.sin(2*np.pi*(120-50*T)*T)*np.exp(-T*30)*2.0+.8*np.sin(2*np.pi*310*T+3*np.sin(2*np.pi*47*T))*np.exp(-T*20)+b_(N_(.8), 1600, 8000)*np.minimum(1, T/.03)*np.exp(-T*8)*.55), .5, .16), .92)
    T = t(.32); X['starin'] = pk(room(np.tanh(b_(N_(.32), 1200, 7000)*np.exp(-T*85)*4+b_(N_(.32), 200, 1100)*np.exp(-T*30)*3.2+np.sin(2*np.pi*150*T)*np.exp(-T*34)*1.2+.12*np.sin(2*np.pi*4100*T)*np.exp(-T*26)), .3, .1), .9)
    T = t(.6); X['poof'] = pk(room(b_(N_(.6), 180, 1500)*np.minimum(1, T/.012)*np.exp(-T*9)*2+np.sin(2*np.pi*(95-60*T)*T)*np.exp(-T*17)*1.1+b_(N_(.6), 2500, 7000)*np.minimum(1, T/.02)*np.exp(-T*20)*.5, .5, .16), .85)
    r_ = np.random.default_rng(88); W = lambda s_: r_.normal(size=int(s_*SR)); bf = lambda x_, a_, b_: filt(x_, 'band', [a_, b_])
    T = t(1.1); sw = np.minimum(1, T/.16); g_ = np.exp(-np.maximum(T-.17, 0)*26); X['katana'] = pk(room(bf(W(1.1), 2600, 9500)*sw**2*g_*(.6+.4*np.sin(2*np.pi*(60+260*T)*T))*1.3 + sum(np.sin(2*np.pi*f_*T+i)*np.exp(-np.maximum(T-.15, 0)*d_)*np.minimum(1, np.maximum(T-.13, 0)*90)*a_ for i, (f_, d_, a_) in enumerate(((2113,5,.30),(3390,6,.26),(5127,8,.20),(7411,11,.13)))), .6, .22), .75)
    T = t(.75); X['slice'] = pk(room(np.tanh(bf(W(.75), 1800, 9000)*np.exp(-((T-.035)/.026)**2)*2.2 + bf(W(.75), 260, 1500)*np.exp(-np.maximum(T-.05, 0)*13)*(T > .045)*2.6 + bf(W(.75), 1500, 5200)*np.exp(-np.maximum(T-.09, 0)*9)*(T > .07)*np.interp(T, np.linspace(0, .75, 95), r_.uniform(0, 1, 95)**3*2)*.9), .2, .1), .95)
    T = t(.5); X['lighter'] = pk(bf(W(.5), 3000, 11000)*(np.exp(-T*70)+.9*np.exp(-np.maximum(T-.11, 0)*60)*(T > .11)) + bf(W(.5), 250, 1200)*np.minimum(1, np.maximum(T-.13, 0)*20)*np.exp(-np.maximum(T-.16, 0)*8)*.6, .5)
    T = t(3.4); y = bf(W(3.4), 2500, 12000)*np.exp(-T*38)*2.6 + 1.6*np.sin(2*np.pi*np.cumsum(52+70*np.exp(-T*9))/SR)*np.minimum(1, T*30)*np.exp(-T*5.5) + bf(W(3.4), 140, 900)*np.minimum(1, T*11)*np.exp(-T*2.6)*3.0
    for _ in range(26): j_ = int((.01+r_.exponential(.13))*SR); n_ = int(r_.uniform(.03, .11)*SR); f_ = r_.uniform(2600, 8200); q_ = np.arange(n_)/SR; e_ = min(len(T), j_+n_); y[j_:e_] += (np.sin(2*np.pi*f_*q_)*np.exp(-q_*r_.uniform(45, 110))*r_.uniform(.2, .8))[:max(0, e_-j_)]
    y += bf(W(3.4), 200, 1500)*np.interp(T, np.linspace(0, 3.4, 62), r_.uniform(.3, 1, 62))*np.minimum(1, T*4)*np.minimum(1, (3.4-T)*.7)*.55
    for _ in range(70): j_ = int(r_.uniform(.25, 3.1)*SR); n_ = int(r_.uniform(.002, .009)*SR); y[j_:j_+n_] += filt(r_.normal(size=n_+300), 'band', [900, 6000])[300:]*np.exp(-np.arange(n_)/(n_*.3))*r_.uniform(.2, .9)
    X['molotov'] = pk(np.tanh(room(y, .7, .2)*1.1), .95)
    T = t(2.6); y = sum(np.tanh(1.6*np.sin(2*np.pi*f_*T+.8*np.sin(2*np.pi*f_*T)*np.exp(-T*3)))*np.minimum(1, np.maximum(T-s_, 0)*28)*np.exp(-np.maximum(T-s_, 0)*1.7)*a_ for f_, s_, a_ in ((73.4,0,.6),(110,0,.5),(146.8,0,.5),(220,.09,.35),(293.7,.18,.32),(370,.27,.28),(440,.36,.24),(587.3,.45,.20))); y = filt(y, 'low', 3400) + 1.0*np.sin(2*np.pi*np.cumsum(46+60*np.exp(-T*14))/SR)*np.exp(-T*4) + bf(W(2.6), 4000, 11000)*np.minimum(1, np.maximum(T-.3, 0)*5)*np.exp(-np.maximum(T-.5, 0)*3)*.12
    X['legend'] = pk(room(y*np.minimum(1, (2.6-T)*2), 1.2, .3), .8)
    # The minigun: motor up, half a second of fire that joins on to the next half, motor down. A ricochet. The tourist's camera.
    r_ = np.random.default_rng(99); W = lambda s_: r_.normal(size=int(s_*SR)); bf = lambda x_, a_, b_: filt(x_, 'band', [a_, b_])
    whine = lambda T_, f_: sum(np.sign(np.sin(2*np.pi*np.cumsum(f_*m_)/SR))*g_ for m_, g_ in ((1,.30),(2.01,.16),(3.98,.10)))
    T = t(.62); f_ = 90+330*np.minimum(1, T/.42)**1.4; X['minispin'] = pk(room(bf(whine(T, f_), 160, 3600)*np.minimum(1, T*9)*np.minimum(1, (.62-T)*9) + bf(W(.62), 700, 5000)*.25*np.minimum(1, T*3)*np.minimum(1, (.62-T)*9), .2, .12), .6)
    T = t(1.3); f_ = 60+360*np.exp(-T*2.4); X['minidown'] = pk(room(bf(whine(T, f_), 120, 3200)*np.exp(-T*2.1) + bf(W(1.3), 500, 4000)*.35*np.exp(-T*3.5) + bf(W(1.3), 1500, 7000)*np.exp(-T*40)*.8, .4, .18), .6)
    T = t(.60); y = np.zeros(len(T))
    for i in range(9): j_ = int((i*.0467+r_.uniform(-.0015, .0015))*SR); d_ = T[:len(T)-j_]; k_ = r_.uniform(.85, 1.1); y[j_:] += k_*(filt(r_.normal(size=len(d_)), 'band', [1400, 9500])*np.exp(-d_*95)*3.2 + filt(r_.normal(size=len(d_)), 'band', [240, 1300])*np.exp(-d_*42)*3.6 + 2.2*np.sin(2*np.pi*np.cumsum(72+120*np.exp(-d_*50))/SR)*np.exp(-d_*30))
    X['mini'] = pk(np.tanh(room(np.tanh(y*1.3) + .22*bf(whine(T, np.full(len(T), 415.)), 200, 3000)*np.minimum(1, (.60-T)*7), .35, .16)*1.1), .95)
    T = t(.55); X['ricochet'] = pk(room(np.sin(2*np.pi*np.cumsum(3400*np.exp(-T*2.6)+260*np.sin(2*np.pi*31*T))/SR)*np.exp(-T*8)*np.minimum(1, T*300) + bf(W(.55), 2500, 10000)*np.exp(-T*70)*1.4, .3, .2), .7)
    T = t(.5); X['camwind'] = pk(sum(bf(W(.5), 1800, 7500)*np.exp(-np.maximum(T-.05*i, 0)*150)*(T > .05*i) for i in range(6)) + .25*np.sin(2*np.pi*np.cumsum(5200+4200*T)/SR)*T*np.minimum(1, (.5-T)*20), .45)
    T = t(.9); X['camera'] = pk(room(bf(W(.9), 1600, 9000)*np.exp(-T*85)*2.4 + bf(W(.9), 260, 1200)*np.exp(-T*46)*2 + bf(W(.9), 2000, 9000)*np.exp(-np.maximum(T-.085, 0)*110)*(T > .085)*1.7 + bf(W(.9), 3500, 12000)*np.exp(-T*9)*.55 + .35*np.sin(2*np.pi*np.cumsum(7200*np.exp(-T*1.1))/SR)*np.exp(-T*6), .35, .2), .85)
    # A bigger choir of the dead: long ones for far away, short rough ones for close by, wet ones, one that drags himself along, last breaths, and a meal.
    r_ = np.random.default_rng(123); W = lambda s_: r_.normal(size=int(s_*SR)); bf = lambda x_, a_, b_: filt(x_, 'band', [a_, b_])
    for i, (s_, f0, f1, ro) in enumerate(((1.9,92,70,.55),(1.5,128,98,.45),(2.2,74,60,.75),(1.3,150,112,.6),(1.7,104,126,.5),(2.0,84,58,.9))): X[f'moan{4+i}'] = groan(s_, f0, f1, 300+i*7, ro, .05*(i%3))
    for i, (s_, f0, f1, ro) in enumerate(((.62,118,86,1.0),(.75,96,140,1.1),(.55,150,104,.95),(.85,82,70,1.2))): g_ = groan(s_, f0, f1, 360+i*5, ro, .22); T = np.arange(len(g_))/SR; X[f'growl{i}'] = pk(np.tanh(g_*2.6)*(.72+.28*np.sign(np.sin(2*np.pi*(27+4*i)*T))), .85)
    for i in range(2):
        s_ = 1.25+.3*i; g_ = groan(s_, 98-14*i, 72, 390+i*9, .7, 0); T = np.arange(len(g_))/SR; b_ = np.zeros(len(g_))
        for _ in range(26): j_ = int(r_.uniform(.05, s_-.15)*SR); d_ = np.arange(int(r_.uniform(.03, .07)*SR))/SR; e_ = min(len(b_), j_+len(d_)); b_[j_:e_] += (np.sin(2*np.pi*np.cumsum(r_.uniform(170, 420)*(1+7*d_))/SR)*np.exp(-d_*55)*r_.uniform(.3, 1))[:e_-j_]
        X[f'gurgle{i}'] = pk(g_*(.45+.55*np.clip(b_*2+.5, 0, 1)) + b_*.55, .8)
    T = t(1.9); br = lambda c_, w_: np.exp(-((T-c_)/w_)**2); X['wheeze'] = pk(room(bf(W(1.9), 500, 2300)*(br(.35,.20)+.8*br(1.25,.26))*(.7+.3*np.sin(2*np.pi*23*T)) + bf(W(1.9), 1500, 4200)*.35*(br(.35,.2)+br(1.25,.26)) + bf(W(1.9), 160, 900)*(br(.78,.10)+br(1.70,.09))*1.2, .3, .15), .7)
    for i, (s_, f0, f1) in enumerate(((.9,132,58),(.7,168,74),(1.1,104,46),(.6,120,66))): g_ = groan(s_, f0, f1, 420+i*3, .8, .12*(i == 1)); X[f'death{i}'] = pk(g_*np.exp(-np.arange(len(g_))/SR*1.6), .85)
    T = t(2.2); y = np.zeros(len(T))
    for c_ in (.08,.40,.78,1.05,1.48,1.80): d_ = np.maximum(T-c_, 0); m_ = T > c_; y += m_*(bf(W(2.2), 300, 1900)*np.exp(-d_*26)*1.6 + bf(W(2.2), 1800, 6500)*np.exp(-((d_-.05)/.03)**2)*.9 + bf(W(2.2), 120, 420)*np.exp(-d_*18)*1.3)
    X['munch'] = pk(room(np.tanh(y*1.4), .25, .12), .85)
    X['wail'] = groan(1.8, 236, 178, 451, .3, .35); X['muffle'] = pk(lp(groan(1.4, 100, 82, 463, .7, 0), 620), .8)
    # A real bicycle bell: a thin steel dome with partials that do not line up, each a pair that beats, struck by a little rattling clapper. Two pushes of the thumb.
    r_ = np.random.default_rng(141); PART = ((1.0,.55,4.2),(1.506,.32,5.2),(2.67,.85,5.0),(2.74,.30,6.0),(4.21,.42,8.5),(5.40,.34,10.),(7.05,.16,15.),(8.9,.08,22.))
    def bell(T_, at, v, f0=1760):
        d = np.maximum(T_-at, 0); on_ = T_ >= at; y = sum(a_*np.exp(-d*k_)*(np.sin(2*np.pi*f0*p_*d+i)+.75*np.sin(2*np.pi*f0*p_*1.0042*d+i*2.1)) for i, (p_, a_, k_) in enumerate(PART)); return on_*v*(y*np.minimum(1, d*2600) + filt(r_.normal(size=len(T_)), 'band', [3500, 14000])*np.exp(-d*650)*1.5)
    T = t(2.0); y = np.zeros(len(T))
    for c_ in (0., .46):
        p_ = c_
        for i in range(9): y += bell(T, p_, (.55+.45*np.sin(np.pi*(i+.6)/9))*r_.uniform(.75, 1.05)); p_ += .0265+.0011*i+r_.uniform(-.0015, .0015)      # the clapper slows down
        d_ = T-c_; y += (d_ > 0)*(d_ < .26)*filt(r_.normal(size=len(T)), 'band', [900, 4200])*.10*np.abs(np.sin(2*np.pi*19*d_))                 # the cogwheel inside
    X['bikebell'] = pk(room(np.tanh(y*.32)*np.minimum(1, (2.0-T)*4), .4, .12), .75); T = t(1.5); X['bellding'] = pk(room(np.tanh(bell(T, 0., 1., 1680)*.5+bell(T, .21, .4, 1680)*.5)*np.minimum(1, (1.5-T)*4), .4, .12), .6)
    X['bigboom'] = blast(901, 3.0, 34, 5.5, 3.4, .75, 80)
    # a record falls: four steps up, a chord that opens, and the crowd of cymbals on top
    T = t(2.6); y = np.zeros(len(T)); saw = lambda f, d: sum(2*(((f*q)*np.maximum(T-d,0)) % 1)-1 for q in (.996,1,1.005))/3
    for d, ks_, L_ in ((0,(50,57,62),.13),(.13,(53,60,65),.13),(.26,(55,62,67),.13),(.39,(50,57,62,66,69,74,78),2.2)):
        for k in ks_: y += (T >= d)*(T < d+L_)*np.minimum(1,np.maximum(T-d,0)*180)*np.exp(-np.maximum(T-d,0)*(1.5 if L_ > 1 else 5))*saw(440*2**((k-69)/12), d)*.30
    q_ = np.random.default_rng(733); d = np.maximum(T-.39, 0); y = filt(y, 'low', 5200)+(T > .39)*(filt(q_.normal(size=len(T)), 'high', 4500)*np.exp(-d*2.6)*.35+np.sin(2*np.pi*(46*d+22*(1-np.exp(-d*20))/3))*np.exp(-d*6)*1.3)
    X['record'] = pk(room(np.tanh(y*1.3)*np.minimum(1, (2.6-T)*3), 1.1, .3), .9)
    # fireworks over the station: a thump far off, and then everything that crackles on the way down
    for v_ in (0, 1):
        q_ = np.random.default_rng(611+v_); T = t(2.2); y = np.sin(2*np.pi*(58*T+20*(1-np.exp(-T*22))/3))*np.exp(-T*9)*1.5+filt(q_.normal(size=len(T)), 'low', 900)*np.exp(-T*11)*1.3
        for c_ in .16+1.5*q_.beta(1.5, 2.6, size=(70, 150)[v_]): i_ = int(c_*SR); w_ = min(260, len(T)-i_); y[i_:i_+w_] += filt(q_.normal(size=260), 'high', 2200)[:w_]*np.exp(-np.arange(w_)/38)*q_.uniform(.15, .75)
        X[f'fwork{v_}'] = pk(room(np.tanh(y*1.2)*np.minimum(1, (2.2-T)*4), .9, .3), .8)
    T = t(2.6); m_ = len(T); q_ = np.random.default_rng(31); gz = q_.normal(size=m_); lfo = np.interp(T, np.linspace(0, 2.6, 60), q_.uniform(.4, 1, 60)); X['metalgate'] = pk(room((filt(gz, 'band', [90, 420])*2.4*lfo + filt(gz, 'band', [700, 2600])*.55*lfo**3 + sum(np.sin(2*np.pi*np.cumsum(f*(1+.05*lfo))/SR)*a for f, a in ((213,.10),(347,.08),(561,.05)))*lfo**2)*np.minimum(1, T*7)*np.minimum(1, (2.6-T)*4), .9, .3), .8)
    T = t(1.1); X['hiss'] = pk(hp(wn(1.1),2400)*(np.exp(-T*5)+.5*np.exp(-((T-.45)/.09)**2))*np.minimum(1,T*60)+.6*np.sin(2*np.pi*70*T)*np.exp(-np.maximum(T-.75,0)*40)*(T>.75), .6)
    # the two on the night shift: a church bell with a crack in it, dropped on gravel; a whip; and a man who thinks this is funny
    q_ = np.random.default_rng(91); T = t(4.6); f_ = 116.; X['dong'] = pk(room(np.tanh((sum(np.sin(2*np.pi*f_*k*T*(1+.0006*i)+i)*np.exp(-T*d)*a for i, (k, d, a) in enumerate(((.5,.55,.9),(1.,.8,1.),(1.19,1.0,.8),(1.5,1.3,.5),(2.02,1.6,.7),(2.51,2.2,.35),(3.02,2.8,.4),(4.17,4.0,.3),(5.43,5.5,.25),(6.8,7.5,.2))))*(1+.10*np.sin(2*np.pi*3.1*T))*.55 + 1.5*np.sin(2*np.pi*52*T*np.exp(-T*3))*np.exp(-T*11) + filt(q_.normal(size=len(T)),'band',[300,5200])*np.exp(-T*32)*1.6 + filt(q_.normal(size=len(T)),'band',[900,6000])*np.exp(-T*7)*.10)*1.1)*np.minimum(1,(4.6-T)*2), 1.2, .35), .95)
    T = t(.75); sw = np.clip(T/.17,0,1)**3*(T < .172); X['whipcrack'] = pk(room(filt(q_.normal(size=len(T)),'band',[700,3800])*sw*.35 + np.where(T >= .172, filt(q_.normal(size=len(T)),'band',[1200,14000])*np.exp(-np.maximum(T-.172,0)*95)*3.4, 0) + np.where(T >= .172, np.sin(2*np.pi*2400*(T-.172)*np.exp(-(T-.172)*30))*np.exp(-np.maximum(T-.172,0)*60)*.8, 0), .7, .28), .92)
    y = np.zeros(int(2.5*SR))
    for i_ in range(9): g_ = groan(.25+.02*(i_%2), 175-7*i_+(22 if i_ == 0 else 0), 118-6*i_, 300+i_, .55, .25)[:int(.42*SR)]; k_ = int((.05+i_*.205+.012*i_*(i_%3))*SR); y[k_:k_+len(g_)] += g_[:len(y)-k_]*(1-.055*i_)
    X['laugh'] = pk(room(np.tanh(y*1.5)*np.minimum(1,(2.5-np.arange(len(y))/SR)*4), .8, .3), .85)
    # the tazer: a snap, then current looking for a way out. The bus stop sign: sheet metal on bone
    q_ = np.random.default_rng(77); T = t(1.15); n_ = q_.normal(size=len(T)); hum = np.sign(np.sin(2*np.pi*100*T))*.5+np.sin(2*np.pi*200*T+3*np.sin(2*np.pi*13*T)); gate = np.interp(T, np.linspace(0,1.15,150), (q_.random(150) > .42)*q_.uniform(.4,1,150)); arc = filt(n_,'band',[1500,9500])*gate; X['zap'] = pk(room(np.tanh((filt(n_,'band',[900,11000])*np.exp(-T*55)*3.4 + arc*np.exp(-T*2.6)*1.5 + filt(hum,'band',[90,3200])*np.exp(-T*3.2)*.55*(.4+.6*gate))*1.5), .35, .16), .92)
    for i_ in range(2): T = t(1.0); k_ = 1+.07*i_; X['clonk%d' % i_] = pk(room(np.tanh(sum(np.sin(2*np.pi*f*k_*T+f)*np.exp(-T*d)*a for f, d, a in ((172,9,1.0),(311,8,.8),(497,10,.7),(743,11,.6),(1180,14,.45),(1905,18,.3),(2870,24,.2)))*1.1 + filt(q_.normal(size=len(T)),'band',[700,6000])*np.exp(-T*60)*2.2)*1.0, .4, .2), .9)
    T = t(1.6); X['pling'] = pk(room(sum(np.sin(2*np.pi*f*T)*np.exp(-T*d)*a for f,d,a in ((1174,3.2,1),(2348,5,.45),(3527,9,.3))), .5, .25), .55); T = t(.9); X['clang'] = pk(room(sum(np.sin(2*np.pi*f*T)*np.exp(-T*d) for f,d in ((437,7),(1093,9),(1687,12),(2911,16),(4120,22)))+bp(wn(.9),2000,8000)*np.exp(-T*70)*2, .5, .3), .8)
    T = t(.45); X['bounce'] = pk(np.sin(2*np.pi*110*T*np.exp(-T*5))*np.exp(-T*13)+bp(wn(.45),150,700)*np.exp(-T*30), .7); T = t(2.4); X['boom'] = blast(902, 2.3, 44, 5.0, 3.0, .55, 46)
    X['roar'] = groan(2.6, 62, 40, 61, 1.0, .5); X['roar2'] = groan(1.3, 74, 52, 63, 1.0, .35); T = t(1.7); X['spray'] = pk(bp(wn(1.7),900,9000)*np.minimum(1,T*30)*np.minimum(1,(1.7-T)*3)*(1+.25*np.sin(2*np.pi*23*T)), .6)
    a = np.zeros(int(1.1*SR)); 
    for p in (.05,.3,.52): q = t(.22); j = int(p*SR); a[j:j+len(q)] += bp(rng.normal(size=len(q)),500,2600)*np.sin(np.pi*q/.22)**2*(1+np.sin(2*np.pi*31*q))
    X['slurp'] = pk(a, .5)
    T = t(.8); X['whistle'] = pk(room(np.sin(2*np.pi*np.cumsum(2300+260*np.sin(2*np.pi*27*T))/SR)*np.minimum(1,T*40)*np.minimum(1,(.8-T)*12), .5, .3), .4); T = t(.5); X['stamp'] = pk(np.sin(2*np.pi*120*T)*np.exp(-T*30)*1.4+bp(wn(.5),300,3000)*np.exp(-T*60), .8)
    T = t(.12); X['click'] = pk(np.sin(2*np.pi*900*T)*np.exp(-T*70), .4); off = 0; parts = []; idx = {}
    for k, v in X.items(): idx[k] = [round(off/SR, 4), round(len(v)/SR, 4)]; parts += [v, np.zeros(int(.12*SR))]; off += len(v)+int(.12*SR)
    a = np.concatenate(parts); save(np.stack([a, a], 1)[:, :1], 'sfx', 96); import json; json.dump(idx, open(f'{OUT}/sfx.json', 'w'))
    s = 8; m = int(s*SR); T = np.arange(m)/SR; r2 = np.stack([bp(rng.normal(size=m), 500, 7500, 1)*.6 + lp(rng.normal(size=m), 400)*.5 for _ in (0,1)], 1)
    for _ in range(500): j = rng.integers(0, m-900); q = np.arange(800)/SR; r2[j:j+800, rng.integers(0,2)] += np.sin(2*np.pi*rng.uniform(1200,4200)*q)*np.exp(-q*260)*rng.uniform(.2,1.4)
    f = int(.5*SR); w = np.linspace(0,1,f)[:, None]; r3 = r2[f:].copy(); r3[-f:] = r3[-f:]*np.sqrt(1-w) + r2[:f]*np.sqrt(w); save(wrap(r3/np.abs(r3).max()*.5), 'rain', 80); print('LOOP', len(r3)/SR); T2 = np.arange(m)/SR; w2 = np.stack([bp(rng.normal(size=m), 180, 900, 1)*(1+.6*np.sin(2*np.pi*T2/8*k+k)) for k in (1,2)], 1); w3 = w2[f:].copy(); w3[-f:] = w3[-f:]*np.sqrt(1-w)+w2[:f]*np.sqrt(w); save(wrap(w3/np.abs(w3).max()*.5), 'wind', 80)
if __name__ == '__main__':
    for w in sys.argv[1:] or ['game','tunnel','bridge','suburb','depot','night','funfair','graveyard','terminus','stand','rampage','ride','menu','over','stings','intro','outro','fx']: globals()[w]()
