/**
 * The platform's own e-mails in our look. Each of its templates writes its
 * styles inline, from one small set: near-black buttons, greys, 14px
 * text and a title that repeats the subject line. The sender (email.js)
 * passes every e-mail through here, so each leaves as ours do: a rust
 * button, warm ink, 16px text, and no title the subject has already said.
 *
 * Only what carries the platform's greys is touched, so an e-mail of our
 * own passes through as it is, and so does one sent under another
 * company's name (white label).
 */

const NAME = 'CiteRank.com';
const RUST = '#b84d25';
const INK = '#1a1917';
const MUTED = '#5f594f';
const LINE = '#e7e2d9';
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

// The platform's colours and what each becomes. The ones that say what a
// change was (up, down, a warning) stay, and are listed so their text grows too.
const COLOURS = {
  '#111827': INK,
  '#374151': INK,
  '#4b5563': MUTED,
  '#6b7280': MUTED,
  '#9ca3af': MUTED,
  '#e5e7eb': LINE,
  '#d1d5db': LINE,
  '#2563eb': RUST,
  '#1c1a17': INK,
  '#464442': INK,
  '#6e685e': MUTED,
  '#ebe6de': LINE,
  '#e2ded6': LINE,
  '#059669': '#059669',
  '#dc2626': '#dc2626',
  '#92400e': '#92400e',
};
const THEIRS = new RegExp(Object.keys(COLOURS).join('|'), 'i');

// Their text sizes, and ours with the line height each reads well at.
const SIZES = { '11px': ['12px', '1.5'], '12px': ['13px', '1.5'], '13px': ['14px', '1.5'], '14px': ['16px', '1.6'] };

const BOX = /font-family:[^;"]*Roboto[^;"]*;max-width:600px;margin:0 auto;padding:24px;?/i;
const OUR_BOX = `font-family:${FONT};max-width:560px;margin:0 auto;padding:32px 24px;color:${INK};`;
const BUTTON = 'display:inline-block;text-decoration:none;font-size:15px;line-height:1;font-weight:600;border-radius:10px;';
const MAIN_BUTTON = `${BUTTON}background:${RUST};color:#ffffff;padding:14px 22px;`;
const QUIET_BUTTON = `${BUTTON}background:#ffffff;color:${RUST};border:1px solid ${RUST};padding:13px 21px;`;

const declarations = (style) =>
  style
    .split(';')
    .map((declaration) => {
      const colon = declaration.indexOf(':');
      return colon === -1 ? null : [declaration.slice(0, colon).trim().toLowerCase(), declaration.slice(colon + 1).trim()];
    })
    .filter(Boolean);

/** A button keeps where it stands among its neighbours. */
const spacing = (style) =>
  declarations(style)
    .filter(([property]) => property.startsWith('margin'))
    .map(([property, value]) => `${property}:${value};`)
    .join('');

function restyle(tag, style) {
  if (BOX.test(style)) return OUR_BOX;
  if (!THEIRS.test(style)) return style;
  if (tag === 'a' && /background:#(?:111827|1c1a17)/i.test(style)) return MAIN_BUTTON + spacing(style);
  if (tag === 'a' && /background:#ffffff/i.test(style) && /border:/i.test(style)) return QUIET_BUTTON + spacing(style);

  const capitals = /text-transform:\s*uppercase/i.test(style);
  const all = declarations(style);
  const has = (name) => all.some(([property]) => property === name);
  let lineHeight = tag === 'h1' ? '1.3' : null;
  const out = [];
  for (const [property, was] of all) {
    // No label in tracked capitals: the words stay, as they were written.
    if (capitals && (property === 'text-transform' || property === 'letter-spacing')) continue;
    let value = was.replace(/#[0-9a-f]{6}\b/gi, (colour) => COLOURS[colour.toLowerCase()] ?? colour);
    if (property === 'font-size' && SIZES[value]) [value, lineHeight] = SIZES[value];
    if (property === 'border-radius' && value === '8px') value = '12px';
    if (property === 'padding-top' && has('border-top')) value = '20px';
    out.push(`${property}:${value}`);
  }
  if (lineHeight && !has('line-height')) out.push(`line-height:${lineHeight}`);
  if (has('border-top') && !has('margin')) out.push('margin:32px 0 0 0');
  return `${out.join(';')};`;
}

const plain = (words) =>
  String(words ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

/** The subject line stands right over an e-mail, so a title that says it again goes. */
function withoutRepeatedTitle(html, subject) {
  const said = plain(subject);
  if (!said) return html;
  return html.replace(/[ \t]*<h1\b[^>]*>([\s\S]*?)<\/h1>\s*/i, (title, words) => {
    const says = plain(words);
    return says && said.includes(says) ? '' : title;
  });
}

/**
 * @param {string} html
 * @param {{ fromName?: string, subject?: string }} [mail]
 * @returns {string}
 */
export function ourLook(html, { fromName, subject } = {}) {
  if (typeof html !== 'string') return html;
  if (fromName && String(fromName).trim() !== NAME) return html;
  const ours = THEIRS.test(html)
    ? withoutRepeatedTitle(
        html.replace(
          /(<([a-z][a-z0-9]*)\b[^>]*?\s)style="([^"]*)"/gi,
          (_, open, tag, style) => `${open}style="${restyle(tag.toLowerCase(), style)}"`,
        ),
        subject,
      )
    : html;
  // A button says where it leads; it needs no arrow after the words.
  return ours.replace(/(<a\b[^>]*background:#b84d25[^>]*>[^<]*?)\s*(?:→|&rarr;)\s*(<\/a>)/gi, '$1$2');
}
