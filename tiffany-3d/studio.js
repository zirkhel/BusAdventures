import * as T from "./three.js";
import { build } from "./model.js";
const $ = (id) => document.getElementById(id);
const canvas = document.querySelector("canvas");
const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
const camera = new T.PerspectiveCamera(30, 1, 1, 1200);
const scene = new T.Scene();
const pose = build(scene);
scene.add(new T.HemisphereLight(0xfff4eb, 0xd796be, 1.64));
function light(color, value, x, y, z) {
  const l = new T.DirectionalLight(color, value);
  l.position.set(x, y, z);
  scene.add(l);
}
light(0xffe8d6, 2.13, -3, 6, 4);
light(0xffc368, 3.7, 1, 3, -3);
light(0xb8d2ff, 1.1, 4, 1, 1);
const floor = new T.Mesh(
  new T.CircleGeometry(136, 80),
  new T.MeshBasicMaterial({ color: 0x20152b }),
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);
for (const r of [70, 73, 120]) {
  const ring = new T.Mesh(
    new T.RingGeometry(r, r + 0.65, 96),
    new T.MeshBasicMaterial({ color: 0x8c485b }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.1;
  scene.add(ring);
}
const shadow = new T.Mesh(
  new T.CircleGeometry(1, 48),
  new T.MeshBasicMaterial({ color: 0x110c1e, transparent: true, opacity: 0.8 }),
);
shadow.scale.set(35, 55, 1);
shadow.rotation.x = -Math.PI / 2;
shadow.position.y = 0.15;
scene.add(shadow);
let angle = -1.34,
  close = 0,
  portrait = false,
  held = false,
  guard = 0,
  blocking = false,
  slow = false,
  last = 0,
  t = 0,
  elapsed = 10,
  drag = null;
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  camera.aspect = canvas.clientWidth / canvas.clientHeight;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas);
resize();
$("slow").onclick = () => {
  $("slow").ariaPressed = String((slow = !slow));
};
$("guard").onclick = () => {
  $("guard").ariaPressed = String((blocking = !blocking));
};
$("face").onclick = () => {
  portrait = !portrait;
  angle = portrait ? -0.24 : -1.34;
  $("face").textContent = portrait ? "Full body" : "Face view";
};
function punch() {
  held = true;
  if (elapsed >= 1.25) elapsed = 0;
  blocking = false;
  $("guard").ariaPressed = "false";
}
$("punch").onpointerdown = (e) => {
  e.preventDefault();
  e.target.setPointerCapture(e.pointerId);
  punch();
};
for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
  $("punch").addEventListener(event, () => (held = false));
$("punch").oncontextmenu = (e) => e.preventDefault();
$("punch").onclick = (e) => {
  if (!e.detail) {
    punch();
    held = false;
  }
};
window.onblur = () => {
  held = false;
  drag = null;
};
canvas.onpointerdown = (e) => {
  drag = e.clientX;
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (drag !== null) {
    angle -= (e.clientX - drag) * 0.012;
    drag = e.clientX;
  }
};
canvas.onlostpointercapture = () => (drag = null);
function smooth(a, b, x) {
  const q = T.MathUtils.clamp((x - a) / (b - a), 0, 1);
  return q * q * (3 - 2 * q);
}
function render(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const step = dt * (slow ? 0.5 : 1);
  t += step;
  elapsed += step;
  if (held && elapsed >= 1.25) elapsed %= 1.25;
  guard +=
    ((blocking && elapsed > 1.1 ? 1 : 0) - guard) * (1 - Math.exp(-step * 13));
  close += ((portrait ? 1 : 0) - close) * (1 - Math.exp(-dt * 10));
  const wind = smooth(0, 0.63, elapsed) * (1 - smooth(0.62, 0.8, elapsed));
  const hit = smooth(0.65, 0.8, elapsed) * (1 - smooth(0.88, 1.25, elapsed));
  const sway = hit - smooth(0.81, 1, elapsed) * (1 - smooth(1, 1.24, elapsed));
  pose(t, wind, hit, guard, sway, close);
  const wide = camera.aspect > 1.2;
  const distance = T.MathUtils.lerp(
    Math.max(wide ? 425 : 525, 331 / camera.aspect),
    Math.max(104, 68 / camera.aspect),
    close,
  );
  const y = T.MathUtils.lerp(wide ? 90 : 69, 149, close);
  const z = (8 * hit - 4 * wind + 10) * close + (1 - close) * 9;
  camera.position.set(
    distance * Math.sin(angle),
    y + distance * (0.084 - 0.077 * close),
    z + distance * Math.cos(angle),
  );
  camera.lookAt(0, y, z);
  renderer.render(scene, camera);
  requestAnimationFrame(render);
}
requestAnimationFrame(render);
