import { sendEmail } from '@/lib/resend-email';
import type { SendOutcome } from '@/lib/send-outcome';
import { renderTrialReminder } from './trial-reminder-copy';

/*
 * The trial reminder as an e-mail of our own, in place of the event that would
 * need an automation in Resend. Its outcome is the event sender's, so the
 * reminder's claim and retry rules hold unchanged. Once per trial is that
 * claim's work.
 */
export function sendTrialReminderEmail(
  email: string,
  details: Record<string, string>,
): Promise<SendOutcome> {
  return sendEmail(email, renderTrialReminder(details));
}
