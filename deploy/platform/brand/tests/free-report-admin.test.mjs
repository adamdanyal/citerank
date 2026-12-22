// The staff page's figures for the free reports made in accounts: what each cost and whether a plan followed.
// Run with: node --test deploy/platform/brand/tests/free-report-admin.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { ANSWER_COST_USD, isOwnWorkspace, summarizeFreeReports } from "../assets/web/src/lib/billing/free-report-admin.ts";

const NOW = new Date("2026-12-22T18:00:00Z");
const run = (over) => ({
	brand: "Brewline Coffee",
	domain: "brewline.com",
	at: "2026-12-22T10:00:00Z",
	answers: 60,
	named: 6,
	aiUsd: 0.05,
	plan: "check",
	status: "trialing",
	...over,
});

test("a report costs its answers at the measured rate plus the AI its setup logged", () => {
	const { rows } = summarizeFreeReports([run({})], NOW);
	assert.equal(rows[0].costUsd.toFixed(4), (60 * ANSWER_COST_USD + 0.05).toFixed(4));
});

test("says whether the free day is running, a plan was bought, or none was", () => {
	const { rows } = summarizeFreeReports(
		[
			run({ brand: "A", at: "2026-12-22T12:00:00Z" }),
			run({ brand: "B", at: "2026-12-22T11:00:00Z", plan: "starter", status: "active" }),
			run({ brand: "C", at: "2026-12-22T10:00:00Z", plan: "check", status: "canceled" }),
			run({ brand: "D", at: "2026-12-22T09:00:00Z", plan: "lite", status: "canceled" }),
		],
		NOW,
	);
	assert.deepEqual(
		rows.map((row) => [row.brand, row.state, row.plan]),
		[
			["A", "running", null],
			["B", "bought", "starter"],
			["C", "ended", null],
			["D", "ended", null],
		],
	);
});

test("lists the newest report first and counts today and this month apart", () => {
	const stats = summarizeFreeReports(
		[
			run({ brand: "Old", at: "2026-11-30T23:00:00Z" }),
			run({ brand: "Yesterday", at: "2026-12-21T23:00:00Z", plan: "lite", status: "active" }),
			run({ brand: "Today", at: "2026-12-22T01:00:00Z" }),
		],
		NOW,
	);
	assert.deepEqual(stats.rows.map((row) => row.brand), ["Today", "Yesterday", "Old"]);
	assert.equal(stats.today, 1);
	assert.equal(stats.month.reports, 2);
	assert.equal(stats.month.bought, 1);
	assert.equal(stats.month.costUsd.toFixed(4), (2 * (60 * ANSWER_COST_USD + 0.05)).toFixed(4));
});

test("is empty, not broken, with no report", () => {
	assert.deepEqual(summarizeFreeReports([], NOW), { today: 0, month: { reports: 0, costUsd: 0, bought: 0 }, rows: [] });
});

test("carries each report's website to its row", () => {
	const { rows } = summarizeFreeReports([run({}), run({ brand: "No site", domain: null, at: "2026-12-22T09:00:00Z" })], NOW);
	assert.deepEqual(rows.map((row) => row.domain), ["brewline.com", null]);
});

test("leaves out a workspace whose people all sign in with an address of ours, and keeps a customer's", () => {
	assert.equal(isOwnWorkspace(["team+walk@citerank.com"]), true);
	assert.equal(isOwnWorkspace(["team@CiteRank.com", "sam@example.com"]), false);
	assert.equal(isOwnWorkspace(["sam@example.com"]), false);
	assert.equal(isOwnWorkspace(["sam@notciterank.com.example.org"]), false);
	assert.equal(isOwnWorkspace([]), false);
});
