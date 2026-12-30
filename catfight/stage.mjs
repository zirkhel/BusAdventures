import { motion } from "./motion.mjs";
let finishTime = null;
const ctx = document.querySelector("canvas").getContext("2d");
const sheets = ["tiffany", "roxie"].map((name) => {
  const img = new Image();
  img.src = name + "-motion.webp";
  return img;
});
let reactions = [];
export function react(e) {
  if (!e) {
    reactions = [];
    finishTime = null;
  } else if (["hit", "block", "ultimate"].includes(e.type))
    reactions[e.fighter] = e;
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
  const canvas = ctx.canvas,
    dpr = Math.min(2, devicePixelRatio);
  const w = Math.round(canvas.clientWidth * dpr),
    h = Math.round(canvas.clientHeight * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const portrait = w < h;
  const scale = portrait
    ? Math.min(w / 570, h / 850)
    : Math.min(w / 760, h / 550);
  const base = portrait ? h * 0.655 : h * 0.89;
  const skyWidth = Math.max(w, h * 1.92);
  ctx.drawImage(sunset, (w - skyWidth) / 2, 0, skyWidth, h);
  const floor = base - 65 * scale;
  const cityWidth = Math.max(w, scale * 960);
  ctx.drawImage(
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
  ctx.drawImage(backdrop, 0, 398, 960, 102, 0, floor, w, h - floor);
  ctx.save();
  ctx.translate(w / 2, base);
  ctx.scale(scale, scale);
  ctx.translate(-480, -463);
  const enemy = g.fighters[1],
    player = g.fighters[0];
  if (!paused && countdown > 0)
    caption(countdown > 600 ? "READY" : "FIGHT!", 55, "#ffda54");
  else if (!paused && g.winner === null && player.state === "idle") {
    if (
      ["attack", "counter"].includes(enemy.state) &&
      enemy.until - g.now <= g.c.blockWindow
    ) {
      caption("BLOCK NOW", 55, "#ffda54");
      ctx.fillStyle = "#ffda54";
      ctx.fillRect(
        365,
        68,
        (230 * (enemy.until - g.now)) /
          Math.min(g.c.blockWindow, enemy.until - enemy.started),
        6,
      );
    } else if (player.counterUntil >= g.now) caption("COUNTER!", 55, "#69ffdb");
  }
  if (g.winner !== null) finishTime ??= performance.now();
  const visualTime =
    countdown === null && !paused
      ? performance.now()
      : g.now +
        (finishTime === null
          ? 0
          : Math.min(700, performance.now() - finishTime));
  g.fighters.forEach((f, i) => {
    const dir = i ? -1 : 1;
    const [frame, advance = 0, lift = 0, warning] = motion(
      f,
      reactions[i],
      visualTime + i * (f.state === "idle" && !reactions[i] ? 300 : 0),
      g.c.counterWindow,
    );
    ctx.save();
    ctx.translate(480 - dir * (139 - advance), 463);
    ctx.scale(dir, 1);
    ctx.fillStyle = "#08051dbb";
    ctx.beginPath();
    ctx.ellipse(0, -6, 141, 16, 0, 0, 7);
    ctx.fill();
    if (warning !== undefined) {
      ctx.shadowColor = i ? "#ffb125" : "#ff6894";
      ctx.shadowBlur = 6 + warning * 24;
    } else if (f.state === "charge" || frame === 31) {
      ctx.shadowColor = "#ffda48";
      ctx.shadowBlur = 20 + 30 * Math.abs(Math.sin(g.now / 90));
    }
    if (sheets[i].naturalWidth)
      ctx.drawImage(
        sheets[i],
        (frame % 4) * 320,
        Math.floor(frame / 4) * 400,
        320,
        400,
        -160,
        -400 - lift,
        320,
        400,
      );
    ctx.restore();
  });
  if (paused || g.winner !== null)
    caption(
      paused ? "PAUSED" : g.winner ? "ROXIE WINS" : "YOU WIN",
      68,
      "#ffda54",
    );
  else
    for (const e of reactions)
      if (e && g.now - e.time < 220 && e.type === "hit")
        caption(
          e.type === "block"
            ? "BLOCK!"
            : e.height === "ultimate"
              ? "ULTIMATE!"
              : "−" + e.damage,
          62,
          "#fff",
        );
  ctx.restore();
}
