import rateLimit from 'express-rate-limit';
import supabaseAdmin from '../config/supabase.js';
import { deliverEmail } from '../lib/email.js';
import logger from '../lib/logger.js';
import { pdfName, renderCardPdf } from '../lib/report-card/deliver.js';
import { checkCode, issueCode, renderCodeEmail } from '../lib/report-card/email-code.js';
import {
  emailDomain,
  isFreeEmail,
  siteMatchesEmail,
  websiteHost,
} from '../lib/report-card/identity.js';
import {
  FIELD_MESSAGES,
  requestSchema,
  siteOpens,
  submitReportCardRequest,
} from '../lib/report-card/intake.js';
import { verifyBotToken } from '../lib/report-card/turnstile.js';
import { anonymousIpKey } from '../middleware/rate-limiter.js';

/**
 * The free report as the site asks for it and shows it:
 *
 *   POST /public/report-card/code      checks a request and e-mails a six-digit code for it
 *   POST /public/report-card/verify    takes the code back and asks for the report
 *   GET  /public/report-card/{id}      where the report stands, and its figures once ready
 *   GET  /public/report-card/{id}/pdf  the same report as a PDF, drawn when asked for
 *
 * A report is asked for with the form's details and any e-mail address, and
 * made only once that address has given back the code sent to it
 * (lib/report-card/email-code.js). The id is the card's own, a random UUID nobody can guess:
 * whoever holds the link reads the report, as with a shared document. Only
 * the card's figures are answered, never who asked for it.
 */

const CARD_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** A card set to start later than this is booked for another day, not being made. */
const SOON_MS = 2 * 60 * 1000;
/** A PDF drawn is kept this long, so a second click costs nothing. */
const PDF_KEPT_MS = 10 * 60 * 1000;
const PDFS_KEPT = 20;

const limiter = (windowMs, max) =>
  rateLimit({
    windowMs,
    max,
    keyGenerator: (req) => anonymousIpKey(req.ip),
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json({ code: 'rate_limited' }),
  });

/** Codes typed: a handful a person, far too few to guess one. */
const verifyLimiter = limiter(60 * 60 * 1000, 30);
/** The page asks every few seconds while a report is made, from one tab or several. */
const viewLimiter = limiter(10 * 60 * 1000, 300);
/** Drawing a PDF is the costly part. */
const pdfLimiter = limiter(60 * 60 * 1000, 20);

async function readCard(id) {
  const { data, error } = await supabaseAdmin
    .from('report_cards')
    .select('id, status, site, payload, run_after, created_at')
    .eq('id', id)
    .maybeSingle();
  if (error) throw new Error(`report card view: ${error.message}`);
  return data ?? null;
}

/**
 * The figures a report page may show: the card's own, without the note kept
 * for staff or the sale value one person typed for their own copy.
 */
export function publicFigures(payload) {
  if (!payload || typeof payload !== 'object') return null;
  const { checkByHand: _staff, dealValue: _typed, ...figures } = payload;
  return figures;
}

/**
 * Where a card stands, as its page says it: being made, ready, booked for a
 * later day, or delayed (every try failed, and we are looking at it).
 */
export function cardState(card, now = new Date()) {
  if (card.status === 'ready' && card.payload) return 'ready';
  if (card.status === 'failed') return 'delayed';
  const startsAt = card.run_after ? new Date(card.run_after).getTime() : 0;
  return card.status === 'queued' && startsAt - now.getTime() > SOON_MS ? 'booked' : 'making';
}

const drawn = new Map();

async function cardPdf(card) {
  const kept = drawn.get(card.id);
  if (kept && Date.now() - kept.at < PDF_KEPT_MS) return kept.bytes;
  // The drawing takes the figures whole: the sale value keeps its place, empty.
  const bytes = await renderCardPdf(
    { ...publicFigures(card.payload), dealValue: null },
    { language: 'en' },
  );
  drawn.set(card.id, { at: Date.now(), bytes });
  while (drawn.size > PDFS_KEPT) drawn.delete(drawn.keys().next().value);
  return bytes;
}

/** What the site's flow sends, and nothing else: the token carries these until the code comes back. */
const CARRIED = [
  'website',
  'email',
  'firstName',
  'lastName',
  'title',
  'linkedinUrl',
  'companyName',
  'companySize',
  'targetCountry',
  'industry',
  'dealValue',
  'reportLanguage',
  'consentPrivacy',
  'consentOwnSite',
  'consentMarketing',
  'page',
  'utm',
];

/** A request's field errors, one message a field, as the report's intake names them. */
function fieldErrors(issues) {
  const fields = {};
  for (const issue of issues) {
    const field = String(issue.path[0] ?? '');
    if (FIELD_MESSAGES[field] && !fields[field]) fields[field] = FIELD_MESSAGES[field];
  }
  return fields;
}

/**
 * Why a request sent straight to the form's own address is refused, or null.
 * That address is the long form's: every detail it asks for, a work e-mail,
 * and the website on that e-mail's domain. A request without them has to
 * confirm its address with a code first (POST /code, then /verify).
 */
