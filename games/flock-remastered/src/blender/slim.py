"""Smaller textures inside finished character files: normals at 768, occlusion/roughness at 512. python3 slim.py a.glb b.glb"""
import sys, io, json, struct, os
from PIL import Image
for f in sys.argv[1:]:
    b = open(f, 'rb').read(); l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20+l]); B = b[28+l:]; new = {}
    for im in j.get('images', []):
        v = j['bufferViews'][im['bufferView']]; o = v.get('byteOffset', 0); a = Image.open(io.BytesIO(B[o:o+v['byteLength']])).convert('RGB'); n = 768 if im['name'].endswith('_nrm') else 512 if im['name'].endswith('_orm') else 0
        if n and a.width > n: a = a.resize((n, n), Image.LANCZOS)
        if n: q = io.BytesIO(); a.save(q, 'WEBP', quality=76, method=6); new[im['bufferView']] = q.getvalue()
    out = b''
    for i, v in enumerate(j['bufferViews']): d = new.get(i) or B[v.get('byteOffset', 0):v.get('byteOffset', 0)+v['byteLength']]; out += b'\0'*(-len(out) % 4); v['byteOffset'] = len(out); v['byteLength'] = len(d); out += d
    out += b'\0'*(-len(out) % 4); j['buffers'][0]['byteLength'] = len(out); J = json.dumps(j, separators=(',', ':')).encode(); J += b' '*(-len(J) % 4)
    open(f, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28+len(J)+len(out)) + struct.pack('<I4s', len(J), b'JSON') + J + struct.pack('<I4s', len(out), b'BIN\0') + out); print(os.path.basename(f), len(b)//1024, '->', os.path.getsize(f)//1024, 'KB')
