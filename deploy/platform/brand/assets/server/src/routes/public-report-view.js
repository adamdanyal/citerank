import rateLimit from 'express-rate-limit';
import supabaseAdmin from '../config/supabase.js';
import logger from '../lib/logger.js';
import { pdfName, renderCardPdf } from '../lib/report-card/deliver.js';
import { anonymousIpKey } from '../middleware/rate-limiter.js';

/**
 * A free report read online (citerank.com/report/{id}) and its PDF:
 *
 *   GET /public/report-card/{id}       where the report stands, and its figures once ready
 *   GET /public/report-card/{id}/pdf   the same report as a PDF, drawn when asked for
 *
 * The id is the card's own, a random UUID nobody can guess: whoever holds
 * the link reads the report, as with a shared document. Only the card's
 * figures are answered, never who asked for it.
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

/** Adds the two reads to the report form's router, behind its own origin rules. */
export function addReportViews(router, ...guards) {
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
