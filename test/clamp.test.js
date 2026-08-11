import assert from "node:assert/strict";
import test from "node:test";

import { clamp } from "../src/clamp.js";

test("returns the value when it is within the bounds", () => {
  assert.equal(clamp(5, 0, 10), 5);
});

test("returns the minimum when the value is below the lower bound", () => {
  assert.equal(clamp(-2, 0, 10), 0);
});

test("returns the maximum when the value exceeds the upper bound", () => {
  assert.equal(clamp(12, 0, 10), 10);
});
