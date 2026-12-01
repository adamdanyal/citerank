import { PLANS } from "@workspace/config/plans";
import { TRIAL_DAYS, TRIAL_PLAN, TRIAL_RUNS_PER_DAY, timesADay } from "@workspace/config/trial";

const plan = PLANS[TRIAL_PLAN];

export const TRIAL_OFFER = `Try ${plan.name} free for ${TRIAL_DAYS} days`;

export const TRIAL_OFFER_WITH_PRICE = `${TRIAL_OFFER}, then $${plan.monthlyPriceUsd} a month.`;

/** The site's main sign-up button, so the button itself says what starting costs. */
export const TRIAL_BUTTON = `Start ${TRIAL_DAYS}-day free trial`;

/** Goes wherever the trial is offered beside the plans, so nobody starts one expecting the paid rate. */
export const TRIAL_RATE_NOTE = `The free trial checks ${timesADay(TRIAL_RUNS_PER_DAY)}. Paid plans check ${timesADay(plan.standardRunsPerDay)}.`;

export function planButtonLabel(key: string, name: string): string {
	return key === TRIAL_PLAN ? "Start free trial" : `Get ${name}`;
}
