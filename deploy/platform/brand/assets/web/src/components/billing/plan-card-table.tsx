'use client';

import { useTranslations } from 'next-intl';
import {
  AIProviderAvatar,
  getAIProviderDisplayName,
  resolveAIProvider,
} from '@/components/ai-provider-avatar';
import { hasFeature, PLANS, type PlanId } from '@/config/plans';
import { STANDARD_SLOT_PLATFORMS } from '@/config/tracking-slots';

/*
 * What a plan gives, on its card (ours), set as on the site's pricing page:
 * one sentence, then the same four rows on every plan, so the plans are
 * compared line by line. Which AI tools, how often they are checked, whether
 * AI agents write for the site, and how many brands.
 */
export function PlanCardTable({ planId }: { planId: PlanId }) {
  const tCards = useTranslations('settings.planCards');
  const t = useTranslations('settings.planTable');
  const plan = PLANS[planId];
  // A plan with no list of its own runs on the standard tools (config/tracking-slots.ts).
  const tools = plan.limits.allowedScrapers ?? STANDARD_SLOT_PLATFORMS;
  const rows: [string, string][] = [
    [t('checked'), t(hasFeature(plan, 'daily_monitoring') ? 'daily' : 'weekly')],
    [t('agents'), t(hasFeature(plan, 'content_optimization') ? 'yes' : 'no')],
    [t('brands'), String(plan.limits.maxBrands)],
  ];
  const row = 'flex items-center justify-between gap-3 border-t py-2';

  return (
    <div data-slot="plan-details" className="space-y-3">
      {/* Three lines' height where the cards sit side by side: the rows under it line up across them. */}
      <p className="text-sm text-pretty text-foreground lg:min-h-[3.75rem]">
        {tCards(`${planId}.tagline`)}
      </p>
      <dl className="text-sm">
        <div className={row}>
          <dt className="text-muted-foreground">{t('tools')}</dt>
          <dd className="flex flex-wrap items-center justify-end gap-1.5">
            {tools.map((id) => {
              const provider = resolveAIProvider(id, id);
              const name = getAIProviderDisplayName(provider);
              return (
                <span
                  key={id}
                  title={name}
                  className="grid size-7 place-items-center rounded-md border bg-background"
                >
                  <AIProviderAvatar provider={provider} plain className="size-3.5" />
                  <span className="sr-only">{name}</span>
                </span>
              );
            })}
          </dd>
        </div>
        {rows.map(([label, value]) => (
          <div key={label} className={row}>
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
