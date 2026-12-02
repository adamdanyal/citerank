import { PLAN_KEYS, PLANS } from "@workspace/config/plans";
import { TRIAL_DAYS, TRIAL_PLANS, TRIAL_RUNS_PER_DAY, timesADay } from "@workspace/config/trial";
import { describe, expect, it } from "vitest";
import { buildStripePlans } from "./plugin";
import { trialCheckoutParams } from "./trial";

describe("free trial", () => {
	it("is offered on the entry plans only", () => {
		const withTrial = buildStripePlans().filter((plan) => "freeTrial" in plan);
		expect(withTrial.map((plan) => plan.name)).toEqual([...TRIAL_PLANS]);
		for (const plan of withTrial) expect(plan).toMatchObject({ freeTrial: { days: TRIAL_DAYS } });
		expect(PLAN_KEYS.length).toBeGreaterThan(TRIAL_PLANS.length);
	});

	it("is withheld from a returning customer, who is billed from day one", () => {
		// The plugin spreads our subscription_data over the trial it would otherwise grant.
		for (const plan of TRIAL_PLANS) {
			const subscriptionData = { trial_period_days: TRIAL_DAYS, ...trialCheckoutParams(plan, null).subscription_data };
			expect(subscriptionData.trial_period_days).toBeUndefined();
		}
	});

	it("tells a new customer, on the page that takes the card, when a trial is checked less often than the plan", () => {
		const params = trialCheckoutParams("basic", TRIAL_DAYS);
		expect(params.subscription_data).toBeUndefined();
		const note = params.custom_text?.submit.message ?? "";
		expect(note).toContain(timesADay(TRIAL_RUNS_PER_DAY));
		expect(note).toContain(timesADay(PLANS.basic.standardRunsPerDay));
	});

	it("says nothing about the rate on a plan that paying does not speed up", () => {
		expect(trialCheckoutParams("starter", TRIAL_DAYS)).toEqual({});
	});
});
