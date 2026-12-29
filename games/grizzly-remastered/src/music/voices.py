"""A hall full of people, made from one small speech engine (eSpeak NG, Norwegian) saying the same thing many times in many voices."""
import ctypes as C, numpy as np, espeakng_loader as E
from scipy.signal import resample
SR = 44100; lib = C.CDLL(E.get_library_path()); RATE = lib.espeak_Initialize(1, 500, str(E.get_data_path()).encode(), 0); _buf = []
CB = C.CFUNCTYPE(C.c_int, C.POINTER(C.c_short), C.c_int, C.c_void_p)
@CB
def _cb(w, n, e):
    if w and n: _buf.append(np.ctypeslib.as_array(w, (n,)).copy())
    return 0
lib.espeak_SetSynthCallback(_cb)
def say(txt, voice='nb', pitch=50, rate=150, rng=60):
    """One person. pitch 0-99."""
    _buf.clear(); lib.espeak_SetVoiceByName(voice.encode()); [lib.espeak_SetParameter(k, int(v), 0) for k, v in ((1,rate),(2,100),(3,pitch),(4,rng))]; t = txt.encode()+b'\0'; lib.espeak_Synth(t, len(t), 0, 1, 0, 1, None, None); lib.espeak_Synchronize(); x = np.concatenate(_buf).astype(float)/32768; i = np.nonzero(np.abs(x) > .01)[0]; x = x[i[0]:i[-1]]; return x
def shout(txt, n=46, secs=1.6, rate=135, spread=.05, seed=1, up=0, stretch=1.0, deep=.6):
    """Many people, not quite together."""
    r = np.random.default_rng(seed); o = np.zeros((int((secs+1)*SR), 2))
    for i in range(n):
        f = r.random() > deep; v = 'nb+'+(r.choice(['f1','f2','f3','f4','f5']) if f else r.choice(['m1','m2','m3','m4','m5','m6','m7','croak'])); x = say(txt, v, np.clip(r.normal(62+up if f else 48+up, 12), 5, 99), rate*r.uniform(.93, 1.07), 40); q = stretch*r.uniform(.90, 1.12); x = resample(x, int(len(x)*SR/RATE*q)); x = np.tanh(x*3.2); a = int(max(0, r.normal(.05, spread))*SR); p = r.uniform(-1, 1); m = min(len(x), len(o)-a); o[a:a+m, 0] += x[:m]*np.cos((p+1)*np.pi/4)*r.uniform(.4, 1); o[a:a+m, 1] += x[:m]*np.sin((p+1)*np.pi/4)*r.uniform(.4, 1)
    return o/np.abs(o).max()
