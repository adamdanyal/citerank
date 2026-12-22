import { emailWords, pickEmailLocale } from '@/lib/email-words';
import { alertOwner } from '@/lib/owner-alert';
import { sendEmail } from '@/lib/resend-email';
import type { SendOutcome } from '@/lib/send-outcome';
import { renderWelcome } from '@/lib/welcome-email-copy';

/*
 * The welcome as an e-mail of our own, in place of the event that would need
 * an automation in Resend. Its outcome is the event sender's, so the
 * sign-up's claim and retry rules hold unchanged. Once the welcome is taken,
 * the team hears of the new account too: once, as a claim sends once.
 */
export async function sendWelcomeEmail(
  email: string,
  firstName: string,
  fullName: string,
  website = '',
  /** The language the person signed up in, when the sign-up page noted it. */
  language: string | null = null,
): Promise<SendOutcome> {
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/+$/, '');
  const locale = pickEmailLocale(language);
  const outcome = await sendEmail(
    email,
    renderWelcome({
      firstName,
      accountUrl: `${appUrl}/dashboard`,
      website,
      words: emailWords(locale),
      locale,
    }),
  );
  if (outcome.result === 'accepted') {
    await alertOwner(`New sign-up: ${email}`, [
      'A new account confirmed its address and was sent the welcome email.',
      `Name: ${fullName || 'not given'}`,
      `Email: ${email}`,
    ]);
  }
  return outcome;
}
