import { CARD, CARD_LIFT, LEAD, PILL_QUIET, SMALL } from "@/components/citerank/v2/kit";
import { planTools, STARTER_PLAN, toolNames } from "@/data/product";
import { countryInSentence, STATUS, VERDICT } from "@/lib/report-card/copy";
import type { ReportCard } from "@/lib/report-card/payload";
import {
	alsoNamed,
	dateOf,
	engineLabel,
	engineList,
	findings,
	growthEngineRows,
	kindOf,
	mainEngineRows,
	mainTotals,
	percent,
	productNames,
	rivalsVerdict,
	sourcesVerdict,
	startingPoint,
	toolsVerdict,
	totals,
} from "@/lib/report-card/rules";
import { Part } from "./frame";
import { Bar, CardHead, Note } from "./parts";

/* The headline figure on a half dial: the share of answers that name the company. */
function Dial({ share }: { share: number }) {
	return (
		<svg
			viewBox="0 0 200 112"
			role="img"
			aria-label={`${share}% AI visibility`}
			className="mx-auto w-full max-w-[18rem]"
		>
			<path
				d="M 14 100 A 86 86 0 0 1 186 100"
				fill="none"
				strokeWidth="14"
				strokeLinecap="round"
				className="stroke-paper-3"
			/>
			{share > 0 ? (
				<path
					d="M 14 100 A 86 86 0 0 1 186 100"
					fill="none"
					strokeWidth="14"
					strokeLinecap="round"
					pathLength={100}
					strokeDasharray={`${share} 100`}
					className="stroke-rust"
				/>
			) : null}
			<text
				x="100"
				y="98"
				textAnchor="middle"
				className="fill-ink font-heading text-[2.75rem] font-semibold tracking-[-0.03em] tabular-nums"
			>
				{share}%
			</text>
		</svg>
	);
}

/** The score first, then the three figures that explain it, on one card. */
export function ScoreCard({ card }: { card: ReportCard }) {
	const main = mainEngineRows(card);
	const headline = mainTotals(card);
	const asked = totals(card.engines).answers;
	const leader = card.competitors[0];
	const figures = [
		{
			label: STATUS.kpiQuestions,
			value: String(card.questionCount),
			note: STATUS.kpiQuestionsSub(
				card.engines.length,
				asked,
				Math.max(card.questionCount * card.engines.length - asked, 0),
			),
		},
		{
			label: STATUS.kpiLeader,
			value: leader ? leader.name : STATUS.kpiLeaderNone,
			note: leader ? STATUS.kpiLeaderSub(leader.answers, headline.answers) : STATUS.kpiLeaderNoneSub,
		},
		{ label: STATUS.kpiCited, value: String(card.ownCitations), note: STATUS.kpiCitedSub(headline.answers) },
	];
	return (
		<div className={`${CARD_LIFT} overflow-hidden`}>
			<div className="px-6 pt-8 pb-7 text-center sm:px-8">
				<p className={`${SMALL} text-zinc-600`}>{STATUS.kpiVisibility}</p>
				<Dial share={headline.visibility} />
				<p className="mt-3 text-zinc-700">
					{VERDICT.visibilityBase(headline.named, headline.answers, engineList(main))}
				</p>
				<p className="mx-auto mt-5 max-w-[22ch] font-heading text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance text-ink">
					{VERDICT.visibility(card.companyName, headline.named, headline.answers)}
				</p>
			</div>
			<dl className="grid grid-cols-[minmax(0,1fr)] gap-px border-t border-zinc-200 bg-zinc-200 sm:grid-cols-3">
				{figures.map((figure) => (
					<div key={figure.label} className="min-w-0 bg-white px-6 py-6 sm:px-8">
						<dt className={`${SMALL} text-zinc-600`}>{figure.label}</dt>
						<dd className="mt-1 font-heading text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.03em] [overflow-wrap:anywhere] text-ink tabular-nums">
							{figure.value}
						</dd>
						<dd className={`${SMALL} mt-1 text-zinc-600`}>{figure.note}</dd>
					</div>
				))}
			</dl>
		</div>
	);
}

/* What the report read the site as selling, so a reader can see at once whether it understood them. */
function Understood({ card }: { card: ReportCard }) {
	const products = productNames(card);
	if (products.length === 0) return null;
	return (
		<div className="mt-8">
			<p className="text-zinc-700">{STATUS.understood(card.domain, card.audience === "readers")}</p>
			<ul className="mt-3 flex flex-wrap gap-2">
				{products.map((name) => (
					<li key={name} className={PILL_QUIET}>
						{name}
					</li>
				))}
			</ul>
			<Note className="mt-3">{STATUS.understoodNote}</Note>
		</div>
	);
}

