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

/** A text's parts, as its marks divide it: "Acme" and "Invoicing" in "Acme | Invoicing". */
function partsOf(text) {
  return String(text ?? '')
    .split(/\s+[|·•–—:-]\s+|\s*[|·•]\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/** A title's first and last parts, where a page names its owner: "Acme" in "Acme | Invoicing". */
function titleEnds(title) {
  const parts = partsOf(title);
  return parts.length > 1 ? [parts[0], parts[parts.length - 1]] : parts;
}

/** A company's legal form after its name, which no answer writes: "Ltd", "Sdn Bhd". */
const LEGAL_FORM =
  /[\s,]+(sdn\.?\s*bhd|pte\.?\s*ltd|pvt\.?\s*ltd|pty\.?\s*ltd|ltd|limited|llc|inc|incorporated|corp|corporation|gmbh|plc|llp)\.?$/i;

/** Two names one letter apart, long enough that it is no chance: "bakersncream" beside "bakerncream". */
function near(a, b) {
  if (Math.min(a.length, b.length) < 8 || Math.abs(a.length - b.length) > 1) return false;
  const [long, short] = a.length >= b.length ? [a, b] : [b, a];
  let same = 0;
  while (same < short.length && long[same] === short[same]) same += 1;
  return long.slice(same + 1) === short.slice(long.length === short.length ? same + 1 : same);
}

/** The names a page's structured data gives its owner: an organisation's, a business's or the website's. */
function structuredNames(html) {
  const names = [];
  const blocks = String(html).matchAll(
    /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  );
  const read = (node, depth) => {
    if (!node || typeof node !== 'object' || depth > 6) return;
    if (Array.isArray(node)) {
      for (const item of node) read(item, depth + 1);
      return;
    }
    const types = [node['@type']].flat().map(String);
    if (types.some((type) => /organization|business|corporation|website/i.test(type))) {
      for (const value of [node.name, node.legalName, node.alternateName].flat()) {
        if (typeof value === 'string') names.push(plain(value));
      }
    }
    for (const value of Object.values(node)) read(value, depth + 1);
  };
  for (const [, body] of blocks) {
    try {
      read(JSON.parse(body), 0);
    } catch {
      // Not JSON: the page's other names still count.
    }
  }
  return names;
}

/**
 * The owner's name in full, where the page states it and it holds the
 * address's name: "Northpens Solutions" for northpens.com. Only a name the
 * page gives on purpose counts (its site name, its structured data), a part
 * at a time, never a title, whose words after the name are a slogan.
 */
function statedName(candidates, wanted) {
  if (wanted.length < 4) return null;
  for (const candidate of candidates) {
    for (const part of partsOf(candidate)) {
      const name = part
        .replace(/^welcome to\s+/i, '')
        .replace(LEGAL_FORM, '')
        .trim();
      const own = key(name);
      if (
        usable(name) &&
        name.split(' ').length <= 5 &&
        (own.includes(wanted) || near(own, wanted))
      ) {
        return name;
      }
    }
  }
  return null;
}

/**
 * The company's name as its home page writes it, else as its address gives it.
 *
 * A name the page states for its owner wins in full where it holds the
 * address's name: "Northpens Solutions", not "Northpens", which may be
 * another company. Otherwise the page's own spelling of the address's name
 * is taken from its title. Where the address adds a word ("getacme.com"),
 * the name without it is taken when the page stands it alone. A site name
 * that differs from the address is taken only when one holds the other, so
 * a page that calls itself "Home" never names the report.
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
  const stated = statedName(
    [siteName, ...structuredNames(String(html).slice(0, 600_000))].filter(Boolean),
    wanted,
  );
  if (stated) return stated;
  for (const text of [siteName, title, metaContent(head, 'property', 'og:title')]) {
    const spelled = text ? spelledAs(text, wanted) : null;
    if (usable(spelled)) return spelled;
  }
  const close = titleEnds(title).find((text) => near(key(text), wanted));
  if (usable(close)) return close;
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
 * The address's own spelling of the name, as another the answers may use:
 * "Northpens" beside "North Pens". None when it is the name already, too
 * short to search for safely, or only a part of the name: "harbour" for
 * Harbour Dental is a word any answer may hold, and "northpens" for
 * Northpens Solutions may be another company.
 */
export function addressNames(name, site) {
  const label = siteLabel(site);
  const same = key(label) === key(name);
  return label.length >= 4 && same && label !== String(name).toLowerCase() ? [label] : [];
}
