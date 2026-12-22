'use client';

import { Check, Loader2 } from 'lucide-react';

/*
 * Setup working by itself (ours). The app suggests a brand's topics and
 * questions; a new person cannot judge either list, so setup takes them as
 * they come and shows one screen that says what is being done. The last
 * step then says how many questions were picked, with a way to see them.
 * The wizard's own steps stay behind it for anyone who goes back.
 */

const LINES = ['Finding what your buyers ask AI', 'Writing your questions'];

/** While setup presses the topics and questions steps itself. */
export function AutoSetupProgress({ name, writing }: { name: string; writing: boolean }) {
  const doing = writing ? 1 : 0;
  return (
    <div className="flex flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-md space-y-6" aria-live="polite">
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-balance">
            Getting your check ready
          </h1>
          <p className="text-sm text-muted-foreground">
            {name ? `About a minute for ${name}. Nothing to do.` : 'About a minute. Nothing to do.'}
          </p>
        </div>
        <ul className="divide-y rounded-xl border bg-card">
          {LINES.map((line, index) => (
            <li key={line} className="flex items-center gap-3 px-4 py-3 text-sm">
              {index < doing ? (
                <Check className="size-4 shrink-0 text-emerald-600" aria-hidden />
              ) : index === doing ? (
                <Loader2 className="size-4 shrink-0 animate-spin text-primary" aria-hidden />
              ) : (
                <span className="size-4 shrink-0" aria-hidden />
              )}
              <span className={index > doing ? 'text-muted-foreground' : 'font-medium'}>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** On the last step: how many questions were picked, and the way to see or change them. */
export function AutoSetupSummary({ questions, onEdit }: { questions: number; onEdit: () => void }) {
  if (questions <= 0) return null;
  return (
    <p className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-card px-3 py-2 text-sm">
      <span>
        <span className="font-medium tabular-nums">{questions}</span> questions picked for you
      </span>
      <button
        type="button"
        onClick={onEdit}
        className="rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        See or change them
      </button>
    </p>
  );
}
