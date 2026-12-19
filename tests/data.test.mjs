import assert from "node:assert/strict";
import test from "node:test";
import { CUSTOMERS, CUSTOMER_EVENTS } from "../src/data/customers.ts";
import {
  ACTIVE_USERS,
  ACTIVITIES,
  CHANNELS,
  MONTHLY_METRICS,
  MONTHLY_REVENUE,
} from "../src/data/overview.ts";

test("demo lists have unique, stable row keys", () => {
  for (const list of [CUSTOMERS, CUSTOMER_EVENTS, ACTIVITIES, CHANNELS]) {
    const keys = list.map((item) => item.id);
    assert.ok(keys.every(Boolean));
    assert.equal(new Set(keys).size, list.length);
  }
});

test("the last chart values agree with the summary and acquisition totals", () => {
  const latest = MONTHLY_METRICS.at(-1);
  assert.equal(latest.revenue, MONTHLY_REVENUE);
  assert.equal(latest.users, ACTIVE_USERS);
  assert.equal(
    latest.users,
    CHANNELS.reduce((sum, item) => sum + item.amount, 0),
  );
});

test("the customer preview is newest first with valid dates and usage ratios", () => {
  const dates = CUSTOMERS.map(({ joined }) => Date.parse(joined));
  assert.ok(dates.every(Number.isFinite));
  assert.deepEqual(
    dates,
    dates.toSorted((a, b) => b - a),
  );
  assert.ok(CUSTOMERS.every(({ usage }) => usage >= 0 && usage <= 1));
});
