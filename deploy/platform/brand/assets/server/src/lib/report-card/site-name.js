/**
 * A company's name, worked out from its website: the free report's form asks
 * for a website and an e-mail only, and the report still has to know what
 * the answers would call the company.
 *
 * The address gives a name every time ("northpens.com" → "Northpens").
 * The home page often gives the same name as people write it ("North
 * Pens"), and that spelling is what an answer is searched for.
 */

/** A name as compared: lower case, without accents, spaces or punctuation. */
const key = (text) =>
  String(text ?? '')
    .toLowerCase()
    .replace(/ı/g, 'i')
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, '');

/** The label of a host that names its owner: "acme" in "shop.acme.co.uk". */
export function siteLabel(site) {
  const labels = String(site ?? '')
    .toLowerCase()
    .replace(/^www\./, '')
    .split('.')
    .filter(Boolean);
  if (labels.length < 2) return labels[0] ?? '';
  const second =
    labels.length >= 3 &&
    labels[labels.length - 2].length <= 3 &&
    labels[labels.length - 1].length === 2;
  return labels[labels.length - (second ? 3 : 2)];
}

/** "northpens.com" → "Northpens", "the-band.com" → "The Band". */
export function nameFromSite(site) {
  const words = siteLabel(site).split('-').filter(Boolean);
  if (!words.length) return String(site ?? '');
  return words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

const ENTITIES = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };

/** Text out of a tag or an attribute: entities read, spaces squashed. */
function plain(text) {
  return String(text ?? '')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => ENTITIES[name.toLowerCase()] ?? match)
    .replace(/\s+/g, ' ')
    .trim();
}

/** A meta tag's content, whichever order its attributes come in. */
function metaContent(head, attribute, value) {
  for (const [tag] of head.matchAll(/<meta\b[^>]*>/gi)) {
    const named = new RegExp(`\\b${attribute}\\s*=\\s*["']${value}["']`, 'i').test(tag);
    const content = /\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag);
    if (named && content) return plain(content[1] ?? content[2]);
  }
  return null;
}

/** A name a report can print and search for: short, a few words, with a letter in it. */
function usable(name) {
  return (
    typeof name === 'string' &&
    name.length >= 2 &&
    name.length <= 60 &&
    name.split(' ').length <= 6 &&
    /\p{L}/u.test(name) &&
    !/[<>{}|]|https?:/i.test(name)
  );
}

/**
 * The words in `text` that spell `wanted` when run together: "North Pens"
 * in "Welcome to North Pens | Pen shop" for "northpens".
 */
function spelledAs(text, wanted) {
  const words = plain(text).split(' ').filter(Boolean);
  for (let start = 0; start < words.length; start += 1) {
    let run = '';
    for (let end = start; end < words.length && run.length < wanted.length; end += 1) {
      const word = key(words[end]);
      // A mark standing alone ("|", "-") parts two names.
      if (!word) break;
      run += word;
      if (run === wanted) {
        return words
          .slice(start, end + 1)
          .join(' ')
          .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}!+]+$/gu, '');
      }
    }
  }
  return null;
}

/** Words an address adds to its owner's name: "getacme.com", "acmehq.com". */
const ADDED_BEFORE = /^(get|try|use|join|hey|hello|go|my|the|with|we|team)(?=.{3,}$)/;
const ADDED_AFTER = /(?<=^.{3,})(app|hq|hub|labs|online|official|inc|group|global)$/;

/** The address's name without the word it adds: "acme" for "getacme"; itself when it adds none. */
function ownerKey(label) {
  const bare = label.replace(/-/g, '');
  const before = bare.replace(ADDED_BEFORE, '');
  return before !== bare ? before : bare.replace(ADDED_AFTER, '');
}

/** A title's first and last parts, where a page names its owner: "Acme" in "Acme | Invoicing". */
function titleEnds(title) {
  const parts = title
    .split(/\s+[|·•–—:-]\s+|\s*[|·•]\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length > 1 ? [parts[0], parts[parts.length - 1]] : parts;
}

/**
 * The company's name as its home page writes it, else as its address gives it.
 *
 * The page's own spelling of the address's name wins: in its site name, then
 * its title. Where the address adds a word ("getacme.com"), the name without
 * it is taken when the page stands it alone. A site name that differs from
 * the address is taken only when one holds the other, so a page that calls
 * itself "Home" never names the report.
 */
export function nameOnPage(html, site) {
  const fallback = nameFromSite(site);
  const label = siteLabel(site);
  const wanted = key(label);
  if (!html || !wanted) return fallback;
  const head = String(html).slice(0, 200_000);
  const siteName =
    metaContent(head, 'property', 'og:site_name') ?? metaContent(head, 'name', 'application-name');
  const title = plain(/<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(head)?.[1]);
  for (const text of [siteName, title, metaContent(head, 'property', 'og:title')]) {
    const spelled = text ? spelledAs(text, wanted) : null;
    if (usable(spelled)) return spelled;
  }
  const owner = ownerKey(label);
  if (owner !== wanted) {
    const alone = [siteName, ...titleEnds(title)].find((text) => text && key(text) === owner);
    if (usable(alone)) return alone;
  }
  if (usable(siteName)) {
    const own = key(siteName);
    const held = (a, b) => a.length >= 3 && b.includes(a);
    if (held(own, wanted) || held(wanted, own) || held(owner, own)) return siteName;
  }
  return fallback;
}

/**
 * The name a report is made under. A name a person typed is kept; one the
 * address gave is looked up on the page.
 */
export function reportName(given, html, site) {
  const typed = String(given ?? '').trim();
  if (typed && key(typed) !== key(nameFromSite(site))) return typed;
  return nameOnPage(html, site);
}

/**
 * The address's own name, as another name the answers may use: "Northpens"
 * beside "North Pens". None when it is the name already, or too short to
 * search for safely.
 */
export function addressNames(name, site) {
  const label = siteLabel(site);
  return label.length >= 4 && label !== String(name).toLowerCase() ? [label] : [];
}
