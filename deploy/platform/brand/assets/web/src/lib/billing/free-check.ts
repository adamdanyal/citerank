import type Stripe from 'stripe';
import type { supabaseAdmin } from '@/lib/supabase/admin';

/*
 * The free first check: a new account's own questions, asked once on the Lite
 * plan's AI tools, before any plan is chosen and with no card. It is a one-day
 * Stripe subscription on the Lite price that ends by itself, so every part of
 * the app that reads the workspace's plan meets a plan it knows, and the
 * workspace is read-only afterwards as after any plan that ended.
 */

export const FREE_CHECK_PLAN = 'lite';

export const FREE_CHECK_DAYS = 1;

/** On the subscription's metadata: what the webhook and the trial reminder read. */
export const FREE_CHECK_METADATA_KEY = 'free_check';

export function isFreeCheck(metadata: Record<string, string> | null | undefined): boolean {
  return metadata?.[FREE_CHECK_METADATA_KEY] === '1';
}

/**
 * Ends the organization's free first check now, in Stripe and in its row, so
 * the plan being bought takes its place and two subscriptions never share one
 * customer. False when the subscription is not a free check (nothing changes)
 * or could not be ended.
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
