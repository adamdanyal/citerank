import {
	ACTION,
	BODY,
	CARD,
	PILL_QUIET,
	PILL_RUST,
	SMALL,
	StepDisc,
	SUBHEAD,
	Tick,
} from "@/components/citerank/v2/kit";
import {
	type ProductPlan,
	planTools,
	STARTER_PLAN,
	TOP_PLAN,
	toolNames,
	usd,
	YEARLY_PERCENT_OFF,
} from "@/data/product";
import { countryInSentence, VALUE, VERDICT } from "@/lib/report-card/copy";
import type { ReportCard } from "@/lib/report-card/payload";
import {
	adsVerdict,
	buyVsEarn,
	cents,
	count,
	growthEngineRows,
	questionDemand,
	roughly,
	valueRows,
	worthVerdict,
} from "@/lib/report-card/rules";
import { Part } from "./frame";
import { CardHead, Note } from "./parts";

const CELL = "border-t border-zinc-200 py-3 pr-4 text-left align-baseline last:pr-0";
const NUMBER = `${CELL} text-right tabular-nums`;

/* What the questions' searches would cost as ad clicks: three shares of them, priced at the median cost per click. */
function Worth({ card }: { card: ReportCard }) {
	const ads = adsVerdict(card);
	const rows = valueRows(card);
	const demand = questionDemand(card);
	const country = countryInSentence(card.country);
	return (
		<div className={CARD}>
			{demand ? (
				<p className="text-ink">{VALUE.demand(count(roughly(demand.searches)), country, demand.keywords)}</p>
			) : null}
			{ads.kind === "none" ? <p className="mt-2 text-zinc-600">{VALUE.noAds(country)}</p> : null}
			{ads.kind === "odd" ? <p className="mt-2 text-zinc-600">{VALUE.oddAds(cents(ads.usd), ads.keywords)}</p> : null}
			{rows && ads.kind === "ok" ? (
				<>
					<p className="mt-2 text-zinc-600">{VALUE.cpcLine(cents(ads.usd), ads.keywords, card.questionCount)}</p>
					<table className="mt-6 w-full border-collapse">
						<thead>
							<tr className={`${SMALL} text-zinc-600`}>
								<th scope="col" className={`${CELL} border-t-0 font-medium`}>
									{VALUE.colShare}
								</th>
								<th scope="col" className={`${NUMBER} border-t-0 font-medium`}>
									{VALUE.colVisits}
								</th>
								<th scope="col" className={`${NUMBER} border-t-0 font-medium`}>
									{VALUE.colAds}
								</th>
								<th scope="col" className={`${NUMBER} border-t-0 font-medium`}>
									{VALUE.colYear}
								</th>
							</tr>
						</thead>
						<tbody>
							{rows.map((row) => (
								<tr key={row.visits} className="text-ink">
									<th scope="row" className={`${CELL} font-normal text-zinc-700`}>
										{row.share === null ? "" : VALUE.share(Math.round(row.share * 100))}
									</th>
									<td className={NUMBER}>{count(row.visits)}</td>
									<td className={NUMBER}>{usd(row.monthly)}</td>
									<td className={`${NUMBER} font-medium`}>{usd(row.yearly)}</td>
								</tr>
							))}
						</tbody>
					</table>
					<Note className="mt-4">{VALUE.tableNote}</Note>
				</>
			) : null}
		</div>
	);
}

/* The same visits bought as ads, against earning them. Where ads would cost less than the plan, the report says so. */
function BuyOrEarn({ card }: { card: ReportCard }) {
	const compare = buyVsEarn(card);
	if (!compare) return null;
	const price = usd(STARTER_PLAN.monthlyUsd);
	return (
		<>
			{compare.cheap ? (
				<div className={`${CARD} mt-8`}>
					<p className="text-ink">{VALUE.cheap(usd(compare.adsMonthly), STARTER_PLAN.name, price)}</p>
				</div>
			) : (
				<div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-2 print:grid-cols-2">
					<div className={CARD}>
						<CardHead title={VALUE.buying}>
							{VALUE.buyingBody(count(compare.visits), usd(compare.adsMonthly), usd(compare.adsYearly))}
						</CardHead>
					</div>
					<div className={CARD}>
						<CardHead title={VALUE.earning}>{VALUE.earningBody(STARTER_PLAN.name, price)}</CardHead>
					</div>
				</div>
			)}
			<Note className="mt-4">{VALUE.slow}</Note>
		</>
	);
}

