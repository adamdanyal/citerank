import { withLogo } from '@/lib/email-logo';
import { answered, notSent, threw, type SendOutcome } from '@/lib/send-outcome';

const TIMEOUT_MS = 8000;

export const TEAM_ADDRESS = 'team@citerank.com';

export interface Mail {
  subject: string;
  text: string;
  html?: string;
}

/*
 * One e-mail through Resend's e-mail API, which a key that may only send
 * e-mails can use. Says what became of it the way an event's sender does
 * (lib/send-outcome.ts). Never throws, and logs nothing.
 */
export async function sendEmail(to: string, mail: Mail): Promise<SendOutcome> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return notSent('no_key');
  if (!to) return notSent('no_email');
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || `CiteRank.com <${TEAM_ADDRESS}>`,
        to: [to],
        reply_to: TEAM_ADDRESS,
        ...mail,
        ...(mail.html ? { html: withLogo(mail.html) } : {}),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return answered(res);
  } catch (err) {
    return threw(err);
  }
}
