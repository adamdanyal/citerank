// A free first check ends once the plan bought in its place is paid, and only a free check does.
// Run with: node --test deploy/platform/brand/tests/free-check.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { endFreeCheck, isFreeCheck, leftWithoutPlan, runsFreeCheck } from "../assets/web/src/lib/billing/free-check.ts";

/** Stand-ins for Stripe and the database that record what they were asked to do. */
function stripe(subscription, { fails = false } = {}) {
	const calls = [];
	return {
		calls,
		subscriptions: {
			retrieve: async (id) => {
				calls.push(["retrieve", id]);
				if (fails) throw new Error("Stripe did not answer");
				return subscription;
			},
			cancel: async (id) => {
				calls.push(["cancel", id]);
				return { ...subscription, status: "canceled" };
			},
		},
	};
}

function database(error = null) {
	const written = [];
	const query = {
		from: (table) => {
			written.push({ table, where: {} });
			return query;
		},
		update: (values) => {
			written.at(-1).values = values;
			return query;
		},
		eq: (column, value) => {
			written.at(-1).where[column] = value;
			return written.at(-1).where.stripe_subscription_id ? Promise.resolve({ error }) : query;
		},
	};
	return { ...query, written };
}

const quiet = async (run) => {
	const original = console.error;
	console.error = () => {};
	try {
		return await run();
	} finally {
		console.error = original;
	}
};

test("a subscription is a free check only when it says so", () => {
	assert.equal(isFreeCheck({ free_check: "1" }), true);
	assert.equal(isFreeCheck({ plan_id: "lite" }), false);
	assert.equal(isFreeCheck(null), false);
});

test("a running free check is cancelled in Stripe and marked ended on the workspace", async () => {
	const client = stripe({ status: "trialing", metadata: { free_check: "1" } });
	const db = database();
	assert.equal(await endFreeCheck(client, db, "org-1", "sub-1"), true);
	assert.deepEqual(client.calls, [
		["retrieve", "sub-1"],
		["cancel", "sub-1"],
	]);
	assert.equal(db.written.length, 1);
	assert.equal(db.written[0].table, "organizations");
	assert.deepEqual(db.written[0].values, { subscription_status: "canceled", cancel_at_period_end: false });
	assert.deepEqual(db.written[0].where, { id: "org-1", stripe_subscription_id: "sub-1" });
});

test("a paid plan or a card trial is never cancelled", async () => {
	const client = stripe({ status: "trialing", metadata: { plan_id: "starter" } });
	const db = database();
	assert.equal(await endFreeCheck(client, db, "org-1", "sub-1"), false);
	assert.deepEqual(client.calls, [["retrieve", "sub-1"]]);
	assert.equal(db.written.length, 0);
});

test("a free check Stripe already ended is only marked ended", async () => {
	const client = stripe({ status: "canceled", metadata: { free_check: "1" } });
	const db = database();
	assert.equal(await endFreeCheck(client, db, "org-1", "sub-1"), true);
	assert.deepEqual(client.calls, [["retrieve", "sub-1"]]);
	assert.equal(db.written.length, 1);
});

test("when Stripe or the database fails, nothing is reported as ended", async () => {
	assert.equal(await quiet(() => endFreeCheck(stripe({}, { fails: true }), database(), "org-1", "sub-1")), false);
	const client = stripe({ status: "trialing", metadata: { free_check: "1" } });
	assert.equal(await quiet(() => endFreeCheck(client, database({ message: "timeout" }), "org-1", "sub-1")), false);
});

test("a plan can be bought beside a free check that is still running, and beside nothing else", async () => {
	assert.equal(await runsFreeCheck(stripe({ status: "trialing", metadata: { free_check: "1" } }), "sub_1"), true);
	assert.equal(await runsFreeCheck(stripe({ status: "canceled", metadata: { free_check: "1" } }), "sub_1"), false);
	assert.equal(await runsFreeCheck(stripe({ status: "trialing", metadata: {} }), "sub_1"), false);
	assert.equal(await runsFreeCheck(stripe({ status: "active", metadata: { plan_id: "starter" } }), "sub_1"), false);
});

test("when Stripe does not answer, the subscription is not taken for a free check", async () => {
	assert.equal(await runsFreeCheck(stripe({ status: "trialing", metadata: { free_check: "1" } }, { fails: true }), "sub_1"), false);
});

test("the plans e-mail is owed when the check that ended is still the workspace's subscription, not when a plan took its place", () => {
	assert.equal(leftWithoutPlan("sub_check", "sub_check"), true);
	assert.equal(leftWithoutPlan("sub_check", null), true);
	assert.equal(leftWithoutPlan("sub_check", "sub_plan"), false);
});
