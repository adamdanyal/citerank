'use client';

import { cn } from '@/lib/utils';

/** The day a trial started today first charges its card, as "Sat, Dec 26". */
export function trialChargeDay(days: number): string {
  return new Date(Date.now() + days * 86_400_000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * What starting the free trial means, as three dated boxes: today, the
 * trial's days, and the day the card is first charged.
 */
export function TrialTimeline({ days, className }: { days: number; className?: string }) {
  const boxes = [
    { when: 'Today, $0', what: 'Your questions are asked in the AI tools on your plan' },
    { when: `Days 1 to ${days}`, what: 'New answers every day, and a list of what to fix' },
    { when: trialChargeDay(days), what: 'Your first charge, only if you stay' },
  ];
  return (
    <ol data-slot="trial-timeline" className={cn('grid gap-2 sm:grid-cols-3', className)}>
      {boxes.map((box, index) => (
        <li
          key={box.when}
          className={cn(
            'rounded-lg border px-3 py-2 text-start',
            index === 0 ? 'border-primary/40 bg-primary/5' : 'bg-card',
          )}
        >
          <div className="text-xs font-semibold tabular-nums">{box.when}</div>
          <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{box.what}</p>
        </li>
      ))}
    </ol>
  );
}
