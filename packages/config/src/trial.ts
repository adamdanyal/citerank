/**
 * The free trial: one plan, a card up front, and slower sampling until the
 * first payment, so a trial costs a fraction of a paid week to run.
 */

import { PLANS, type PlanKey } from "./plans";

export const TRIAL_PLAN: PlanKey = "basic";

export const TRIAL_DAYS = 7;

export const TRIAL_RUNS_PER_DAY = 1;

export interface TrialTermsSnapshot {
	status: string;
	periodStart?: Date | null;
	trialEnd?: Date | null;
}

/**
 * Trial sampling lasts until money arrives, not until the trial's last day. A
 * card that declines the first charge leaves the subscription past_due inside
 * the billing period that began when the trial ended; any later period means
 * an earlier one was paid for.
 */
export function isOnTrialTerms(subscription: TrialTermsSnapshot | null): boolean {
	if (!subscription) return false;
	if (subscription.status === "trialing") return true;
	if (subscription.status !== "past_due") return false;
	const { periodStart, trialEnd } = subscription;
	return Boolean(periodStart && trialEnd && periodStart.getTime() <= trialEnd.getTime());
}

/** "once a day", "4 times a day": how every screen states a sampling rate in a sentence. */
export function timesADay(runsPerDay: number): string {
	return runsPerDay === 1 ? "once a day" : `${runsPerDay} times a day`;
}

/** Worded for someone who has not used the product yet, so it never says "prompts" or "sampling". */
export const TRIAL_RATE_NOTE = `In the free ${TRIAL_DAYS} days we ask the AI tools your questions ${timesADay(TRIAL_RUNS_PER_DAY)}. When you start paying on day ${TRIAL_DAYS + 1}, ${timesADay(PLANS[TRIAL_PLAN].standardRunsPerDay)}.`;
