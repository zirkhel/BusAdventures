import { defaults } from "./engine.mjs";
export const lengths = {
  idle: 6,
  attackHigh: 6,
  attackMid: 6,
  attackLow: 6,
  blockHigh: 4,
  blockMid: 4,
  blockLow: 4,
  hitHigh: 4,
  hitMid: 4,
  hitLow: 4,
  counter: 6,
  buildup: 8,
  ultimate: 12,
  cancel: 4,
  exhausted: 6,
  victory: 6,
  knockout: 6,
};
function sequence(name, progress, advance = 0, lift = 0) {
  const frame = Math.floor(
    Math.min(0.99999, Math.max(0, progress)) * lengths[name],
  );
  return { name, frame, advance, lift };
}
const heights = { high: "High", mid: "Mid", low: "Low", ultimate: "High" };
// Blocking ends the logical strike immediately. Preserve the attacker's
// follow-through separately so a successful guard still receives the blow.
export function recordMotion(events, e) {
  if (e.type === "block") {
    const attacker = 1 - e.fighter;
    const strike = events[attacker];
    if (strike?.type === "attack" || strike?.type === "counter") {
      events[attacker] = {
        type: "parried",
        time: e.time,
        height: e.height,
        strike: strike.type,
        started: strike.time,
      };
    }
  }
  if (
    [
      "hit",
      "block",
      "ultimate",
      "cancel",
      "counter",
      "attack",
      "charge",
    ].includes(e.type)
  )
    events[e.fighter] = e;
}
function ease(t) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}
// Move the feet before the fast arm extension, arriving at contact on the damage tick.
function approach(elapsed, duration) {
  const step = Math.min(275, duration * 0.55);
  return (
    -7 * ease(elapsed / (duration - step)) +
    125 * ease((elapsed - duration + step) / step)
  );
}
function punch(name, t, advance) {
  return sequence(
    name,
    t < 0.42 ? (name === "counter" ? 2 : 4) / 6 : 3 / 6,
    advance,
    3 * Math.sin(Math.PI * t),
  );
}
function recoil(name, p, reach) {
  return sequence(
    name,
    p < 0.25 ? 0.5 : p < 0.62 ? 4 / 6 : 5 / 6,
    reach * (1 - ease((p - 0.15) / 0.8)),
  );
}
export function motion(
  f,
  e,
  now,
  windowMs,
  finish = null,
  offset = 0,
  config = defaults,
) {
  const age = now - e?.time,
    elapsed = now - f.started,
    duration = f.until - f.started;
  const p = elapsed / (duration || 1);
  if (f.state === "knockout") return sequence("knockout", elapsed / 840, -10);
  if (finish !== null && finish >= 480)
    return sequence("victory", (finish - 480) / 1100);
  if (e?.type === "parried" && age < 445) {
    const name =
      e.strike === "counter" ? "counter" : "attack" + heights[e.height];
    const duration =
      e.strike === "counter" ? config.counterMs : config.attackMs;
    const elapsedAtBlock = e.time - e.started;
    const from = approach(elapsedAtBlock, duration);
    const remaining = Math.min(170, Math.max(1, duration - elapsedAtBlock));
    const reach = Math.max(100, from);
    if (age < remaining) {
      const t = age / remaining;
      const advance = from + (reach - from) * ease(t);
      if (remaining - age > 100) return sequence(name, 2 / 6, advance);
      return punch(name, 1 - (remaining - age) / 100, advance);
    }
    const hold = remaining + 45;
    return recoil(name, Math.max(0, age - hold) / (445 - hold), reach);
  }
  if (f.state === "attack" || f.state === "counter") {
    const name =
      f.state === "counter" ? "counter" : "attack" + heights[f.height];
    const windup = Math.max(1, duration - 100);
    if (elapsed < windup) {
      const phase = elapsed / windup;
      return sequence(
        name,
        phase < 0.08 ? 0 : phase < 0.4 ? 1 / 6 : 2 / 6,
        approach(elapsed, duration),
        -4 * Math.sin(phase * Math.PI),
      );
    }
    const swing = (elapsed - windup) / 100;
    return punch(name, swing, approach(elapsed, duration));
  }
  if (f.state === "recovery") {
    const name =
      e?.type === "counter" ? "counter" : "attack" + heights[f.height];
    return recoil(name, p, 118);
  }
  if (f.state === "charge") {
    const launch = Math.max(1, duration - 280);
    if (elapsed < launch) return sequence("buildup", elapsed / launch);
    const q = (elapsed - launch) / 280;
    return sequence("ultimate", (q * 7) / 12, 138 * q * q, 16 * q);
  }
  if (age < 440 && e.type === "hit")
    return sequence(
      "hit" + heights[e.height],
      age / 440,
      -15 * Math.sin((age / 440) * Math.PI),
    );
  if (age < 480 && e.type === "ultimate")
    return sequence(
      "ultimate",
      (7 + (5 * age) / 480) / 12,
      138 * Math.min(1, (480 - age) / 330),
      16 * Math.max(0, 1 - age / 200),
    );
  if (f.state === "exhausted") return sequence("exhausted", p);
  if (age < windowMs && e.type === "block")
    return sequence(
      "block" + heights[e.height],
      Math.sqrt(age / windowMs),
      -9 * Math.sin(Math.PI * ease((age - 80) / 210)),
    );
  if (age < 300 && e.type === "cancel") return sequence("cancel", age / 300);
  // Keep the guard planted. Reverse at the apex instead of snapping between stances.
  const phase = ((now + offset) * Math.PI) / 900;
  const frame = [1, 2, 3, 4, 3, 2][Math.floor((now + offset) / 300) % 6];
  return {
    name: "idle",
    frame,
    advance: 4 * Math.sin(phase),
    lift: 2 * (1 - Math.cos(phase)),
  };
}
