/**
 * The free trial: the entry plans, a card up front, and no more than one check
 * a day until the first payment, so a trial costs a fraction of a paid week to run.
 */

import { PLANS, type PlanKey } from "./plans";

export const TRIAL_PLANS: readonly PlanKey[] = ["starter", "basic"];

export const TRIAL_DAYS = 7;

export const TRIAL_RUNS_PER_DAY = 1;

export function hasTrial(plan: string): boolean {
	return TRIAL_PLANS.some((key) => key === plan);
}

const TRIAL_NAMES = TRIAL_PLANS.map((key) => PLANS[key].name);

/** "Starter or Basic", where a customer picks one; "Starter and Basic", where a sentence is about both. */
export const TRIAL_PLAN_NAMES = new Intl.ListFormat("en", { type: "disjunction" }).format(TRIAL_NAMES);
export const TRIAL_PLAN_NAMES_TOGETHER = new Intl.ListFormat("en", { type: "conjunction" }).format(TRIAL_NAMES);

export const TRIAL_ENTRY_PRICE_USD = Math.min(...TRIAL_PLANS.map((key) => PLANS[key].monthlyPriceUsd));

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

function speedsUpWhenPaid(plan: PlanKey): boolean {
	return PLANS[plan].standardRunsPerDay > TRIAL_RUNS_PER_DAY;
}

// Worded for someone who has not used the product yet, so neither says "prompts" or "sampling".
const IN_THE_FREE_DAYS = `In the free ${TRIAL_DAYS} days we ask the AI tools your questions ${timesADay(TRIAL_RUNS_PER_DAY)}.`;
const WHEN_PAYING_STARTS = `When you start paying on day ${TRIAL_DAYS + 1}`;

/** For a screen about one plan. Null when paying changes nothing about how often that plan asks. */
export function trialRateNote(plan: PlanKey): string | null {
	if (!speedsUpWhenPaid(plan)) return null;
	return `${IN_THE_FREE_DAYS} ${WHEN_PAYING_STARTS}, ${timesADay(PLANS[plan].standardRunsPerDay)}.`;
}

function afterTheTrial(plan: PlanKey): string {
	const { name, standardRunsPerDay } = PLANS[plan];
	return `${name} ${speedsUpWhenPaid(plan) ? "asks" : "stays at"} ${timesADay(standardRunsPerDay)}`;
}

const AFTER_THE_TRIAL = new Intl.ListFormat("en", { type: "conjunction" }).format(
	[...TRIAL_PLANS].sort((a, b) => Number(speedsUpWhenPaid(b)) - Number(speedsUpWhenPaid(a))).map(afterTheTrial),
);

/** For a screen that shows every trial plan side by side. */
export const TRIAL_RATE_NOTE = `${IN_THE_FREE_DAYS} ${WHEN_PAYING_STARTS}, ${AFTER_THE_TRIAL}.`;
