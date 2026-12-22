import { STARTER_PLAN } from "@/data/product";
import { type FeatureTag, list, QUESTIONS, STATUS, type TargetKind, VERDICT, WINS } from "./copy";
import type { CitedSiteKind, Mark, ReportCard, ReportEngine } from "./payload";

/*
 * What a report says, worked out from its figures by fixed rules: the starting
 * point and the questions missed, the question list, the findings with what to
 * do in week one and the sites to get onto, and the value table. They are the
 * rules the report's PDF follows (the product's lib/report-card/rules.ts), so
 * the page never promises what the figures don't show. No model writes any of it.
 */

const ENGINE_LABELS: Record<ReportEngine, string> = {
	"chatgpt-web": "ChatGPT",
	"gemini-web": "Gemini",
	"google-aio": "Google AI Overviews",
	"google-aimode": "Google AI Mode",
	"copilot-web": "Bing AI Mode",
};

/** A short name for a narrow mark: "AI Overviews" for "Google AI Overviews". */
export const engineShort = (engine: ReportEngine): string => engineLabel(engine).replace(/^Google /, "");

export const engineLabel = (engine: ReportEngine): string => ENGINE_LABELS[engine] ?? engine;

/** Whole percent of `part` in `whole`, 0 for an empty whole. */
export const percent = (part: number, whole: number): number => (whole > 0 ? Math.round((part / whole) * 100) : 0);

type EngineRow = ReportCard["engines"][number];
type CitedSite = ReportCard["citedSites"][number];
type Missed = ReportCard["missedQuestions"][number];

/** The AI tools the headline counts: the entry plan's; every tool on an older report. */
export function mainEngineRows(card: ReportCard): EngineRow[] {
	const main = card.mainEngines;
	if (!main?.length) return card.engines;
	return card.engines.filter((e) => main.includes(e.engine));
}

/** The AI tools shown apart, as the next plan's: none on an older report. */
export function growthEngineRows(card: ReportCard): EngineRow[] {
	const main = card.mainEngines;
	if (!main?.length) return [];
	return card.engines.filter((e) => !main.includes(e.engine));
}

/** "ChatGPT and Gemini". */
export const engineList = (rows: readonly EngineRow[]): string => list(rows.map((e) => engineLabel(e.engine)));

export interface Totals {
	answers: number;
	named: number;
	/** The share of answers that name the company. */
	visibility: number;
}

export function totals(rows: readonly EngineRow[]): Totals {
	const answers = rows.reduce((sum, e) => sum + e.answers, 0);
	const named = rows.reduce((sum, e) => sum + e.named, 0);
	return { answers, named, visibility: percent(named, answers) };
}

/** The headline: the share of the main AI tools' answers that name the company. Every figure beside it counts the same answers. */
export const mainTotals = (card: ReportCard): Totals => totals(mainEngineRows(card));

// ─── Names and sites ─────────────────────────────────────────────────────────

/** A name as compared: lower case, without accents or punctuation. */
const nameKey = (name: string) =>
	name
		.toLowerCase()
		.normalize("NFKD")
		.replace(/\p{M}/gu, "")
		.replace(/[^\p{L}\p{N}]+/gu, "");

const GENERIC_ENDINGS = ["turizm", "tourism", "holidays", "seyahat", "travel", "tours", "tatil", "tour", "tur"];

/** One brand under its spellings, as the report run counts it. */
function brandKey(name: string): string {
	let key = name
		.trim()
		.toLowerCase()
		.replace(/ı/g, "i")
		.normalize("NFKD")
		.replace(/\p{M}/gu, "")
		.replace(/[\s,]+(inc|llc|ltd|gmbh|a\.?s|ltd\.? ?sti|co|corp|company|plc|s\.?a)\.?$/u, "")
		.replace(/[^\p{L}\p{N}]+/gu, "");
	const ending = GENERIC_ENDINGS.find((w) => key.endsWith(w) && key.length - w.length >= 4);
	if (ending) key = key.slice(0, -ending.length);
	return key;
}

