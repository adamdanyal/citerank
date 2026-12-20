'use client';

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

/**
 * The switch between a month's price and a year's, beside a plan's price, as
 * on the site's pricing page. Every plan's box turns with it.
 */
export function YearlySwitch({
  on,
  onChange,
  className,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
  className?: string;
}) {
  const tOffer = useTranslations('planOffer');
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      data-slot="yearly-switch"
      onClick={() => onChange(!on)}
      className={cn(
        'flex shrink-0 items-center gap-2 rounded-full py-1 text-[0.8125rem] leading-[1.4] outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'relative h-4 w-7 rounded-full transition-colors duration-150',
          on ? 'bg-primary' : 'bg-muted-foreground/40',
        )}
      >
        <span
          className={cn(
            'absolute start-0.5 top-0.5 size-3 rounded-full bg-white shadow-sm transition-transform duration-150 motion-reduce:transition-none',
            on && 'ltr:translate-x-3 rtl:-translate-x-3',
          )}
        />
      </span>
      {tOffer('choice.year')}
    </button>
  );
}
