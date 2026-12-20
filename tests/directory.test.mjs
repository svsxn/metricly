import assert from "node:assert/strict";
import test from "node:test";
import { CUSTOMERS, breakdown } from "../src/data/customers.ts";
import { PAGE_SIZE, isAtRisk } from "../src/data/catalog.ts";
import {
  defaultFilters,
  directoryPage,
  matchingCustomers,
} from "../src/lib/directory.ts";

const directory = (filters = {}, page = 1) =>
  directoryPage(matchingCustomers(CUSTOMERS, { ...defaultFilters, ...filters }), page);

test("the complete directory is reachable, including the final partial page", () => {
  const matches = matchingCustomers(CUSTOMERS, defaultFilters);
  const { pageCount } = directoryPage(matches, 1);
  const ids = [];
  for (let page = 1; page <= pageCount; page++) {
    const result = directoryPage(matches, page);
    assert.equal(result.start, ids.length + 1);
    assert.ok(result.rows.length <= PAGE_SIZE);
    ids.push(...result.rows.map((row) => row.id));
    assert.equal(result.end, ids.length);
  }
  assert.deepEqual(
    ids,
    CUSTOMERS.map((row) => row.id),
  );
  assert.equal(directory({}, pageCount).rows.length, 2);
  assert.equal(directory({}, pageCount + 1).page, pageCount);
});

test("customer search trims, ignores case and finds records beyond page one by name or email", () => {
  const last = CUSTOMERS.at(-1);
  assert.equal(
    directory({ query: " " + last.name.toUpperCase() + " " }).rows[0].id,
    last.id,
  );
  assert.deepEqual(directory({ query: last.email }).rows, [last]);
  assert.deepEqual(directory({ query: "No-such-customer" }, 21), {
    rows: [],
    page: 1,
    pageCount: 1,
    total: 0,
    start: 0,
    end: 0,
  });
});

test("status, risk and plan filters compose before sorting and pagination", () => {
  const newest = CUSTOMERS[0].id;
  assert.equal(
    directory({ status: "Trial" }).total,
    breakdown(CUSTOMERS).statuses.Trial,
  );
  assert.equal(
    directory({ status: "risk" }).total,
    CUSTOMERS.filter(isAtRisk).length,
  );
  const matches = CUSTOMERS.filter(
    (row) => row.plan === "Pro" && row.status === "Active",
  ).reverse();
  const result = directory(
    { plan: "Pro", status: "Active", sort: "oldest" },
    2,
  );
  assert.equal(result.total, matches.length);
  assert.deepEqual(result.rows, matches.slice(PAGE_SIZE, 2 * PAGE_SIZE));
  assert.equal(CUSTOMERS[0].id, newest);
});

test("risk is a flag on active subscriptions and never a separate lifecycle status", () => {
  const active = matchingCustomers(CUSTOMERS, {
    ...defaultFilters,
    status: "Active",
  });
  const risk = matchingCustomers(CUSTOMERS, {
    ...defaultFilters,
    status: "risk",
  });
  assert.ok(risk.length > 0 && risk.length < active.length);
  assert.deepEqual(risk, active.filter(isAtRisk));
  assert.ok(
    risk.every(
      (account) =>
        account.status === "Active" &&
        account.lastActiveMinutesAgo >= 14 * 1440,
    ),
  );
});
