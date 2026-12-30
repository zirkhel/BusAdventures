export const defaults = Object.freeze({
  health: 100,
  stamina: 100,
  regen: 15,
  attackCost: 10,
  blockCost: 5,
  counterCost: 8,
  chargeCost: 15,
  ultimateCost: 20,
  attackMs: 800,
  recoveryMs: 450,
  counterMs: 450,
  chargeMs: 2500,
  exhaustMs: 3000,
  recoveryStamina: 30,
  damage: 8,
  counterDamage: 12,
  ultimateDamage: 35,
  blockWindow: 750,
  counterWindow: 500,
});
export class Combat {
  constructor(config = {}, random = Math.random) {
    this.c = { ...defaults, ...config };
    this.random = random;
    this.now = 0;
    this.events = [];
    this.winner = null;
    this.fighters = Array.from({ length: 2 }, () => ({
      hp: this.c.health,
      sp: this.c.stamina,
      state: "idle",
      until: 0,
      counterUntil: -1,
      started: 0,
    }));
  }
  emit(i, type, extra = {}) {
    this.events.push({ time: this.now, fighter: i, type, ...extra });
  }
  state(i, state, ms = 0) {
    const f = this.fighters[i];
    f.started = this.now;
    f.state = state;
    f.until = this.now + ms;
    this.emit(i, state);
  }
  spend(i, cost) {
    const f = this.fighters[i];
    f.sp = Math.max(0, f.sp - cost);
    if (f.sp === 0) {
      this.state(i, "exhausted", this.c.exhaustMs);
      return false;
    }
    return true;
  }
  attack(i, counter = false) {
    const f = this.fighters[i];
    if (!this.spend(i, counter ? this.c.counterCost : this.c.attackCost))
      return;
    f.counterUntil = -1;
    f.height = ["high", "mid", "low"][
      Math.min(2, Math.floor(this.random() * 3))
    ];
    this.state(
      i,
      counter ? "counter" : "attack",
      counter ? this.c.counterMs : this.c.attackMs,
    );
    this.emit(i, "windup", { height: f.height });
  }
  tap(i) {
    if (this.winner !== null) return;
    const f = this.fighters[i],
      o = this.fighters[1 - i];
    if (f.state !== "idle") return;
    if (
      ["attack", "counter"].includes(o.state) &&
      o.until - this.now <= this.c.blockWindow
    ) {
      if (!this.spend(i, this.c.blockCost)) return;
      this.state(1 - i, "idle");
      o.counterUntil = -1;
      f.counterUntil = this.now + this.c.counterWindow;
      this.emit(i, "block", { height: o.height });
      return;
    }
    this.attack(i, f.counterUntil >= this.now);
  }
  hold(i) {
    if (this.winner !== null) return;
    const f = this.fighters[i];
    if (f.state !== "idle") return;
    f.counterUntil = -1;
    this.state(i, "charge", this.c.chargeMs);
  }
  release(i) {
    if (this.winner !== null) return;
    const f = this.fighters[i];
    if (f.state === "charge") {
      this.state(i, "idle");
      this.emit(i, "cancel");
    }
  }
  hit(i, damage, height) {
    const f = this.fighters[i];
    f.hp = Math.max(0, f.hp - damage);
    f.counterUntil = -1;
    this.emit(i, "hit", { damage, height });
    if (!f.hp) {
      this.state(i, "knockout");
      this.winner = 1 - i;
    } else if (f.state !== "exhausted") this.state(i, "idle");
  }
  tick(ms) {
    if (!Number.isFinite(ms) || ms < 0)
      throw new RangeError("Invalid elapsed time");
    for (let remaining = ms; remaining > 0 && this.winner === null;) {
      const dt = Math.min(remaining, 1);
      remaining -= dt;
      this.now += dt;
      for (let i = 0; i < 2; i++) {
        const f = this.fighters[i];
        if (f.state === "idle")
          f.sp = Math.min(this.c.stamina, f.sp + (this.c.regen * dt) / 1000);
        if (f.state === "charge")
          this.spend(i, (this.c.chargeCost * dt) / 1000);
      }
      const due = this.fighters
        .map((f, i) => ({
          i,
          state: f.state,
          height: f.height,
          due: f.until <= this.now,
        }))
        .filter((x) => x.due);
      for (const x of due) {
        if (this.winner !== null) break;
        const { i, state, height } = x,
          f = this.fighters[i];
        if (f.state !== state) continue;
        if (state === "recovery") this.state(i, "idle");
        else if (state === "exhausted") {
          f.sp = Math.min(this.c.stamina, this.c.recoveryStamina);
          this.state(i, "idle");
        } else if (state === "attack" || state === "counter") {
          this.state(i, "recovery", this.c.recoveryMs);
          this.hit(
            1 - i,
            state === "counter" ? this.c.counterDamage : this.c.damage,
            height,
          );
        } else if (state === "charge" && this.spend(i, this.c.ultimateCost)) {
          this.state(i, "idle");
          this.emit(i, "ultimate");
          this.hit(1 - i, this.c.ultimateDamage, "ultimate");
        }
      }
    }
  }
}
export const characters = [
  { id: "tiffany", name: "Tiffany", alias: "The Drama Queen" },
  { id: "roxie", name: "Roxie", alias: "The Walking Red Flag" },
];
