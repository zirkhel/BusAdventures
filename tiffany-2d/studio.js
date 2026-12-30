import { atlas } from "./atlas.js";
const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
const $ = (id) => document.getElementById(id);
const image = new Image();
image.src = "./rig.webp";
try {
  await image.decode();
} catch (e) {
  $("tip").textContent = "Could not load Tiffany. Reload to retry.";
  throw e;
}
$("tip").textContent = "Hold punch to repeat · Tap or hold block";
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
const ease = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const pulse = (v, a, b, c, d) => ease(a, b, v) * (1 - ease(c, d, v));
function render(t, clock, guard, hitClock) {
  const swing = pulse(clock, 0.48, 0.72, 0.79, 1.22);
  const wind = pulse(clock, 0, 0.43, 0.45, 0.68);
  const recoil = pulse(hitClock, 0, 0.115, 0.15, 0.72);
  const breath = Math.sin(t * 3.13),
    weight = Math.sin(t * 2.4);
  const dx = weight * 7 + wind * 25 - swing * 41 + recoil * 28;
  const dy = breath * 6 + guard * 23 + wind * 16 - swing * 6 + recoil * 9;
  const lean =
    0.023 * breath +
    wind * 0.125 -
    swing * 0.139 +
    guard * 0.035 +
    recoil * 0.26;
  const nod =
    0.022 * weight -
    0.12 * wind +
    0.125 * swing -
    0.085 * guard +
    recoil * 0.12;
  const follow = pulse(clock, 0.61, 0.81, 0.9, 1.3);
  const flow =
    0.065 * Math.sin(t * 3.13 - 0.8) -
    0.23 * follow +
    0.13 * wind -
    0.23 * pulse(hitClock, 0.1, 0.26, 0.3, 0.8);
  const w = canvas.width,
    h = canvas.height,
    k = Math.min(w / 1090, h / 1460);
  ctx.setTransform(k, 0, 0, k, w / 2 - 193 * k, h * 0.923 - 1338 * k);
  ctx.clearRect(-w / k, -h / k, (3 * w) / k, (3 * h) / k);
  ctx.fillStyle = "#120a1b99";
  ctx.beginPath();
  ctx.ellipse(356, 1314, 401, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const [side, hx, hy, kx, ky, ax, ay, sign] of [
    ["back", 425, 696, 451, 929, 640, 1220, 1],
    ["front", 306, 704, 156, 919, 112, 1193, -1],
  ]) {
    const knee = [kx + dx * 0.44 + sign * dy * 0.68, ky + dy * 0.35];
    bone(side + "Shin", [kx, ky], [ax, ay], knee, [ax, ay]);
    bone(side + "Thigh", [hx, hy], [kx, ky], [hx + dx, hy + dy], knee);
  }
  ctx.save();
  ctx.translate(dx, dy);
  const waist = [332, 598];
  const pivot = (x, y) => mapPoint(x, y, ...waist, lean);
  const rear = pivot(251, 383);
  const jab = [
    rear[0] - 132 + wind * 32 - swing * 225 + guard * 35,
    rear[1] + 61 - wind * 47 - swing * 70 - guard * 182,
  ];
  ctx.save();
  arm(rear, jab, false);
  ctx.restore();
  const neck = [278, 323];
  const hair = () =>
    local(...neck, nod, () => local(300, 132, flow, () => draw("tail")));
  local(...waist, lean, () => {
    hair();
    draw("torso");
    local(...neck, nod, () => draw("head"));
  });
  local(335, 620, lean * 0.21, () => draw("skirt"));
  const shoulder = pivot(377, 348);
  const fist = [
    shoulder[0] - 188 + wind * 19 + swing * 33 + guard * 39 + recoil * 39,
    shoulder[1] + 40 - wind * 34 - swing * 15 - guard * 159 + recoil * 64,
  ];
  arm(shoulder, fist, true);
  ctx.restore();
}
new ResizeObserver(() => {
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(canvas.clientWidth * dpr);
  canvas.height = Math.round(canvas.clientHeight * dpr);
}).observe(canvas);
let guardTime = 1,
  t = 0,
  clock = 10,
  hit = 10,
  block = 0,
  slow = false,
  held = null,
  last = performance.now(),
  queued = false;
$("slow").onclick = () => {
  $("slow").ariaPressed = String((slow = !slow));
};
function action(name) {
  if (name === "guard") guardTime = 0;
  else guardTime = 1;
  if (name === "hit") {
    hit = 0;
    clock = 10;
    queued = false;
  }
  if (name === "punch") {
    if (clock >= 1.25 && hit > 0.6) clock = 0;
    else queued = true;
  }
}
for (const name of ["punch", "guard", "hit"]) {
  const btn = $(name);
  btn.oncontextmenu = (e) => e.preventDefault();
  btn.onpointerdown = (e) => {
    if (held !== null) return;
    e.preventDefault();
    btn.setPointerCapture(e.pointerId);
    held = name;
    action(name);
  };
  btn.onlostpointercapture =
    btn.onpointercancel =
    btn.onpointerup =
      () => {
        if (held === name) held = null;
      };
  btn.onkeydown = (e) => {
    if (!e.repeat && [" ", "Enter"].includes(e.key)) {
      held = name;
      action(name);
    }
  };
  btn.onkeyup = () => (held = null);
}
window.onblur = () => {
  held = null;
  queued = false;
};
function animate(now) {
  const dt =
    Math.max(0, Math.min(0.06, (now - last) * 0.001)) * (slow ? 0.5 : 1);
  last = now;
  t += dt;
  clock += dt;
  hit += dt;
  guardTime += dt;
  if ((held === "punch" || queued) && clock >= 1.25 && hit > 0.6) {
    clock = 0;
    queued = false;
  }
  const guarding =
    (held === "guard" || guardTime < 0.42) && clock > 1.1 && hit > 0.4;
  block = Math.min(1, Math.max(0, block + dt * (guarding ? 4.6 : -3.5)));
  render(t, clock, ease(0, 1, block), hit);
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
