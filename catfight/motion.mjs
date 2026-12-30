const strikes = {
  high: { prep: [0, 1, 2, 4, 3], swing: [4, 5, 6], back: [6, 5, 7, 1, 0] },
  mid: { prep: [0, 1, 2, 11, 8], swing: [8, 9, 10], back: [10, 9, 11, 7, 0] },
  low: {
    prep: [0, 1, 12, 8, 13],
    swing: [13, 14, 15],
    back: [15, 14, 13, 12, 0],
  },
};
function sample(frames, p) {
  return frames[
    Math.min(frames.length - 1, Math.floor(Math.max(0, p) * frames.length))
  ];
}
export function motion(f, e, now, windowMs) {
  const age = now - e?.time,
    elapsed = now - f.started,
    duration = f.until - f.started;
  const p = elapsed / (duration || 1),
    path = strikes[f.height];
  if (f.state === "knockout")
    return [sample([23, 24, 25, 26, 27], elapsed / 620), -12];
  if (f.state === "attack" || f.state === "counter") {
    const windup = Math.max(1, duration - 100);
    if (elapsed < windup) {
      const phase = elapsed / windup;
      return [sample(path.prep, phase), -12 * Math.sin(phase * 1.57), 0, phase];
    }
    const swing = (elapsed - windup) / 100;
    return [sample(path.swing, swing), -12 + 130 * (1 - (1 - swing) ** 3)];
  }
  if (f.state === "recovery") return [sample(path.back, p), 118 * (1 - p) ** 2];
  if (f.state === "charge")
    return [
      sample([1, 2, 12, 13, 29], elapsed / 500),
      Math.sin(now / 25) * p * 3,
    ];
  if (age < 360 && e.type === "hit")
    return [
      sample([23, 24, 25, 26, 12], age / 360),
      -15 * Math.sin((age / 360) * Math.PI),
    ];
  if (age < 450 && e.type === "ultimate")
    return [
      sample([30, 31, 31, 3, 4, 1], age / 450),
      137 * Math.min(1, age / 75, (450 - age) / 200),
      15 * Math.sin((age / 450) * Math.PI),
    ];
  if (f.state === "exhausted")
    return [
      sample([26, 28, 28, 28, 28, 28, 12], p),
      0,
      2 * Math.sin(elapsed / 140),
    ];
  if (age < windowMs && e.type === "block")
    return [sample([20, 21, 22, 22, 21], age / windowMs)];
  return [sample([16, 17, 18, 19, 18, 17], (now % 1500) / 1500)];
}
