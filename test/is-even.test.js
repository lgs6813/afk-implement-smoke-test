import assert from "node:assert/strict";
import test from "node:test";

import { isEven } from "../src/is-even.js";

test("returns true for an even integer", () => {
  assert.equal(isEven(4), true);
});

test("returns false for an odd integer", () => {
  assert.equal(isEven(3), false);
});
