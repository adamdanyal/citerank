'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, CircleAlert, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { money } from '@/components/billing/plan-start';
import { TrialTimeline, trialChargeDay } from '@/components/onboarding/trial-timeline';
import { CONTENT_ESTIMATE } from '@/components/settings/plan-features';
import { PLANS, SUBSCRIBABLE_PLANS, type PlanId } from '@/config/plans';
import { annualSaving, periodPrice, type BillingInterval } from '@/lib/billing/plan-purchase';
import { trialEndDate } from '@/lib/billing/trial';
import { formatMonthDay } from '@/lib/format';
import { cn } from '@/lib/utils';

/**
 * Onboarding's plan step for a workspace that may have the free trial: what
 * starting means day by day, one plan picked, monthly or yearly, what is due
 * today and after the trial, and one button to Stripe Checkout.
 */
export function SimpleTrial({
  days,
  period,
  onPeriod,
  opening,
  disabled,
  error,
  onStart,
  className,
}: {
  days: number;
  period: BillingInterval;
  onPeriod: (period: BillingInterval) => void;
  /** Checkout is opening. */
  opening: boolean;
  disabled: boolean;
  /** Why Checkout didn't open, the last time it was tried. */
  error: string | null;
  onStart: (planId: PlanId) => void;
  className?: string;
}) {
  const tOffer = useTranslations('planOffer');
  const tSettings = useTranslations('settings');
  const tCards = useTranslations('settings.planCards');
  const tPlans = useTranslations('readOnly.plans');
  const [planId, setPlanId] = useState<PlanId>(SUBSCRIBABLE_PLANS[0]);

  const { limits } = PLANS[planId];
  const estimate = CONTENT_ESTIMATE[planId];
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
    { text: tCards('audits', { count: limits.maxSiteAudits }) },
    { text: tCards('briefs', { count: limits.maxBriefGenerations }) },
  ];
  const after = periodPrice(planId, period);
  const saving = Math.max(0, ...SUBSCRIBABLE_PLANS.map((id) => annualSaving(id) ?? 0));
  const periods: BillingInterval[] = ['month', 'year'];

  return (
    <div data-slot="simple-trial" className={cn('space-y-4', className)}>
      <TrialTimeline days={days} />

      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">{tOffer('choosePlan')}</h2>
          {/* Monthly or yearly: the free trial comes with either. */}
          <div
            role="group"
            aria-label={tSettings('billingPeriod')}
            data-slot="billing-period"
            className="inline-flex rounded-lg border bg-muted/40 p-0.5"
          >
            {periods.map((value) => (
              <button
                key={value}
                type="button"
                data-period={value}
                aria-pressed={period === value}
                onClick={() => onPeriod(value)}
                className={cn(
                  'inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                  period === value
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {value === 'year' ? tOffer('choice.year') : tOffer('choice.month')}
                {value === 'year' && saving > 0 && (
                  <span className="rounded-full bg-emerald-100 px-1.5 text-xs font-medium whitespace-nowrap text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                    {tSettings('savePercent', { percent: saving })}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div
          role="radiogroup"
          aria-label={tOffer('choosePlan')}
          className="grid gap-2 sm:grid-cols-2"
        >
          {SUBSCRIBABLE_PLANS.map((id) => {
            const plan = PLANS[id];
            const price = periodPrice(id, period);
            const picked = id === planId;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={picked}
                data-plan={id}
                onClick={() => setPlanId(id)}
                className={cn(
                  'flex items-center gap-3 rounded-xl border bg-card px-4 py-3 text-start transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                  picked ? 'border-primary ring-1 ring-primary' : 'hover:border-foreground/30',
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'grid size-4 shrink-0 place-items-center rounded-full border',
                    picked ? 'border-primary' : 'border-muted-foreground/40',
                  )}
                >
                  {picked && <span className="size-2 rounded-full bg-primary" />}
                </span>
                <span className="flex min-w-0 flex-1 flex-wrap items-center gap-2 text-sm font-semibold">
                  {plan.name}
                  {plan.highlighted && <Badge variant="secondary">{tSettings('popular')}</Badge>}
                </span>
                <span className="shrink-0 text-end">
                  <span className="text-base font-bold tabular-nums">
                    {price != null ? money(price) : '—'}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    /{period === 'year' ? tSettings('year') : tSettings('month')}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <ul data-slot="plan-points" className="mt-3 grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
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
      </div>

      <div data-slot="trial-start" className="rounded-xl border bg-muted/30 p-4">
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-sm font-medium">{tOffer('dueToday')}</span>
          <span data-slot="due-amount" className="text-2xl font-bold tracking-tight tabular-nums">
            {money(0)}
          </span>
        </p>
        <p data-slot="start-terms" className="mt-0.5 text-sm text-muted-foreground">
          {tOffer('freeUntil', {
            date: formatMonthDay(trialEndDate(Date.now(), days).toISOString()),
            price: after != null ? money(after) : '—',
            interval: period,
          })}
        </p>
        <Button
          data-mode="trial"
          className="mt-3 h-11 w-full text-base"
          disabled={disabled || after == null}
          onClick={() => onStart(planId)}
        >
          {opening ? (
            <>
              <Loader2 className="animate-spin" aria-hidden />
              {tPlans('openingCheckout')}
            </>
          ) : (
            tOffer('startTrial', { days })
          )}
        </Button>
        {error ? (
          <p
            role="alert"
            data-slot="checkout-error"
            className="mt-2 flex items-start justify-center gap-1 text-center text-xs text-destructive"
          >
            <CircleAlert className="mt-px size-3 shrink-0" aria-hidden />
            {error}
          </p>
        ) : (
          <p data-slot="card-note" className="mt-2 text-center text-xs text-muted-foreground">
            {tOffer('cardNote', { both: 'no' })} Cancel before {trialChargeDay(days)} and you pay
            nothing.
          </p>
        )}
      </div>
    </div>
  );
}
