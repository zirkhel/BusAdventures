import * as T from "./three.js";
const V = (...a) => new T.Vector3(...a);
const pi = Math.PI;
function put(parent, obj, x = 0, y = 0, z = 0) {
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}
function group(p, ...a) {
  return put(p, new T.Group(), ...a);
}
const mat = (color, metalness = 0, roughness = 0.63) =>
  new T.MeshStandardMaterial({
    color,
    metalness,
    roughness,
    side: T.DoubleSide,
  });
const skin = mat(0xe5a175),
  lip = mat(0xad3946),
  dark = mat(0x220f1b),
  leather = mat(0x201c29, 0.15, 0.36),
  red = mat(0xb40c25, 0.1, 0.42),
  trim = mat(0x690d1c),
  white = mat(0xfff3e7),
  gold = mat(0xffbb38, 0.6, 0.25),
  hair = mat(0xe6a641, 0.05, 0.48),
  light = mat(0xffd979),
  shade = mat(0xab651e),
  brow = mat(0x50241a);
const ball = new T.SphereGeometry(1, 24, 16);
function mesh(p, g, m, ...a) {
  return put(p, new T.Mesh(g, m), ...a);
}
function oval(p, m, x, y, z, w, h, d) {
  const o = mesh(p, ball, m, x, y, z);
  o.scale.set(w, h, d);
  return o;
}
function box(p, m, x, y, z, w, h, d) {
  return mesh(p, new T.BoxGeometry(w, h, d), m, x, y, z);
}
function line(p, m, r, ...points) {
  const path = new T.CatmullRomCurve3(points.map((a) => V(...a)));
  return mesh(
    p,
    new T.TubeGeometry(path, Math.max(6, points.length * 3), r, 7, false),
    m,
  );
}
// Horizontal contours specified from bottom to top as height, width, depth and center.
function loft(p, m, rows, n = 32, modify = null) {
  const verts = [],
    idx = [];
  rows.forEach(([y, w, d, z = 0, x = 0], i) => {
    for (let k = 0; k < n; k++) {
      const a = (k * 2 * pi) / n,
        pt = V(x + w * Math.sin(a), y, z + d * Math.cos(a));
      if (modify) modify(pt, a, i);
      verts.push(...pt.toArray());
      if (i) {
        const b = i * n + k,
          c = i * n + ((k + 1) % n);
        idx.push(b - n, c - n, b, b, c - n, c);
      }
    }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return mesh(p, geo, m);
}
function lock(p, m, pts, widths, flat = 0.65) {
  const curve = new T.CatmullRomCurve3(pts.map((a) => V(...a)));
  const g = new T.TubeGeometry(curve, 22, 1, 9, false),
    attr = g.attributes.position;
  for (let i = 0; i <= 22; i++) {
    const t = i / 22,
      k = t * (widths.length - 1),
      j = Math.min(widths.length - 2, Math.floor(k)),
      w = T.MathUtils.lerp(widths[j], widths[j + 1], k - j);
    const c = curve.getPointAt(t);
    for (let a = 0; a <= 9; a++) {
      const q = i * 10 + a,
        v = V().fromBufferAttribute(attr, q).sub(c);
      v.multiplyScalar(w);
      v.z *= flat;
      v.add(c);
      attr.setXYZ(q, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return mesh(p, g, m);
}
function portrait(head) {
  loft(
    head,
    skin,
    [
      [-11, 0.2, 0.25, 5],
      [-10.6, 2.4, 2.8, 4.8],
      [-9.6, 4.3, 5, 3.25],
      [-8, 6, 6.5, 2],
      [-6, 7.6, 7.9, 0.8],
      [-3.5, 8.8, 9.2, 0.35],
      [-2, 9.1, 9.65, 0.1],
      [0, 9.15, 9.45],
      [2, 9.45, 10],
      [5, 9.4, 9.85],
      [8, 8.5, 9],
      [11, 5, 6],
      [12, 0, 0],
    ],
    56,
    (v, a) => {
      if (v.z > 0) {
        const x = Math.abs(v.x);
        v.z +=
          Math.exp(-((x - 4) ** 2) / 7) *
          (0.65 * Math.exp(-((v.y + 3) ** 2) / 5) -
            0.39 * Math.exp(-(v.y ** 2) / 2));
      }
    },
  );
  loft(head, skin, [
    [-5, 0, 0, 9],
    [-4.45, 1.48, 0.9, 9.4],
    [-3.9, 1.28, 1.46, 10],
    [-3.35, 0.98, 1.16, 9.95],
    [-1, 1.34, 0.78, 9.36],
    [1.9, 1, 0.32, 9.54],
    [3.8, 0.3, 0.1, 9.32],
  ]);
  for (const s of [-1, 1]) {
    oval(head, brow, s * 0.83, -4.46, 10.06, 0.32, 0.12, 0.25);
    const eye = group(head, s * 4.05, -0.57, 8.47);
    eye.rotation.y = s * 0.39;
    eye.rotation.z = s * 0.23;
    oval(eye, white, 0, 0, 0, 2.76, 1.22, 0.65);
    oval(eye, dark, -s * 0.32, 0.03, 0.56, 1.04, 1.2, 0.24);
    oval(eye, mat(0x487d90), -s * 0.32, -0.04, 0.63, 0.91, 1.03, 0.24);
    oval(eye, dark, -s * 0.32, 0.13, 0.81, 0.55, 0.78, 0.15);
    oval(eye, white, -s * 0.32 - 0.29, 0.49, 0.96, 0.23, 0.23, 0.08);
    lock(
      eye,
      dark,
      [
        [-s * 2.65, 0.1, 0.06],
        [-s * 1.1, 1, 0.47],
        [s * 1.15, 1.12, 0.46],
        [s * 2.56, 0.48, 0.2],
        [s * 3.45, 1.16, 0.04],
      ],
      [0.08, 0.24, 0.39, 0.33, 0.01],
    );
    line(
      eye,
      brow,
      0.1,
      [-s * 1.7, -0.86, 0.15],
      [s * 0.56, -1.17, 0.18],
      [s * 2.5, -0.48, 0.16],
    );
    lock(
      eye,
      brow,
      [
        [-s * 2.97, 1.9, 0.06],
        [-s * 0.9, 2.51, 0.64],
        [s * 1.54, 2.98, 0.34],
        [s * 3.22, 2.44, -0.1],
      ],
      [0.24, 0.54, 0.4, 0.01],
    );
    oval(head, skin, s * 9, -2, 0, 1.7, 3.16, 1.74);
    oval(head, mat(0xc67658), s * 10.23, -2, 0.43, 0.57, 1.9, 1);
    const hoop = mesh(
      head,
      new T.TorusGeometry(1.93, 0.31, 8, 32),
      gold,
      s * 9.7,
      -6.8,
      0.25,
    );
    hoop.rotation.y = s * 0.95;
    hoop.scale.y = 1.36;
    oval(head, gold, s * 9.72, -4.41, 0.57, 0.57, 0.65, 0.55);
  }
  lock(
    head,
    lip,
    [
      [-2.7, -6.18, 8.18],
      [-1, -6.11, 8.92],
      [0, -6.21, 9],
      [1, -6.11, 8.92],
      [2.7, -6, 8.2],
    ],
    [0.01, 0.36, 0.26, 0.35, 0.01],
  );
  oval(head, mat(0xe57468), 0, -6.72, 8.65, 1.94, 0.48, 0.54);
  line(
    head,
    dark,
    0.105,
    [-2.44, -6.24, 8.3],
    [0, -6.46, 9.2],
    [2.56, -6.12, 8.35],
  );
  oval(head, hair, 0, 5, -2.25, 10.65, 8.7, 11.4);
  oval(head, shade, 0, 1, -6.6, 9.95, 10.75, 7.6);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 9; j++) {
      const t = j / 8;
      lock(
        head,
        [hair, light, hair, shade][j % 4],
        [
          [s * (2 + t * 7), 4 - 7 * t, 9.2 - 5 * t],
          [s * (4 + t * 6), 10 - 6 * t, 6 - 7 * t],
          [s * (3 + t * 6), 13 - 6 * t, -3 - 5 * t],
          [s * 2, 10, -11],
        ],
        [1.15, 2.25, 2.1, 0.42],
      );
    }
    lock(
      head,
      hair,
      [
        [s * 6, 7, 6],
        [s * 8.6, 2, 5.8],
        [s * 8, -5, 5],
        [s * 7, -10, 4.1],
        [s * 8, -13, 3],
      ],
      [1.8, 1.14, 0.87, 0.49, 0.02],
    );
  }
  for (let j = 0; j < 6; j++) {
    const t = j / 5;
    lock(
      head,
      j % 2 ? hair : light,
      [
        [5 - 3 * t, 9 + 2 * t, 6],
        [1 - 4 * t, 6 + 3 * t, 9.8],
        [-6 - t, 4 + 2 * t, 8.92],
        [-9 - t, 2, 6.5],
        [-9 + t, -2 - t * 2, 6.9],
      ],
      [1.6, 1.93, 1.42, 0.91, 0.03],
    );
  }
  lock(
    head,
    hair,
    [
      [1, 9, 7],
      [5, 5, 9.3],
      [8, 2, 7],
      [9, -2.4, 6],
    ],
    [2, 1.85, 1.13, 0.02],
  );
  const tail = group(head, 0, 10, -10);
  oval(tail, leather, 0, 0.5, 0, 4.68, 4.88, 4);
  for (let i = 0; i < 21; i++) {
    const t = i / 20,
      a = t * pi * 2,
      x = 6 * Math.sin(a),
      r = Math.cos(a),
      len = 34 + 12 * Math.cos(i * 4);
    lock(
      tail,
      [hair, light, hair, shade, hair][i % 5],
      [
        [x * 0.36, 1, -2],
        [x, 6 + r * 3, -9],
        [x * 1.4, 2 + 6 * r, -19],
        [x * 1.7, -12 + 6 * r, -25 - r * 4],
        [x * 1.8, -len * 0.87, -31 - r * 8],
        [x * 2, -len, -40 - r * 10],
        [x, -len + 4 * Math.sin(i), -46 - r * 9],
      ],
      [2.1, 3.75, 4.4, 3.5, 2.8, 1.1, 0.02],
      1,
    );
  }
  return tail;
}
function fishnet() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const c = canvas.getContext("2d");
  c.fillStyle = "#bd805f";
  c.fillRect(0, 0, 128, 128);
  c.strokeStyle = "#251523";
  c.lineWidth = 10;
  c.beginPath();
  for (const s of [-1, 1])
    for (let i = -1; i <= 2; i++) {
      c.moveTo(128 * i, 0);
      c.lineTo(128 * (i + s), 128);
    }
  c.stroke();
  const map = new T.CanvasTexture(canvas);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshStandardMaterial({ map });
}
const nets = fishnet();
function stocking(p, rows) {
  const o = loft(p, nets, rows, 36),
    uv = [];
  rows.forEach(([y]) => {
    for (let k = 0; k < 36; k++) uv.push(k / 3, y / 6);
  });
  o.geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
}
function leg(s) {
  const thigh = new T.Group(),
    shin = new T.Group();
  // Segments run from the joint down the local Y axis.
  loft(thigh, skin, [
    [-43, 5, 5],
    [-29, 6.8, 7.6],
    [-18, 8.55, 9.3],
    [-8, 9.3, 10],
    [0, 8, 8],
  ]);
  stocking(thigh, [
    [-44.5, 5.6, 5.95],
    [-39, 5.65, 6],
    [-33, 6.4, 7.2],
    [-24, 8.1, 8.9],
    [-19, 8.7, 9.5],
  ]);
  loft(thigh, red, [
    [-22, 8.8, 9.65],
    [-18, 8.96, 9.86],
  ]);
  box(thigh, trim, s * 4, -14, 8.82, 1.74, 12, 1.1);
  box(thigh, gold, s * 4, -19, 9.57, 1.93, 2, 0.63);
  oval(shin, mat(0x99654e), 0, 0, 0, 5.35, 5.65, 5.7);
  stocking(shin, [
    [-16, 5, 5, -0.8],
    [-12, 5.97, 6.56, -0.8],
    [-7, 5.4, 5.86],
    [0, 5.62, 5.99],
    [2, 5.45, 5.73],
  ]);
  loft(shin, leather, [
    [-43, 4.49, 4.9],
    [-38, 4.4, 4.65],
    [-33, 4.14, 4.6],
    [-25, 5.3, 5.65, -0.52],
    [-17, 6.6, 7, -1],
    [-12, 6.88, 7.33, -0.8],
  ]);
  loft(shin, red, [
    [-14, 6.96, 7.52, -0.8],
    [-12, 7, 7.53, -0.8],
    [-11.9, 5.45, 6, -0.8],
  ]);
  for (let i = 0; i < 9; i++) {
    const y = -14 - i * 3,
      z = 6.4 - 0.077 * i * 3;
    for (const a of [-1, 1]) {
      oval(shin, gold, 2 * a, y, z, 0.56, 0.56, 0.51);
      line(
        shin,
        red,
        0.32,
        [2 * a, y, z + 0.35],
        [0, y - 1.5, z + 0.85],
        [-2 * a, y - 3, z + 0.1],
      );
    }
  }
  return { thigh, shin };
}
function boot(p) {
  oval(p, leather, 0, 10, 1, 4.83, 6, 5.41);
  oval(p, leather, 0, 6, 6, 5, 4.54, 9.23).rotation.x = 0.43;
  oval(p, leather, 0, 3.45, 11.6, 5.24, 3.1, 6.8);
  oval(p, dark, 0, 1.25, 10, 5.43, 1.29, 8.8);
  oval(p, red, 0, 1.92, 10, 5.45, 0.72, 8.78);
  box(p, leather, 0, 4, -2.66, 6.4, 8, 4.5);
}
function arm(s) {
  const upper = new T.Group(),
    lower = new T.Group();
  oval(upper, skin, 0, 0, 0, 5.93, 6.14, 6.14);
  loft(upper, skin, [
    [-29, 3.75, 3.86],
    [-23, 4.17, 4.44],
    [-15, 4.85, 5.1],
    [-7, 5.1, 5.62],
    [-1, 5.89, 6],
  ]);
  oval(lower, skin, 0, 0, 0, 3.87, 4, 4);
  loft(lower, skin, [
    [-25, 2.9, 2.74],
    [-21, 3, 3.01],
    [-14, 3.9, 3.9],
    [-7, 4.32, 4.4],
    [0, 3.71, 3.84],
  ]);
  for (const y of [-24, -21]) {
    loft(lower, leather, [
      [y - 1.1, 3.61, 3.73],
      [y + 1.1, 3.66, 3.81],
    ]);
    for (let j = 0; j < 7; j++)
      oval(
        lower,
        gold,
        3.59 * Math.sin(j * 0.897),
        y,
        3.68 * Math.cos(j * 0.897),
        0.42,
        0.42,
        0.42,
      );
  }
  const fist = group(lower, 0, -28.45, 0);
  oval(fist, skin, 0, 0, 0, 3.66, 4.85, 3.86);
  for (let i = 0; i < 4; i++)
    oval(
      fist,
      skin,
      -s * 1.2,
      -2.05,
      (i - 1.5) * 1.97,
      2.92,
      2.96 - i * 0.21,
      1.16,
    );
  oval(fist, skin, -s * 3, 0.52, 1, 1.86, 3.33, 1.68).rotation.x = 0.88;
  return { upper, lower };
}
function torso(p) {
  loft(p, skin, [
    [-4, 13, 8],
    [3, 13.5, 9],
    [8, 12.3, 9],
    [15, 11.77, 8.2],
    [21, 12.4, 8.88],
    [28, 14.4, 9.73],
    [36, 16, 10.86],
    [43, 17, 9],
    [46, 15, 7.6],
    [49, 6, 5],
  ]);
  loft(p, skin, [
    [46, 6.2, 5.88],
    [52, 4.62, 4.8],
    [60, 5.48, 5.9],
  ]);
  loft(p, leather, [
    [51, 5, 5.13],
    [53.23, 5, 5.34],
  ]);
  oval(p, gold, 0, 51.3, 5.45, 1, 0.94, 0.42);
  const shirt = loft(
    p,
    white,
    [
      [22.4, 13.4, 10.3],
      [26, 14.7, 10.36],
      [30, 16.55, 12.3, 1.2],
      [34, 17.23, 14.3, 2.26],
      [38, 17.28, 14.15, 2],
      [41, 17, 12.43, 1.34],
      [45, 16, 9.3],
    ],
    52,
    (v, a, i) => {
      if (!i) v.y += 1.65 * Math.sin(a * 9) + 0.91 * Math.sin(a * 15);
      if (i === 6) v.y -= 7.4 * Math.pow(Math.max(0, Math.cos(a)), 3);
      if (i >= 2 && v.z > 5) v.z += Math.sin(Math.abs(a) * 2.45) * 1.65;
    },
  );
  for (const s of [-1, 1]) {
    line(
      p,
      white,
      1.88,
      [s * 10, 39, 12.5],
      [s * 12, 45, 7.54],
      [s * 14, 47.24, 0],
      [s * 13, 44, -7],
      [s * 11, 39, -9.1],
    );
    line(
      p,
      gold,
      0.32,
      [s * 5, 51, 2],
      [s * 6.5, 47, 7],
      [s * 4, 44, 9.91],
      [0, 41, 11],
    );
  }
  oval(p, gold, 0, 41, 11.2, 1, 1.52, 0.6);

  // Project the print onto the shirt contours.
  const decal = document.createElement("canvas");
  decal.width = 512;
  decal.height = 256;
  const ink = decal.getContext("2d");
  ink.fillStyle = "#fff3e7";
  ink.fillRect(0, 0, 512, 256);
  ink.font = "italic 1000 89px Arial";
  ink.textAlign = "center";
  ink.fillStyle = "#b30925";
  ink.translate(256, 149);
  ink.rotate(-0.13);
  ink.fillText("RIOT", 0, 0);
  const map = new T.CanvasTexture(decal);
  map.colorSpace = T.SRGBColorSpace;
  const pos = shirt.geometry.attributes.position,
    uv = [];
  for (let i = 0; i < pos.count; i++) {
    uv.push(
      pos.getZ(i) > 7 ? 0.5 + pos.getX(i) / 46 : 0,
      0.5 + (pos.getY(i) - 33) / 24,
    );
  }
  shirt.geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  shirt.material = new T.MeshStandardMaterial({ map, side: T.DoubleSide });
}
function skirt(p) {
  loft(
    p,
    red,
    [
      [-16, 26, 24, 0],
      [-6, 23, 19, 0],
      [1, 19.7, 14.5, 0.5],
      [6, 17.8, 14, 1],
      [9, 16.1, 13.8, 1],
    ],
    64,
    (v, a, i) => {
      if (i === 0)
        v.y +=
          1.4 * Math.sin(5 * a) +
          3 * Math.pow(Math.max(0, Math.sin(a - 0.34)), 22);
      v.z += Math.sin(a * 11) * (0.45 - i * 0.085);
    },
  );
  loft(p, leather, [
    [3.7, 19.38, 15.04, 0.6],
    [9.1, 16.9, 14.4, 1],[9.2, 11, 9, 1],
  ]);
  for (const s of [-1, 1]) {
    box(p, gold, s * 3.63, 6.44, 15.8, 0.9, 5.6, 1.45);
    box(p, gold, 0, 6.44 + s * 2.58, 15.8, 7.5, 0.9, 1.5);
  }
}
const down = V(0, -1, 0);
function segment(obj, a, b, len) {
  const d = b.clone().sub(a);
  obj.position.copy(a);
  obj.scale.y = d.length() / len;
  obj.quaternion.setFromUnitVectors(down, d.normalize());
}
// Two-bone solution with a knee or elbow pole.
function bend(a, b, pole, l, r) {
  const axis = b.clone().sub(a),
    len = Math.min(l + r - 0.01, axis.length());
  axis.normalize();
  const along = (l * l - r * r + len * len) / (2 * len);
  pole.addScaledVector(axis, -pole.dot(axis)).normalize();
  return a
    .clone()
    .addScaledVector(axis, along)
    .addScaledVector(pole, Math.sqrt(Math.max(0, l * l - along * along)));
}
export function build(scene) {
  const root = group(scene),
    hips = group(root),
    body = group(root),
    head = group(body, 0, 64, 1.5);
  const tail = portrait(head);
  torso(body);
  skirt(hips);
  const sides = [-1, 1].map((s) => {
    const { thigh, shin } = leg(s),
      { upper, lower } = arm(s);
    root.add(thigh, shin, upper, lower);
    const foot = group(root, 12 * s, 0, -31 * s);
    foot.rotation.y = s * 0.44;
    boot(foot);
    return { s, thigh, shin, upper, lower, foot };
  });
  batch(root);
  return function pose(t, wind, hit, guard, sway, close) {
    const breath = Math.sin(t * 3.3),
      step = hit * 8 - wind * 4;
    hips.position.set(
      -1 - 3 * hit,
      87 + breath * 1.25 - wind * 3 - guard * 4,
      step,
    );
    hips.rotation.y = -0.06 + 0.13 * hit - 0.09 * wind;
    body.position.copy(hips.position);
    body.rotation.order = "YXZ";
    body.rotation.set(
      0.11 + 0.19 * hit - 0.08 * wind + 0.09 * guard,
      -0.32 + 0.83 * hit - 0.36 * wind,
      0.04 - 0.09 * hit,
    );
    head.rotation.order = "YXZ";
    head.rotation.set(
      0.025 - body.rotation.x * 0.64,
      -body.rotation.y + 0.09,
      0.025 * Math.sin(t * 2.1),
    );
    tail.rotation.x = 0.1 * Math.sin(t * 3.3 - 0.6) + sway * 0.27;
    tail.rotation.y = 0.12 * Math.cos(t * 2.4) + 0.2 * wind;
    body.updateMatrix();
    hips.updateMatrix();
    for (const { s, thigh, shin, upper, lower, foot } of sides) {
      const a = V(8 * s, -1, 0).applyMatrix4(hips.matrix),
        b = foot.position.clone().add(V(0, 12, 0));
      const knee = bend(a, b, V(1.2 * s, 0, 1), 43, 42);
      segment(thigh, a, knee, 43);
      segment(shin, knee, b, 42);
      const shoulder = V(17 * s, 42, 0).applyMatrix4(body.matrix);
      const target = V(
        13 * s,
        hips.position.y + 46 + 5 * s + guard * 11,
        hips.position.z + 28 - 8 * s,
      );
      if (s === -1) {
        target.lerp(V(-26, 130, -9), wind);
        target.lerp(shoulder.clone().add(V(8, 7, 52)), hit);
      }
      target.lerp(V(s * 20, 118, 10), close);
      const elbow = bend(
        shoulder,
        target,
        V(s * (0.48 + hit * 0.33), -1, -0.42),
        29,
        25,
      );
      segment(upper, shoulder, elbow, 29);
      segment(lower, elbow, target, 25);
    }
  };
}
// Bake the rigid pieces of each joint into one draw call per material.
// The articulated bones, head and ponytail still move independently.
function batch(parent) {
  const groups = new Map();
  for (const node of [...parent.children]) {
    if (!node.isMesh) {
      batch(node);
      continue;
    }
    if (!groups.has(node.material)) groups.set(node.material, []);
    groups.get(node.material).push(node);
  }
  for (const [material, children] of groups) {
    if (children.length < 2) continue;
    const positions = [],
      normals = [],
      indices = [];
    for (const child of children) {
      child.updateMatrix();
      const part = child.geometry.clone().applyMatrix4(child.matrix);
      const base = positions.length / 3;
      for (const n of part.attributes.position.array) positions.push(n);
      for (const n of part.attributes.normal.array) normals.push(n);
      for (const n of part.index.array) indices.push(n + base);
      parent.remove(child);
    }
    const merged = new T.BufferGeometry();
    merged.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    merged.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    merged.setIndex(indices);
    mesh(parent, merged, material);
  }
}

