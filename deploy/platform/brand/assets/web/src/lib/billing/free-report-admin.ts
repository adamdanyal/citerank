import type { SupabaseClient } from '@supabase/supabase-js';

/*
 * The staff page's figures for the free reports made in accounts (ours): each
 * new workspace's first check, what it found, what it cost and whether a plan
 * was bought after it. The workspace's first finished run is its free report,
 * since nobody reaches a plan without one.
 */

/**
 * What one stored answer costs to fetch, in dollars: the credits our account
 * used over the answers it stored, measured on our own usage. An estimate, as
 * no answer records its own cost.
 */
export const ANSWER_COST_USD = 0.0032;
/** Free reports are made in accounts since this day; a first run before it belongs to the trial that came before. */
export const FREE_REPORTS_SINCE = '2026-12-22T00:00:00Z';
export const ROWS_SHOWN = 30;
/** Setup's AI is logged a little before and after the run it prepares. */
const AI_WINDOW_MS = 10 * 60 * 1000;

export interface FreeReportRun {
  brand: string;
  /** The brand's main website, when it has one. */
  domain: string | null;
  /** When the report's run finished. */
  at: string;
  answers: number;
  named: number;
  /** The AI cost the workspace's setup logged, in dollars. */
  aiUsd: number;
  plan: string | null;
  status: string | null;
}

export interface FreeReportRow {
  brand: string;
  domain: string | null;
  at: string;
  answers: number;
  named: number;
  costUsd: number;
  /** `running`: its free day is not over. `bought`: a plan is paid. `ended`: no plan. */
  state: 'running' | 'bought' | 'ended';
  plan: string | null;
}

export interface FreeReportStats {
  today: number;
  month: { reports: number; costUsd: number; bought: number };
  rows: FreeReportRow[];
}

const stateOf = (run: FreeReportRun): FreeReportRow['state'] => {
  if (run.status === 'trialing') return 'running';
  return (run.status === 'active' || run.status === 'past_due') && run.plan !== 'check'
    ? 'bought'
    : 'ended';
};

/** The page's figures from the reports found, newest first. `now` decides today and this month (UTC). */
export function summarizeFreeReports(runs: FreeReportRun[], now: Date): FreeReportStats {
  const day = now.toISOString().slice(0, 10);
  const month = day.slice(0, 7);
  const rows = runs
    .map((run) => {
      const state = stateOf(run);
      return {
        brand: run.brand,
        domain: run.domain,
        at: run.at,
        answers: run.answers,
        named: run.named,
        costUsd: run.answers * ANSWER_COST_USD + run.aiUsd,
        state,
        plan: state === 'bought' ? run.plan : null,
      };
    })
    .sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));
  const thisMonth = rows.filter((row) => row.at.slice(0, 7) === month);
  return {
    today: rows.filter((row) => row.at.slice(0, 10) === day).length,
    month: {
      reports: thisMonth.length,
      costUsd: thisMonth.reduce((sum, row) => sum + row.costUsd, 0),
      bought: thisMonth.filter((row) => row.state === 'bought').length,
    },
    rows: rows.slice(0, ROWS_SHOWN),
  };
}

/** Whether a workspace is one of our own tests: it has people, and each signs in with an address at our own domain. */
export function isOwnWorkspace(emails: string[]): boolean {
  return emails.length > 0 && emails.every((email) => /@citerank\.com$/i.test(email.trim()));
}

const sum = (rows: { cost_usd: number | string | null }[] | null) =>
  (rows ?? []).reduce((total, row) => total + (Number(row.cost_usd) || 0), 0);