/** The brand a site's address names: "jollytur.com.tr" is Jolly Tur's. */
function siteBrandKey(domain: string): string {
	const labels = domain
		.toLowerCase()
		.replace(/^www\./, "")
		.split(".")
		.filter(Boolean);
	if (labels.length < 2) return brandKey(labels[0] ?? "");
	const second = labels.length >= 3 && labels[labels.length - 2].length <= 3 && labels[labels.length - 1].length === 2;
	return brandKey(labels[labels.length - (second ? 3 : 2)]);
}

const companyKey = (name: string): string =>
	nameKey(name.replace(/ı/g, "i").replace(/[\s,]+(inc|llc|ltd|gmbh|co|corp|company|plc)\.?$/iu, ""));

/** Whether a cited site is a listed competitor's own: a label of its host is a competitor's name or begins one. */
function competitorSite(domain: string, competitors: readonly { name: string }[]): boolean {
	const keys = competitors.map((c) => companyKey(c.name)).filter(Boolean);
	return domain
		.split(".")
		.slice(0, -1)
		.map(companyKey)
		.some((label) => !!label && keys.some((key) => key === label || (label.length >= 4 && key.startsWith(label))));
}

/** The kinds of site a report may suggest getting onto: never a competitor's or a marketplace's. */
const TARGET_KINDS = new Set<CitedSiteKind>(["guide", "publication", "official", "community"]);
const TARGET_ORDER: readonly TargetKind[] = ["guide", "publication", "official", "community", "reviews"];

/** Review and complaint sites known by name: on a report made before sites were sorted, these are reviews sites. */
const REVIEW_SITES = [
	"sikayetvar.com",
	"trustpilot.com",
	"tripadvisor.com",
	"tripadvisor.com.tr",
	"tripadvisor.co.uk",
	"g2.com",
	"capterra.com",
	"getapp.com",
	"trustradius.com",
	"yelp.com",
	"reviews.io",
	"sitejabber.com",
	"productreview.com.au",
	"glassdoor.com",
];

/** A cited site's kind: as sorted, or a known reviews site on an older report. */
export function kindOf(site: CitedSite): CitedSiteKind | null {
	const domain = site.domain.toLowerCase().replace(/^www\./, "");
	if (!site.own && REVIEW_SITES.some((r) => domain === r || domain.endsWith(`.${r}`))) return "reviews";
	return site.kind ?? null;
}

/** Whether the report may suggest getting onto a cited site. */
function isTargetSite(site: CitedSite, card: ReportCard): boolean {
	if (site.own || site.competitor) return false;
	const kind = kindOf(site);
	if (kind) return TARGET_KINDS.has(kind);
	if (card.citedSites.some((s) => s.kind)) return false;
	const brands = new Set([...card.competitors, ...(card.marketplaces ?? [])].map((c) => brandKey(c.name)));
	return !brands.has(siteBrandKey(site.domain)) && !competitorSite(site.domain, card.competitors);
}

/** The site the report suggests working on: the guide, publication, official source or community AI cites most; else the reviews site it cites most. */
function targetSite(card: ReportCard): CitedSite | null {
	return (
		card.citedSites.find((s) => isTargetSite(s, card)) ??
		card.citedSites.find((s) => !s.own && kindOf(s) === "reviews") ??
		null
	);
}

// ─── The findings ────────────────────────────────────────────────────────────

export interface Finding {
	/** What to do, with what it's about. */
	title: string;
	/** What the report found that makes it worth doing. */
	detail: string;
	/** What you'd do about it in your first week. */
	week: string;
	/** Where the product helps with it. */
	feature: FeatureTag;
}

/** A question's product page, without the scheme, when the report knows it. */
function productPage(card: ReportCard, product: number | null | undefined): string | null {
	const url = typeof product === "number" ? card.products?.[product]?.url : null;
	return url ? url.replace(/^https?:\/\/(www\.)?/, "") : null;
}

/** The question competitors win most: one the top three name; else the one most AI tools answered. */
function leadQuestion(card: ReportCard): Missed | null {
	const topThree = new Set(card.competitors.slice(0, 3).map((c) => nameKey(c.name)));
	const main = (q: Missed) => q.competitors.filter((name) => topThree.has(nameKey(name))).length;
	return (
		card.missedQuestions
			.filter((q) => main(q) > 0)
			.sort((a, b) => main(b) - main(a) || b.competitors.length - a.competitors.length)[0] ??
		[...card.missedQuestions].sort((a, b) => (b.answers ?? 0) - (a.answers ?? 0))[0] ??
		null
	);
}

