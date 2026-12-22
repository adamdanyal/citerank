/*
 * The words of the e-mail sent the day after a free report, when no plan was
 * bought: what the service does, what the report found, and the plans with
 * what each costs. It offers the service and never announces an ending. One
 * e-mail, once.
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

export interface CheckEndedPlan {
  name: string;
  /** What a month costs, in whole dollars. */
  monthlyUsd: number;
  /** What the plan does, as the end of "Name, $9 a month: …". */
  does: string;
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
}

export interface CheckEndedMail {
  subject: string;
  text: string;
  html: string;
}

export function renderCheckEnded(details: CheckEndedDetails): CheckEndedMail {
  const { brand, named, answers, rival, plans, reportUrl } = details;
  const name = details.firstName?.trim();

  const hello = name ? `Hi ${name},` : 'Hi,';
  const offer = `Get ${brand} named in more AI answers.`;
  const how =
    "CiteRank.com asks AI your buyers' questions every day, and our AI agents write and update pages for your site.";
  const found =
    answers > 0
      ? [
          `Your free report found ${brand} in ${named} of ${answers} AI answers.`,
          rival ? `${rival} was named most.` : '',
        ]
          .filter(Boolean)
          .join(' ')
      : '';
  const pick = 'Pick a plan:';
  const lines = plans.map((plan) => `${plan.name}, $${plan.monthlyUsd} a month: ${plan.does}`);
  const button = 'Choose a plan';
  const reply = 'Questions? Reply to this email.';
  const sign = 'The CiteRank.com team';

  const paragraph = (words: string) =>
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${INK};">${esc(words)}</p>`;

  return {
    subject: `Get ${brand} named in more AI answers`,
    text: [
      hello,
      offer,
      how,
      found,
      [pick, ...lines.map((line) => `- ${line}`)].join('\n'),
      `${button}:\n${reportUrl}`,
      reply,
      sign,
    ]
      .filter(Boolean)
      .join('\n\n'),
    html: [
      '<!doctype html>',
      '<html lang="en"><body style="margin:0;padding:0;background:#ffffff;">',
      `<div style="max-width:520px;margin:0 auto;padding:32px 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">`,
      paragraph(hello),
      `<p style="margin:0 0 12px;font-size:21px;line-height:1.35;font-weight:700;color:${INK};">${esc(offer)}</p>`,
      paragraph(how),
      ...(found ? [paragraph(found)] : []),
      `<p style="margin:0 0 8px;font-size:16px;line-height:1.6;color:${INK};">${esc(pick)}</p>`,
      `<ul style="margin:0 0 20px;padding:0 0 0 20px;font-size:16px;line-height:1.6;color:${INK};">`,
      ...lines.map((line) => `<li style="margin:0 0 6px;">${esc(line)}</li>`),
      '</ul>',
      `<p style="margin:8px 0 28px;"><a href="${esc(reportUrl)}" style="display:inline-block;background:${RUST};color:#ffffff;text-decoration:none;font-size:15px;line-height:1;font-weight:600;padding:13px 20px;border-radius:8px;">${esc(button)}</a></p>`,
      paragraph(reply),
      `<p style="margin:0;font-size:16px;line-height:1.6;color:${MUTED};">${esc(sign)}</p>`,
      '</div>',
      '</body></html>',
    ].join('\n'),
  };
}
