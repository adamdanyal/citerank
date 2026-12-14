/**
 * The language a report's questions are asked in.
 *
 * The platform takes the main language of the buyers' country. That is wrong
 * for a site written in another one: an English site whose visitor sat in
 * Malaysia was asked about in Malay. The page decides where its words are
 * clear, and the country's language stays the answer everywhere else.
 */

/** Words English uses constantly and its neighbours hardly at all. */
const ENGLISH = new Set([
  'the',
  'and',
  'to',
  'for',
  'with',
  'your',
  'our',
  'you',
  'are',
  'that',
  'this',
  'from',
  'have',
]);

/**
 * The share of a page's words that are those English ones. Measured on home
 * pages: English ones give 0.12 to 0.14, Spanish, Dutch, German and Malay
 * ones under 0.005.
 */
const ENGLISH_FROM = 0.04;
const OTHER_BELOW = 0.015;
/** Fewer words than this say nothing either way. */
const ENOUGH_WORDS = 60;

/** The page's words as a reader sees them, in lower case. */
function wordsOf(html) {
  return (
    String(html ?? '')
      .slice(0, 400_000)
      .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&[a-z#0-9]+;/gi, ' ')
      .toLowerCase()
      .match(/\p{L}+/gu) ?? []
  );
}

/** How much of the page reads as English, 0 to 1; null when it shows too few words to tell. */
export function englishShare(html) {
  const words = wordsOf(html);
  if (words.length < ENOUGH_WORDS) return null;
  return words.filter((word) => ENGLISH.has(word)).length / words.length;
}

/** The language the page declares for itself: "en" in <html lang="en-US">; null when it declares none. */
export function declaredLanguage(html) {
  const tag = /<html\b[^>]*>/i.exec(String(html ?? '').slice(0, 20_000))?.[0] ?? '';
  const code = /\blang\s*=\s*["']?([a-z]{2,3})(?![a-z])/i.exec(tag)?.[1]?.toLowerCase();
  if (!code) return null;
  try {
    return new Intl.DisplayNames(['en'], { type: 'language' }).of(code) ? code : null;
  } catch {
    return null;
  }
}

/**
 * The language to write and ask the questions in.
 *
 * A page that reads as English is asked about in English, unless it declares
 * the country's own language. A page that does not read as English is asked
 * about in the language it declares, which a template's leftover "en" never
 * is. Anything unclear keeps the country's language.
 *
 * @param {string|null} html the home page as read
 * @param {string} fallback the country's main language (ISO 639-1)
 * @returns {string}
 */
export function questionLanguage(html, fallback) {
  const share = englishShare(html);
  if (share === null) return fallback;
  const declared = declaredLanguage(html);
  if (share >= ENGLISH_FROM) return declared && declared !== 'en' && declared === fallback ? fallback : 'en';
  if (share < OTHER_BELOW && declared && declared !== 'en') return declared;
  return fallback;
}
