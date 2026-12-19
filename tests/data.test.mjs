import assert from "node:assert/strict";
import test from "node:test";
import { PRICES, REPORT_END, isAtRisk } from "../src/data/catalog.ts";
import { OVERVIEW_METRICS, CUSTOMER_METRICS } from "../src/data/stats.ts";
import {
  CUSTOMERS,
  TOTAL_CUSTOMERS,
  PLAN_COUNTS,
  STATUS_COUNTS,
} from "../src/data/customers.ts";
import {
  ACTIVE_USERS,
  ACTIVITIES,
  CUSTOMER_EVENTS,
  HISTORY,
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

test("each row belongs to one plan and lifecycle stage, and only paying accounts generate MRR", () => {
  assert.equal(TOTAL_CUSTOMERS, 2486);
  assert.equal(new Set(CUSTOMERS.map((c) => c.email)).size, TOTAL_CUSTOMERS);
  for (const [field, counts] of [
    ["status", STATUS_COUNTS],
    ["plan", PLAN_COUNTS],
  ]) {
    for (const [key, value] of Object.entries(counts)) {
      assert.equal(value, CUSTOMERS.filter((c) => c[field] === key).length);
    }
    assert.equal(
      Object.values(counts).reduce((a, b) => a + b),
      TOTAL_CUSTOMERS,
    );
  }
  for (const c of CUSTOMERS) {
    assert.ok(c.joined <= REPORT_END);
    assert.ok(
      c.lastActiveMinutesAgo >= 0 &&
        c.lastActiveMinutesAgo <
          (Date.parse(REPORT_END) - Date.parse(c.joined)) / 60000 + 1440,
    );
    assert.equal(c.mrr, c.status === "Active" ? PRICES[c.plan] : 0);
    assert.equal(
      c.status,
      c.canceled ? "Canceled" : c.activated ? "Active" : "Trial",
    );
    if (c.activated)
      assert.ok(c.joined <= c.activated && c.activated <= REPORT_END);
    if (c.canceled)
      assert.ok(c.activated <= c.canceled && c.canceled <= REPORT_END);
  }
});

test("customer totals, active users, revenue and recent events reconcile to the directory", () => {
  const latest = HISTORY.at(-1);
  assert.equal(latest.end, REPORT_END);
  assert.equal(latest.customers, TOTAL_CUSTOMERS);
  assert.equal(latest.subscriptions, STATUS_COUNTS.Active);
  assert.equal(latest.trials, STATUS_COUNTS.Trial);
  assert.equal(latest.atRisk, CUSTOMERS.filter(isAtRisk).length);
  assert.equal(
    latest.revenue,
    CUSTOMERS.reduce((total, row) => total + row.mrr, 0),
  );
  for (const channel of CHANNELS) {
    assert.equal(
      channel.amount,
      CUSTOMERS.filter((row) => row.channel === channel.id).reduce(
        (total, row) => total + row.activeUsers,
        0,
      ),
    );
  }
  for (const event of CUSTOMER_EVENTS) {
    const row = CUSTOMERS.find((row) => row.id === event.customerId);
    assert.equal(row.name, event.customer);
    assert.ok(event.minutesAgo >= row.lastActiveMinutesAgo);
    assert.ok(
      ACTIVITIES.some(
        (activity) =>
          activity.customerId === row.id &&
          activity.minutesAgo === event.minutesAgo,
      ),
    );
  }
});

test("each trend and comparison follows its own 12 monthly observations", () => {
  assert.equal(HISTORY.length, 12);
  for (const metric of [...OVERVIEW_METRICS, ...CUSTOMER_METRICS]) {
    const series = HISTORY.map((snapshot) => snapshot[metric.id]);
    assert.deepEqual(
      metric.trend.map((point) => point.value),
      series,
    );
    assert.equal(metric.value, series.at(-1));
    assert.equal(
      metric.change,
      (series.at(-1) - series.at(-2)) / series.at(-2),
    );
  }
  for (const month of HISTORY) {
    const rows = CUSTOMERS.filter((row) => row.joined <= month.end);
    assert.equal(month.customers, rows.length);
    assert.equal(
      month.subscriptions,
      rows.filter(
        (row) =>
          row.activated &&
          row.activated <= month.end &&
          (!row.canceled || row.canceled > month.end),
      ).length,
    );
    assert.ok(month.conversion >= 0 && month.conversion <= 1);
    assert.ok(month.churn >= 0 && month.churn <= 1);
  }
});
