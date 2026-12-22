import type Stripe from 'stripe';
import { PLANS, SUBSCRIBABLE_PLANS } from '@/config/plans';
import { firstNameOf } from '@/lib/action-center/first-day';
import { isFreeCheck, leftWithoutPlan } from '@/lib/billing/free-check';
import { buildFreeReport, type ReportAnswer } from '@/lib/billing/free-report';
import { emailWords, pickEmailLocale } from '@/lib/email-words';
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

function plansOnSale(): CheckEndedPlan[] {
  return SUBSCRIBABLE_PLANS.flatMap((id) => {
    const monthlyUsd = PLANS[id].pricing?.monthly;
    return monthlyUsd != null ? [{ id, name: PLANS[id].name, monthlyUsd }] : [];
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
      .select('id, name, language')
      .eq('organization_id', organizationId)
      .eq('is_demo', false)
      .order('created_at', { ascending: true })
      .limit(1);
    const brand = (brands?.[0] ?? null) as {
      id: string;
      name: string;
      language: string | null;
    } | null;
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
      .select('id, full_name, role, ui_language')
      .eq('organization_id', organizationId)
      .eq('role', 'admin');
    const admins = (members ?? []) as {
      id: string;
      full_name: string | null;
      ui_language: string | null;
    }[];
    const emails = await readMemberEmails(admins.map((admin) => admin.id));
    const recipients = admins.flatMap((admin) => {
      const email = emails.get(admin.id);
      // The language the person picked for the app, else the one their brand's questions are asked in.
      const locale = pickEmailLocale(admin.ui_language, brand.language);
      return email ? [{ email, firstName: firstNameOf(admin.full_name), locale }] : [];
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
          words: emailWords(recipient.locale),
          locale: recipient.locale,
        }),
      );
    }
  } catch (err) {
    console.error('[billing/check-ended-email] not sent', err);
  }
}
