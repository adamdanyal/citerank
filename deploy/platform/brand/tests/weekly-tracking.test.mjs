// A plan without daily checks has its brands checked once a week.
// Run with: node --test deploy/platform/brand/tests/weekly-tracking.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { weeklyCheckDue, weeklyCheckIsDue } from "../assets/server/src/lib/weekly-tracking.js";

const NOW = Date.parse("2027-01-15T06:00:00Z");
const daysAgo = (days) => new Date(NOW - days * 24 * 60 * 60 * 1000).toISOString();

/** A stand-in for the database that answers with the given rows, or fails. */
function db(rows, error = null) {
	const asked = {};
	const query = {
		from: (table) => Object.assign(query, { table }),
		select: () => query,
		eq: (column, value) => {
			asked[column] = value;
			return query;
		},
		in: (column, values) => {
			asked[column] = values;
			return query;
		},
		order: () => query,
		limit: () => Promise.resolve({ data: rows, error }),
	};
	return { ...query, asked };
}

test("a brand that has never been checked is due", () => {
	assert.equal(weeklyCheckDue(null, NOW), true);
});

test("a brand checked yesterday or three days ago waits", () => {
	assert.equal(weeklyCheckDue(daysAgo(1), NOW), false);
	assert.equal(weeklyCheckDue(daysAgo(3), NOW), false);
	assert.equal(weeklyCheckDue(daysAgo(6), NOW), false);
});

test("a brand checked a week ago is due, also when that run started a little late", () => {
	assert.equal(weeklyCheckDue(daysAgo(7), NOW), true);
	assert.equal(weeklyCheckDue(daysAgo(6.9), NOW), true);
	assert.equal(weeklyCheckDue(daysAgo(30), NOW), true);
});

test("only the brand's own tracking runs that did not fail count as a check", async () => {
	const store = db([{ created_at: daysAgo(2) }]);
	assert.equal(await weeklyCheckIsDue(store, "brand-1", null, NOW), false);
	assert.equal(store.asked.brand_id, "brand-1");
	assert.equal(store.asked.type, "tracking");
	assert.deepEqual(store.asked.status, ["waiting", "active", "completed"]);
});

test("a brand with no counted run is due", async () => {
	assert.equal(await weeklyCheckIsDue(db([]), "brand-1", null, NOW), true);
});

test("a failed read skips the brand tonight and is logged", async () => {
	const logged = [];
	const logger = { error: (details, message) => logged.push({ details, message }) };
	assert.equal(await weeklyCheckIsDue(db(null, { message: "timeout" }), "brand-1", logger, NOW), false);
	assert.equal(logged.length, 1);
	assert.equal(logged[0].details.brandId, "brand-1");
});
