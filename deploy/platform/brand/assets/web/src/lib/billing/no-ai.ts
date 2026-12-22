import { PLANS, type PlanId } from '@/config/plans';

/**
 * A plan that comes with no AI usage at all (Lite, and the free first check
 * that runs on it). There is nothing to meter on it, so the app shows nothing
 * about AI usage there: a meter at zero reads as a credit that ran out.
 */
export function planHasNoAi(plan: string | null | undefined): boolean {
  if (!plan || !(plan in PLANS)) return false;
  return PLANS[plan as PlanId].limits.improveMonthlyBudgetUsd === 0;
}
