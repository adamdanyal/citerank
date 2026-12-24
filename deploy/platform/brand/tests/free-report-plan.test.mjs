// A free AI report buys no keyword data.
// Run with: node --test deploy/platform/brand/tests/free-report-plan.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { onFreeReport } from "../assets/server/src/lib/free-report-plan.js";

const workspace = (answer) => ({
	from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => answer }) }) }),
});

test("a workspace on its free report is recognised", async () => {
	assert.equal(await onFreeReport(workspace({ data: { plan: "check" }, error: null }), "w1"), true);
});

test("a workspace on a plan is not", async () => {
	for (const plan of ["lite", "starter", "growth", "enterprise"]) {
		assert.equal(await onFreeReport(workspace({ data: { plan }, error: null }), "w1"), false);
	}
});

test("a plan that cannot be read is not taken for a free report, so a paying workspace never goes without", async () => {
	assert.equal(await onFreeReport(workspace({ data: null, error: { message: "down" } }), "w1"), false);
	assert.equal(await onFreeReport(workspace({ data: null, error: null }), "w1"), false);
	assert.equal(await onFreeReport(workspace({ data: { plan: "check" }, error: null }), null), false);
});
