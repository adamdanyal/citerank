import { answered, notSent, threw, type SendOutcome } from '@/lib/send-outcome';
import { renderTrialReminder } from './trial-reminder-copy';

const TIMEOUT_MS = 8000;
const REPLY_TO = 'team@citerank.com';

/*
 * The trial reminder as an e-mail sent straight through Resend's e-mail API,
 * which a key that may only send e-mails can use. Says what became of it the
 * way an event's sender does (lib/send-outcome.ts), so the reminder's claim
 * and retry rules hold unchanged. Once per trial is that claim's work: no
 * idempotency key is sent, as one made from an address is not always a header
 * Resend takes.
 */
export async function sendTrialReminderEmail(
  email: string,
  details: Record<string, string>,
): Promise<SendOutcome> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return notSent('no_key');
  if (!email) return notSent('no_email');
  const mail = renderTrialReminder(details);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || `CiteRank.com <${REPLY_TO}>`,
        to: [email],
        reply_to: REPLY_TO,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return answered(res);
  } catch (err) {
    return threw(err);
  }
}
