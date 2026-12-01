import { PLAN_KEYS, PLANS } from "@workspace/config/plans";
import { TRIAL_DAYS, TRIAL_PLAN, TRIAL_RUNS_PER_DAY, timesADay } from "@workspace/config/trial";
import { describe, expect, it } from "vitest";
import { buildStripePlans } from "./plugin";
import { trialCheckoutParams } from "./trial";

describe("free trial", () => {
	it("is offered on one plan only", () => {
		const withTrial = buildStripePlans().filter((plan) => "freeTrial" in plan);
		expect(withTrial.map((plan) => plan.name)).toEqual([TRIAL_PLAN]);
		expect(withTrial[0]).toMatchObject({ freeTrial: { days: TRIAL_DAYS } });
		expect(PLAN_KEYS.length).toBeGreaterThan(1);
	});

	it("is withheld from a returning customer, who is billed from day one", () => {
		// The plugin spreads our subscription_data over the trial it would otherwise grant.
		const subscriptionData = { trial_period_days: TRIAL_DAYS, ...trialCheckoutParams(null).subscription_data };
		expect(subscriptionData.trial_period_days).toBeUndefined();
	});

	it("tells a new customer, on the page that takes the card, how often a trial is checked", () => {
		const params = trialCheckoutParams(TRIAL_DAYS);
		expect(params.subscription_data).toBeUndefined();
		const note = params.custom_text?.submit.message ?? "";
		expect(note).toContain(`${TRIAL_DAYS}-day free trial`);
		expect(note).toContain(timesADay(TRIAL_RUNS_PER_DAY));
		expect(note).toContain(timesADay(PLANS[TRIAL_PLAN].standardRunsPerDay));
	});
});
