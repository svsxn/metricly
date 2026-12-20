import assert from "node:assert/strict";
import test from "node:test";
import { createReport } from "../src/data/overview.ts";
import {
  activityCsv,
  channelCsv,
  customerCsv,
  csv,
  dailyCsv,
  summaryCsv,
} from "../src/lib/exports.ts";
import { matchingCustomers, defaultFilters } from "../src/lib/directory.ts";
import { formatPercent } from "../src/lib/format.ts";

const report = createReport({ from: "2026-10-01", to: "2026-10-31" });
const rows = (file) => file.trimEnd().split("\r\n");

test("CSV cells preserve commas, quotes and line breaks and escape spreadsheet formulas", () => {
  assert.equal(
    csv([["North, Inc.", 'a"b', "line\nbreak", "=1+1", " +SUM(A1)", -3]]),
    '"North, Inc.","a""b","line\nbreak",\'=1+1,\' +SUM(A1),-3\r\n',
  );
});
test("customer CSV contains every filtered result in directory order", () => {
  const matches = matchingCustomers(report.accounts, {
    ...defaultFilters,
    status: "risk",
    sort: "oldest",
  });
  const entries = rows(customerCsv(matches, report.range.to)).slice(1);
  assert.ok(entries.length > 6);
  assert.equal(entries.length, report.metrics.current.atRisk);
  assert.deepEqual(
    entries.map((row) => row.split(",")[2]),
    matches.map((c) => c.email),
  );
  assert.ok(
    entries.every(
      (line) =>
        line.startsWith(report.range.to) && line.includes(",Active,Yes,"),
    ),
  );
});
test("CSV usage matches the displayed percentage for historical accounts", () => {
  const entries = rows(customerCsv(report.accounts, report.range.to)).slice(1);
  assert.ok(report.accounts.some((c) => formatPercent(c.usage) === "7.14%"));
  entries.forEach((entry, i) => {
    assert.equal(entry.split(",")[7] + "%", formatPercent(report.accounts[i].usage));
  });
});

test("report downloads reflect selected dates and reconcile balances", () => {
  const summary = rows(summaryCsv(report));
  assert.equal(summary.length, 3);
  assert.ok(summary[1].startsWith("2026-10-01,2026-10-31,47633,"));
  assert.ok(summary[2].startsWith("2026-09-01,2026-09-30,"));
  const daily = rows(dailyCsv(report));
  assert.equal(daily.length, 32);
  assert.equal(
    daily.at(-1),
    [
      "2026-10-31",
      report.metrics.current.revenue,
      report.metrics.current.users,
    ].join(","),
  );
  const channels = rows(channelCsv(report)).slice(1);
  assert.equal(
    channels.reduce((sum, line) => sum + Number(line.split(",").at(-1)), 0),
    report.metrics.current.revenue,
  );
  const events = rows(activityCsv(report)).slice(1);
  assert.ok(
    events.length > 5 && events.every((line) => line.startsWith("2026-10-")),
  );
});
