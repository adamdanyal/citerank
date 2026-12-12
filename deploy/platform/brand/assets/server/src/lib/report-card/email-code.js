import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';

/**
 * The six-digit code that confirms an e-mail address before a free report is
 * made for it, so nobody can have reports made, and e-mails sent, for
 * addresses that are not theirs.
 *
 * Nothing is stored. The request waits inside a token the browser holds: the
 * request itself, when it lapses, and a seal of the code. The token is signed,
 * so it cannot be changed or made up, and the code cannot be read out of it.
 * Wrong tries are counted here in memory; a restart forgets them, and the
 * address limit on the route still stands.
 */

/** How long a code works. */
export const CODE_MINUTES = 15;
const CODE_TTL_MS = CODE_MINUTES * 60 * 1000;
/** Wrong codes one token takes before it is spent. */
const MAX_TRIES = 5;

const seal = (key, text) => createHmac('sha256', key).update(text).digest('base64url');

/** The signing key, kept apart from the secret's other uses; null when the server has none. */
function signingKey(env) {
  return env.CRON_SECRET ? `report-code:${env.CRON_SECRET}` : null;
}

const same = (a, b) => {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && timingSafeEqual(left, right);
};

/** token id → wrong tries so far, or 'used' once it has made its report. */
const seen = new Map();

function forgetLapsed(now) {
  for (const [id, entry] of seen) if (entry.until < now) seen.delete(id);
}

/**
 * A code for `request`, and the token that carries the request until the code
 * comes back. Null when the server has no secret to sign with.
 *
 * @param {object} request the checked request, as the report's intake takes it
 * @returns {{ code: string, token: string } | null}
 */
export function issueCode(request, { env = process.env, now = Date.now(), code } = {}) {
  const key = signingKey(env);
  if (!key) return null;
  const digits = code ?? String(randomInt(0, 1_000_000)).padStart(6, '0');
  const id = randomBytes(12).toString('base64url');
  const body = Buffer.from(
    JSON.stringify({ r: request, exp: now + CODE_TTL_MS, id, c: seal(key, `${id}:${digits}`) }),
  ).toString('base64url');
  return { code: digits, token: `${body}.${seal(key, body)}` };
}

/**
 * The request a token carries, when `code` is the one sent for it.
 *
 * `spend` is called once the report has been asked for, so a token makes one
 * report; a request that failed on our side can be sent again with its code.
 *
 * @returns {{ ok: true, request: object, spend: () => void } | { ok: false, why: 'invalid'|'expired'|'spent'|'wrong' }}
 */
export function checkCode(token, code, { env = process.env, now = Date.now() } = {}) {
  const key = signingKey(env);
  const [body, signature, extra] = typeof token === 'string' ? token.split('.') : [];
  if (!key || !body || !signature || extra !== undefined || !same(signature, seal(key, body))) {
    return { ok: false, why: 'invalid' };
  }
  let carried;
  try {
    carried = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  } catch {
    return { ok: false, why: 'invalid' };
  }
  if (!carried?.r || typeof carried.id !== 'string' || typeof carried.exp !== 'number') {
    return { ok: false, why: 'invalid' };
  }
  if (carried.exp < now) return { ok: false, why: 'expired' };

  forgetLapsed(now);
  const entry = seen.get(carried.id) ?? { tries: 0, used: false, until: carried.exp };
  if (entry.used || entry.tries >= MAX_TRIES) return { ok: false, why: 'spent' };
  const digits = String(code ?? '').replace(/\D/g, '');
  if (digits.length !== 6 || !same(carried.c, seal(key, `${carried.id}:${digits}`))) {
    seen.set(carried.id, { ...entry, tries: entry.tries + 1 });
    return { ok: false, why: entry.tries + 1 >= MAX_TRIES ? 'spent' : 'wrong' };
  }
  return {
    ok: true,
    request: carried.r,
    spend: () => seen.set(carried.id, { ...entry, used: true }),
  };
}

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** The e-mail that carries a code: the code first, in the subject too, so it reads from a notification. */
export function renderCodeEmail({ code, site }) {
  return {
    subject: `${code} is your CiteRank.com code`,
    html: `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#1a1917;">
  <p style="font-size:14px;margin:0 0 12px 0;">Your code for the free AI visibility report on ${escapeHtml(site)}:</p>
  <p style="font-size:32px;font-weight:700;letter-spacing:0.2em;margin:0 0 16px 0;">${escapeHtml(code)}</p>
  <p style="font-size:14px;margin:0 0 12px 0;">Enter it on the page where you asked for the report. It works for ${CODE_MINUTES} minutes.</p>
  <p style="font-size:12px;color:#5f594f;margin:24px 0 0 0;">If you did not ask for a report, ignore this e-mail and nothing happens.</p>
</div>`,
  };
}
