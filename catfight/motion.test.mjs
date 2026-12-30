import { test } from "node:test";
import assert from "node:assert/strict";
import { motion, lengths } from "./motion.mjs";
import { defaults } from "./engine.mjs";
import { readFileSync } from "node:fs";
for (const id of ["tiffany", "roxie"])
  test(id + " has 96 cells across 17 decoded WebP headers", () => {
    assert.equal(Object.keys(lengths).length, 17);
    assert.equal(
      Object.values(lengths).reduce((a, b) => a + b),
      96,
    );
    for (const [name, count] of Object.entries(lengths)) {
      const data = readFileSync(
        new URL("./sprites/" + id + "/" + name + ".webp", import.meta.url),
      );
      assert.equal(data.toString("ascii", 12, 16), "VP8X");
      assert.equal(data.readUIntLE(24, 3) + 1, 320 * count);
      assert.equal(data.readUIntLE(27, 3) + 1, 400);
    }
  });
for (const height of ["high", "mid", "low"]) {
  for (const state of ["attack", "counter"]) {
    test(
      state + " " + height + " has prep, 100 ms strike and matched recovery",
      () => {
        const until = defaults[state + "Ms"];
        const f = { state, started: 0, until, height };
        const poses = new Set();
        const first = motion(f, null, 0, 500);
        for (let t = 0; t < until; t++) {
          const { frame } = motion(f, null, t, 500);
          if (t < until - 100) assert.ok(frame < 3);
          if (t >= until - 55) assert.equal(frame, 3);
          poses.add(frame);
        }
        const recovery = {
          ...f,
          state: "recovery",
          started: until,
          until: until + defaults.recoveryMs,
        };
        for (let t = until; t < recovery.until; t++) {
          const pose = motion(recovery, { type: state, time: 0 }, t, 500);
          assert.equal(pose.name, first.name);
          poses.add(pose.frame);
        }
        assert.deepEqual([...poses].sort(), [0, 1, 2, 3, 4, 5]);
      },
    );
  }
  for (const type of ["hit", "block"])
    test(type + " " + height + " plays all four frames", () => {
      const frames = new Set();
      for (let t = 0; t < 440; t++) {
        const m = motion({ state: "idle" }, { type, height, time: 0 }, t, 500);
        assert.equal(m.name.toLowerCase(), type + height);
        frames.add(m.frame);
      }
      assert.equal(frames.size, 4);
    });
}
test("victory and defeat advance after combat ends", () => {
  for (const [state, name] of [
    ["idle", "victory"],
    ["knockout", "knockout"],
  ]) {
    const poses = new Set();
    for (let t = 480; t < 1800; t += 10) {
      const m = motion(
        { state, started: state === "idle" ? 0 : 480 },
        null,
        t,
        500,
        t,
      );
      assert.equal(m.name, name);
      poses.add(m.frame);
    }
    assert.equal(poses.size, 6);
  }
});
import { Combat } from "./engine.mjs";
import { recordMotion } from "./motion.mjs";
for (const delay of [180, 400, 700, 790])
  for (const attacker of [0, 1])
    test("blocked strike reaches guard at " + delay + "ms P" + attacker, () => {
      const g = new Combat(),
        events = [];
      g.tap(attacker);
      g.tick(delay);
      g.tap(1 - attacker);
      for (const e of g.events) recordMotion(events, e);
      const pose = (t) =>
        motion(g.fighters[attacker], events[attacker], delay + t, 500);
      assert.equal(pose(Math.min(170, 800 - delay) + 20).frame, 3);
      assert.ok(pose(Math.min(170, 800 - delay) + 20).advance >= 95);
      assert.equal(pose(445).name, "idle");
      assert.equal(g.fighters[1 - attacker].hp, 100);
      g.tap(1 - attacker);
      g.tap(attacker);
      for (const e of g.events) recordMotion(events, e);
      assert.ok(pose(105).name.startsWith("block"));
    });
test("footwork stays continuous when a block interrupts the windup", () => {
  for (const delay of [180, 325, 550, 670, 760, 790]) {
    const f = { state: "attack", started: 0, until: 800, height: "mid" };
    const parry = {
      type: "parried",
      strike: "attack",
      started: 0,
      time: delay,
      height: "mid",
    };
    let last = 0;
    for (let t = 0; t < delay + 445; t += 8) {
      const { advance } =
        t < delay
          ? motion(f, null, t, 500)
          : motion({ state: "idle" }, parry, t, 500);
      assert.ok(
        Math.abs(advance - last) < 9,
        "step at " + t + "ms after block at " + delay,
      );
      last = advance;
    }
  }
});
