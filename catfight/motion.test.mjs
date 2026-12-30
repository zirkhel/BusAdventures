import { test } from "node:test";
import assert from "node:assert/strict";
import { motion } from "./motion.mjs";
import { defaults } from "./engine.mjs";
for (const [height, contact] of Object.entries({ high: 6, mid: 10, low: 15 })) {
  for (const state of ["attack", "counter"]) {
    test(
      state + " " + height + " warns until final 100ms, connects and retracts",
      () => {
        const until = defaults[state + "Ms"];
        const f = { state, started: 0, until, height };
        const poses = new Set();
        for (let t = 0; t < until; t++) {
          const [frame, , , warning] = motion(f, null, t, 500);
          assert.equal(warning !== undefined, t < until - 100);
          poses.add(frame);
        }
        assert.ok(poses.size >= 6);
        assert.equal(motion(f, null, until - 1, 500)[0], contact);
        const recovery = {
          ...f,
          state: "recovery",
          started: until,
          until: until + defaults.recoveryMs,
        };
        assert.equal(motion(recovery, null, until, 500)[0], contact);
        assert.equal(motion(recovery, null, recovery.until - 1, 500)[0], 0);
      },
    );
  }
}
test("KO settles after combat clock stops", () => {
  const f = { started: 30, state: "knockout", until: 30 };
  assert.equal(motion(f, null, 30, 500)[0], 23);
  assert.equal(motion(f, null, 700, 500)[0], 27);
});
