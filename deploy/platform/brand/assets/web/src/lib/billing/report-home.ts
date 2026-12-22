import { isCloud } from '@/config/plans';
import { createClient } from '@/lib/supabase/server';

/** Where the report is (our own page). */
export const REPORT_PATH = '/dashboard/free-report';

/** A subscription someone pays for, or one whose payment is being retried: the app's own home stays theirs. */
const PAYING = new Set(['active', 'past_due']);

/**
 * Whether the person's home is the report (ours): a workspace on its free
 * first check, or with no plan running, opens on what AI said about it with
 * the plans under it, the one page that asks for a plan. A paying workspace
 * keeps the app's own home, as does one on a contract. Unread for any
 * reason, the home stays as it was.
 */
export async function reportIsHome(): Promise<boolean> {
  if (!isCloud()) return false;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return false;
    const { data: profile } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .maybeSingle();
    const organizationId = (profile?.organization_id as string | null | undefined) ?? null;
    if (!organizationId) return false;
    const { data: org } = await supabase
      .from('organizations')
      .select('plan, subscription_status')
      .eq('id', organizationId)
      .maybeSingle();
    if (!org || org.plan === 'enterprise') return false;
    return !PAYING.has((org.subscription_status as string | null) ?? '');
  } catch {
    return false;
  }
}
