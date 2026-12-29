"""MakeHuman's base head, and how to bend it. Shapes are named as in MakeHuman; * stands for l and r, # for left and right."""
import numpy as np, os
_Z = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'base_head.npz')); v0 = _Z['v'].astype(float); F = {k[2:]:_Z[k] for k in _Z.files if k[:2] == 'f:'}; SHAPES = [k[2:] for k in _Z.files if k[:2] == 'i:']
def apply(v, W):
    """How far every point moves for these shapes, {name: how much}."""
    o = np.zeros_like(v)
    for n, w in W.items():
        if abs(w) < 1e-5: continue
        for m in ([n.replace('*','l'), n.replace('*','r')] if '*' in n else [n.replace('#','left'), n.replace('#','right')] if '#' in n else [n]):
            if 'i:'+m in _Z.files: o[_Z['i:'+m]] += w*_Z['d:'+m]/2000.
            elif not m.startswith('macrodetails'): raise KeyError(m)
    return o
def macro(old=.5, muscle=.5, weight=.7, sex='male', kin='caucasian'):
    W = {}; ms = {'minmuscle':max(0,1-2*muscle), 'averagemuscle':1-abs(2*muscle-1), 'maxmuscle':max(0,2*muscle-1)}; ws = {'minweight':max(0,1-2*weight), 'averageweight':1-abs(2*weight-1), 'maxweight':max(0,2*weight-1)}
    for a, b in (('old',old),('young',1-old)):
        W[f'macrodetails/{kin}-{sex}-{a}'] = b
        for m, x in ms.items():
            for w, y in ws.items(): W[f'macrodetails/universal-{sex}-{a}-{m}-{w}'] = b*x*y
    return W
