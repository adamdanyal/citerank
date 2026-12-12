import { sendEmail, TEAM_ADDRESS } from '@/lib/resend-email';

/*
 * A short note to the team's own mailbox when something happens that the
 * product tells nobody about: a new account, a new trial, a new plan. It
 * never throws, so it cannot fail the sign-up or the webhook that called it.
 */
export async function alertOwner(subject: string, lines: string[]): Promise<void> {
  const outcome = await sendEmail(TEAM_ADDRESS, { subject, text: lines.join('\n') });
  if (outcome.result !== 'accepted') console.warn(`[owner-alert] ${outcome.reason}`);
}
