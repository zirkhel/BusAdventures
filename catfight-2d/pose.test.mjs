import { test } from "node:test";
import assert from "node:assert/strict";
import { Combat } from "../catfight/engine.mjs";
import { recordMotion } from "../catfight/motion.mjs";
import { pose } from "./pose.mjs";
function view(g, i, finish = null) {
  const events = [];
  for (const e of g.events) recordMotion(events, e);
  return pose(g.fighters[i], events[i], g.now + (finish ?? 0), g.c, finish);
}
for (const i of [0, 1]) {
  for (const [roll, height] of [
    [0, -115],
    [0.45, 45],
    [0.95, 238],
  ]) {
    test("windup and contact for player " + i + " at " + height, () => {
      const g = new Combat({}, () => roll);
      g.tap(i);
      g.tick(410);
      assert.ok(view(g, i).wind > 0.8);
      g.tap(1 - i);
      g.tick(172);
      assert.equal(view(g, i).level, height);
      assert.equal(view(g, 1 - i).level, height);
      assert.equal(view(g, i).swing, 1);
      assert.equal(view(g, 1 - i).guard, 1);
      assert.equal(g.fighters[1 - i].hp, 100);
      g.tap(1 - i);
      g.tick(450);
      assert.equal(view(g, 1 - i).swing, 1);
      g.tick(90);
      assert.equal(view(g, i).recoil, 1);
    });
  }
  test("charge, cancel and finish for player " + i, () => {
    const g = new Combat({ health: 20 });
    g.hold(i);
    g.tick(1800);
    assert.equal(view(g, i).charge, 1);
    g.release(i);
    assert.equal(view(g, i).charge, 0);
    g.hold(i);
    g.tick(g.c.chargeMs);
    assert.equal(view(g, i).swing, 1);
    assert.equal(view(g, 1 - i, 1300).fall, 1);
    assert.equal(view(g, i, 1300).win, 1);
  });
}