/* Where to begin: said plainly when no AI tool names the company yet, and as one line when some do. */
function Start({ card }: { card: ReportCard }) {
	const start = startingPoint(card);
	const first = findings(card)[0];
	const names = engineList(mainEngineRows(card));
	if (!start && !first) return null;
	return (
		<div className={`${CARD} mt-8`}>
			{start ? (
				<CardHead title={STATUS.startTitle}>
					{start.cited > 0 ? STATUS.startCited(names, start.cited) : STATUS.startNone(names)}
				</CardHead>
			) : null}
			{first ? (
				<p className={`${LEAD} text-ink ${start ? "mt-5" : ""}`}>
					<span className="text-zinc-600">{STATUS.firstStep}:</span> {first.title}
				</p>
			) : null}
		</div>
	);
}

/** The report's opening: the score, the figures behind it, what the site was taken to sell, and where to begin. */
export function Overview({ card }: { card: ReportCard }) {
	return (
		<>
			<ScoreCard card={card} />
			<Note className="mt-5">{STATUS.oneTime(dateOf(card.generatedAt))}</Note>
			<Understood card={card} />
			<Start card={card} />
		</>
	);
}

/** How often each AI tool names the company: the headline's tools in rust, the others lighter. */
export function ToolsPart({ card }: { card: ReportCard }) {
	const main = mainEngineRows(card);
	const growth = growthEngineRows(card);
	const value = (named: number, answers: number) => `${named} of ${answers}, ${percent(named, answers)}%`;
	return (
		<Part id="tools" title={toolsVerdict(card)}>
			<div className={CARD}>
				<CardHead title={STATUS.byEngine} />
				<ul className="mt-3">
					{main.map((e) => (
						<Bar
							key={e.engine}
							label={engineLabel(e.engine)}
							pct={percent(e.named, e.answers)}
							value={value(e.named, e.answers)}
							own
						/>
					))}
				</ul>
				{growth.length > 0 ? (
					<div className="mt-4 border-t border-zinc-200 pt-5">
						<Note>{STATUS.growthBand(toolNames(planTools(STARTER_PLAN)))}</Note>
						<ul className="mt-2">
							{growth.map((e) => (
								<Bar
									key={e.engine}
									label={engineLabel(e.engine)}
									pct={percent(e.named, e.answers)}
									value={value(e.named, e.answers)}
									quiet
								/>
							))}
						</ul>
					</div>
				) : null}
			</div>
		</Part>
	);
}

/** Who the answers name: the company among the three competitors named most. */
export function RivalsPart({ card }: { card: ReportCard }) {
	const { named } = mainTotals(card);
	const rivals = card.competitors.slice(0, 3);
	const most = Math.max(named, ...rivals.map((c) => c.answers), 1);
	const rows = [
		{ name: card.companyName, answers: named, own: true },
		...rivals.map((c) => ({ ...c, own: false })),
	].sort((a, b) => b.answers - a.answers);
	return (
		<Part id="competitors" title={rivalsVerdict(card)}>
			<div className={CARD}>
				<CardHead title={STATUS.whoNamed}>{rivals.length === 0 ? STATUS.noCompetitor : undefined}</CardHead>
				<ul className="mt-3">
					{rows.map((row) => (
						<Bar
							key={`${row.name}-${row.own}`}
							label={row.own ? STATUS.you(row.name) : row.name}
							pct={(row.answers / most) * 100}
							value={STATUS.answersCount(row.answers)}
							own={row.own}
						/>
					))}
				</ul>
				{alsoNamed(card).map((line) => (
					<Note key={line} className="mt-3">
						{line}
					</Note>
				))}
			</div>
		</Part>
	);
}

/** The sites the answers cite most, the company's own marked. */
export function SourcesPart({ card }: { card: ReportCard }) {
	const cited = card.citedSites.slice(0, 5);
	const most = Math.max(...cited.map((site) => site.answers), 1);
	const date = dateOf(card.generatedAt);
	return (
		<Part id="sources" title={sourcesVerdict(card)}>
			<div className={CARD}>
				<CardHead title={STATUS.sitesCited}>{cited.length === 0 ? STATUS.noSites : undefined}</CardHead>
				<ul className="mt-3">
					{cited.map((site) => {
						const kind = site.own ? "own" : site.competitor ? "competitor" : (kindOf(site) ?? "other");
						return (
							<Bar
								key={site.domain}
								label={`${site.domain}${STATUS.siteTag[kind] ?? ""}`}
								pct={(site.answers / most) * 100}
								value={STATUS.answersCount(site.answers)}
								own={site.own}
							/>
						);
					})}
				</ul>
			</div>
			<Note className="mt-5">
				{STATUS.measured(
					card.questionCount,
					card.audience === "readers",
					engineList(card.engines),
					countryInSentence(card.country),
					date,
				)}
			</Note>
		</Part>
	);
}