function targetFinding(site: CitedSite, card: ReportCard): Finding {
	const { answers } = mainTotals(card);
	const kind = kindOf(site);
	const copy = WINS.target[kind && kind in WINS.target ? (kind as TargetKind) : "other"];
	return {
		title: copy.title(card.companyName, site.domain),
		detail: copy.detail(site.answers, answers),
		week: copy.week(card.companyName, site.domain),
		feature: "citations",
	};
}

function questionFinding(card: ReportCard): Finding | null {
	const missed = leadQuestion(card);
	if (!missed) return null;
	const topThree = new Set(card.competitors.slice(0, 3).map((c) => nameKey(c.name)));
	const names = [...missed.competitors]
		.sort((a, b) => Number(topThree.has(nameKey(b))) - Number(topThree.has(nameKey(a))))
		.slice(0, 3);
	return {
		title: WINS.question.title(missed.text),
		detail: names.length
			? WINS.question.detailNames(list(names), card.companyName)
			: WINS.question.detailNone(card.companyName),
		week: WINS.question.week(productPage(card, missed.product)),
		feature: "contentEditor",
	};
}

function ownSiteFinding(card: ReportCard): Finding | null {
	const { answers, named } = mainTotals(card);
	if (named === 0 && card.ownCitations > 0) {
		// AI reads the site but doesn't say the name: the best place to start.
		return {
			title: WINS.ownName.title,
			detail: WINS.ownName.detail(card.ownCitations, card.companyName),
			week: WINS.ownName.week,
			feature: "siteAudit",
		};
	}
	if (percent(card.ownCitations, answers) >= 10) return null;
	return {
		title: WINS.ownPages.title,
		detail: WINS.ownPages.detail(card.ownCitations, answers),
		week: WINS.ownPages.week,
		feature: "siteAudit",
	};
}

function gapFinding(card: ReportCard): Finding | null {
	const { named } = mainTotals(card);
	const leader = card.competitors[0];
	if (!leader || leader.answers <= named) return null;
	return {
		title: WINS.gap.title(leader.name),
		detail: WINS.gap.detail(leader.name, leader.answers, card.companyName, named),
		week: WINS.gap.week(leader.name),
		feature: "competitors",
	};
}

/** Among the main AI tools, and only when they differ: with one tool, or all alike, none is the weakest. */
function weakestFinding(card: ReportCard): Finding | null {
	const rows = mainEngineRows(card);
	const shares = rows.map((e) => percent(e.named, e.answers));
	const weakest = [...rows].sort((a, b) => percent(a.named, a.answers) - percent(b.named, b.answers))[0];
	if (!weakest || Math.min(...shares) >= Math.max(...shares)) return null;
	const engine = engineLabel(weakest.engine);
	return {
		title: WINS.weakest.title(engine),
		detail: WINS.weakest.detail(weakest.named, weakest.answers, engineList(rows)),
		week: WINS.weakest.week(engine),
		feature: "brandVisibility",
	};
}

/**
 * The report's findings, the first three that apply in this order: answer the
 * question competitors win; get onto the site AI cites most; put the brand's
 * name where AI already cites its pages, or make its pages easy to cite; close
 * the gap on the leading competitor; work on the AI tool that names it least.
 */
export function findings(card: ReportCard): Finding[] {
	const target = targetSite(card);
	const found = [
		questionFinding(card),
		target ? targetFinding(target, card) : null,
		ownSiteFinding(card),
		gapFinding(card),
		weakestFinding(card),
	].filter((finding): finding is Finding => finding !== null);
	if (found.length > 0) return found.slice(0, 3);
	// A company that leads everywhere, named alike by every AI tool, still gets one step.
	const { answers, named } = mainTotals(card);
	return [
		{
			title: WINS.keep.title(card.companyName),
			detail: WINS.keep.detail(named, answers),
			week: WINS.keep.week,
			feature: "brandVisibility",
		},
	];
}

// ─── What each part says ─────────────────────────────────────────────────────

