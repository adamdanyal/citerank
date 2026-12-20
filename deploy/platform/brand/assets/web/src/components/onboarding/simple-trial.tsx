'use client';

import { useId } from 'react';
import { useTranslations } from 'next-intl';
import { Check, CircleAlert, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { money } from '@/components/billing/plan-start';
import { YearlySwitch } from '@/components/billing/yearly-switch';
import { TrialTimeline, trialChargeDay } from '@/components/onboarding/trial-timeline';
import { CONTENT_ESTIMATE } from '@/components/settings/plan-features';
import { PLANS, SUBSCRIBABLE_PLANS, type PlanId } from '@/config/plans';
import { periodPrice, type BillingInterval } from '@/lib/billing/plan-purchase';
import { trialEndDate } from '@/lib/billing/trial';
import { formatMonthDay } from '@/lib/format';
import { cn } from '@/lib/utils';

type TrialStart = {
  days: number;
  period: BillingInterval;
  onPeriod: (period: BillingInterval) => void;
  /** The plan whose Checkout is opening, if one is. */
  opening: PlanId | null;
  disabled: boolean;
  /** Why a plan's Checkout didn't open, the last time it was tried. */
  error: { planId: PlanId; message: string } | null;
  onStart: (planId: PlanId) => void;
};

/**
 * One plan's box, as the site's pricing page draws it: its name, its price
 * for a month with the yearly switch beside it, what the trial costs and
 * what follows it, one button, then what the plan holds.
 */
function PlanBox({
  planId,
  days,
  period,
  onPeriod,
  opening,
  disabled,
  error,
  onStart,
}: TrialStart & { planId: PlanId }) {
  const tOffer = useTranslations('planOffer');
  const tSettings = useTranslations('settings');
  const tCards = useTranslations('settings.planCards');
  const tPlans = useTranslations('readOnly.plans');
  const headingId = useId();
  const plan = PLANS[planId];
  const { limits } = plan;
  const estimate = CONTENT_ESTIMATE[planId];
  const price = periodPrice(planId, period);
  // A year's price as the month it works out to, to the dollar, as the pricing page says it.
  const aMonth = price == null ? null : period === 'year' ? Math.round(price / 12) : price;
  const points: { text: string; hint?: string }[] = [
    {
      text:
        limits.maxBrands === -1
          ? tCards('unlimitedBrands')
          : tCards('brands', { count: limits.maxBrands }),
    },
    { text: tCards('prompts', { count: limits.maxPrompts }) },
    { text: tCards(`${planId}.engines`), hint: tCards(`${planId}.enginesHint`) },
    ...(estimate ? [{ text: tCards('contentEstimate', estimate) }] : []),
  ];

  return (
    <section
      data-plan={planId}
      aria-labelledby={headingId}
      className={cn(
        'flex min-w-0 flex-col rounded-xl border p-5 text-start',
        plan.highlighted ? 'border-primary/30 bg-primary/5' : 'bg-card',
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2 id={headingId} className="text-lg font-semibold">
          {plan.name}
        </h2>
        {plan.highlighted && <Badge variant="secondary">{tCards('mostPopular')}</Badge>}
      </div>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
        <p data-slot="plan-price" className="flex items-baseline gap-1">
          <span className="text-3xl font-bold tracking-tight tabular-nums">
            {aMonth != null ? money(aMonth) : '—'}
          </span>
          <span className="text-sm text-muted-foreground">/{tSettings('month')}</span>
        </p>
        <YearlySwitch
          on={period === 'year'}
          onChange={(on) => onPeriod(on ? 'year' : 'month')}
          className="mb-0.5"
        />
      </div>
      <p data-slot="start-terms" className="mt-1 text-sm text-muted-foreground">
        {tOffer('freeUntil', {
          date: formatMonthDay(trialEndDate(Date.now(), days).toISOString()),
          price: price != null ? money(price) : '—',
          interval: period,
        })}
      </p>
      <Button
        data-mode="trial"
        variant={plan.highlighted ? 'default' : 'outline'}
        className="mt-4 h-10 w-full"
        disabled={disabled || price == null}
        onClick={() => onStart(planId)}
      >
        {opening === planId ? (
          <>
            <Loader2 className="animate-spin" aria-hidden />
            {tPlans('openingCheckout')}
          </>
        ) : (
          tOffer('startTrial', { days })
        )}
      </Button>
      {error?.planId === planId && (
        <p
          role="alert"
          data-slot="checkout-error"
          className="mt-2 flex items-start gap-1 text-xs text-destructive"
        >
          <CircleAlert className="mt-px size-3 shrink-0" aria-hidden />
          {error.message}
        </p>
      )}
      <ul data-slot="plan-points" className="mt-4 space-y-1.5 text-sm">
        {points.map((point) => (
          <li key={point.text} className="flex items-start gap-1.5">
            <Check
              className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden
            />
            <span
              title={point.hint}
              className={
                point.hint
                  ? 'cursor-help underline decoration-dotted underline-offset-4'
                  : undefined
              }
            >
              {point.text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * Onboarding's plan step for a workspace that may have the free trial: what
 * starting means day by day, then the plans as the site's pricing page shows
 * them, each with its own button to Stripe Checkout.
 */
export function SimpleTrial({ className, ...start }: TrialStart & { className?: string }) {
  const tOffer = useTranslations('planOffer');
  return (
    <div data-slot="simple-trial" className={className}>
      <TrialTimeline days={start.days} />
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {SUBSCRIBABLE_PLANS.map((planId) => (
          <PlanBox key={planId} planId={planId} {...start} />
        ))}
      </div>
      <p data-slot="card-note" className="mt-3 text-center text-xs text-muted-foreground">
        {tOffer('cardNote', { both: 'no' })} Cancel before {trialChargeDay(start.days)} and you pay
        nothing.
      </p>
    </div>
  );
}
