import { test } from "node:test";
import assert from "node:assert/strict";
import { Combat } from "./engine.mjs";
test("attack damages opponent", () => {
  const g = new Combat({}, () => 0);
  g.tap(0);
  g.tick(g.c.attackMs);
  assert.equal(g.fighters[1].hp, 92);
});
test("block and counter chain", () => {
  const g = new Combat();
  g.tap(0);
  g.tick(150);
  g.tap(1);
  g.tap(1);
  g.tap(0);
  g.tap(0);
  g.tick(g.c.counterMs);
  assert.equal(g.fighters[1].hp, 88);
});
test("charge can be cancelled and blocked", () => {
  const g = new Combat();
  g.hold(0);
  g.tap(1);
  g.tick(150);
  g.release(0);
  g.tap(0);
  g.tick(g.c.attackMs);
  assert.equal(g.fighters[0].hp, 100);
});
test("ultimate interrupts and cannot be blocked", () => {
  const g = new Combat();
  g.hold(0);
  g.tick(g.c.chargeMs);
  assert.equal(g.fighters[1].hp, 65);
});
test("attack interrupts charge", () => {
  const g = new Combat();
  g.hold(0);
  g.tap(1);
  g.tick(g.c.attackMs);
  assert.equal(g.fighters[0].state, "idle");
});
test("exhaustion and recovery", () => {
  const g = new Combat({ stamina: 10 });
  g.tap(0);
  assert.equal(g.fighters[0].state, "exhausted");
  g.tick(g.c.exhaustMs);
  assert.equal(g.fighters[0].state, "idle");
});
test("idle regenerates stamina", () => {
  const g = new Combat();
  g.tap(0);
  g.tick(g.c.attackMs);
  g.tick(g.c.recoveryMs + 1000);
  assert.equal(g.fighters[0].sp, 100);
});
test("knockout freezes combat", () => {
  const g = new Combat({ health: 8 });
  g.tap(1);
  g.tick(1000);
  g.hold(0);
  g.tap(1);
  assert.equal(g.now, g.c.attackMs);
  assert.equal(g.winner, 1);
  assert.equal(g.fighters[0].state, "knockout");
});
test("expired counter becomes normal attack", () => {
  const g = new Combat();
  g.tap(1);
  g.tick(100);
  g.tap(0);
  g.tick(g.c.counterWindow + 1);
  g.tap(0);
  assert.equal(g.fighters[0].state, "attack");
});
test("recovery respects stamina cap", () => {
  const g = new Combat({ stamina: 10 });
  g.tap(0);
  g.tick(g.c.exhaustMs);
  assert.equal(g.fighters[0].sp, 10);
});
import { opponent, levels } from "./ai.mjs";
test("recovery prevents immediate follow-up", () => {
  const g = new Combat();
  g.tap(0);
  g.tick(800);
  g.tap(0);
  assert.equal(g.fighters[0].state, "recovery");
  g.tick(450);
  assert.equal(g.fighters[0].state, "idle");
});
for (const [level, profile] of Object.entries(levels)) {
  test(level + " delays its block and counter", () => {
    const g = new Combat(),
      cpu = opponent(level, () => 0);
    g.tap(0);
    cpu(g);
    g.tick(profile.reaction[0] - 1);
    cpu(g);
    assert.equal(g.fighters[0].state, "attack");
    g.tick(1);
    cpu(g);
    assert.equal(g.events.at(-1).type, "block");
    g.tick(175);
    cpu(g);
    assert.equal(g.fighters[1].state, "counter");
  });
  test(level + " waits before attacking", () => {
    const g = new Combat(),
      cpu = opponent(level, () => 0.999999);
    cpu(g);
    g.tick(profile.pause[1] - 1);
    cpu(g);
    assert.equal(g.events.length, 0);
    g.tick(1);
    cpu(g);
    assert.equal(g.fighters[1].state, "attack");
  });
}
test("one failed decision across 800 frames", () => {
  let draws = 0;
  const g = new Combat(),
    cpu = opponent("Normal", () => (++draws <= 2 ? 0.9 : 0));
  g.tap(0);
  for (let i = 0; i < 800; i++) {
    cpu(g);
    g.tick(1);
  }
  assert.equal(draws, 2);
  assert.equal(g.fighters[1].hp, 92);
});
test("late reaction cannot block a counter", () => {
  const g = new Combat(),
    cpu = opponent("Easy", () => 0);
  g.attack(0, true);
  cpu(g);
  g.tick(450);
  cpu(g);
  assert.equal(g.fighters[1].hp, 88);
});