/** Which AI tools name the company most: none, all about alike, or the ones with the highest share. */
export function toolsVerdict(card: ReportCard): string {
	const rows = card.engines.map((e) => ({ label: engineLabel(e.engine), share: percent(e.named, e.answers) }));
	const top = Math.max(...rows.map((row) => row.share));
	if (top === 0) return VERDICT.toolsNone(card.companyName);
	if (rows.every((row) => row.share === top)) return VERDICT.toolsAlike(card.companyName);
	const best = rows.filter((row) => row.share === top).map((row) => row.label);
	return VERDICT.toolsBest(list(best), best.length > 1, card.companyName);
}

/** The company against the competitor named most, over the headline's answers. */
export function rivalsVerdict(card: ReportCard): string {
	const { named } = mainTotals(card);
	const leader = card.competitors[0];
	if (!leader) return VERDICT.rivalsNone;
	if (named > leader.answers) return VERDICT.rivalsBehind(card.companyName);
	if (named === leader.answers) return VERDICT.rivalsLevel(card.companyName, leader.name);
	return VERDICT.rivalsAhead(leader.name, leader.answers, card.companyName, named);
}

export function sourcesVerdict(card: ReportCard): string {
	const { answers } = mainTotals(card);
	return card.ownCitations > 0
		? VERDICT.sourcesOwn(card.companyName, card.ownCitations, answers)
		: VERDICT.sourcesNone(card.companyName);
}

/** Whether one of the headline's AI tools named the company in its answer to a question. */
const namedByMain = (marks: Partial<Record<ReportEngine, Mark>>, main: ReadonlySet<ReportEngine>): boolean =>
	Object.entries(marks).some(([engine, mark]) => mark === "named" && main.has(engine as ReportEngine));

/** How many of the questions got no answer that names the company, counted as the summary line counts them. */
export function questionsVerdict(card: ReportCard): string {
	const rows = card.questionRows ?? [];
	const main = new Set(mainEngineRows(card).map((e) => e.engine));
	const total = rows.length || card.questionCount;
	const missed = rows.length ? rows.filter((row) => !namedByMain(row.named, main)).length : card.missedCount;
	return missed > 0 ? VERDICT.questionsMissed(missed, total, card.companyName) : VERDICT.questionsAll(card.companyName);
}

/** The value table's range, as its lowest and highest rows cost a month in ads. */
export function worthVerdict(card: ReportCard, money: (amount: number) => string): string {
	const rows = valueRows(card);
	if (!rows?.length) return VERDICT.worthUnknown;
	return VERDICT.worth(money(rows[0].monthly), money(rows[rows.length - 1].monthly));
}

/** How many of a group's questions got an answer that names the company, from the headline's AI tools. */
/** The competitor under a question: named "instead" only where no AI tool named the company. */
export function otherName(line: QuestionLine): string | null {
	if (!line.instead) return null;
	return Object.values(line.named).includes("named") ? QUESTIONS.also(line.instead) : QUESTIONS.instead(line.instead);
}

export function namedIn(card: ReportCard, lines: readonly QuestionLine[]): number {
	const main = new Set(mainEngineRows(card).map((e) => e.engine));
	return lines.filter((line) => namedByMain(line.named, main)).length;
}

// ─── Where you stand ─────────────────────────────────────────────────────────

/** A zero is where a brand starts, not a failure: set when no main AI tool named the company, with whether AI already cites its pages. */
export function startingPoint(card: ReportCard): { cited: number } | null {
	return mainTotals(card).named === 0 ? { cited: card.ownCitations } : null;
}

/** The questions missed that competitors win most, as the report run ranked them. */
export function topMissed(card: ReportCard, count = 5): { text: string; textEn: string | null; instead: string[] }[] {
	return card.missedQuestions.slice(0, count).map((q) => ({
		text: q.text,
		textEn: q.textEn,
		instead: q.competitors.slice(0, 3),
	}));
}

/** The marketplaces and other businesses named, apart from the competitors: a line each. */
export function alsoNamed(card: ReportCard): string[] {
	const names = (rows?: { name: string }[]) =>
		(rows ?? [])
			.slice(0, 4)
			.map((n) => n.name)
			.join(", ");
	return [
		card.marketplaces?.length ? STATUS.alsoMarketplaces(names(card.marketplaces)) : null,
		card.otherNames?.length ? STATUS.alsoOthers(names(card.otherNames)) : null,
	].filter((line): line is string => line !== null);
}

/** The products the report read the site as selling. */
export function productNames(card: ReportCard): string[] {
	return (card.products ?? []).map((p) => p.name);
}

