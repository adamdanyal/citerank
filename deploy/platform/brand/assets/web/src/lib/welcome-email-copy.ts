import type { Mail } from '@/lib/resend-email';

/*
 * The welcome e-mail's words: one e-mail to a new account once its address is
 * confirmed. The three steps are the ones the app's own set-up walks through.
 */

const RUST = '#b84d25';
const INK = '#1a1917';
const MUTED = '#5f594f';

const esc = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function renderWelcome(firstName: string, accountUrl: string): Mail {
  const hello = firstName ? `Hi ${firstName},` : 'Hi,';
  const ready = 'Your CiteRank.com account is ready.';
  const lead = 'Three steps take you to your first results:';
  const steps = [
    'Add your brand and its website.',
    'Choose the questions your buyers ask AI tools.',
    'See which AI tools name your brand, and what to fix first.',
  ];
  const reply = 'Questions? Reply to this email.';
  const sign = 'The CiteRank.com team';

  const paragraph = (words: string) =>
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${INK};">${esc(words)}</p>`;

  return {
    subject: 'Welcome to CiteRank.com',
    text: [
      hello,
      ready,
      [lead, ...steps.map((step, i) => `${i + 1}. ${step}`)].join('\n'),
      `Open your account:\n${accountUrl}`,
      reply,
      sign,
    ].join('\n\n'),
    html: [
      '<!doctype html>',
      '<html lang="en"><body style="margin:0;padding:0;background:#ffffff;">',
      `<div style="max-width:520px;margin:0 auto;padding:32px 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">`,
      `<p style="margin:0 0 28px;font-size:18px;line-height:1.3;font-weight:700;color:${INK};">CiteRank.com</p>`,
      paragraph(hello),
      paragraph(ready),
      paragraph(lead),
      `<ol style="margin:0 0 16px;padding:0 0 0 22px;font-size:16px;line-height:1.6;color:${INK};">${steps
        .map((step) => `<li style="margin:0 0 6px;">${esc(step)}</li>`)
        .join('')}</ol>`,
      `<p style="margin:8px 0 28px;"><a href="${esc(accountUrl)}" style="display:inline-block;background:${RUST};color:#ffffff;text-decoration:none;font-size:15px;line-height:1;font-weight:600;padding:14px 22px;border-radius:10px;">Open my account</a></p>`,
      paragraph(reply),
      `<p style="margin:0;font-size:16px;line-height:1.6;color:${MUTED};">${esc(sign)}</p>`,
      '</div>',
      '</body></html>',
    ].join('\n'),
  };
}
