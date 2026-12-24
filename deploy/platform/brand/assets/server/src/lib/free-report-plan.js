/*
 * A workspace on its free AI report buys no keyword data: the report shows
 * none, and most of these workspaces never take a plan. Its questions get
 * their volumes the night after a plan is bought.
 */
/** The plan of a free report (web: lib/billing/free-check.ts). */
export const FREE_REPORT_PLAN = 'check';

/** Whether the workspace is on its free report. A plan that can't be read is not taken for one. */
export async function onFreeReport(db, organizationId) {
  if (!organizationId) return false;
  const { data, error } = await db
    .from('organizations')
    .select('plan')
    .eq('id', organizationId)
    .maybeSingle();
  return !error && data?.plan === FREE_REPORT_PLAN;
}
