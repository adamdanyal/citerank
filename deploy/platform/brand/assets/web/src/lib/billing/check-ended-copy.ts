import type { EmailWords } from '../email-words';

/*
 * The e-mail sent the day after a free report, when no plan was bought: what
 * the service does, what the report found, and the plans with what each
 * costs. It offers the service and never announces an ending. One e-mail,
 * once; its words are handed in, in the person's language (email-words.ts).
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

export interface CheckEndedPlan {
  /** The plan's id, which picks the line that says what it does. */
  id: string;
  name: string;
  /** What a month costs, in whole dollars. */
  monthlyUsd: number;
}

export interface CheckEndedDetails {
  firstName: string | null;
  brand: string;
  /** Answers of the check that named the brand, of all its answers. */
  named: number;
  answers: number;
  /** The competitor the answers named most, if they named one. */
  rival: string | null;
  plans: CheckEndedPlan[];
  reportUrl: string;
  words: EmailWords;
  /** The language of `words`, for the e-mail's own markup. */
  locale?: string;
}

export interface CheckEndedMail {
  subject: string;
  text: string;
  html: string;
}

export function renderCheckEnded(details: CheckEndedDetails): CheckEndedMail {
  const { brand, named, answers, rival, plans, reportUrl, words, locale = 'en' } = details;
  const name = details.firstName?.trim();

  const hello = name ? fill(words.hello, { name }) : words.helloNoName;
  const offer = fill(words.offer.headline, { brand });
  const found =
    answers > 0
      ? [
          fill(words.offer.found, { brand, named, answers }),
          rival ? fill(words.offer.rival, { rival }) : '',
        ]
          .filter(Boolean)
          .join(' ')
      : '';
  const lines = plans.flatMap((plan) => {
    const does = words.offer.does[plan.id];
    return does
      ? [fill(words.offer.planLine, { plan: plan.name, price: plan.monthlyUsd, does })]
      : [];
  });
  const { how, pick, button } = words.offer;

  const paragraph = (text: string) =>
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${INK};">${esc(text)}</p>`;

  return {
    subject: fill(words.offer.subject, { brand }),
    text: [
      hello,
      offer,
      how,
      found,
      [pick, ...lines.map((line) => `- ${line}`)].join('\n'),
      `${button}:\n${reportUrl}`,
      words.reply,
      words.sign,
    ]
      .filter(Boolean)
      .join('\n\n'),
    html: [
      '<!doctype html>',
      `<html lang="${esc(locale)}"><body style="margin:0;padding:0;background:#ffffff;">`,
      `<div${locale === 'ar' ? ' dir="rtl"' : ''} style="max-width:520px;margin:0 auto;padding:32px 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">`,
      paragraph(hello),
      `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;font-weight:700;color:${INK};">${esc(offer)}</p>`,
      paragraph(how),
      ...(found ? [paragraph(found)] : []),
      `<p style="margin:0 0 8px;font-size:16px;line-height:1.6;color:${INK};">${esc(pick)}</p>`,
      `<ul style="margin:0 0 20px;padding:0 20px;font-size:16px;line-height:1.6;color:${INK};">`,
      ...lines.map((line) => `<li style="margin:0 0 6px;">${esc(line)}</li>`),
      '</ul>',
      `<p style="margin:8px 0 28px;"><a href="${esc(reportUrl)}" style="display:inline-block;background:${RUST};color:#ffffff;text-decoration:none;font-size:15px;line-height:1;font-weight:600;padding:13px 20px;border-radius:8px;">${esc(button)}</a></p>`,
      paragraph(words.reply),
      `<p style="margin:0;font-size:16px;line-height:1.6;color:${MUTED};">${esc(words.sign)}</p>`,
      '</div>',
      '</body></html>',
    ].join('\n'),
  };
}
