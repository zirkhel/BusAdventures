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
          assert.equal(frame === 3, t >= until - 100);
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
        assert.deepEqual([...poses], [0, 1, 2, 3, 4, 5]);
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
