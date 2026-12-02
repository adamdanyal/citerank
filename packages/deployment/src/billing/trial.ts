/**
 * The plugin grants a plan's trial once per organization. A trial is for a new
 * customer, and anyone can create a second organization, so it is narrowed
 * here to once per person.
 */

import { isPlanKey } from "@workspace/config/plans";
import { ORG_ADMIN_ROLES } from "@workspace/config/roles";
import { hasTrial, TRIAL_DAYS, trialRateNote } from "@workspace/config/trial";
import { db } from "@workspace/lib/db/db";
import { member, subscription } from "@workspace/lib/db/schema";
import { and, eq, inArray, isNotNull, or } from "drizzle-orm";

/**
 * A row only gets its Stripe subscription once a checkout completes, so
 * abandoned checkouts don't count. The trial columns repeat the plugin's own
 * test: this must never offer a trial the plugin would then withhold.
 */
export async function hasBeenCustomer(userId: string, organizationId: string): Promise<boolean> {
	const organizationsRun = db
		.select({ id: member.organizationId })
		.from(member)
		.where(and(eq(member.userId, userId), inArray(member.role, [...ORG_ADMIN_ROLES])));
	const [row] = await db
		.select({ id: subscription.id })
		.from(subscription)
		.where(
			and(
				or(
					isNotNull(subscription.stripeSubscriptionId),
					isNotNull(subscription.trialStart),
					isNotNull(subscription.trialEnd),
					eq(subscription.status, "trialing"),
				),
				or(eq(subscription.referenceId, organizationId), inArray(subscription.referenceId, organizationsRun)),
			),
		)
		.limit(1);
	return row !== undefined;
}

/** How many free days this buyer's first checkout of a trial plan starts with; null for a past customer. */
export async function trialDaysFor(userId: string, organizationId: string): Promise<number | null> {
	return (await hasBeenCustomer(userId, organizationId)) ? null : TRIAL_DAYS;
}

/** How many free days this buyer's checkout of `plan` starts with; null when it bills from day one. */
export async function trialDaysOffered(input: {
	plan: string;
	userId: string;
	organizationId: string;
}): Promise<number | null> {
	return hasTrial(input.plan) ? trialDaysFor(input.userId, input.organizationId) : null;
}

interface TrialCheckoutParams {
	subscription_data?: { trial_period_days: undefined };
	custom_text?: { submit: { message: string } };
}

/**
 * Merged into the Checkout Session. The plugin spreads `subscription_data` over
 * its own, so an undefined `trial_period_days` is what withholds the plan's trial.
 */
export function trialCheckoutParams(plan: string, trialDays: number | null): TrialCheckoutParams {
	if (trialDays === null) return { subscription_data: { trial_period_days: undefined } };
	const note = isPlanKey(plan) ? trialRateNote(plan) : null;
	return note ? { custom_text: { submit: { message: note } } } : {};
}
