'use client';

import { useCallback, useEffect, useState } from 'react';
import { Check, Loader2, X } from 'lucide-react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { AIProviderAvatar, resolveAIProvider } from '@/components/ai-provider-avatar';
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
import { cn } from '@/lib/utils';
import { useBrandStore } from '@/stores/use-brand-store';

/*
 * The report (ours): what AI said about the brand, in the order a person
 * asks it. How many answers named them and where that puts them, one
 * sentence on it, who AI names for their questions, the questions to win
 * first, every question, then the plans. It is the first screen after "Run
 * my free check" and the home of a workspace with no plan
 * (lib/billing/report-home.ts), so the plans are met beside the result.
 */

/** How often the answers are read again while a check is running. */
const READ_EVERY_MS = 6_000;
/** The questions listed before "Show all", and the ones to start with. */
const QUESTIONS_SHOWN = 6;
const START_WITH = 5;

/** A colour for each AI tool's tile, in the order the tools are listed. */
const TOOL_LOOK = [
  { tile: 'bg-emerald-50 dark:bg-emerald-950/30', mark: 'bg-emerald-500' },
  { tile: 'bg-sky-50 dark:bg-sky-950/30', mark: 'bg-sky-500' },
  { tile: 'bg-amber-50 dark:bg-amber-950/30', mark: 'bg-amber-500' },
  { tile: 'bg-violet-50 dark:bg-violet-950/30', mark: 'bg-violet-500' },
  { tile: 'bg-rose-50 dark:bg-rose-950/30', mark: 'bg-rose-500' },
];

const CHIP =
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[13px] font-medium whitespace-nowrap';
const CHIP_NAMED = `${CHIP} bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300`;
const CHIP_NOT = `${CHIP} bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300`;
const CHIP_RIVAL = `${CHIP} bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300`;
const CHIP_FACT = `${CHIP} border border-primary/30 bg-card text-primary`;
/** Four tools side by side leave no room for the word on a narrow screen: the mark and its colour say it. */
const CHIP_WORD = 'sr-only lg:not-sr-only lg:whitespace-nowrap';

const toolName = (platform: string) => PLATFORM_LABELS[platform] ?? platform;

/** The tools in the order the plans list them, ChatGPT first, whichever answered first. */
const toolRank = (platform: string) => {
  const at = STANDARD_SLOT_PLATFORMS.indexOf(platform);
  return at === -1 ? STANDARD_SLOT_PLATFORMS.length : at;
};

