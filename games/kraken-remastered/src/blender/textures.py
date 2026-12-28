"""Tiling textures: the Kraken's hide for the arms, and the sand. KRAKEN_WORK=<scratch> python3 textures.py"""
import os, numpy as np
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets'); N = 512; H = lambda s: np.array([int(s[i:i+2],16) for i in (1,3,5)])/255.
def per(f, seed=0, o=4, ax=1, ay=1):
    r = np.random.default_rng(seed); z = np.zeros((N,N)); a = 1.
    for k in range(o):
        nx, ny = max(int(f*2**k*ax),1), max(int(f*2**k*ay),1); g = r.random((ny,nx)); y = np.arange(N)/N*ny; x = np.arange(N)/N*nx; i, j = y.astype(int), x.astype(int); t = y-i; u = x-j; t = (t*t*(3-2*t))[:,None]; u = (u*u*(3-2*u))[None]; I, J = (i+1)%ny, (j+1)%nx
        z += a*((g[np.ix_(i,j)]*(1-u)+g[np.ix_(i,J)]*u)*(1-t)+(g[np.ix_(I,j)]*(1-u)+g[np.ix_(I,J)]*u)*t-.5); a *= .5
    return z
sst = lambda x, a, b: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); L = lambda a, b, t: a+(b-a)*np.clip(t,0,1)[...,None]; C = lambda s: np.broadcast_to(H(s),(N,N,3)).copy()
def nrm(h, s): dx = (np.roll(h,-1,1)-np.roll(h,1,1))*s; dy = (np.roll(h,-1,0)-np.roll(h,1,0))*s; n = np.stack([-dx,dy,np.ones_like(h)],-1); return n/np.linalg.norm(n,axis=-1,keepdims=True)*.5+.5
def save(a, n, q): Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(f'{OUT}/{n}.webp', quality=q)
big = per(3,81,4); mid = per(6,83,4); wart = sst(per(18,75,2),.24,.42); vein = 1-np.abs(per(4,85,3))*2; f = per(60,87,2)
c = L(C('#6a2428'), C('#2c1322'), sst(big,-.15,.35)); c = L(c, C('#a04a34'), sst(mid,.10,.36)*.7); c = L(c, C('#d0946a'), wart*.6); c = L(c, C('#1c0d1a'), sst(vein,.92,.99)*.7)*(1+.25*f)[...,None]
save(c,'hide',84); save(nrm(big*.8+mid*.9+wart*1.5+f*.12+per(14,88,3)*.8, 2.4),'hide_n',84)
rip = np.sin((np.mgrid[0:N,0:N][0]/N*9+per(3,91,3)*1.6)*2*np.pi)*.5+.5; g = per(120,92,2); p = per(4,93,5)
c = L(L(C('#8f8a66'), C('#6d6c52'), .5+p), C('#4c5244'), sst(per(5,94,4),.05,.4)*.6)*(.86+.18*rip+.22*g)[...,None]; save(c,'sand',82); save(nrm(rip*1.6+g*.35+p*.8, 1.8),'sand_n',82)
print({n: os.path.getsize(f'{OUT}/{n}')//1024 for n in os.listdir(OUT)})
