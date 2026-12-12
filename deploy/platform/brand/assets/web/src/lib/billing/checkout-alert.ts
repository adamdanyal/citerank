import type Stripe from 'stripe';
import { alertOwner } from '@/lib/owner-alert';

/* Tells the team when a checkout ends in a new trial or a new paid plan. */
export async function alertOwnerOfCheckout(
  session: Stripe.Checkout.Session,
  subscription: Stripe.Subscription,
): Promise<void> {
  const email = session.customer_details?.email ?? session.customer_email ?? 'no address given';
  const trial = subscription.status === 'trialing';
  const plan = subscription.metadata.plan_id || 'starter';
  const customerId = typeof session.customer === 'string' ? session.customer : session.customer?.id;
  const lines = [
    trial ? `A free trial started on the ${plan} plan.` : `A ${plan} plan was bought.`,
    trial && subscription.trial_end
      ? `The trial ends on ${new Date(subscription.trial_end * 1000).toUTCString()}.`
      : '',
    `Customer: ${email}`,
    customerId ? `Stripe: https://dashboard.stripe.com/customers/${customerId}` : '',
  ];
  await alertOwner(`${trial ? 'New trial' : 'New paid plan'}: ${email}`, lines.filter(Boolean));
}