/** Reads every workspace's free report. Never throws: a read that fails leaves its report out or its figure at 0. */
export async function loadFreeReportStats(
  db: SupabaseClient,
  now: Date = new Date(),
): Promise<FreeReportStats> {
  const { data: brands } = await db
    .from('brands')
    .select('id, name, organization_id')
    .eq('is_demo', false);
  const firstRuns = await Promise.all(
    ((brands ?? []) as { id: string; name: string; organization_id: string | null }[]).map(
      async (brand) => {
        const { data } = await db
          .from('tracking_runs')
          .select('completed_at, result_count')
          .eq('brand_id', brand.id)
          .not('completed_at', 'is', null)
          .order('completed_at', { ascending: true })
          .limit(1);
        const run = data?.[0] as { completed_at: string; result_count: number | null } | undefined;
        return run && brand.organization_id ? { brand, run } : null;
      },
    ),
  );

  // A workspace's free report is its earliest finished run, whichever brand ran it.
  const byOrg = new Map<string, NonNullable<(typeof firstRuns)[number]>>();
  for (const found of firstRuns) {
    if (!found) continue;
    const org = found.brand.organization_id as string;
    const kept = byOrg.get(org);
    if (!kept || found.run.completed_at < kept.run.completed_at) byOrg.set(org, found);
  }
  const since = [...byOrg.entries()].filter(
    ([, found]) => found.run.completed_at >= FREE_REPORTS_SINCE,
  );
  if (since.length === 0) return summarizeFreeReports([], now);

  // Our own test accounts are not customers: a workspace whose people all sign in with an address of ours is left out.
  const { data: people } = await db
    .from('profiles')
    .select('id, organization_id')
    .in(
      'organization_id',
      since.map(([org]) => org),
    );
  const addresses = new Map<string, string[]>();
  await Promise.all(
    ((people ?? []) as { id: string; organization_id: string | null }[]).map(async (person) => {
      const { data } = await db.auth.admin.getUserById(person.id);
      const email = data?.user?.email;
      if (!email || !person.organization_id) return;
      addresses.set(person.organization_id, [
        ...(addresses.get(person.organization_id) ?? []),
        email,
      ]);
    }),
  );
  const reports = since.filter(([org]) => !isOwnWorkspace(addresses.get(org) ?? []));
  if (reports.length === 0) return summarizeFreeReports([], now);

  const { data: orgs } = await db
    .from('organizations')
    .select('id, plan, subscription_status')
    .in(
      'id',
      reports.map(([org]) => org),
    );
  const { data: domains } = await db
    .from('brand_domains')
    .select('brand_id, domain, is_primary')
    .in(
      'brand_id',
      reports.map(([, found]) => found.brand.id),
    )
    .order('created_at', { ascending: true });
  const domainOf = new Map<string, string>();
  for (const row of (domains ?? []) as { brand_id: string; domain: string; is_primary: boolean | null }[]) {
    if (row.is_primary || !domainOf.has(row.brand_id)) domainOf.set(row.brand_id, row.domain);
  }

  const orgOf = new Map(
    ((orgs ?? []) as { id: string; plan: string | null; subscription_status: string | null }[]).map(
      (org) => [org.id, org],
    ),
  );

  const runs = await Promise.all(
    reports.map(async ([org, { brand, run }]): Promise<FreeReportRun> => {
      const until = new Date(Date.parse(run.completed_at) + AI_WINDOW_MS).toISOString();
      const [named, relevance, metered] = await Promise.all([
        db
          .from('prompt_results')
          .select('id', { count: 'exact', head: true })
          .eq('brand_id', brand.id)
          .gt('mention_count', 0)
          .lte('created_at', until),
        db
          .from('suggestion_relevance_usage')
          .select('cost_usd')
          .eq('organization_id', org)
          .lte('used_at', until),
        db
          .from('prompt_improve_usage')
          .select('cost_usd')
          .eq('organization_id', org)
          .lte('used_at', until),
      ]);
      return {
        brand: brand.name,
        domain: domainOf.get(brand.id) ?? null,
        at: run.completed_at,
        answers: run.result_count ?? 0,
        named: named.count ?? 0,
        aiUsd: sum(relevance.data) + sum(metered.data),
        plan: orgOf.get(org)?.plan ?? null,
        status: orgOf.get(org)?.subscription_status ?? null,
      };
    }),
  );
  return summarizeFreeReports(runs, now);
}
