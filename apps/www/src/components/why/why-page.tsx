import { CircleDollarSign, Code, Database, ListChecks, Scale, Sigma, TrendingUp, Users } from "lucide-react";
import { CARD_LIFT, SMALL } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import {
	barWidth,
	cents,
	count,
	MARKET_RATES,
	NO_PRICE_LINE,
	OUR_RATE,
	PLAN_ANSWERS,
	PLAN_TOOLS,
} from "@/components/cost-calculator-rates";
import { CheckList, ClosingBand, PlatformUsersStrip, TextLink } from "@/components/site-page-kit";
import { MARKET_READ_IN } from "@/data/market-costs";
import {
	addOnsOnSale,
	FIRST_MONTH_OFFER,
	SLOTS_PER_PACK,
	TOOL_COUNT,
	TOP_PLAN,
	TRIAL,
	toolNames,
	toolsOnSale,
	usd,
	YEARLY_PERCENT_OFF,
} from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import {
	CAPTION,
	CLOSING_FROM,
	DetailShot,
	Head,
	Hero,
	type IconCard,
	IconCards,
	OfferPanel,
	Questions,
	Section,
	Split,
	SplitSection,
	StepStrip,
} from "./parts";

const GROWTH = TOP_PLAN.name;
const LOWEST_PACK = Math.min(...addOnsOnSale("slots").flatMap((pack) => (pack.monthlyUsd ? [pack.monthlyUsd] : [])));

const REASONS: IconCard[] = [
	{
		icon: Database,
		label: "01 · Data you can check",
		title: "Every number opens the answers behind it",
		text: "Each question is asked once a day on every AI tool in your plan. Open any score and read the answers it was counted from, with the pages they cite.",
		link: { href: "/ai-visibility-methodology", label: "How we collect AI answers" },
	},
	{
		icon: ListChecks,
		label: "02 · Built for action",
		title: "A ranked to-do list, with the reasons",
		text: "Each day's changes become actions scored from 0 to 100. Each one says why it comes first and lists the tasks that finish it.",
		link: { href: "/actionable-ai-visibility", label: "See how actions work" },
	},
	{
		icon: CircleDollarSign,
		label: "03 · Best value",
		title: `${cents(OUR_RATE.monthly)} for 1,000 AI answers on ${GROWTH}`,
		text: `${GROWTH} tracks ${count(PLAN_ANSWERS)} AI answers a month for ${usd(TOP_PLAN.monthlyUsd)}, or about ${cents(OUR_RATE.yearly)} for 1,000 paid yearly.`,
		link: { href: "/ai-visibility-cost-calculator", label: "Open the cost calculator" },
	},
	{
		icon: TrendingUp,
		label: "04 · Measured results",
		title: "Results read after the work is done",
		text: "A finished action is read again after 7, 14 and 30 days, beside the questions it did not touch.",
		link: { href: "/ai-visibility-results", label: "See how results are measured" },
	},
];

const STEPS = [
	{ title: "Questions", text: "Yours, or picked from suggestions built from your website." },
	{ title: "Ask", text: "Once a day, on every AI tool in your plan." },
	{ title: "Keep", text: "The full answer, the brands it names and the pages it cites." },
	{ title: "Read", text: "Your brand, your competitors, the tone and how early you are named." },
	{ title: "Score", text: "By formulas you can open on every score." },
	{ title: "Store", text: "Every past answer, so any two periods compare." },
	{ title: "Use", text: "Actions, agents, reports and Chat all read the same answers." },
];

const CHECKS: IconCard[] = [
	{
		icon: Sigma,
		title: "Formulas on the page",
		text: "Each score has a button that opens its formula and says how many answers it rests on.",
		link: { href: "/ai-visibility-methodology#formulas", label: "Read the formulas" },
	},
	{
		icon: Code,
		title: "API and MCP server",
		text: "Every plan includes an API and an MCP server, and the tables export as CSV.",
		link: { href: "/docs", label: "Read the docs" },
	},
	{
		icon: Users,
		title: "Competitors scored the same way",
		text: "Your competitors are scored over the same answers by the same formula, so the numbers compare.",
		link: { href: "/features/competitor-tracking-benchmarking", label: "See competitor tracking" },
	},
	{
		icon: Scale,
		title: "Side-by-side comparisons",
		text: "See how CiteRank.com compares with other AI visibility tools, feature by feature.",
		link: { href: "/compare", label: "Compare tools" },
	},
];

/* What 1,000 answers cost here and on each tool's public middle plan, on one scale. */
function CostBars() {
	const rows = [
		{ tool: "CiteRank.com", rate: OUR_RATE.monthly, ours: true },
		...MARKET_RATES.map((entry) => ({ tool: entry.tool, rate: entry.rate, ours: false })),
	];
	return (
		<figure className={`${CARD_LIFT} p-6`}>
			<figcaption className="text-[0.9375rem] leading-[1.4] font-semibold text-ink">
				What 1,000 AI answers cost on a middle plan
			</figcaption>
			<ul className="mt-5 space-y-3">
				{rows.map((row) => (
					<li
						key={row.tool}
						className="grid grid-cols-[6.5rem_minmax(0,1fr)_4.5rem] items-center gap-3 text-[0.875rem] leading-5"
					>
						<span className={row.ours ? "font-semibold text-ink" : "text-zinc-700"}>{row.tool}</span>
						{row.rate === undefined ? (
							<span className="col-span-2 text-zinc-600">No public price</span>
						) : (
							<>
								<span className="h-2 overflow-hidden rounded-full bg-paper-2 ring-1 ring-zinc-200">
									<span
										className={`block h-full rounded-full ${row.ours ? "bg-rust" : "bg-zinc-400"}`}
										style={{ width: barWidth(row.rate) }}
									/>
								</span>
								<span className={`text-right tabular-nums ${row.ours ? "font-semibold text-ink" : "text-zinc-700"}`}>
									{cents(row.rate)}
								</span>
							</>
						)}
					</li>
				))}
			</ul>
			<p className={`${SMALL} mt-5 text-zinc-600`}>
				Lower is better. Public list prices, read in {MARKET_READ_IN}. AI answers = questions × AI tools × days tracked.
			</p>
		</figure>
	);
}

