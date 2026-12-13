/**
 * The top of every e-mail we send: our logo and our name, each a link to the
 * site. The sender (email.js) puts it into every e-mail that goes out under
 * our own name, so no template has to carry it. The app's sender keeps a
 * copy of this file (web/src/lib/email-logo.ts): the two must stay alike.
 */

const NAME = 'CiteRank.com';
const SITE = 'https://citerank.com/?utm_source=email-logo&amp;utm_medium=email';
// A PNG, because Gmail and Outlook draw no SVG.
const ICON = 'https://citerank.com/icons/citerank-icon-96.png';
const INK = '#1a1917';
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

/** The logo and the name, with `gap` pixels kept clear under them. */
export const logoHeader = (gap = 28) =>
  [
    '<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;"><tr>',
    `<td style="padding:0 8px ${gap}px 0;vertical-align:middle;"><a href="${SITE}" style="text-decoration:none;"><img src="${ICON}" width="28" height="28" alt="" style="display:block;border:0;"></a></td>`,
    `<td style="padding:0 0 ${gap}px 0;vertical-align:middle;"><a href="${SITE}" style="font-family:${FONT};font-size:18px;line-height:1.3;font-weight:700;letter-spacing:-0.02em;color:${INK};text-decoration:none;">${NAME}</a></td>`,
    '</tr></table>',
  ].join('');

// What an e-mail may open with, in this order; every part is optional.
const OPENING =
  /^(\s*<!doctype[^>]*>)?(\s*<html\b[^>]*>)?(\s*<head\b[\s\S]*?<\/head>)?(\s*<body\b[^>]*>)?(\s*<div\b[^>]*>)?/i;

/**
 * The e-mail with the header at its top: inside the block that holds its
 * content when it opens with one, so the two line up; else in a block of its
 * own. An e-mail sent under another company's name (white label) is not ours
 * to sign, and one that already has the header keeps the one it has.
 *
 * @param {string} html
 * @param {{ fromName?: string }} [sender]
 * @returns {string}
 */
export function withLogo(html, { fromName } = {}) {
  if (typeof html !== 'string' || !html.trim()) return html;
  if (fromName && String(fromName).trim() !== NAME) return html;
  if (html.includes(ICON)) return html;
  const [, doctype = '', root = '', head = '', body = '', block = ''] = OPENING.exec(html);
  const start = (doctype + root + head + body).length;
  if (block && !/display:\s*none/i.test(block)) {
    const inside = start + block.length;
    return `${html.slice(0, inside)}\n${logoHeader()}${html.slice(inside)}`;
  }
  const own = body
    ? `\n<div style="max-width:600px;margin:0 auto;padding:24px 12px 0;">${logoHeader(0)}</div>`
    : logoHeader();
  return `${html.slice(0, start)}${own}${html.slice(start)}`;
}