// ─── The questions ───────────────────────────────────────────────────────────

export interface QuestionLine {
	/** The question's number in the report, from 1. */
	number: number;
	text: string;
	/** The same question in English, when it was asked in another language. */
	textEn: string | null;
	/** Each AI tool's answer: named the company, didn't, or gave none. */
	named: Partial<Record<ReportEngine, Mark>>;
	/** The competitor named most in its answers, if any. */
	instead: string | null;
	/** Its keyword's Google searches a month; null when unknown. */
	volume: number | null;
	fit: "core" | "related" | null;
}

export interface QuestionGroup {
	/** The product or category the questions are about; null on older reports. */
	product: string | null;
	/** Its page on the site, without the scheme. */
	page: string | null;
	lines: QuestionLine[];
}

/** Every question asked, grouped by the product it asks about, in the products' order. */
export function questionGroups(card: ReportCard): QuestionGroup[] {
	const rows = card.questionRows ?? [];
	const products = card.products ?? [];
	const groups = new Map<number, QuestionLine[]>();
	const loose: QuestionLine[] = [];
	rows.forEach((row, i) => {
		const line: QuestionLine = {
			number: i + 1,
			text: row.text,
			textEn: row.textEn,
			named: row.named,
			instead: row.instead,
			volume: row.volume ?? null,
			fit: row.fit ?? null,
		};
		if (typeof row.product === "number" && products[row.product]) {
			groups.set(row.product, [...(groups.get(row.product) ?? []), line]);
		} else loose.push(line);
	});
	const out: QuestionGroup[] = [...groups.entries()]
		.sort((a, b) => a[0] - b[0])
		.map(([index, lines]) => ({ product: products[index].name, page: productPage(card, index), lines }));
	if (loose.length) out.push({ product: null, page: null, lines: loose });
	return out;
}

/** The least monthly searches of each of Google Keyword Planner's ranges. */
const SEARCH_RANGE_FLOORS = [1, 100, 1_000, 10_000, 100_000] as const;

/** A question's searches as the report prints them: the Keyword Planner range they fall in, never an exact count; "Low" when Google gave 0 or none. */
export function searchesLabel(volume: number | null): string {
	if (volume === null || volume <= 0) return QUESTIONS.low;
	let range = 0;
	SEARCH_RANGE_FLOORS.forEach((floor, i) => {
		if (volume >= floor) range = i;
	});
	return QUESTIONS.ranges[range];
}

/** The one-line summary above the questions: none named, or how many of the main AI tools' answers named the company and in how many questions. */
export function questionSummary(card: ReportCard): string | null {
	const rows = card.questionRows ?? [];
	if (!rows.length) return null;
	const mainRows = mainEngineRows(card);
	const main = new Set(mainRows.map((e) => e.engine));
	let answers = 0;
	let named = 0;
	let questions = 0;
	for (const row of rows) {
		const marks = Object.entries(row.named)
			.filter(([engine]) => main.has(engine as ReportEngine))
			.map(([, mark]) => mark);
		answers += marks.filter((mark) => mark !== "none").length;
		const here = marks.filter((mark) => mark === "named").length;
		named += here;
		if (here > 0) questions += 1;
	}
	const engines = engineList(mainRows);
	return named === 0
		? QUESTIONS.summaryNone(card.companyName, answers, rows.length, engines, mainRows.length)
		: QUESTIONS.summary(named, answers, questions, rows.length, engines);
}

// ─── The sites to get onto ───────────────────────────────────────────────────

export interface TargetGroup {
	kind: TargetKind | "other";
	sites: { domain: string; answers: number }[];
}