export function WhyPage({ title, lede, faqs }: { title: string; lede: string; faqs: FaqItem[] }) {
	return (
		<PageShell>
			<Hero label="Overview" title={title} lede={lede}>
				<IconCards items={REASONS} columns={4} className="" as="h2" />
			</Hero>

			<Section>
				<Head label="01 · Data you can check" title="Where does CiteRank.com's data come from?">
					From real AI answers. Each question is asked on the AI tool itself, and every score is counted from the
					answers we keep.
				</Head>
				<StepStrip steps={STEPS} />
				<Split
					words={
						<>
							<CheckList
								items={[
									{ lead: "The whole answer is kept.", text: "The text, the brands it names and the pages it cites." },
									{ lead: `${TOOL_COUNT} AI tools tracked:`, text: `${toolNames(toolsOnSale())}.` },
									{
										lead: "Formulas you can open.",
										text: "Each score says how it is worked out and how many answers it used.",
									},
									{
										lead: "Honest gaps.",
										text: "A day with no answer counts as not tracked, never as an answer that left you out.",
									},
								]}
							/>
							<TextLink href="/ai-visibility-methodology" className="mt-7">
								Read how we collect answers
							</TextLink>
						</>
					}
					picture={
						<DetailShot
							name="visibility"
							alt="Score cards for visibility, mentions and coverage, each with the number of answers behind it"
						/>
					}
				/>
			</Section>

			<SplitSection
				flip
				label="02 · Built for action"
				title="What should you do after AI visibility drops?"
				lede="Open the Action Center. It lists what changed, scores each action from 0 to 100 and says why it ranks where it does."
				checks={[
					{
						text: "The score weighs impact, demand, severity, business value, confidence, recoverability and recency.",
					},
					{ text: "Every task names the page, the change to make and how it will be checked." },
					{ text: "An agent can draft the change, and nothing goes out until a person approves it." },
					{ text: "Approved drafts go to Webflow, Framer, WordPress, Wix or a HubSpot blog." },
				]}
				link={{ href: "/actionable-ai-visibility", label: "See how actions work" }}
				picture={<DetailShot name="actions" alt="The Action Center: ranked actions, each with its priority score" />}
			/>

			<SplitSection
				label="03 · Best value"
				title="How much does AI visibility tracking cost?"
				lede={`Compare tools by what 1,000 AI answers cost. On CiteRank.com ${GROWTH} that is ${cents(OUR_RATE.monthly)}.`}
				checks={[
					{ text: "One AI answer is one question, in one country, on one AI tool, on one day." },
					{
						text: `${GROWTH}: ${usd(TOP_PLAN.monthlyUsd)} a month for ${count(PLAN_ANSWERS)} AI answers on ${PLAN_TOOLS.length} AI tools, or about ${cents(OUR_RATE.yearly)} for 1,000 paid yearly.`,
					},
					{
						text: `Add any other running AI tool from ${usd(LOWEST_PACK)} a month for ${SLOTS_PER_PACK} questions.`,
					},
				]}
				link={{ href: "/ai-visibility-cost-calculator", label: "Work out your own cost" }}
				picture={
					<>
						<CostBars />
						{NO_PRICE_LINE ? <p className={`${CAPTION} mt-3`}>{NO_PRICE_LINE}</p> : null}
					</>
				}
			/>

			<SplitSection
				id="results"
				flip
				label="04 · Measured results"
				title="How do you show the work paid off?"
				lede="Close an action when its tasks are done. Its figures are then read again and set beside the questions it did not touch."
				checks={[
					{ text: "Read 7, 14 and 30 days after the action closed, against the 7 days before it was raised." },
					{ text: "A change that hit every question is told apart from one your work made." },
					{ text: `Connect Google Analytics for AI visits, and HubSpot on ${GROWTH} for deals from AI answers.` },
					{ text: "A result is measured after the action. It is not proof that the action caused it." },
				]}
				link={{ href: "/features/ai-search-actions-kpis-action-center", label: "See the Action Center" }}
				picture={
					<DetailShot name="traffic" alt="Revenue from AI: orders credited to the AI tool that sent the visitor" />
				}
				after={
					<OfferPanel
						title="See it on your own brand"
						text={`${TRIAL.days}-day free trial, or ${FIRST_MONTH_OFFER.percentOff}% off your first month with Buy now. Pay yearly and save ${YEARLY_PERCENT_OFF}%.`}
						quiet={{ href: "/compare", label: "Compare tools" }}
					/>
				}
			/>

			<Section>
				<Head label="Built to be checked" title="Can you check how CiteRank.com works?">
					Yes. Every score shows its formula, your data comes out through an API, and our comparisons with other tools
					are on the site.
				</Head>
				<IconCards items={CHECKS} columns={4} />
			</Section>

			<Questions title="Questions about choosing CiteRank.com" items={faqs} />
			<PlatformUsersStrip />
			<ClosingBand from={CLOSING_FROM} />
		</PageShell>
	);
}