/** A share of a row's width, for the bars. */
const share = (part: number, whole: number) =>
  `${whole > 0 ? Math.max(2, Math.round((part / whole) * 100)) : 0}%`;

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
        <h2 id="report-plans" className="text-lg font-semibold">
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
  const list = new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' });
  const tools = [...(shown?.tools ?? [])].sort(
    (a, b) => toolRank(a.platform) - toolRank(b.platform),
  );
  const subtitle =
    brand && shown?.checkedAt && tools.length > 0
      ? t('subtitle', {
          brand: brand.name,
          date: format.dateTime(new Date(shown.checkedAt), { dateStyle: 'medium' }),
          tools: list.format(tools.map((tool) => toolName(tool.platform))),
        })
      : (brand?.name ?? '');

  const questions = shown?.questions ?? [];
  const leftOut = questions.filter((question) => !Object.values(question.named).some(Boolean));
  const listed = allQuestions ? questions : questions.slice(0, QUESTIONS_SHOWN);

  // The leaderboard: the competitors named most, and the brand itself in its own place.
  const named = shown?.named ?? 0;
  const board = [
    ...(shown?.rivals ?? []).map((rival, index) => ({
      name: rival.name,
      answers: rival.answers,
      place: index + 1 + (named >= rival.answers ? 1 : 0),
      you: false,
    })),
    { name: brand?.name ?? '', answers: named, place: shown?.rank ?? 1, you: true },
  ].sort((a, b) => a.place - b.place);
  const most = Math.max(1, ...board.map((row) => row.answers));
  const ahead = (shown?.rivals ?? []).filter((rival) => rival.answers > named).slice(0, 3);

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
          className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-primary/25 bg-primary/5 p-5"
        >
          <Loader2 className="size-5 shrink-0 animate-spin text-primary" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{t('running.title', { brand: brand.name })}</p>
            <p className="text-sm text-muted-foreground">{t('running.note')}</p>
          </div>
          {run?.progress && (
            <p className="text-sm font-semibold text-primary tabular-nums">
              {t('running.count', { done: run.progress.current, total: run.progress.total })}
            </p>
          )}
        </section>
      )}

      {!shown && !failed && (
        <div className="space-y-4" aria-busy="true">
          <Skeleton className="h-44 w-full rounded-xl" />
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
          <section className="rounded-xl border border-primary/25 bg-gradient-to-b from-primary/10 to-card p-6 sm:p-8">
            <div className="grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center">
              <div>
                <p className="text-7xl leading-none font-bold tracking-tight text-primary tabular-nums sm:text-[5.5rem]">
                  {Math.round((shown.named / shown.answers) * 100)}
                  <span className="text-4xl font-semibold">%</span>
                </p>
                <p className="mt-3 text-xl font-semibold text-balance">
                  {t('hero.line', { brand: brand.name })}
                </p>
                <p className="mt-4 flex flex-wrap gap-2">
                  <span className={CHIP_FACT}>
                    {t('hero.answers', { named: shown.named, answers: shown.answers })}
                  </span>
                  <span className={CHIP_FACT}>
                    {t('hero.rank', { rank: shown.rank, brands: shown.brandsNamed })}
                  </span>
                </p>
              </div>
              <ul className={cn('grid gap-3', tools.length > 1 ? 'grid-cols-2' : 'grid-cols-1')}>
                {tools.map((tool, index) => {
                  const look = TOOL_LOOK[index % TOOL_LOOK.length];
                  return (
                    <li
                      key={tool.platform}
                      className={cn('flex flex-col rounded-xl p-4', look.tile)}
                    >
                      <p className="flex items-start gap-2 text-sm leading-snug font-semibold">
                        <span
                          className={cn('mt-1.5 size-2 shrink-0 rounded-full', look.mark)}
                          aria-hidden
                        />
                        {toolName(tool.platform)}
                      </p>
                      {/* A long name wraps: the counts still line up across the row. */}
                      <div className="mt-auto pt-1.5">
                        <p className="text-3xl font-bold tracking-tight tabular-nums">
                          {tool.named}{' '}
                          <span className="text-base font-medium text-muted-foreground">
                            / {tool.answers}
                          </span>
                        </p>
                        <div className="mt-2.5 h-1.5 rounded-full bg-foreground/10">
                          <div
                            className={cn('h-full rounded-full', look.mark)}
                            style={{ width: share(tool.named, tool.answers) }}
                          />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <p className="border-s-4 border-primary ps-4 text-lg leading-snug font-semibold text-pretty">
            {t('summary', {
              lead: ahead.length > 0 ? 'behind' : 'ahead',
              names: list.format(ahead.map((rival) => rival.name)),
              brand: brand.name,
              count: leftOut.length,
              total: questions.length,
            })}
          </p>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold">{t('board.title')}</h2>
            <ol>
              {board.map((row) => (
                <li
                  key={`${row.you ? 'you' : 'rival'}:${row.name}`}
                  className={cn(
                    'grid grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5 text-sm sm:grid-cols-[1.5rem_minmax(0,11rem)_minmax(0,1fr)_auto]',
                    row.you
                      ? 'rounded-lg bg-primary/10 font-semibold text-primary'
                      : 'border-t first:border-t-0',
                  )}
                >
                  <span className="tabular-nums opacity-70">{row.place}</span>
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate">{row.name}</span>
                    {row.you && (
                      <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
                        {t('board.you')}
                      </span>
                    )}
                  </span>
                  <span className="hidden h-2 rounded-full bg-foreground/10 sm:block">
                    <span
                      className={cn(
                        'block h-full rounded-full',
                        row.you ? 'bg-primary' : 'bg-foreground/40',
                      )}
                      style={{ width: share(row.answers, most) }}
                    />
                  </span>
                  <span className={cn('tabular-nums', !row.you && 'text-muted-foreground')}>
                    {t('rivals.count', { count: row.answers })}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-3">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold">{t('start.title')}</h2>
              <p className="text-sm text-muted-foreground">
                {leftOut.length > 0 ? t('start.lead', { count: leftOut.length }) : t('start.none')}
              </p>
            </div>
            {leftOut.length > 0 && (
              <>
                <ol className="space-y-2.5">
                  {leftOut.slice(0, START_WITH).map((question, index) => (
                    <li
                      key={question.id}
                      className={cn(
                        'grid grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-3.5 gap-y-2 rounded-xl border bg-card px-4 py-3.5 sm:grid-cols-[1.75rem_minmax(0,1fr)_auto]',
                        index === 0 && 'border-primary/30 bg-gradient-to-r from-primary/10 to-card',
                      )}
                    >
                      <span
                        className={cn(
                          'grid size-7 place-items-center rounded-lg text-sm font-semibold tabular-nums',
                          index === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted',
                        )}
                      >
                        {index + 1}
                      </span>
                      <span className="font-semibold">{question.text}</span>
                      {question.instead && (
                        <span className={cn(CHIP_RIVAL, 'col-start-2 w-fit sm:col-start-3')}>
                          {t('start.named', { name: question.instead })}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
                <p className="text-sm text-muted-foreground">{t('start.agents')}</p>
              </>
            )}
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold">{t('questions.title')}</h2>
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
                        title={toolName(tool.platform)}
                        className="py-2 ps-3 align-bottom font-normal lg:ps-4"
                      >
                        <span className="flex items-center gap-1.5">
                          <AIProviderAvatar
                            plain
                            provider={resolveAIProvider(tool.platform, tool.platform)}
                            className="size-4 shrink-0"
                          />
                          <span className="sr-only lg:not-sr-only">
                            {toolName(tool.platform)}
                          </span>
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {listed.map((question) => (
                    <tr key={question.id}>
                      <th scope="row" className="py-3 pe-4 text-left font-normal">
                        {question.text}
                      </th>
                      {tools.map((tool) => {
                        const wasNamed = question.named[tool.platform];
                        return (
                          <td key={tool.platform} className="py-3 ps-3 whitespace-nowrap lg:ps-4">
                            {wasNamed === undefined ? (
                              <span className="text-muted-foreground">
                                {t('questions.noAnswer')}
                              </span>
                            ) : wasNamed ? (
                              <span className={CHIP_NAMED}>
                                <Check className="size-3.5" aria-hidden />
                                <span className={CHIP_WORD}>{t('questions.named')}</span>
                              </span>
                            ) : (
                              <span className={CHIP_NOT}>
                                <X className="size-3.5" aria-hidden />
                                <span className={CHIP_WORD}>{t('questions.notNamed')}</span>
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
        </>
      )}

      {shown && <ReportPlans organizationId={brand?.organizationId ?? null} />}
    </div>
  );
}
