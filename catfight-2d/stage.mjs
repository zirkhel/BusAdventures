import { recordMotion } from "../catfight/motion.mjs";
import { createRig } from "./rig.mjs";
import { atlas as tiffany } from "../tiffany-2d/atlas.js";
import { atlas as roxie } from "./atlas.js";
import { pose } from "./pose.mjs";
const ctx = document.querySelector("canvas").getContext("2d");
let finishTime = null;
const rigs = [];
export const loaded = Promise.all(
  ["../tiffany-2d/rig.webp", "./roxie.webp"].map(async (path, i) => {
    const image = new Image();
    image.src = path;
    await image.decode();
    rigs[i] = createRig(ctx, image, i ? roxie : tiffany, !!i);
  }),
);
const arena = document.createElement("canvas");
arena.setAttribute("aria-hidden", "true");
ctx.canvas.before(arena);
const scenery = arena.getContext("2d", { alpha: false });
let resized = true;
new ResizeObserver(() => {
  resized = true;
}).observe(ctx.canvas);
const poses = [{}, {}];
let lastTime = null;
let reactions = [];
export function react(e) {
  if (!e) {
    reactions = [];
    poses[0] = {};
    poses[1] = {};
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
  ctx.font =
    ctx.canvas.width < ctx.canvas.height
      ? "italic 1000 48px system-ui"
      : "italic 1000 30px system-ui";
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
  const titleY = portrait ? Math.max(-65, 463 - (base - h * 0.25) / scale) : 70;
  if (!paused && countdown > 0)
    caption(countdown > 600 ? "READY" : "FIGHT!", titleY, "#ffda54");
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
  const next = g.fighters.map((f, i) =>
    pose(
      f,
      reactions[i],
      visualTime,
      g.c,
      finishTime === null ? null : visualTime - g.now,
    ),
  );
  // The attacking arm must stay visible over the other fighter's body.
  const order = next[0].swing > next[1].swing ? [1, 0] : [0, 1];
  for (const i of order) {
    const state = poses[i];
    for (const [key, value] of Object.entries(next[i])) {
      const prev = state[key] ?? value;
      const rate = key === "level" ? 30 : key === "swing" ? 54 : 38;
      state[key] =
        prev + (value - prev) * (1 - Math.exp((-rate * delta) / 1000));
    }
    ctx.save();
    const side = i ? 1 : -1;
    ctx.translate(480 + side * 122, 463);
    ctx.scale(side * 0.36, 0.36);
    ctx.translate(-352, -1346);
    rigs[i](visualTime / 1000 + i * 0.43, state);
    ctx.restore();
  }
  if (paused || g.winner !== null)
    caption(
      paused ? "PAUSED" : g.winner ? "ROXIE WINS" : "YOU WIN",
      titleY,
      "#ffda54",
    );
  ctx.restore();
}
