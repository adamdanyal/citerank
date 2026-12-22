/**
 * The e-mail that says a first report is ready (ours), in place of the
 * platform's two plain sentences: the report's own numbers, then one button
 * to it. The counts follow the report screen's rules
 * (web: lib/billing/free-report.ts), so the e-mail and the screen agree.
 * Sent to everyone, in the reader's language (email-words.js).
 */

import { emailWords, fill, isRtl, pickEmailLocale } from './email-words.js';

const RUST = '#b84d25';
const INK = '#1a1917';
const MUTED = '#5f594f';
const LINE = '#e7e2d9';
const PAPER = '#f7f4ee';
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

const NAMES = {
  'chatgpt-web': 'ChatGPT',
  'gemini-web': 'Gemini',
  'google-aio': 'Google AI Overviews',
  'google-aimode': 'Google AI Mode',
  'copilot-web': 'Bing AI Mode',
};

const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Names in a row, as the language lists them ("A, B and C"). */
function listed(names, locale) {
  try {
    return new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' }).format(names);
  } catch {
    return names.join(', ');
  }
}

/**
 * Counts a brand's stored answers: the latest one for each question on each
 * AI tool. An answer names the brand when it mentions it at least once, and
 * names a competitor likewise.
 *
 * @param {{ prompt_id: string, platform: string, mention_count: number | null,
 *   competitor_mentions: unknown, created_at: string }[]} rows
 */
export function countFirstReport(rows) {
  const latest = new Map();
  for (const row of rows) {
    const key = `${row.prompt_id}:${row.platform}`;
    const kept = latest.get(key);
    if (!kept || String(row.created_at) > String(kept.created_at)) latest.set(key, row);
  }
  let named = 0;
  const rivals = new Map();
  const questions = new Map();
  const tools = [];
  for (const row of latest.values()) {
    const wasNamed = (row.mention_count ?? 0) > 0;
    if (wasNamed) named += 1;
    questions.set(row.prompt_id, questions.get(row.prompt_id) === true || wasNamed);
    if (!tools.includes(row.platform)) tools.push(row.platform);
    for (const rival of Array.isArray(row.competitor_mentions) ? row.competitor_mentions : []) {
      if (typeof rival?.name === 'string' && rival.name && (rival.mention_count ?? 0) > 0) {
        rivals.set(rival.name, (rivals.get(rival.name) ?? 0) + 1);
      }
    }
  }
  const top = [...rivals].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
  const order = Object.keys(NAMES);
  const rank = (platform) => (order.includes(platform) ? order.indexOf(platform) : order.length);
  return {
    answers: latest.size,
    named,
    rival: top ? { name: top[0], answers: top[1] } : null,
    questions: questions.size,
    leftOut: [...questions.values()].filter((wasNamed) => !wasNamed).length,
    tools: tools.sort((a, b) => rank(a) - rank(b)).map((platform) => NAMES[platform] ?? platform),
  };
}

const figure = ([value, label], index) =>
  `    <tr><td style="padding:16px 20px;${index > 0 ? `border-top:1px solid ${LINE};` : ''}">
      <div style="font-size:30px;line-height:1.15;font-weight:700;letter-spacing:-0.02em;color:${INK};">${value}</div>
      <div style="font-size:14px;line-height:1.5;color:${MUTED};margin-top:4px;">${label}</div>
    </td></tr>`;

/**
 * @param {{ firstName: string | null, brand: string, reportUrl: string,
 *   report: ReturnType<typeof countFirstReport>, locale?: string | null }} details
 * @returns {{ subject: string, html: string }}
 */
export function renderFirstReportEmail({ firstName, brand, reportUrl, report, locale = 'en' }) {
  const language = pickEmailLocale(locale);
  const words = emailWords(language);
  const { answers, named, rival, questions, leftOut, tools } = report;
  const share = Math.round((named / answers) * 100);
  const figures = [
    [
      `<span style="color:${RUST};">${share}%</span>`,
      esc(fill(words.ready.share, { brand, named, answers })),
    ],
    rival
      ? [esc(rival.name), esc(fill(words.ready.rival, { count: rival.answers, answers }))]
      : null,
    [esc(fill(words.ready.leftOutValue, { leftOut, questions })), esc(fill(words.ready.leftOut, { brand }))],
  ]
    .filter(Boolean)
    .map(figure);

  const paragraph = (text, colour = INK) =>
    `  <p style="font-size:16px;line-height:1.6;margin:0 0 16px;color:${colour};">${esc(text)}</p>`;
  const html = [
    `<div${isRtl(language) ? ' dir="rtl"' : ''} style="font-family:${FONT};max-width:560px;margin:0 auto;padding:32px 24px;color:${INK};">`,
    paragraph(firstName ? fill(words.hello, { name: firstName }) : words.helloNoName),
    paragraph(fill(words.ready.lead, { brand, tools: listed(tools, language) })),
    `  <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:separate;background:${PAPER};border-radius:12px;margin:4px 0 24px 0;">`,
    ...figures,
    '  </table>',
    `  <p style="margin:8px 0 28px;"><a href="${esc(reportUrl)}" style="display:inline-block;text-decoration:none;font-size:15px;line-height:1;font-weight:600;border-radius:10px;background:${RUST};color:#ffffff;padding:14px 22px;">${esc(words.ready.button)}</a></p>`,
    paragraph(words.reply),
    paragraph(words.sign, MUTED),
    `  <p style="font-size:13px;line-height:1.5;color:${MUTED};border-top:1px solid ${LINE};padding-top:20px;margin:32px 0 0;">${esc(words.ready.footer)}</p>`,
    '</div>',
  ].join('\n');

  return { subject: fill(words.ready.subject, { brand, named, answers }), html };
}

/**
 * The e-mail for a brand's first report, or null when it has no answers to
 * count, so the sender falls back to the platform's own e-mail.
 *
 * Its language: the one a single reader picked for the app, else the one the
 * brand's questions are asked in. Several readers share `locale`, their own
 * app language, and the brand's when that is unset (English).
 *
 * @param {import('@supabase/supabase-js').SupabaseClient} db
 * @param {{ brandId: string, brandName: string, reportUrl: string, readerIds: string[],
 *   locale?: string | null }} about One reader is greeted by first name; several are greeted together.
 */
export async function firstReportEmail(db, { brandId, brandName, reportUrl, readerIds, locale = null }) {
  const { data: rows, error } = await db
    .from('prompt_results')
    .select('prompt_id, platform, mention_count, competitor_mentions, created_at')
    .eq('brand_id', brandId)
    .order('created_at', { ascending: false })
    .limit(1000);
  if (error || !rows?.length) return null;
  const report = countFirstReport(rows);
  if (report.answers === 0) return null;

  const { data: brand } = await db.from('brands').select('language').eq('id', brandId).maybeSingle();
  let firstName = null;
  let picked = locale && locale !== 'en' ? locale : null;
  if (readerIds.length === 1) {
    const { data: profile } = await db
      .from('profiles')
      .select('full_name, ui_language')
      .eq('id', readerIds[0])
      .maybeSingle();
    firstName = String(profile?.full_name ?? '').trim().split(/\s+/)[0] || null;
    picked = profile?.ui_language ?? picked;
  }
  return renderFirstReportEmail({
    firstName,
    brand: brandName,
    reportUrl,
    report,
    locale: pickEmailLocale(picked, brand?.language),
  });
}
