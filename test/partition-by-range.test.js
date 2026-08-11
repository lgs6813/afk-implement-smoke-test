import assert from "node:assert/strict";
import test from "node:test";

import { partitionByRange } from "../src/partition-by-range.js";

test("partitions values around inclusive bounds without changing the input", () => {
  const values = [-2, 0, 5, 10, 12];
  const originalValues = [...values];

  assert.deepEqual(partitionByRange(values, 0, 10), {
    below: [-2],
    within: [0, 5, 10],
    above: [12],
  });
  assert.deepEqual(values, originalValues);
});
