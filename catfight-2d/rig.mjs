export function createRig(ctx, image, atlas, roxie) {
  const parts = Object.fromEntries(
    Object.entries(atlas).map(([key, [x, y, w, h]], i) => [
      key,
      [
        (i % 3) * 720,
        Math.floor(i / 3) * 720,
        i >= 9 ? 660 : w,
        i >= 9 ? 310 : h,
        x,
        y,
        w,
        h,
      ],
    ]),
  );
  function draw(name) {
    ctx.drawImage(image, ...parts[name]);
  }
  function local(x, y, angle, fn) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.translate(-x, -y);
    fn();
    ctx.restore();
  }
  function mapPoint(x, y, ox, oy, a) {
    const c = Math.cos(a),
      s = Math.sin(a);
    return [ox + c * (x - ox) - s * (y - oy), oy + s * (x - ox) + c * (y - oy)];
  }
  // Map the joint anchors in a cutout onto the animated bone.
  function bone(name, [ax, ay], [bx, by], [x, y], [u, v], width = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(v - y, u - x));
    ctx.scale(Math.hypot(u - x, v - y) / Math.hypot(ax - bx, ay - by), width);
    ctx.rotate(-Math.atan2(by - ay, bx - ax));
    ctx.translate(-ax, -ay);
    draw(name);
    ctx.restore();
  }
  function arm([x, y], [fx, fy], near) {
    const dx = fx - x,
      dy = fy - y,
      d = Math.hypot(dx, dy);
    const bend = Math.sqrt(Math.max(0, 181 ** 2 - (d * d) / 4));
    const elbow = [x + dx / 2 + (dy / d) * bend, y + dy / 2 - (dx / d) * bend];
    bone("rear", [198, 91], [56, 122], [x, y], elbow, 1.35);
    bone(
      near ? "fist" : "palm",
      [209, near ? 240 : 389],
      [59, near ? 249 : 391],
      elbow,
      [fx, fy],
      1.28,
    );
  }
  return function render(
    t,
    { wind, swing, guard, recoil, charge, droop, fall, win, level },
  ) {
    const breath = Math.sin(t * 3.13),
      weight = Math.sin(t * 2.4);
    const dx =
      weight * 7 +
      wind * 45 -
      swing * (72 + Math.max(0, level) * 0.22) +
      fall * 48 +
      recoil * 28;
    const dy =
      breath * 6 +
      guard * 23 +
      Math.max(0, level) * 0.27 * (guard + swing) +
      wind * 16 +
      charge * 85 +
      droop * 65 +
      fall * 138 -
      swing * 6 +
      recoil * 9;
    const lean =
      0.023 * breath +
      wind * 0.18 -
      swing * 0.139 +
      guard * 0.035 +
      recoil * 0.26 -
      charge * 0.23 -
      droop * 0.38 -
      fall * 0.68;
    const nod =
      0.022 * weight -
      0.12 * wind +
      0.125 * swing -
      0.085 * guard +
      recoil * 0.12 -
      droop * 0.22;
    const follow = swing;
    const flow =
      0.065 * Math.sin(t * 3.13 - 0.8) -
      0.23 * follow +
      0.13 * wind -
      0.23 * recoil;
    ctx.fillStyle = "#120a1b99";
    ctx.beginPath();
    ctx.ellipse(356, 1314, 401, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [side, hx, hy, kx, ky, ax, ay, sign] of roxie
      ? [
          ["back", 455, 700, 495, 909, 609, 1220, 1],
          ["front", 295, 701, 171, 888, 179, 1200, -1],
        ]
      : [
          ["back", 425, 696, 451, 929, 640, 1220, 1],
          ["front", 306, 704, 156, 919, 112, 1193, -1],
        ]) {
      const knee = [
        kx + dx * 0.44 + sign * dy * 0.34 - fall * 51,
        ky + dy * 0.35,
      ];
      bone(side + "Shin", [kx, ky], [ax, ay], knee, [ax, ay]);
      bone(side + "Thigh", [hx, hy], [kx, ky], [hx + dx, hy + dy], knee);
    }
    ctx.save();
    ctx.translate(dx, dy);
    const waist = [332, 598];
    const pivot = (x, y) => mapPoint(x, y, ...waist, lean);
    const rear = pivot(roxie ? 275 : 251, 383);
    const jab = [
      rear[0] -
        132 +
        wind * 48 -
        swing * ((roxie ? 242 : 225) - Math.abs(level) * 0.17) -
        24 * guard +
        guard * 35,
      rear[1] +
        61 -
        wind * 66 -
        swing * (70 - level) -
        guard * (182 - level * 0.86) +
        droop * 95 -
        charge * 48,
    ];
    ctx.save();
    arm(rear, jab, false);
    ctx.restore();
    const neck = roxie ? [316, 298] : [278, 323];
    const hair = () =>
      local(...neck, nod, () =>
        local(roxie ? 350 : 300, 114, flow, () => draw("tail")),
      );
    local(...waist, lean, () => {
      hair();
      draw("torso");
      local(...neck, nod, () => draw("head"));
    });
    local(335, 620, lean * 0.32, () => draw("skirt"));
    const shoulder = pivot(roxie ? 405 : 377, roxie ? 366 : 348);
    const fist = [
      shoulder[0] -
        188 +
        wind * 8 +
        swing * 33 +
        guard * 39 +
        win * 156 +
        recoil * 39,
      shoulder[1] +
        40 -
        wind * 88 -
        swing * 15 -
        guard * (159 - level * 0.86) +
        recoil * 64 +
        droop * 120 -
        charge * 75 -
        win * 290,
    ];
    arm(shoulder, fist, true);
    ctx.restore();
  };
}
