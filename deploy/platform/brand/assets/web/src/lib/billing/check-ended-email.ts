import type Stripe from 'stripe';
import { PLANS, SUBSCRIBABLE_PLANS, type PlanId } from '@/config/plans';
import { firstNameOf } from '@/lib/action-center/first-day';
import { isFreeCheck, leftWithoutPlan } from '@/lib/billing/free-check';
import { buildFreeReport, type ReportAnswer } from '@/lib/billing/free-report';
import { readMemberEmails } from '@/lib/member-emails';
import { sendEmail } from '@/lib/resend-email';
import { stripe } from '@/lib/stripe';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { renderCheckEnded, type CheckEndedPlan } from './check-ended-copy';

/*
 * The e-mail the day after a free report (ours), when the check has ended and
 * the workspace has no plan: its admins are offered the service, with what
 * the report found and what each plan costs. A workspace that bought a plan
 * gets none. Once a customer: Stripe keeps the mark, since a second delivery
 * of the same event would send it twice.
 */

/** Sent only once the server says so: its wording is approved before anyone gets it. */
const SWITCH = 'FREE_CHECK_ENDED_EMAIL';
/** On the Stripe customer once the e-mail went. */
const SENT_KEY = 'check_ended_mail';

/** What each plan does, as the end of "Name, $9 a month: …". */
const DOES: Partial<Record<PlanId, string>> = {
  lite: 'ChatGPT is asked your questions again every week.',
  starter:
    'ChatGPT and Google AI Overviews are asked every day, and our AI agents write and update pages for your site.',
  growth: 'the same as Starter, for more brands and five AI tools.',
};

function plansOnSale(): CheckEndedPlan[] {
  return SUBSCRIBABLE_PLANS.flatMap((id) => {
    const monthlyUsd = PLANS[id].pricing?.monthly;
    const does = DOES[id];
    return monthlyUsd != null && does ? [{ name: PLANS[id].name, monthlyUsd, does }] : [];
  });
}

const appUrl = () => (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/+$/, '');

/** Never throws: an e-mail that does not go must not fail the webhook that ended the check. */
export async function sendCheckEndedMail(
  subscription: Stripe.Subscription,
  organizationId: string,
): Promise<void> {
  try {
    if (process.env[SWITCH] !== 'on' || !isFreeCheck(subscription.metadata)) return;
    const { data: workspace } = await supabaseAdmin
      .from('organizations')
      .select('stripe_subscription_id')
      .eq('id', organizationId)
      .maybeSingle();
    const current = workspace?.stripe_subscription_id as string | null | undefined;
    if (!leftWithoutPlan(subscription.id, current)) return;

    const customerId =
      typeof subscription.customer === 'string' ? subscription.customer : subscription.customer?.id;
    if (!customerId) return;
    const customer = await stripe.customers.retrieve(customerId);
    if (customer.deleted || customer.metadata?.[SENT_KEY] === '1') return;

    const { data: brands } = await supabaseAdmin
      .from('brands')
      .select('id, name')
      .eq('organization_id', organizationId)
      .eq('is_demo', false)
      .order('created_at', { ascending: true })
      .limit(1);
    const brand = (brands?.[0] ?? null) as { id: string; name: string } | null;
    if (!brand) return;

    const { data: answers } = await supabaseAdmin
      .from('prompt_results')
      .select('prompt_id, platform, mention_count, competitor_mentions, created_at')
      .eq('brand_id', brand.id)
      .order('created_at', { ascending: false })
      .limit(1000);
    const report = buildFreeReport(
      brand.id,
      (answers ?? []) as unknown as ReportAnswer[],
      new Map(),
    );

    const { data: members } = await supabaseAdmin
      .from('profiles')
      .select('id, full_name, role')
      .eq('organization_id', organizationId)
      .eq('role', 'admin');
    const admins = (members ?? []) as { id: string; full_name: string | null }[];
    const emails = await readMemberEmails(admins.map((admin) => admin.id));
    const recipients = admins.flatMap((admin) => {
      const email = emails.get(admin.id);
      return email ? [{ email, firstName: firstNameOf(admin.full_name) }] : [];
    });
    if (!recipients.length) return;

    // Marked before sending: a missed e-mail is better than two.
    await stripe.customers.update(customerId, { metadata: { [SENT_KEY]: '1' } });
    for (const recipient of recipients) {
      await sendEmail(
        recipient.email,
        renderCheckEnded({
          firstName: recipient.firstName,
          brand: brand.name,
          named: report.named,
          answers: report.answers,
          rival: report.rivals[0]?.name ?? null,
          plans: plansOnSale(),
          reportUrl: `${appUrl()}/dashboard`,
        }),
      );
    }
  } catch (err) {
    console.error('[billing/check-ended-email] not sent', err);
  }
}
