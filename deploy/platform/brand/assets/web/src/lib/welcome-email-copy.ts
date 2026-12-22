import type { EmailWords } from './email-words';

/*
 * The first e-mail: one e-mail to a new account once its address is
 * confirmed. It has one job, the free report the person signed up for, and
 * names the website they entered when there is one. Its words are handed in,
 * in the person's language (email-words.ts).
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

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? ''));

/** A website as a person reads it: no scheme, no www, no path. */
const siteOf = (website: string) =>
  website
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/[/?#].*$/, '');

export function renderWelcome({
  firstName,
  accountUrl,
  website = '',
  words,
  locale = 'en',
}: {
  firstName: string;
  accountUrl: string;
  website?: string;
  words: EmailWords;
  /** The language of `words`, for the e-mail's own markup. */
  locale?: string;
}): { subject: string; text: string; html: string } {
  const site = siteOf(website);
  const hello = firstName ? fill(words.hello, { name: firstName }) : words.helloNoName;
  const lead = site ? fill(words.welcome.lead, { site }) : words.welcome.leadNoSite;
  const { what, button, free } = words.welcome;

  const paragraph = (text: string, colour = INK) =>
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${colour};">${esc(text)}</p>`;

  return {
    subject: site ? fill(words.welcome.subject, { site }) : words.welcome.subjectNoSite,
    text: [hello, lead, what, `${button}:\n${accountUrl}`, free, words.reply, words.sign].join(
      '\n\n',
    ),
    html: [
      '<!doctype html>',
      `<html lang="${esc(locale)}"><body style="margin:0;padding:0;background:#ffffff;">`,
      `<div${locale === 'ar' ? ' dir="rtl"' : ''} style="max-width:520px;margin:0 auto;padding:32px 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">`,
      paragraph(hello),
      paragraph(lead),
      paragraph(what),
      `<p style="margin:8px 0 12px;"><a href="${esc(accountUrl)}" style="display:inline-block;background:${RUST};color:#ffffff;text-decoration:none;font-size:15px;line-height:1;font-weight:600;padding:14px 22px;border-radius:10px;">${esc(button)}</a></p>`,
      `<p style="margin:0 0 28px;font-size:14px;line-height:1.5;color:${MUTED};">${esc(free)}</p>`,
      paragraph(words.reply),
      `<p style="margin:0;font-size:16px;line-height:1.6;color:${MUTED};">${esc(words.sign)}</p>`,
      '</div>',
      '</body></html>',
    ].join('\n'),
  };
}
