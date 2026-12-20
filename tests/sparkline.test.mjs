import assert from "node:assert/strict";
import test from "node:test";
import { sparkline } from "../src/lib/sparkline.ts";

test("short or flat series never draw a false trend", () => {
  assert.equal(sparkline([]), null);
  assert.equal(sparkline([4]), null);
  assert.deepEqual(sparkline([4, 4]), {
    path: "M0 50C1 50 2 50 3 50",
    width: 3,
    end: 50,
  });
});

test("sparkline endpoints follow the data and the curve stays within each interval", () => {
  const values = [10, 90, 92, 0, 100, 100, 75];
  const { path, width, end } = sparkline(values);
  assert.equal(width, 18);
  assert.equal(end, 25);
  const [start, ...segments] = path.split("C");
  assert.equal(start, "M0 90");
  assert.equal(segments.length, values.length - 1);
  segments.forEach((segment, i) => {
    const [, a, , b, x, y] = segment.split(" ").map(Number);
    const previous = 100 - values[i];
    assert.equal(x, (i + 1) * 3);
    assert.equal(y, 100 - values[i + 1]);
    for (const control of [a, b]) {
      assert.ok(control >= Math.min(y, previous) && control <= Math.max(y, previous));
    }
  });
});
