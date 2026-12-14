/*
 * One firm under the spellings AI gives it in one report: 'Northpens',
 * 'Northpens Malaysia' and 'Northpens Sdn Bhd' count as one firm, so its
 * answers are not split between its spellings and a smaller name does not
 * come out on top. A name changes only when the report names the same firm
 * under another spelling too.
 */

const FORMS =
  /[\s,]+(?:sdn\.?\s*bhd\.?|bhd\.?|berhad|pty\.?\s*ltd\.?|pvt\.?\s*ltd\.?|pte\.?\s*ltd\.?|private\s+limited|limited|incorporated|llp|b\.?v\.?|n\.?v\.?|s\.?r\.?l\.?|s\.?a\.?r\.?l\.?)$/iu;

/* What a country is also called at the end of a firm's name. */
const ALSO_CALLED = {
  GB: ['UK', 'United Kingdom', 'Great Britain', 'Britain'],
  US: ['USA', 'US', 'United States', 'America'],
  AE: ['UAE', 'United Arab Emirates'],
  TR: ['Turkey', 'Türkiye', 'Turkiye'],
};

const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const fold = (text) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, '');

/** A firm's name without its company form and without the report's country at its end. */
function bare(name, places) {
  let text = String(name ?? '').trim();
  for (let turn = 0; turn < 3; turn += 1) {
    const before = text;
    text = text.replace(FORMS, '').trim();
    for (const place of places) {
      text = text.replace(new RegExp(`[\\s,]+\\(?${escaped(place)}\\)?$`, 'iu'), '').trim();
    }
    if (text === before) break;
  }
  return text || String(name ?? '').trim();
}

/**
 * @param {Map<string, string[]>} named each answer's competitor names
 * @param {string} countryCode the report's country: 'MY'
 * @param {string} countryLabel its name: 'Malaysia'
 * @returns {Map<string, string[]>} the same answers, each firm under one spelling
 */
export function oneSpelling(named, countryCode, countryLabel) {
  const places = [countryLabel, ...(ALSO_CALLED[String(countryCode ?? '').toUpperCase()] ?? [])].filter(Boolean);
  const written = new Map();
  for (const names of named.values()) {
    for (const name of names) written.set(name, (written.get(name) ?? 0) + 1);
  }
  const firms = new Map();
  for (const name of written.keys()) {
    const key = fold(bare(name, places));
    if (key) firms.set(key, [...(firms.get(key) ?? []), name]);
  }
  const shown = new Map();
  for (const spellings of firms.values()) {
    if (spellings.length < 2) continue;
    const most = [...spellings].sort((a, b) => written.get(b) - written.get(a) || a.length - b.length)[0];
    const name = bare(most, places);
    for (const spelling of spellings) {
      if (spelling !== name) shown.set(spelling, name);
    }
  }
  if (!shown.size) return named;
  return new Map([...named].map(([answer, names]) => [answer, [...new Set(names.map((name) => shown.get(name) ?? name))]]));
}
