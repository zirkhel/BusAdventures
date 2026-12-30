function ease(t) {
  t = Math.min(1, Math.max(0, t));
  return t * t * (3 - 2 * t);
}
const levels = { high: -115, mid: 45, low: 238, ultimate: -130 };
export function pose(f, event, now, config, finish = null) {
  const elapsed = now - f.started,
    age = now - event?.time;
  const p = elapsed / Math.max(1, f.until - f.started);
  const out = {
    wind: 0,
    swing: 0,
    guard: 0,
    recoil: 0,
    charge: 0,
    droop: 0,
    fall: 0,
    win: 0,
    level: levels[f.height] ?? 0,
  };
  if (f.state === "knockout") {
    out.recoil = 1 - ease((elapsed - 160) / 310);
    out.fall = ease((elapsed - 115) / 610);
    out.droop = out.fall;
  } else if (finish !== null && finish >= 450) {
    out.win = ease((finish - 450) / 550);
  } else if (f.state === "attack" || f.state === "counter") {
    const left = f.until - now;
    out.wind = ease(p / 0.48) * ease((left - 30) / 180);
    out.swing = ease(1 - left / Math.min(230, (f.until - f.started) * 0.46));
  } else if (f.state === "recovery") {
    out.swing = 1 - ease((p - 0.13) / 0.82);
  } else if (f.state === "charge") {
    out.charge = ease(p * 2.1) * (1 - ease(1 - (f.until - now) / 240));
    out.wind = out.charge;
    out.swing = ease(1 - (f.until - now) / 220);
    out.level = levels.ultimate;
  } else if (f.state === "exhausted") {
    out.droop = ease(elapsed / 250) * ease((f.until - now) / 380);
  } else if (event) {
    out.level = levels[event.height] ?? 0;
    if (event.type === "block")
      out.guard =
        ease(age / 85) *
        (1 -
          ease(
            (age - config.counterWindow * 0.59) /
              Math.max(1, config.counterWindow * 0.41),
          ));
    if (event.type === "hit")
      out.recoil = ease(age / 82) * (1 - ease((age - 125) / 315));
    if (event.type === "ultimate") {
      out.swing = 1 - ease((age - 70) / 380);
      out.level = levels.ultimate;
    }
    if (event.type === "parried") {
      const duration =
        event.strike === "counter" ? config.counterMs : config.attackMs;
      const remaining = Math.min(
        165,
        Math.max(1, duration - (event.time - event.started)),
      );
      out.swing =
        ease(1 - (remaining - age) / 165) *
        (1 - ease((age - remaining - 65) / 225));
    }
  }
  return out;
}
