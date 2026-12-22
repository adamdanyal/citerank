import type { Mail } from '@/lib/resend-email';

/*
 * The first e-mail's words: one e-mail to a new account once its address is
 * confirmed. It has one job, the free report the person signed up for, and
 * names the website they entered when there is one.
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

/** A website as a person reads it: no scheme, no www, no path. */
const siteOf = (website: string) =>
  website
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/[/?#].*$/, '');

export function renderWelcome(firstName: string, accountUrl: string, website = ''): Mail {
  const site = siteOf(website);
  const hello = firstName ? `Hi ${firstName},` : 'Hi,';
  const lead = site
    ? `Your free AI report for ${site} takes about three minutes.`
    : 'Your free AI report takes about three minutes.';
  const what =
    "We ask ChatGPT, Gemini and Google's AI the questions your buyers ask, and show how often they name you.";
  const button = 'Get my free AI report';
  const free = 'Free. No card needed.';
  const reply = 'Questions? Reply to this email.';
  const sign = 'The CiteRank.com team';

  const paragraph = (words: string, colour = INK) =>
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${colour};">${esc(words)}</p>`;

  return {
    subject: site ? `Your free AI report for ${site}` : 'Your free AI report',
    text: [hello, lead, what, `${button}:\n${accountUrl}`, free, reply, sign].join('\n\n'),
    html: [
      '<!doctype html>',
      '<html lang="en"><body style="margin:0;padding:0;background:#ffffff;">',
      `<div style="max-width:520px;margin:0 auto;padding:32px 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">`,
      paragraph(hello),
      paragraph(lead),
      paragraph(what),
      `<p style="margin:8px 0 12px;"><a href="${esc(accountUrl)}" style="display:inline-block;background:${RUST};color:#ffffff;text-decoration:none;font-size:15px;line-height:1;font-weight:600;padding:14px 22px;border-radius:10px;">${esc(button)}</a></p>`,
      `<p style="margin:0 0 28px;font-size:14px;line-height:1.5;color:${MUTED};">${esc(free)}</p>`,
      paragraph(reply),
      `<p style="margin:0;font-size:16px;line-height:1.6;color:${MUTED};">${esc(sign)}</p>`,
      '</div>',
      '</body></html>',
    ].join('\n'),
  };
}