function PlanCard({
	plan,
	tag,
	featured,
	lines,
}: {
	plan: ProductPlan;
	tag: string;
	featured: boolean;
	lines: string[];
}) {
	return (
		<div className={CARD}>
			<div className="flex flex-wrap items-center justify-between gap-3">
				<h4 className={`${SUBHEAD} text-ink`}>{VALUE.planName(plan.name)}</h4>
				<span className={featured ? PILL_RUST : PILL_QUIET}>{tag}</span>
			</div>
			<p className="mt-4 font-heading text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em] text-ink tabular-nums">
				{VALUE.perMonth(usd(plan.monthlyUsd))}
			</p>
			<p className={`${SMALL} mt-1 text-zinc-600`}>{VALUE.yearly(usd(plan.yearlyUsd), YEARLY_PERCENT_OFF)}</p>
			<ul className="mt-6 space-y-3">
				{lines.map((line) => (
					<li key={line} className={`${BODY} flex items-start gap-3 text-zinc-700`}>
						<Tick tone="quiet" className="size-6" />
						<span className="min-w-0">{line}</span>
					</li>
				))}
			</ul>
		</div>
	);
}

/* The two plans side by side, as the price list has them: what the first tracks, and what the second adds. */
function Plans({ card }: { card: ReportCard }) {
	const starterTools = planTools(STARTER_PLAN);
	const added = planTools(TOP_PLAN).filter((tool) => !starterTools.includes(tool));
	return (
		<>
			<h3 className={`${SUBHEAD} mt-12 text-ink`}>{VALUE.planTitle}</h3>
			<div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-2 print:grid-cols-2">
				<PlanCard
					plan={STARTER_PLAN}
					tag={VALUE.starterTag}
					featured
					lines={[
						VALUE.starterMatch(toolNames(starterTools), growthEngineRows(card).length > 0),
						VALUE.planLimits(STARTER_PLAN.prompts, STARTER_PLAN.brands),
						VALUE.aiIncluded,
						VALUE.siteAudits(STARTER_PLAN.siteAuditsPerMonth),
						VALUE.starterAgents,
						VALUE.mcpRead,
					]}
				/>
				<PlanCard
					plan={TOP_PLAN}
					tag={VALUE.growthTag}
					featured={false}
					lines={[
						VALUE.growthAdds(toolNames(added)),
						VALUE.planLimits(TOP_PLAN.prompts, TOP_PLAN.brands),
						VALUE.aiMore(TOP_PLAN.aiUsageMultiple),
						VALUE.siteAudits(TOP_PLAN.siteAuditsPerMonth),
						VALUE.growthAgents,
						VALUE.mcpReadWrite,
					]}
				/>
			</div>
		</>
	);
}

/** What the visits are worth, the two plans side by side, and how the product does the work. */
export function ValuePart({ card }: { card: ReportCard }) {
	return (
		<Part id="value" title={worthVerdict(card, usd)} lede={VALUE.subtitle}>
			<Worth card={card} />
			<BuyOrEarn card={card} />
			<Plans card={card} />
			<h3 className={`${SUBHEAD} mt-12 text-ink`}>{VALUE.workTitle}</h3>
			<ul className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-3 print:grid-cols-3">
				{VALUE.work.map((item) => (
					<li key={item.title} className={CARD}>
						<CardHead title={item.title}>{item.body}</CardHead>
					</li>
				))}
			</ul>
		</Part>
	);
}

/** The last part: this report's questions fit in the first plan, the three steps that put them there, and the one action. */
export function NextPart({
	card,
	action,
}: {
	card: ReportCard;
	action: { href: string; label: string; note?: string };
}) {
	const steps = VALUE.steps(card.domain, card.questionCount, countryInSentence(card.country));
	return (
		<Part
			id="next"
			title={VERDICT.next}
			lede={VALUE.ctaBody(STARTER_PLAN.prompts, toolNames(planTools(STARTER_PLAN)), card.questionCount)}
		>
			<div className={CARD}>
				<ol className="space-y-3">
					{steps.map((step, index) => (
						<li key={step} className={`${BODY} flex items-start gap-3 text-zinc-700`}>
							<StepDisc step={index + 1} />
							<span className="min-w-0 [overflow-wrap:anywhere]">{step}</span>
						</li>
					))}
				</ol>
				<div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
					<a href={action.href} className={ACTION}>
						{action.label}
					</a>
					{action.note ? <span className={`${SMALL} text-zinc-600`}>{action.note}</span> : null}
				</div>
				<Note className="mt-6">{VALUE.scenarios}</Note>
			</div>
		</Part>
	);
}
