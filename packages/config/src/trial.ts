/**
 * The free trial: one plan, a card up front, and slower sampling until the
 * first payment, so a trial costs a fraction of a paid week to run.
 */

import type { PlanKey } from "./plans";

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
