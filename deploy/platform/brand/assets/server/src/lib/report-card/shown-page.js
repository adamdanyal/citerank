/**
 * The home page a report card reads, as a visitor's browser shows it.
 *
 * A site built as a browser app answers a plain request with an almost
 * empty page: its words appear only once its scripts have run. Some site
 * builders fill that empty page with a line about their own template, and a
 * report read from it describes a business the site's owner doesn't run. A
 * page that serves this few words is read again in a headless browser
 * (Scrape.do), and the report reads whichever of the two says more. The
 * empty page's description is left out when the browser's page still carries
 * it unchanged: it is the builder's line, and one in four question sets
 * written with it still took it for a product.
 */

/** A page serving less text than this is read again in a browser. */
export const FEW_WORDS = 1000;
/** A page showing less text than this, even in a browser, can't say what its owner sells. */
export const NO_WORDS = 300;
/** How long the browser gives the page's scripts to fill it in. */
const SETTLE_MS = 5000;
const READ_TIMEOUT_MS = 60_000;
/** More than any home page's words; bounds what is parsed. */
const MAX_PAGE_CHARS = 1_500_000;

const HIDDEN = /<!--|<(script|style|noscript|template|svg)\b/gi;

/**
 * `html` without its comments and the blocks nobody reads as words. One
 * pass: a block that never closes hides the rest of the page, as it does in
 * a browser, so a page of unclosed tags can't make this slow.
 */
function withoutHidden(html) {
  const opens = new RegExp(HIDDEN.source, HIDDEN.flags);
  let out = '';
  let at = 0;
  for (;;) {
    opens.lastIndex = at;
    const open = opens.exec(html);
    if (!open) return out + html.slice(at);
    out += `${html.slice(at, open.index)} `;
    const closes = open[1] ? new RegExp(`</${open[1]}\\s*>`, 'gi') : /-->/g;
    closes.lastIndex = opens.lastIndex;
    if (!closes.exec(html)) return out;
    at = closes.lastIndex;
  }
}

/** The words a page's body shows without its scripts run. */
export function shownText(html) {
  const source = String(html ?? '');
  const body = source.search(/<body\b/i);
  return withoutHidden(body < 0 ? source : source.slice(body))
    .replace(/<[^<>]*>/g, ' ')
    .replace(/&#?[a-z0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Whether a page is unread, or shows too little to say what its owner sells. */
export function nearlyEmpty(html) {
  return shownText(html).length < NO_WORDS;
}

/**
 * A page through Scrape.do's headless browser, once its scripts have had
 * SETTLE_MS to fill it in: its HTML, or null. `tooDeep` turns away a page
 * nested deeper than any browser keeps, before it is parsed (html-depth.js).
 */
export async function browserRead(
  url,
  { token = process.env.SCRAPEDO_API_KEY, fetcher = fetch, tooDeep = () => false } = {},
) {
  if (!token) return null;
  const params = new URLSearchParams({
    token,
    url,
    render: 'true',
    customWait: String(SETTLE_MS),
  });
  try {
    const res = await fetcher(`https://api.scrape.do/?${params}`, {
      signal: AbortSignal.timeout(READ_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const html = (await res.text()).slice(0, MAX_PAGE_CHARS);
    return tooDeep(html) ? null : html;
  } catch {
    return null;
  }
}

/** A page's description tag and what it says, or null. */
function description(html) {
  for (const [tag] of String(html ?? '').matchAll(/<meta\b[^<>]*>/gi)) {
    if (!/\bname\s*=\s*["']?description["']?(?=[\s/>])/i.test(tag)) continue;
    const content = /\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag);
    return { tag, says: (content?.[1] ?? content?.[2] ?? '').replace(/\s+/g, ' ').trim() };
  }
  return null;
}

/**
 * The page a report reads: `html` as served, or the page a browser shows
 * when the served one says too little and the browser's says more.
 *
 * @param {string|null} html the home page as served, or null when unread
 * @param {string} site the host measured: "acme.com"
 * @param {(url: string) => Promise<string|null>} [read]
 */
export async function pageAsShown(html, site, read = browserRead) {
  const served = shownText(html).length;
  if (served >= FEW_WORDS) return html;
  for (const host of [site, `www.${site}`]) {
    const shown = await read(`https://${host}/`);
    if (!shown) continue;
    if (shownText(shown).length <= served) return html;
    const was = description(html);
    const now = description(shown);
    return was?.says && was.says === now?.says ? shown.replace(now.tag, '') : shown;
  }
  return html;
}
