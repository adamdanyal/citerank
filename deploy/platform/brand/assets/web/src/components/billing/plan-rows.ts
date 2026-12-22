'use client';

import { useTranslations } from 'next-intl';
import { hasFeature, PLANS, type PlanId } from '@/config/plans';
import type { PlanFeature } from '@/components/settings/plan-features';

/*
 * A plan card's points, ours: the same four on every plan a workspace can
 * buy, in the same order, so the plans are compared line by line. Which AI
 * platforms, how often they are checked, whether AI agents write for the
 * site, and how many brands.
 */
export function usePlanRows(): (planId: PlanId) => PlanFeature[] {
  const tCards = useTranslations('settings.planCards');
  const tRows = useTranslations('settings.planRows');
  return (planId) => {
    const plan = PLANS[planId];
    return [
      { text: tCards(`${planId}.engines`), hint: tCards(`${planId}.enginesHint`) },
      { text: tRows(hasFeature(plan, 'daily_monitoring') ? 'daily' : 'weekly') },
      { text: tRows(hasFeature(plan, 'content_optimization') ? 'agents' : 'viewOnly') },
      { text: tCards('brands', { count: plan.limits.maxBrands }) },
    ];
  };
}
