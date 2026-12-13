/**
 * The look of the e-mail that carries a finished report: ours, as the welcome
 * and trial e-mails have it. The wordmark, one filled button in the brand's
 * rust, and the figures in a single column that still reads on a phone,
 * where three boxes side by side squeezed a competitor's name.
 *
 * Every word comes in already written in the reader's language and escaped;
 * this file only lays them out.
 */

const RUST = '#b84d25';
const INK = '#1a1917';
const MUTED = '#5f594f';
const LINE = '#e7e2d9';
const PAPER = '#f7f4ee';
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

const paragraph = (words, colour = INK) =>
  `  <p style="font-size:16px;line-height:1.6;margin:0 0 16px;color:${colour};">${words}</p>`;

const BUTTON = 'display:inline-block;text-decoration:none;font-size:15px;line-height:1;font-weight:600;border-radius:10px;';

/** The one filled button: what the e-mail is for. */
const mainButton = ({ url, label }) =>
  `  <p style="margin:8px 0 28px;"><a href="${url}" style="${BUTTON}background:${RUST};color:#ffffff;padding:14px 22px;">${label}</a></p>`;

/** A second step, outlined so it never competes with the first. */
const quietButton = ({ url, label }) =>
  `  <p style="margin:8px 0 24px;"><a href="${url}" style="${BUTTON}background:#ffffff;color:${RUST};border:1px solid ${RUST};padding:13px 21px;">${label}</a></p>`;

const figure = ({ value, label }) =>
  `    <tr><td style="padding:16px 20px;">
      <div style="font-size:24px;line-height:1.2;font-weight:700;letter-spacing:-0.02em;color:${INK};">${value}</div>
      <div style="font-size:14px;line-height:1.5;color:${MUTED};margin-top:4px;">${label}</div>
    </td></tr>`;

/**
 * @param {{
 *   title: string, hello: string, lead: string,
 *   open: { url: string, label: string } | null,
 *   intro: string, figures: { value: string, label: string }[],
 *   pages: string, work: string,
 *   trial: { url: string, label: string },
 *   own: string, footer: string,
 * }} words `open` is null for a report that travels as an attachment.
 * @returns {string}
 */
export function reportEmailHtml({ title, hello, lead, open, intro, figures, pages, work, trial, own, footer }) {
  return [
    `<div style="font-family:${FONT};max-width:560px;margin:0 auto;padding:32px 24px;color:${INK};">`,
    `  <p style="margin:0 0 28px;font-size:18px;line-height:1.3;font-weight:700;color:${INK};">CiteRank.com</p>`,
    `  <h1 style="font-size:24px;line-height:1.25;font-weight:700;letter-spacing:-0.02em;margin:0 0 20px;color:${INK};">${title}</h1>`,
    paragraph(hello),
    paragraph(lead),
    open ? mainButton(open) : '',
    paragraph(intro),
    `  <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:separate;background:${PAPER};border-radius:12px;margin:4px 0 24px 0;">`,
    ...figures.map(figure),
    '  </table>',
    paragraph(pages),
    paragraph(work),
    open ? quietButton(trial) : mainButton(trial),
    `  <p style="font-size:16px;line-height:1.6;margin:0;color:${MUTED};">${own}</p>`,
    `  <p style="font-size:13px;line-height:1.5;color:${MUTED};border-top:1px solid ${LINE};padding-top:20px;margin:32px 0 0;">`,
    `    ${footer}`,
    '  </p>',
    '</div>',
  ]
    .filter(Boolean)
    .join('\n');
}
