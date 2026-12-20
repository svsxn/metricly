import assert from "node:assert/strict";
import test from "node:test";
import {
  formatAxisTick,
  formatDate,
  formatDollars,
  formatMoney,
  formatNumber,
  formatPercent,
  formatShare,
  formatTimeAgo,
  getInitials,
} from "../src/lib/format.ts";

test("the dashboard rounds dollars, while MRR keeps cents", () => {
  assert.equal(formatDollars(24819.75), "$24,820");
  assert.equal(formatMoney(29), "$29.00");
  assert.equal(formatMoney(49.95), "$49.95");
  assert.equal(formatNumber(8492), "8,492");
});

test("chart ticks distinguish user counts from dollars and keep half steps", () => {
  assert.equal(formatAxisTick(0, "users"), "0");
  assert.equal(formatAxisTick(0, "revenue"), "$0");
  assert.equal(formatAxisTick(2500, "users"), "2.5k");
  assert.equal(formatAxisTick(6500, "revenue"), "$6.5k");
});

test("metric rates and acquisition shares use their own precision", () => {
  assert.equal(formatPercent(0.0684), "6.84%");
  assert.equal(formatPercent(-0.023), "-2.3%");
  assert.equal(formatShare(2892, 8492), "34.1%");
  assert.equal(formatShare(0, 0), "0.0%");
});

test("calendar dates and time labels stay stable at unit boundaries", () => {
  assert.equal(formatDate("2026-05-01"), "May 1, 2026");
  assert.equal(formatTimeAgo(0), "Just now");
  assert.equal(formatTimeAgo(59), "59m ago");
  assert.equal(formatTimeAgo(60), "1h ago");
  assert.equal(formatTimeAgo(1440), "1d ago");
  assert.equal(formatTimeAgo(1440 * 30), "1mo ago");
  assert.equal(formatTimeAgo(1440 * 365), "1y ago");
});

test("avatars use the first two words and ignore extra whitespace", () => {
  assert.equal(getInitials("  software   house ltd  "), "SH");
  assert.equal(getInitials("Metricly"), "M");
});
