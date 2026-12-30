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
  g.tick(1800);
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
  g.tick(2000);
  assert.equal(g.fighters[0].state, "idle");
});
test("idle regenerates stamina", () => {
  const g = new Combat();
  g.tap(0);
  g.tick(g.c.attackMs);
  g.tick(1000);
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
  g.tick(2000);
  assert.equal(g.fighters[0].sp, 10);
});
