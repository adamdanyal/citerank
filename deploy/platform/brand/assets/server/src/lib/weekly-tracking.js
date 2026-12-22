/*
 * A plan without daily checks has its brands checked once a week: the nightly
 * run takes such a brand only when its last check is a week old.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/*
 * Half a day short of seven: the nightly run starts at the same hour, and a
 * run that starts a little early must not make a brand wait an eighth day.
 */
export const WEEKLY_GAP_MS = 6.5 * DAY_MS;

/* A failed or cancelled run is not a check: the brand is tried again the next night. */
const COUNTED = ['waiting', 'active', 'completed'];

export function weeklyCheckDue(lastCheckAt, now = Date.now()) {
  const last = lastCheckAt ? Date.parse(lastCheckAt) : Number.NaN;
  return !Number.isFinite(last) || now - last >= WEEKLY_GAP_MS;
}

/** When the brand's latest check was queued; null when it has had none. */
export async function lastCheckAt(db, brandId) {
  const { data, error } = await db
    .from('jobs')
    .select('created_at')
    .eq('brand_id', brandId)
    .eq('type', 'tracking')
    .in('status', COUNTED)
    .order('created_at', { ascending: false })
    .limit(1);
  if (error) throw new Error(error.message);
  return data?.[0]?.created_at ?? null;
}

/*
 * Whether tonight is the brand's night. A failed read skips the brand for
 * tonight and says so: one brand must not stop every other brand's check.
 */
export async function weeklyCheckIsDue(db, brandId, logger, now = Date.now()) {
  try {
    return weeklyCheckDue(await lastCheckAt(db, brandId), now);
  } catch (err) {
    logger?.error({ err, brandId }, '[weekly-tracking] could not read the last check');
    return false;
  }
}
