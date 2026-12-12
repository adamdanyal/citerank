/*
 * The trial reminder's words: one e-mail, three days before a free trial's
 * first charge. It takes what the reminder knows of the subscription and
 * leaves out, in plain sentences, what it does not: a first name, the plan's
 * name, the amount.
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

export interface TrialReminderMail {
  subject: string;
  text: string;
  html: string;
}

export function renderTrialReminder(details: Record<string, string>): TrialReminderMail {
  const name = details.first_name?.trim();
  const workspace = details.workspace_name?.trim();
  const plan = details.plan_name?.trim();
  const amount = details.amount?.trim();
  const endsOn = details.trial_ends_on;
  const manageUrl = details.manage_url;

  const hello = name ? `Hi ${name},` : 'Hi,';
  const ends = `Your free trial of CiteRank.com${workspace ? ` for ${workspace}` : ''} ends on ${endsOn}.`;
  const starts = `On that day your ${plan ? `${plan} plan` : 'plan'} starts and ${
    amount ? `we charge ${amount} to the card you added` : 'the card you added is charged'
  }. If you want to keep going, there is nothing to do. Your tracking carries on without a break.`;
  const change = 'To change your plan or cancel before then, open your billing page.';
  const reply = 'Questions? Reply to this email.';
  const sign = 'The CiteRank.com team';

  const paragraph = (words: string) =>
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${INK};">${esc(words)}</p>`;

  return {
    subject: `Your CiteRank.com free trial ends on ${endsOn}`,
    text: [hello, ends, starts, `${change}\n${manageUrl}`, reply, sign].join('\n\n'),
    html: [
      '<!doctype html>',
      '<html lang="en"><body style="margin:0;padding:0;background:#ffffff;">',
      `<div style="max-width:520px;margin:0 auto;padding:32px 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">`,
      `<p style="margin:0 0 28px;font-size:18px;line-height:1.3;font-weight:700;color:${INK};">CiteRank.com</p>`,
      paragraph(hello),
      paragraph(ends),
      paragraph(starts),
      paragraph(change),
      `<p style="margin:8px 0 28px;"><a href="${esc(manageUrl)}" style="display:inline-block;background:${RUST};color:#ffffff;text-decoration:none;font-size:15px;line-height:1;font-weight:600;padding:14px 22px;border-radius:10px;">Manage my plan</a></p>`,
      `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${INK};">${esc(reply)}</p>`,
      `<p style="margin:0;font-size:16px;line-height:1.6;color:${MUTED};">${esc(sign)}</p>`,
      '</div>',
      '</body></html>',
    ].join('\n'),
  };
}
