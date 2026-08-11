import assert from "node:assert/strict";
import test from "node:test";

import { absoluteDifference } from "../src/absolute-difference.js";

test("returns the difference when the left value is greater", () => {
  assert.equal(absoluteDifference(10, 4), 6);
});

test("returns a non-negative difference when the right value is greater", () => {
  assert.equal(absoluteDifference(4, 10), 6);
});

test("returns zero when both values are equal", () => {
  assert.equal(absoluteDifference(7, 7), 0);
});
