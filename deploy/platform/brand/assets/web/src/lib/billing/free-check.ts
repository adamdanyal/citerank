import type Stripe from 'stripe';
import type { supabaseAdmin } from '@/lib/supabase/admin';

/*
 * The free first check: a new account's own questions, asked once on the two
 * AI tools Starter checks (ChatGPT and Google AI Overviews), so the report
 * shows what that plan keeps up to date, before any plan is chosen and with
 * no card. It is a one-day Stripe subscription that ends by itself, so every
 * part of the app that reads the workspace's plan meets a plan it knows, and
 * the workspace is read-only afterwards as after any plan that ended.
 */

/** The plan a workspace is on for the day of its check (config/plans.ts): not for sale. */
export const FREE_CHECK_PLAN = 'check';

/** The plan whose Stripe price the one-day subscription sits on. Nothing is charged on it. */
export const FREE_CHECK_PRICE_PLAN = 'lite';

export const FREE_CHECK_DAYS = 1;

/** On the subscription's metadata: what the webhook and the trial reminder read. */
export const FREE_CHECK_METADATA_KEY = 'free_check';

export function isFreeCheck(metadata: Record<string, string> | null | undefined): boolean {
  return metadata?.[FREE_CHECK_METADATA_KEY] === '1';
}

/**
 * Whether a free check that ended leaves its workspace without a plan, which
 * is when the e-mail with the plans is owed. A plan bought in its place has
 * put its own subscription in the workspace's row by then. Stripe gives a
 * check that ended by itself the same reason as one ended on request
 * (`cancellation_requested`), so the reason cannot tell the two apart.
 */
export function leftWithoutPlan(
  endedSubscriptionId: string,
  workspaceSubscriptionId: string | null | undefined,
): boolean {
  return !workspaceSubscriptionId || workspaceSubscriptionId === endedSubscriptionId;
}

/**
 * Whether the subscription is a free first check still running: a plan may
 * be bought beside it, and takes its place once it is paid. False when Stripe
 * does not answer, so a purchase is then held back as for any subscription.
 */
export async function runsFreeCheck(
  client: Pick<Stripe, 'subscriptions'>,
  subscriptionId: string,
): Promise<boolean> {
  try {
    const subscription = await client.subscriptions.retrieve(subscriptionId);
    return isFreeCheck(subscription.metadata) && subscription.status === 'trialing';
  } catch (err) {
    console.error('[free-check] Could not read the subscription:', err);
    return false;
  }
}

/**
 * Ends a free first check now, in Stripe and in the organization's row while
 * the row still names it: called once the plan bought in its place is paid,
 * so pressing a plan's button and leaving Stripe's page changes nothing.
 * False when the subscription is not a free check (nothing changes) or could
 * not be ended.
 */
export async function endFreeCheck(
  client: Pick<Stripe, 'subscriptions'>,
  db: Pick<typeof supabaseAdmin, 'from'>,
  organizationId: string,
  subscriptionId: string,
): Promise<boolean> {
  try {
    const subscription = await client.subscriptions.retrieve(subscriptionId);
    if (!isFreeCheck(subscription.metadata)) return false;
    if (subscription.status !== 'canceled') await client.subscriptions.cancel(subscriptionId);
    const { error } = await db
      .from('organizations')
      .update({ subscription_status: 'canceled', cancel_at_period_end: false })
      .eq('id', organizationId)
      .eq('stripe_subscription_id', subscriptionId);
    if (error) throw new Error(error.message);
    return true;
  } catch (err) {
    console.error('[free-check] Could not end the free check:', err);
    return false;
  }
}
