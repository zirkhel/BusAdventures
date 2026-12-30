import { motion, lengths, recordMotion } from "./motion.mjs";
let finishTime = null;
const ctx = document.querySelector("canvas").getContext("2d");
const sheets = ["tiffany", "roxie"].map((id) =>
  Object.fromEntries(
    Object.keys(lengths).map((name) => {
      const img = new Image();
      img.src = "./sprites/" + id + "/" + name + ".webp";
      return [name, img];
    }),
  ),
);
export const loaded = Promise.all(
  sheets.flatMap((set) => Object.values(set).map((img) => img.decode())),
);
const arena = document.createElement("canvas");
arena.setAttribute("aria-hidden", "true");
ctx.canvas.before(arena);
const scenery = arena.getContext("2d", { alpha: false });
let resized = true;
new ResizeObserver(() => {
  resized = true;
}).observe(ctx.canvas);
const positions = [0, 0];
let lastTime = null;
let reactions = [];
export function react(e) {
  if (!e) {
    reactions = [];
    finishTime = null;
    lastTime = null;
  } else recordMotion(reactions, e);
}
const backdrop = document.createElement("canvas");
backdrop.width = 960;
backdrop.height = 500;
const bg = backdrop.getContext("2d");
const sunset = document.createElement("canvas");
sunset.width = 960;
sunset.height = 500;
const sun = sunset.getContext("2d");
const sky = sun.createLinearGradient(0, 0, 0, 500);
["#0c0b29", "#502067", "#fa497f", "#25204b", "#100c24"].forEach((c, i) =>
  sky.addColorStop(i / 4, c),
);
sun.fillStyle = sky;
sun.fillRect(0, 0, 960, 500);
sun.fillStyle = "#ffcb79";
sun.beginPath();
sun.arc(480, 195, 123, 0, 7);
sun.fill();
for (let y = 160; y < 320; y += 17) {
  sun.fillStyle = "#e34a76";
  sun.fillRect(350, y, 260, (y - 140) / 15);
}
for (let i = 0; i < 24; i++) {
  let top = 110 + Math.floor(150 * Math.sin(i * 41) ** 2);
  bg.fillStyle = "#191332";
  bg.fillRect(i * 41, top, 42, 390 - top);
  for (let j = top + 9; j < 355; j += 17)
    for (let k = 0; k < 3; k++) {
      bg.fillStyle = (j + k * 7) % 5 ? "#39215c" : "#f369a1";
      bg.fillRect(i * 41 + 5 + k * 12, j, 6, 8);
    }
}
bg.fillStyle = "#100d22";
bg.fillRect(0, 358, 960, 40);
for (let y of [305, 344, 388]) {
  bg.fillStyle = "#ff539d";
  bg.fillRect(0, y, 960, 4);
}
const ground = bg.createLinearGradient(0, 398, 0, 500);
ground.addColorStop(0, "#382654");
ground.addColorStop(1, "#100c24");
bg.fillStyle = ground;
bg.fillRect(0, 398, 960, 102);
bg.strokeStyle = "#623379";
for (let x = -1000; x < 2000; x += 120) {
  bg.beginPath();
  bg.moveTo(480 + (x - 480) * 0.38, 396);
  bg.lineTo(x, 500);
  bg.stroke();
}
for (let y of [404, 419, 440, 470]) {
  bg.fillStyle = "#623379";
  bg.fillRect(0, y, 960, 2);
}
function caption(str, y, color) {
  ctx.font = "italic 1000 48px system-ui";
  ctx.textAlign = "center";
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#150b25";
  ctx.strokeText(str, 480, y);
  ctx.fillStyle = color;
  ctx.fillText(str, 480, y);
}
export function stage(g, paused, countdown) {
  const canvas = ctx.canvas;
  if (resized) {
    const dpr = Math.min(1.5, devicePixelRatio);
    canvas.width = arena.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = arena.height = Math.round(canvas.clientHeight * dpr);
  }
  const w = canvas.width,
    h = canvas.height;
  const portrait = w < h;
  const scale = portrait
    ? Math.min(w / 570, h / 850)
    : Math.min(w / 760, h / 550);
  const base = portrait ? h * 0.655 : h * 0.89;
  if (resized) {
    const skyWidth = Math.max(w, h * 1.92);
    scenery.drawImage(sunset, (w - skyWidth) / 2, 0, skyWidth, h);
    const floor = base - 65 * scale;
    const cityWidth = Math.max(w, scale * 960);
    scenery.drawImage(
      backdrop,
      0,
      0,
      960,
      398,
      (w - cityWidth) / 2,
      0,
      cityWidth,
      floor,
    );
    scenery.drawImage(backdrop, 0, 398, 960, 102, 0, floor, w, h - floor);
    resized = false;
  }
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, base);
  ctx.scale(scale, scale);
  ctx.translate(-480, -463);
  if (!paused && countdown > 0)
    caption(countdown > 600 ? "READY" : "FIGHT!", 55, "#ffda54");
  if (g.winner !== null) finishTime ??= performance.now();
  const visualTime =
    paused && lastTime !== null
      ? lastTime
      : countdown !== 0 && !paused
        ? performance.now()
        : g.now +
          (finishTime === null
            ? 0
            : Math.min(1800, performance.now() - finishTime));
  const delta =
    lastTime === null ? Infinity : Math.max(0, visualTime - lastTime);
  lastTime = visualTime;
  g.fighters.forEach((f, i) => {
    const dir = i ? -1 : 1;
    const { name, frame, advance, lift } = motion(
      f,
      reactions[i],
      visualTime,
      g.c.counterWindow,
      finishTime === null ? null : visualTime - g.now,
      i * 300,
      g.c,
    );
    ctx.save();
    // Limit discontinuities when another action interrupts the return step.
    const maxStep = delta * 1.05;
    positions[i] += Math.max(
      -maxStep,
      Math.min(maxStep, advance - positions[i]),
    );
    ctx.translate(480 - dir * (139 - positions[i]), 463);
    ctx.scale(dir, 1);
    ctx.fillStyle = "#08051dbb";
    ctx.beginPath();
    ctx.ellipse(0, -6, 141, 16, 0, 0, 7);
    ctx.fill();
    const img = sheets[i][name];
    if (img.naturalWidth)
      ctx.drawImage(img, frame * 320, 0, 320, 400, -160, -400 - lift, 320, 400);
    ctx.restore();
  });
  if (paused || g.winner !== null)
    caption(
      paused ? "PAUSED" : g.winner ? "ROXIE WINS" : "YOU WIN",
      68,
      "#ffda54",
    );
  ctx.restore();
}
