import assert from "node:assert/strict";
import test from "node:test";
import { PRICES, REPORT_END, isAtRisk } from "../src/data/catalog.ts";
import {
  CUSTOMERS,
  TOTAL_CUSTOMERS,
  customersAt,
} from "../src/data/customers.ts";
import { createReport } from "../src/data/overview.ts";
import {
  DEFAULT_PERIOD,
  previousPeriod,
  periodSummary,
  presets,
  groupPoints,
  daysIn,
  activityTimestamp,
} from "../src/data/periods.ts";

const report = createReport(DEFAULT_PERIOD);
const {
  events: CUSTOMER_EVENTS,
  channels: CHANNELS,
  plans: PLAN_COUNTS,
  statuses: STATUS_COUNTS,
} = report;

test("historical usage preserves recorded zeroes on active accounts", () => {
  const zeroes = CUSTOMERS.filter(
    (c) => c.status === "Active" && c.usage === 0 && c.joined < REPORT_END,
  );
  assert.ok(zeroes.length > 0);
  const prior = new Map(customersAt("2026-11-29").map((c) => [c.id, c]));
  for (const customer of zeroes) {
    assert.equal(prior.get(customer.id).usage, 0);
  }
});

test("date picker summaries identify both years only when crossing January", () => {
  assert.equal(periodSummary(presets["Last 12 months"]), "Dec 1, 2025 – Nov 30, 2026");
  assert.equal(
    periodSummary({ from: "2025-12-31", to: "2026-01-01" }),
    "Dec 31, 2025 – Jan 1, 2026",
  );
  assert.equal(periodSummary(DEFAULT_PERIOD), "Nov 1 – 30");
  assert.equal(periodSummary({ from: REPORT_END, to: REPORT_END }), "Nov 30");
});

test("report timestamps count backwards from UTC close across years", () => {
  assert.equal(activityTimestamp("2026-01-01", 0), "2026-01-01T23:59:00.000Z");
  assert.equal(activityTimestamp("2026-01-01", 1439), "2026-01-01T00:00:00.000Z");
  assert.equal(activityTimestamp("2026-01-01", 1440), "2025-12-31T23:59:00.000Z");
});

test("demo lists have unique, stable row keys", () => {
  for (const list of [CUSTOMERS, CUSTOMER_EVENTS, CHANNELS]) {
    const keys = list.map((item) => item.id);
    assert.ok(keys.every(Boolean));
    assert.equal(new Set(keys).size, list.length);
  }
});

test("the last chart values agree with the summary and acquisition totals", () => {
  const latest = report.points.at(-1);
  assert.equal(latest.revenue, report.metrics.current.revenue);
  assert.equal(latest.users, report.metrics.current.users);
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
  const latest = report.metrics.current;
  assert.equal(report.range.to, REPORT_END);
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
    assert.ok(event.minutesAgo < 1440 * daysIn(DEFAULT_PERIOD));
  }
});

test("calendar months and rolling periods compare against the appropriate previous span", () => {
  assert.deepEqual(previousPeriod(DEFAULT_PERIOD), {
    from: "2026-10-01",
    to: "2026-10-31",
  });
  assert.deepEqual(previousPeriod({ from: "2026-01-01", to: "2026-03-31" }), {
    from: "2025-10-01",
    to: "2025-12-31",
  });
  assert.deepEqual(previousPeriod(presets["Last 7 days"]), {
    from: "2026-11-17",
    to: "2026-11-23",
  });
  assert.deepEqual(previousPeriod({ from: "2026-03-01", to: "2026-03-01" }), {
    from: "2026-02-28",
    to: "2026-02-28",
  });
});

test("customer history includes no future joins, activations or cancellations", () => {
  const past = createReport({ from: "2026-01-01", to: "2026-01-31" });
  assert.equal(
    past.accounts.length,
    CUSTOMERS.filter((c) => c.joined <= past.range.to).length,
  );
  for (const row of past.accounts) {
    const original = CUSTOMERS.find((c) => c.id === row.id);
    assert.ok(row.joined <= past.range.to);
    assert.equal(
      row.status,
      original.canceled && original.canceled <= past.range.to
        ? "Canceled"
        : original.activated && original.activated <= past.range.to
          ? "Active"
          : "Trial",
    );
    assert.equal(row.mrr, row.status === "Active" ? PRICES[row.plan] : 0);
    assert.ok(
      row.lastActiveMinutesAgo >= 0 && row.usage >= 0 && row.usage <= 1,
    );
  }
  assert.ok(past.recent.every((row) => row.joined >= past.range.from));
  assert.ok(
    past.events.every(
      (event) => event.minutesAgo >= 0 && event.minutesAgo < 31 * 1440,
    ),
  );
  assert.equal(
    past.metrics.current.atRisk,
    past.accounts.filter(isAtRisk).length,
  );
  assert.equal(
    past.metrics.current.users,
    past.channels.reduce((sum, c) => sum + c.amount, 0),
  );
});

test("daily and grouped charts reconcile to account balances, including partial periods", () => {
  const year = createReport(presets["Last 12 months"]);
  assert.equal(year.points.length, 365);
  for (const [interval, count] of [
    ["Daily", 365],
    ["Weekly", 53],
    ["Monthly", 12],
    ["Yearly", 2],
  ]) {
    const points = groupPoints(year.points, interval);
    assert.equal(points.length, count);
    assert.equal(points.at(-1).date, REPORT_END);
    for (const point of points.filter(
      (_, i) => interval !== "Daily" || i % 29 === 0,
    )) {
      const rows = customersAt(point.date);
      assert.equal(
        point.revenue,
        rows.reduce((sum, row) => sum + row.mrr, 0),
      );
      assert.equal(
        point.users,
        rows.reduce((sum, row) => sum + row.activeUsers, 0),
      );
    }
  }
});

test("trends use the same endpoints as the relative change, including zero baselines", () => {
  for (const period of [
    ...Object.values(presets),
    { from: "2026-07-14", to: "2026-07-14" },
  ]) {
    const { metrics, points } = createReport(period);
    assert.equal(points.length, daysIn(period));
    for (const metric of [...metrics.overview, ...metrics.customers]) {
      const baseline = metrics.baseline[metric.id];
      assert.equal(metric.trend[0].value, baseline);
      assert.equal(metric.trend.at(-1).value, metric.value);
      assert.equal(
        metric.change,
        baseline ? (metric.value - baseline) / baseline : null,
      );
      assert.ok(metric.trend.every((point) => Number.isFinite(point.value)));
    }
    assert.ok(
      metrics.current.conversion >= 0 && metrics.current.conversion <= 1,
    );
    assert.ok(metrics.current.churn >= 0 && metrics.current.churn <= 1);
  }
});

test("intermediate rate samples use a rolling period of comparable length", () => {
  const { metrics } = createReport(presets["Last 7 days"]);
  const middle = createReport({ from: "2026-11-20", to: "2026-11-26" });
  for (const metric of metrics.overview) {
    assert.equal(metric.trend[3].value, middle.metrics.current[metric.id]);
  }
});