/** The sites AI cites that a brand can get onto, by kind, and the ones left out: competitors' sites and marketplaces. */
export function targetGroups(card: ReportCard): { groups: TargetGroup[]; leftOut: string[] } {
	const sorted = card.citedSites.some((s) => s.kind);
	const groups: TargetGroup[] = [];
	const kinds: (TargetKind | "other")[] = sorted ? [...TARGET_ORDER] : ["reviews", "other"];
	for (const kind of kinds) {
		const sites = card.citedSites
			.filter((s) => !s.own && !s.competitor)
			.filter((s) => (kind === "other" ? isTargetSite(s, card) && !kindOf(s) : kindOf(s) === kind))
			.slice(0, 3)
			.map((s) => ({ domain: s.domain, answers: s.answers }));
		if (sites.length || sorted) groups.push({ kind, sites });
	}
	const leftOut = card.citedSites
		.filter(
			(s) =>
				!s.own &&
				(s.competitor ||
					kindOf(s) === "competitor" ||
					kindOf(s) === "marketplace" ||
					(!sorted && !isTargetSite(s, card) && kindOf(s) !== "reviews")),
		)
		.map((s) => s.domain);
	return { groups, leftOut };
}

/** A prompt the report's buyers ask, to show what the product tracks: the question competitors win. */
export function examplePrompt(card: ReportCard): string | null {
	return leadQuestion(card)?.text ?? null;
}

// ─── Value ───────────────────────────────────────────────────────────────────

/** Keywords with a cost per click a value table needs: a median of fewer swings with one keyword. */
const MIN_CPC_KEYWORDS = 5;
/** The highest median cost per click a report prices visits with: a guard against bad data only. */
const MAX_CPC_USD = 100;

/** Whether the report's ad data can price visits: none, implausible, or usable. */
export function adsVerdict(card: ReportCard): { kind: "none" } | { kind: "odd" | "ok"; usd: number; keywords: number } {
	if (!card.cpc || card.cpc.keywords < MIN_CPC_KEYWORDS) return { kind: "none" };
	return { kind: card.cpc.usd > MAX_CPC_USD ? "odd" : "ok", usd: card.cpc.usd, keywords: card.cpc.keywords };
}

/** The questions' keywords' Google searches a month, added up; null without volumes. */
export function questionDemand(card: ReportCard): { searches: number; keywords: number } | null {
	const volumes = (card.questionRows ?? [])
		.map((row) => row.volume)
		.filter((v): v is number => typeof v === "number" && v > 0);
	if (!volumes.length) return null;
	return { searches: volumes.reduce((sum, v) => sum + v, 0), keywords: volumes.length };
}

/** Shares of the questions' searches the value table prices as AI visits. */
const DEMAND_SHARES = [0.02, 0.05, 0.1] as const;
/** The fixed rows a report without search volumes prices. */
const VISIT_ROWS = [100, 1_000, 10_000] as const;

export interface ValueRow {
	/** The share of the questions' searches; null on a fixed row. */
	share: number | null;
	visits: number;
	/** What the same visits would cost a month in Google Ads, in US dollars. */
	monthly: number;
	yearly: number;
}

/** 2%, 5% and 10% of the questions' searches priced at the median cost per click; null when the ad data can't price them. */
export function valueRows(card: ReportCard): ValueRow[] | null {
	const ads = adsVerdict(card);
	if (ads.kind !== "ok") return null;
	const demand = questionDemand(card);
	const rows =
		demand && demand.searches >= 100
			? DEMAND_SHARES.map((share) => ({ share, visits: Math.max(1, Math.round(demand.searches * share)) }))
			: VISIT_ROWS.map((visits) => ({ share: null, visits }));
	return rows.map(({ share, visits }) => {
		const monthly = Math.round(visits * ads.usd);
		return { share, visits, monthly, yearly: monthly * 12 };
	});
}

/** Buying the visits against earning them: the middle row's ad cost against the entry plan. `cheap` when the ads would cost less than the plan, so the report says so instead of claiming a saving. */
export function buyVsEarn(card: ReportCard) {
	const row = valueRows(card)?.[1];
	if (!row) return null;
	return {
		visits: row.visits,
		adsMonthly: row.monthly,
		adsYearly: row.yearly,
		cheap: row.monthly < STARTER_PLAN.monthlyUsd,
	};
}

/** A figure to two significant digits, "about 6,900", where an exact count would read as more precise than Google's searches are. */
export const roughly = (value: number): number => Number(value.toPrecision(2));

/** "$1.85": a cost per click, to the cent. */
export const cents = (amount: number): string =>
	new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

/** A whole number: "12,400". */
export const count = (value: number): string => new Intl.NumberFormat("en-US").format(Math.round(value));

/** "4 Nov 2026", in the day the report was made, wherever it is read. */
export const dateOf = (iso: string): string =>
	new Date(iso).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
