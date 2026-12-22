'use server';

import { createClient } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { isCloud, isSubscriptionActive, PLANS } from '@/config/plans';
import { priceIdFor, stripe } from '@/lib/stripe';
import { periodEndIso } from '@/lib/billing/period-end';
import { waitOverCapacity } from '@/lib/prompt-capacity';
import { CHECKOUT_USER_METADATA_KEY } from '@/lib/billing/trial-events';
import {
  FREE_CHECK_DAYS,
  FREE_CHECK_METADATA_KEY,
  FREE_CHECK_PLAN,
  FREE_CHECK_PRICE_PLAN,
} from '@/lib/billing/free-check';
import {
  assertWritable,
  DemoBrandError,
  SubscriptionInactiveError,
} from '@/lib/subscription-guard';
import {
  finishSetupAfterPurchase,
  type FinishSetupResult,
} from '@/lib/actions/setup-after-purchase';

/** Who is asking, in the logs. */
const CTX = 'onboarding/free-check';

/**
 * The end of setup for a new account: its free first check starts, with no
 * card and no plan chosen (lib/billing/free-check.ts), and setup ends as it
 * does after a purchase: the prompts on the check's AI tools, the brand's
 * first run started, onboarding marked completed. Resolves as
 * finishSetupAfterPurchase does; `no_plan` sends the page to the plan step
 * (the workspace has had its check or a plan before, or Stripe did not
 * answer).
 *
 * One check a workspace: a workspace that ever had a subscription gets none.
 * Pressed again (a retry), Stripe hands back the same subscription.
 */
export async function startFreeCheck(brandId: string): Promise<FinishSetupResult> {
  try {
    await assertWritable({ onboarding: true, brandId });
  } catch (err) {
    if (err instanceof SubscriptionInactiveError) return { ok: false, reason: 'no_plan' };
    if (err instanceof DemoBrandError) return { ok: false, reason: 'not_found' };
    throw err;
  }
  if (!isCloud()) return { ok: false, reason: 'no_plan' };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, reason: 'forbidden' };

  const { data: profile } = await supabase
    .from('profiles')
    .select('organization_id, role')
    .eq('id', user.id)
    .maybeSingle();
  const orgId = profile?.organization_id as string | null | undefined;
  // Starting a plan is an admin's, as the checkout route has it.
  if (!orgId || profile?.role !== 'admin') return { ok: false, reason: 'forbidden' };

  const { data: org, error: orgError } = await supabaseAdmin
    .from('organizations')
    .select('subscription_status, stripe_customer_id, stripe_subscription_id')
    .eq('id', orgId)
    .maybeSingle();
  if (orgError || !org) {
    console.error(`[${CTX}] Could not read the organization:`, orgError);
    return { ok: false, reason: 'failed' };
  }

  // A plan or a check already running: setup ends as after a purchase.
  if (isSubscriptionActive(org.subscription_status as string | null)) {
    return finishSetupAfterPurchase(brandId);
  }
  if (org.stripe_subscription_id) return { ok: false, reason: 'no_plan' };

  const priceId = priceIdFor(FREE_CHECK_PRICE_PLAN, 'month');
  if (!priceId) {
    console.error(`[${CTX}] No price is set for the ${FREE_CHECK_PRICE_PLAN} plan`);
    return { ok: false, reason: 'no_plan' };
  }

  try {
    let customerId = org.stripe_customer_id as string | null;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { organization_id: orgId, supabase_user_id: user.id },
      });
      customerId = customer.id;
      await supabaseAdmin
        .from('organizations')
        .update({ stripe_customer_id: customerId })
        .eq('id', orgId);
    }

    const subscription = await stripe.subscriptions.create(
      {
        customer: customerId,
        items: [{ price: priceId }],
        trial_period_days: FREE_CHECK_DAYS,
        // No card is asked for: with none added, it ends by itself.
        trial_settings: { end_behavior: { missing_payment_method: 'cancel' } },
        metadata: {
          organization_id: orgId,
          plan_id: FREE_CHECK_PLAN,
          [CHECKOUT_USER_METADATA_KEY]: user.id,
          [FREE_CHECK_METADATA_KEY]: '1',
        },
      },
      { idempotencyKey: `free-check:${orgId}` },
    );

    // The webhook writes nothing for a subscription made outside Checkout:
    // the row is written here, before the run that reads it is asked for.
    const { error: writeError } = await supabaseAdmin
      .from('organizations')
      .update({
        subscription_status: subscription.status,
        plan: FREE_CHECK_PLAN,
        stripe_customer_id: customerId,
        stripe_subscription_id: subscription.id,
        subscription_ends_at: periodEndIso(subscription),
        cancel_at_period_end: false,
      })
      .eq('id', orgId);
    if (writeError) {
      console.error(`[${CTX}] Could not save the free check:`, writeError);
      return { ok: false, reason: 'failed' };
    }
  } catch (err) {
    console.error(`[${CTX}] Could not start the free check:`, err);
    return { ok: false, reason: 'no_plan' };
  }

  // The check asks what the Lite plan holds: prompts past it wait, as on any
  // plan that is full (lib/prompt-capacity.ts). Nothing is deleted.
  try {
    await waitOverCapacity(orgId, PLANS[FREE_CHECK_PLAN].limits.maxPrompts);
  } catch (err) {
    console.error(`[${CTX}] Could not fit the prompts to the check's plan:`, err);
  }

  return finishSetupAfterPurchase(brandId);
}
