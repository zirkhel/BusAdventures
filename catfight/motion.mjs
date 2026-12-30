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
export function motion(f, e, now, windowMs, finish = null, offset = 0) {
  const age = now - e?.time,
    elapsed = now - f.started,
    duration = f.until - f.started;
  const p = elapsed / (duration || 1);
  if (f.state === "knockout") return sequence("knockout", elapsed / 840, -10);
  if (finish !== null && finish >= 480)
    return sequence("victory", (finish - 480) / 1100);
  if (f.state === "attack" || f.state === "counter") {
    const name =
      f.state === "counter" ? "counter" : "attack" + heights[f.height];
    const windup = Math.max(1, duration - 100);
    if (elapsed < windup) {
      const phase = elapsed / windup;
      return sequence(
        name,
        phase < 0.12 ? 0 : phase < 0.47 ? 1 / 6 : 2 / 6,
        -12 * Math.sin(phase * 1.57),
      );
    }
    const swing = (elapsed - windup) / 100;
    return sequence(name, 3 / 6, -12 + 130 * (1 - (1 - swing) ** 3));
  }
  if (f.state === "recovery") {
    const name =
      e?.type === "counter" ? "counter" : "attack" + heights[f.height];
    return sequence(
      name,
      p < 0.17 ? 0.5 : p < 0.68 ? 4 / 6 : 5 / 6,
      118 * (1 - p) ** 2,
    );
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
    return sequence("block" + heights[e.height], age / windowMs);
  if (age < 300 && e.type === "cancel") return sequence("cancel", age / 300);
  return sequence("idle", ((now + offset) % 1500) / 1500);
}
