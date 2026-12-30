"""Smaller textures inside finished character files: normals at 768, occlusion/roughness at 512. python3 slim.py a.glb b.glb
Files from heads.py and driver.py are bigger to begin with and must go through here before pack.cjs: unpacked, everybody together should stay near 220 MB, or phones drop the music (WIDE says how wide each picture may be)."""
import sys, io, json, struct, os
from PIL import Image
WIDE = {'f_lheads':dict(col=1152,nrm=768,orm=384,emi=384), 'body':dict(col=896,nrm=640,orm=448,emi=256), 'head':dict(col=832,nrm=640,orm=384), 'beard':dict(col=576,nrm=384,orm=128), 'cap':dict(col=384,nrm=256,orm=128), 'eyes':dict(col=256,nrm=64,orm=64), 'mouth':dict(col=128,nrm=64,orm=64), 'brows':dict(col=192,nrm=128,orm=64)}
def wide(name):
    p, k = name.rsplit('_',1) if '_' in name else (name,'')
    if p.startswith('h_'): return dict(col=896,nrm=640,orm=448,emi=256).get(k)
    return WIDE.get(p,{}).get(k)
for f in sys.argv[1:]:
    b = open(f, 'rb').read(); l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20+l]); B = b[28+l:]; new = {}
    for im in j.get('images', []):
        v = j['bufferViews'][im['bufferView']]; o = v.get('byteOffset', 0); a = Image.open(io.BytesIO(B[o:o+v['byteLength']])); a = a if a.mode == 'RGBA' else a.convert('RGB'); w = wide(im['name'])
        if w:
            if a.width > w: q = io.BytesIO(); a.resize((w, round(a.height*w/a.width)), Image.LANCZOS).save(q, 'WEBP', quality=82 if im['name'].endswith('_col') else 78, method=6); new[im['bufferView']] = q.getvalue()
            continue
        a = a.convert('RGB'); n = 768 if im['name'].endswith('_nrm') else 512 if im['name'].endswith('_orm') else 0
        if n and a.width > n: a = a.resize((n, n), Image.LANCZOS)
        if n: q = io.BytesIO(); a.save(q, 'WEBP', quality=76, method=6); new[im['bufferView']] = q.getvalue()
    out = b''
    for i, v in enumerate(j['bufferViews']): d = new.get(i) or B[v.get('byteOffset', 0):v.get('byteOffset', 0)+v['byteLength']]; out += b'\0'*(-len(out) % 4); v['byteOffset'] = len(out); v['byteLength'] = len(d); out += d
    out += b'\0'*(-len(out) % 4); j['buffers'][0]['byteLength'] = len(out); J = json.dumps(j, separators=(',', ':')).encode(); J += b' '*(-len(J) % 4)
    open(f, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28+len(J)+len(out)) + struct.pack('<I4s', len(J), b'JSON') + J + struct.pack('<I4s', len(out), b'BIN\0') + out); print(os.path.basename(f), len(b)//1024, '->', os.path.getsize(f)//1024, 'KB')
