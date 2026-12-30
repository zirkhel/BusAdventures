export const levels = {
  Easy: {
    reaction: [450, 700],
    block: 0.4,
    counter: 0.25,
    pause: [1000, 2000],
  },
  Normal: {
    reaction: [300, 500],
    block: 0.65,
    counter: 0.5,
    pause: [700, 1400],
  },
  Hard: { reaction: [180, 350], block: 0.85, counter: 0.8, pause: [400, 900] },
};
export function opponent(level, random = Math.random) {
  const profile = levels[level];
  const sample = ([min, max]) => min + random() * (max - min);
  let response = null,
    next = null,
    counter = null;
  return (g, style = "balanced") => {
    const [player, cpu] = g.fighters,
      now = g.now;
    if (g.winner !== null) return;
    if (cpu.state !== "idle") next = null;
    if (["attack", "counter"].includes(player.state)) {
      // Sample once, even when the CPU is busy or the reaction will be too late.
      if (response?.start !== player.started) {
        response = {
          start: player.started,
          at: now + sample(profile.reaction),
          block: random() < profile.block,
        };
        counter = null;
      }
      if (now < response.at) return;
      response.at = Infinity;
      if (!response.block) return;
      if (cpu.state === "charge" && style === "trickster") g.release(1);
      if (cpu.state !== "idle" || player.until - now > g.c.blockWindow) return;
      g.tap(1);
      if (cpu.counterUntil >= now) {
        next = null;
        if (random() < profile.counter)
          counter = now + g.c.counterWindow * (0.35 + 0.45 * random());
      }
      return;
    }
    response = null;
    if (cpu.state !== "idle") {
      counter = null;
      return;
    }
    if (counter !== null && now >= counter) {
      counter = null;
      if (cpu.counterUntil >= now) {
        g.tap(1);
        return;
      }
    }
    if (cpu.counterUntil >= now) return;
    if (next === null) next = now + sample(profile.pause);
    if (now < next) return;
    next = null;
    if (cpu.sp < Math.min(25, g.c.stamina)) return;
    const charge = {
      balanced: 0.12,
      aggressive: 0.05,
      defensive: 0.22,
      trickster: 0.35,
    };
    if (random() < charge[style]) g.hold(1);
    else g.tap(1);
  };
}
