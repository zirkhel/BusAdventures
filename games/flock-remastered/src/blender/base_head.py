"""Makes base_head.npz out of MakeHuman's files: the head only, with every shape that touches it. MakeHuman's base mesh and targets are CC0 (makehumancommunity.org/about/license).
python3 base_head.py <mpfb2>/src/mpfb/data"""
import sys, os, gzip, glob, numpy as np
D = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); v = []; F = {}; g = ''
for l in open(D+'/3dobjs/base.obj'):
    p = l.split()
    if not p: continue
    if p[0] == 'v': v.append([float(a) for a in p[1:4]])
    elif p[0] == 'g': g = p[1]
    elif p[0] == 'f': F.setdefault(g, []).append([int(a.split('/')[0])-1 for a in p[1:]])
v = np.array(v); use = {k:F[k] for k in ('body','helper-upper-teeth','helper-lower-teeth','helper-tongue','helper-l-eye','helper-r-eye','joint-l-eye','joint-r-eye')}
use['body'] = [f for f in use['body'] if min(v[a][1] for a in f) > 5.35 and max(abs(v[a][0]) for a in f) < 1.9]
ids = np.unique([a for f in use.values() for q in f for a in q]); re_ = np.full(len(v), -1); re_[ids] = np.arange(len(ids)); out = {'v':v[ids].astype(np.float32)}
for k, f in use.items(): out['f:'+k] = re_[np.array(f)].astype(np.int32)
n = 0
for t in sorted(glob.glob(D+'/targets/*/*.target.gz')+glob.glob(D+'/targets/expression/units/caucasian/*.target.gz')):
    r = os.path.relpath(t, D+'/targets')[:-10]
    if r.split('/')[0] not in ('head','cheek','chin','nose','eyes','mouth','forehead','neck','ears','eyebrows','expression','macrodetails','asym') or 'baby' in r or 'child' in r: continue
    i, d = [], []
    for l in gzip.open(t, 'rt'):
        p = l.split()
        if len(p) == 4 and p[0][0] != '#' and re_[int(p[0])] >= 0: i.append(re_[int(p[0])]); d.append([float(a) for a in p[1:]])
    if i: out['i:'+r] = np.array(i, np.uint16); out['d:'+r] = np.round(np.array(d)*2000).astype(np.int16); n += 1
np.savez_compressed(HERE+'/base_head.npz', **out); print(len(ids), 'points', n, 'shapes', os.path.getsize(HERE+'/base_head.npz')//1024, 'KB')
