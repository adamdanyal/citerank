'use client';

import { useCallback, useEffect, useState } from 'react';
import { Check, Loader2, Minus } from 'lucide-react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { HeaderWithAiUsage } from '@/components/ai-usage/ai-usage-meter';
import { FreeCheckButton } from '@/components/billing/free-check-button';
import {
  PlanStart,
  PlanStartCard,
  useStartCheckout,
  useStartChoice,
} from '@/components/billing/plan-start';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { PLATFORM_LABELS } from '@/config/platform-labels';
import { SUBSCRIBABLE_PLANS } from '@/config/plans';
import { STANDARD_SLOT_PLATFORMS } from '@/config/tracking-slots';
import { useFirstRun } from '@/hooks/use-first-run';
import { useUserRole } from '@/hooks/use-user-role';
import { getFreeReport } from '@/lib/actions/free-report';
import type { FreeReport } from '@/lib/billing/free-report';
import { checkoutCode, choicePeriod, periodPrice } from '@/lib/billing/plan-purchase';
import { useBrandStore } from '@/stores/use-brand-store';

/*
 * The report (ours): what AI said about the brand, in the order a person
 * asks it. How many answers named them, who was named instead, each
 * question, then the plans. It is the first screen after "Run my free
 * check" and the home of a workspace with no plan (lib/billing/report-home.ts),
 * so the plans are met beside the result and not in Settings.
 */

/** How often the answers are read again while a check is running. */
const READ_EVERY_MS = 6_000;
/** The questions shown before "Show all". */
const QUESTIONS_SHOWN = 6;

const toolName = (platform: string) => PLATFORM_LABELS[platform] ?? platform;

/** The tools in the order the plans list them, ChatGPT first, whichever answered first. */
const toolRank = (platform: string) => {
  const at = STANDARD_SLOT_PLATFORMS.indexOf(platform);
  return at === -1 ? STANDARD_SLOT_PLATFORMS.length : at;
};

/** A share of a row's width, for the thin bars. */
const share = (part: number, whole: number) =>
  `${whole > 0 ? Math.max(2, Math.round((part / whole) * 100)) : 0}%`;

function SectionTitle({ children }: { children: string }) {
  return <h2 className="text-base font-semibold">{children}</h2>;
}

/** The plans under the report: the app's own plan cards, each starting its own purchase. */
function ReportPlans({ organizationId }: { organizationId: string | null }) {
  const t = useTranslations('freeReport');
  const { canAdmin } = useUserRole();
  const [choice, setChoice] = useStartChoice(false);
  const period = choicePeriod(choice);
  const { checkout, failed, start } = useStartCheckout({
    organizationId,
    period,
    returnTo: 'report',
  });

  return (
    <section aria-labelledby="report-plans" className="space-y-4">
      <div className="space-y-1">
        <h2 id="report-plans" className="text-base font-semibold">
          {t('plans.title')}
        </h2>
        <p className="max-w-prose text-sm text-muted-foreground">{t('plans.body')}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {SUBSCRIBABLE_PLANS.map((planId) => (
          <PlanStartCard
            key={planId}
            planId={planId}
            choice={choice}
            offer={null}
            details={false}
            onChoice={setChoice}
          >
            {canAdmin ? (
              <PlanStart
                planId={planId}
                choice={choice}
                offer={null}
                trialOffered={false}
                onPickMonth={() => setChoice('month')}
                opening={checkout?.planId === planId ? checkout.mode : null}
                disabled={
                  periodPrice(planId, period) == null || !organizationId || checkout != null
                }
                error={failed?.planId === planId ? failed.message : null}
                onStart={(mode) => void start(planId, mode, checkoutCode(choice, null))}
              />
            ) : (
              <p className="rounded-lg border border-dashed px-3 py-2 text-center text-xs text-muted-foreground">
                {t('plans.askAdmin')}
              </p>
            )}
          </PlanStartCard>
        ))}
      </div>
    </section>
  );
}

