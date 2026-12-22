'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { startFreeCheck } from '@/lib/actions/free-check';
import { setupLanding } from '@/lib/onboarding/setup-after-purchase';
import { useBrandStore } from '@/stores/use-brand-store';

/*
 * "Run my free check" on the read-only band (ours), for a workspace that set
 * up its brand and has had neither a plan nor its check: an account from
 * before the check existed, or one whose check could not start at the end of
 * setup. A workspace that has had its check is shown the plans instead.
 */
export function FreeCheckButton({ onUnavailable }: { onUnavailable: () => void }) {
  const t = useTranslations('onboarding');
  const brandId = useBrandStore(
    (s) =>
      (s.brands.find((b) => b.id === s.activeBrandId && !b.isDemo) ?? s.brands.find((b) => !b.isDemo))
        ?.id ?? null,
  );
  const [starting, setStarting] = useState(false);
  if (!brandId) return null;

  async function run(id: string) {
    setStarting(true);
    const check = await startFreeCheck(id).catch(() => null);
    if (check?.ok) {
      // A full page navigation: the layout reads the fresh plan.
      window.location.href = setupLanding(check.jobId);
      return;
    }
    setStarting(false);
    if (check && !check.ok && check.reason === 'no_plan') onUnavailable();
    else toast.error(t('finishFailed'));
  }

  return (
    <Button size="sm" onClick={() => void run(brandId)} disabled={starting}>
      {starting && <Loader2 className="animate-spin" aria-hidden />}
      {t('competitors.continue', { count: 0 })}
    </Button>
  );
}