export function directRequestRefusal(body) {
  const given = (key) => typeof body?.[key] === 'string' && body[key].trim() !== '';
  const long = ['firstName', 'lastName', 'title', 'linkedinUrl', 'companyName', 'companySize'];
  if (!long.every(given)) return { status: 422, body: { code: 'invalid', fields: {} } };
  const email = given('email') ? body.email.trim().toLowerCase() : '';
  if (isFreeEmail(email)) {
    return { status: 422, body: { code: 'free_email', domain: emailDomain(email) } };
  }
  const domain = emailDomain(email);
  if (!siteMatchesEmail(websiteHost(body.website), domain)) {
    return {
      status: 422,
      body: { code: 'invalid', domain, fields: { website: FIELD_MESSAGES.website } },
    };
  }
  return null;
}

/**
 * Adds the code's two steps and the report's two reads to the form's router,
 * behind its own origin rules, body reader and address limit.
 */
export function addReportViews(router, { guards, body, limiter: formLimiter }) {
  router.post('/code', ...guards, formLimiter, body, async (req, res) => {
    try {
      const parsed = requestSchema.safeParse(req.body ?? {});
      if (!parsed.success) {
        return res
          .status(422)
          .json({ code: 'invalid', fields: fieldErrors(parsed.error.issues) });
      }
      const input = parsed.data;
      const site = websiteHost(input.website);
      const bot = await verifyBotToken(input.botToken, req.ip);
      if (bot === 'unconfigured') return res.status(503).json({ code: 'unavailable' });
      if (bot !== 'pass') {
        logger.warn({ code: 'bot_check', domain: site }, '[report-card] code refused');
        return res.status(403).json({ code: 'bot_check' });
      }
      if (!(await siteOpens(site))) {
        return res.status(422).json({ code: 'site_unreachable', domain: site });
      }
      const request = Object.fromEntries(
        CARRIED.filter((key) => req.body[key] !== undefined).map((key) => [key, req.body[key]]),
      );
      const issued = issueCode(request);
      if (!issued) return res.status(503).json({ code: 'unavailable' });
      const sent = await deliverEmail({
        to: [input.email],
        from: process.env.REPORT_CARD_FROM_EMAIL || undefined,
        replyTo: process.env.REPORT_CARD_REPLY_TO || undefined,
        ...renderCodeEmail({ code: issued.code, site }),
      });
      if (sent === 'skipped') return res.status(503).json({ code: 'unavailable' });
      if (sent === 'refused') {
        return res.status(422).json({ code: 'invalid', fields: { email: FIELD_MESSAGES.email } });
      }
      return res.json({ code: 'verify', token: issued.token });
    } catch (err) {
      logger.error({ err }, '[report-card] code not sent');
      return res.status(500).json({ code: 'error' });
    }
  });

  router.post('/verify', ...guards, verifyLimiter, body, async (req, res) => {
    try {
      const checked = checkCode(req.body?.token, req.body?.code);
      if (!checked.ok) {
        return res
          .status(checked.why === 'expired' ? 410 : 422)
          .json({ code: `code_${checked.why}` });
      }
      // The address answered for itself and the bot check passed when the code was sent.
      const { status, body: answer } = await submitReportCardRequest(
        checked.request,
        { ip: req.ip },
        { verifyBot: async () => 'pass' },
      );
      if (status < 500) checked.spend();
      return res.status(status).json(answer);
    } catch (err) {
      logger.error({ err }, '[report-card] verified request failed');
      return res.status(500).json({ code: 'error' });
    }
  });

  router.get('/:id', ...guards, viewLimiter, async (req, res) => {
    try {
      const card = CARD_ID.test(req.params.id) ? await readCard(req.params.id) : null;
      if (!card) return res.status(404).json({ code: 'not_found' });
      const state = cardState(card);
      res.set('Cache-Control', 'no-store');
      return res.json({
        state,
        site: card.site,
        askedAt: card.created_at,
        ...(state === 'booked' ? { startsAt: card.run_after } : {}),
        ...(state === 'ready' ? { card: publicFigures(card.payload) } : {}),
      });
    } catch (err) {
      logger.error({ err }, '[report-card] view failed');
      return res.status(500).json({ code: 'error' });
    }
  });

  router.get('/:id/pdf', ...guards, pdfLimiter, async (req, res) => {
    try {
      const card = CARD_ID.test(req.params.id) ? await readCard(req.params.id) : null;
      if (!card || cardState(card) !== 'ready') return res.status(404).json({ code: 'not_found' });
      const bytes = await cardPdf(card);
      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${pdfName(card.site)}"`,
        'Cache-Control': 'private, max-age=600',
      });
      return res.send(bytes);
    } catch (err) {
      logger.error({ err }, '[report-card] PDF not drawn for the page');
      return res.status(502).json({ code: 'error' });
    }
  });
}