export default function FreeReportPage() {
  const t = useTranslations('freeReport');
  const format = useFormatter();
  const locale = useLocale();
  const brand = useBrandStore((s) => s.brands.find((b) => b.id === s.activeBrandId) ?? null);
  const brandId = brand?.id ?? null;
  const run = useFirstRun();
  const running = run !== null;

  const [report, setReport] = useState<FreeReport | null>(null);
  const [failed, setFailed] = useState(false);
  const [allQuestions, setAllQuestions] = useState(false);

  const load = useCallback(async (id: string) => {
    try {
      setReport(await getFreeReport(id));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);

  // Read at once, again every few seconds while the check brings answers in,
  // and once more when it ends, which is when `running` turns.
  useEffect(() => {
    if (!brandId) return;
    void load(brandId);
    if (!running) return;
    const timer = setInterval(() => void load(brandId), READ_EVERY_MS);
    return () => clearInterval(timer);
  }, [brandId, running, load]);

  const shown = report && report.brandId === brandId ? report : null;
  const tools = [...(shown?.tools ?? [])].sort(
    (a, b) => toolRank(a.platform) - toolRank(b.platform),
  );
  const toolNames = new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' }).format(
    tools.map((tool) => toolName(tool.platform)),
  );
  const subtitle =
    brand && shown?.checkedAt && tools.length > 0
      ? t('subtitle', {
          brand: brand.name,
          date: format.dateTime(new Date(shown.checkedAt), { dateStyle: 'medium' }),
          tools: toolNames,
        })
      : (brand?.name ?? '');

  const questions = shown?.questions ?? [];
  const notNamedIn = questions.filter(
    (question) => !Object.values(question.named).some(Boolean),
  ).length;
  const listed = allQuestions ? questions : questions.slice(0, QUESTIONS_SHOWN);
  const mostRivalAnswers = Math.max(1, ...(shown?.rivals ?? []).map((rival) => rival.answers));

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 pb-12">
      <HeaderWithAiUsage banner={false} askChat={false}>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-muted-foreground">{subtitle}</p>
        </div>
      </HeaderWithAiUsage>

      {running && brand && (
        <section
          aria-live="polite"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border bg-card p-5"
        >
          <Loader2 className="size-5 shrink-0 animate-spin text-primary" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="font-medium">{t('running.title', { brand: brand.name })}</p>
            <p className="text-sm text-muted-foreground">{t('running.note')}</p>
          </div>
          {run?.progress && (
            <p className="text-sm font-medium tabular-nums">
              {t('running.count', { done: run.progress.current, total: run.progress.total })}
            </p>
          )}
        </section>
      )}

      {!shown && !failed && (
        <div className="space-y-4" aria-busy="true">
          <Skeleton className="h-40 w-full rounded-xl" />
          <Skeleton className="h-28 w-full rounded-xl" />
        </div>
      )}

      {!shown && failed && brandId && (
        <section className="rounded-xl border bg-card p-6">
          <p className="font-medium">{t('failed')}</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => void load(brandId)}>
            {t('retry')}
          </Button>
        </section>
      )}

      {shown && shown.answers === 0 && !running && (
        <section className="rounded-xl border bg-card p-6">
          <p className="font-medium">{t('empty.title')}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t('empty.body')}</p>
          <div className="mt-4">
            <FreeCheckButton onUnavailable={() => undefined} />
          </div>
        </section>
      )}

      {shown && shown.answers > 0 && brand && (
        <>
          <section className="rounded-xl border bg-card p-6 sm:p-8">
            <div className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-end">
              <div>
                <p className="flex items-baseline gap-3">
                  <span className="text-7xl leading-none font-semibold tracking-tight tabular-nums">
                    {shown.named}
                  </span>
                  <span className="text-2xl font-medium text-muted-foreground tabular-nums">
                    {t('headline.of', { answers: shown.answers })}
                  </span>
                </p>
                <p className="mt-3 text-xl font-semibold text-balance">
                  {t('headline.line', { brand: brand.name })}
                </p>
              </div>
              <ul className="space-y-4">
                {tools.map((tool) => (
                  <li key={tool.platform}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-medium">{toolName(tool.platform)}</span>
                      <span className="text-muted-foreground tabular-nums">
                        {t('tool', { named: tool.named, answers: tool.answers })}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-foreground"
                        style={{ width: share(tool.named, tool.answers) }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <SectionTitle>{t('rivals.title')}</SectionTitle>
            {shown.rivals.length === 0 ? (
              <p className="text-sm text-muted-foreground">{t('rivals.none')}</p>
            ) : (
              <ul className="divide-y border-y">
                {shown.rivals.map((rival) => (
                  <li
                    key={rival.name}
                    className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)_auto] items-center gap-4 py-2.5 text-sm"
                  >
                    <span className="truncate font-medium">{rival.name}</span>
                    <span className="h-1.5 rounded-full bg-muted">
                      <span
                        className="block h-full rounded-full bg-foreground/70"
                        style={{ width: share(rival.answers, mostRivalAnswers) }}
                      />
                    </span>
                    <span className="text-muted-foreground tabular-nums">
                      {t('rivals.count', { count: rival.answers })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-3">
            <SectionTitle>{t('questions.title')}</SectionTitle>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th scope="col" className="py-2 pe-4 font-normal">
                      {t('questions.question')}
                    </th>
                    {tools.map((tool) => (
                      <th
                        key={tool.platform}
                        scope="col"
                        className="py-2 ps-4 font-normal whitespace-nowrap"
                      >
                        {toolName(tool.platform)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {listed.map((question) => (
                    <tr key={question.id}>
                      <th scope="row" className="py-3 pe-4 text-left font-normal">
                        <span className="block">{question.text}</span>
                        {question.instead && (
                          <span className="mt-0.5 block text-xs text-muted-foreground">
                            {t('questions.instead', { name: question.instead })}
                          </span>
                        )}
                      </th>
                      {tools.map((tool) => {
                        const named = question.named[tool.platform];
                        return (
                          <td key={tool.platform} className="py-3 ps-4 align-top whitespace-nowrap">
                            {named === undefined ? (
                              <span className="text-muted-foreground">
                                {t('questions.noAnswer')}
                              </span>
                            ) : named ? (
                              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                                <Check className="size-3.5" aria-hidden />
                                {t('questions.named')}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                <Minus className="size-3.5" aria-hidden />
                                {t('questions.notNamed')}
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {questions.length > QUESTIONS_SHOWN && (
              <Button
                variant="link"
                size="sm"
                className="h-auto p-0"
                aria-expanded={allQuestions}
                onClick={() => setAllQuestions((open) => !open)}
              >
                {allQuestions
                  ? t('questions.showFewer')
                  : t('questions.showAll', { count: questions.length })}
              </Button>
            )}
          </section>

          <section className="space-y-2">
            <SectionTitle>{t('fix.title')}</SectionTitle>
            <p className="max-w-prose text-sm text-muted-foreground">
              {t('fix.body', { count: notNamedIn, total: questions.length })}
            </p>
          </section>
        </>
      )}

      {shown && <ReportPlans organizationId={brand?.organizationId ?? null} />}
    </div>
  );
}
