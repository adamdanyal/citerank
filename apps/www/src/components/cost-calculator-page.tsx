import { Link } from "@tanstack/react-router";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { Code, Database, ListChecks, type LucideIcon, Plus } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import {
	ACTION,
	ACTION_QUIET,
	BODY,
	CARD_LIFT,
	DISPLAY,
	FOCUS,
	LEAD,
	LINK,
	PANEL,
	PANEL_PAD_TIGHT,
	PANEL_PAD_WIDE,
	Page,
	SMALL,
	SoonTag,
	SUBHEAD,
	Tick,
} from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { ClosingBand, PlatformUsersStrip } from "@/components/site-page-kit";
import { MARKET_READ_IN, marketAnswersPerMonth } from "@/data/market-costs";
import {
	addOnsOnSale,
	allTools,
	CUSTOM_PLAN,
	ENTRY_PLAN,
	FIRST_MONTH_OFFER,
	planTools,
	SLOT_DISCOUNT_STEPS,
	SLOTS_PER_PACK,
	TOOL_COUNT,
	TOP_PLAN,
	TRIAL,
	toolNames,
	usd,
	YEARLY_PERCENT_OFF,
} from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON } from "@/lib/sign-up";
import { CostCalculator } from "./cost-calculator";
import {
	cents,
	count,
	DAYS_A_MONTH,
	LOWEST_RATE,
	MARKET_RATES,
	NO_PRICE_LINE,
	OUR_RATE,
	PLAN_ANSWERS,
	PLAN_TOOLS,
	packRate,
	roundRate,
} from "./cost-calculator-rates";

const HERO: ReferralSource = "marketing-features-hero";
const STRIP: ReferralSource = "marketing-page-cta";
const CLOSING: ReferralSource = "marketing-features-closing";

const GROWTH = TOP_PLAN.name;
const NOTE = `${SMALL} max-w-[51.25rem] text-zinc-600`;
const NOTE_LINK = `${LINK} font-medium whitespace-nowrap text-ink`;
const CAPTION = "text-[0.8125rem] leading-5 font-medium text-zinc-600";
/* A section's head is a question, set a step over the kit's section size so it reads as the page's own voice. */
const QUESTION = `font-heading text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.1] font-bold tracking-[-0.02em] text-balance [overflow-wrap:break-word] text-ink`;

const FACTS = [
	{ figure: cents(OUR_RATE.monthly), text: `for 1,000 AI answers on ${GROWTH}` },
	{ figure: cents(OUR_RATE.yearly), text: "paid yearly" },
	{ figure: count(PLAN_ANSWERS), text: `AI answers a month for ${usd(TOP_PLAN.monthlyUsd)}` },
	{ figure: `${TRIAL.days}-day`, text: TRIAL.cardRequired ? "free trial, card required" : "free trial" },
];

/* The small label over a head: a rust dot, then a few words in the body face. */
function Label({ children, id }: { children: ReactNode; id?: string }) {
	return (
		<p id={id} className={`${CAPTION} flex flex-wrap items-center gap-x-2 gap-y-1`}>
			<span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-rust" />
			{children}
		</p>
	);
}

function Section({ id, tight = false, children }: { id?: string; tight?: boolean; children: ReactNode }) {
	return (
		<section id={id} className={`${PANEL} border-t border-zinc-200 ${tight ? PANEL_PAD_TIGHT : PANEL_PAD_WIDE}`}>
			<Page>{children}</Page>
		</section>
	);
}

function Head({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
	return (
		<>
			<Label>{label}</Label>
			<h2 className={`${QUESTION} mt-4 max-w-[51.25rem]`}>{title}</h2>
			{children ? <p className={`${LEAD} mt-4 max-w-[51.25rem] text-zinc-600`}>{children}</p> : null}
		</>
	);
}

function Hero({ title, lede }: { title: string; lede: string }) {
	return (
		<section className={`${PANEL} pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-24 lg:pb-20`}>
			<Page>
				<Label>
					<Link to="/why-citerank" className={`${LINK} inline-flex min-h-6 items-center`}>
						Why CiteRank.com
					</Link>
					<span aria-hidden="true">·</span>
					Best value
				</Label>
				<h1 className={`${DISPLAY} mt-5 text-ink`}>{title}</h1>
				<p data-speakable className={`${LEAD} mt-6 max-w-[46.25rem] text-zinc-600`}>
					{lede}
				</p>
				<div className="mt-9 flex flex-col gap-3 sm:flex-row">
					<a href={cloudSignupUrl(HERO)} onClick={() => trackEvent("signup_click", { from: HERO })} className={ACTION}>
						{TRIAL_BUTTON}
					</a>
					<Link to="/platform" className={ACTION_QUIET}>
						See the platform
					</Link>
				</div>
				<ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem] leading-snug text-zinc-700">
					{FACTS.map((fact) => (
						<li key={fact.text}>
							<strong className="font-semibold text-ink">{fact.figure}</strong> {fact.text}
						</li>
					))}
				</ul>
				<div className="mt-10 lg:mt-14">
					<CostCalculator />
				</div>
			</Page>
		</section>
	);
}

const UNIT = ["1 question", "1 country", "1 AI tool", "1 day"];
const CHIP =
	"rounded-[14px] px-3 py-2.5 text-[0.9375rem] leading-snug font-medium whitespace-nowrap sm:px-[1.125rem] sm:py-3.5 sm:text-[1.0625rem]";

/* The sign is drawn, and a reader hears the word for it. */
function Sign({ symbol, word }: { symbol: string; word: string }) {
	return (
		<>
			<span aria-hidden="true" className="text-[1.25rem] leading-none text-zinc-600">
				{symbol}
			</span>
			<span className="sr-only"> {word} </span>
		</>
	);
}

function Unit() {
	return (
		<Section>
			<Head label="The unit" title="What is one AI answer?">
				One question, asked in one country, on one AI tool, on one day. Tools pack these differently, so the cost of one
				answer is what to compare.
			</Head>
			<p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2.5 sm:gap-x-2.5 lg:mt-10">
				{UNIT.map((part, index) => (
					<Fragment key={part}>
						{index > 0 ? <Sign symbol="×" word="times" /> : null}
						<span className={`${CHIP} bg-white text-ink shadow-lift ring-1 ring-zinc-200`}>{part}</span>
					</Fragment>
				))}
				<Sign symbol="=" word="equals" />
				<span className={`${CHIP} bg-rust text-paper`}>1 AI answer</span>
			</p>
			<p className={`${NOTE} mt-5`}>
				For example, {count(TOP_PLAN.prompts)} questions × 1 country × {PLAN_TOOLS.length} AI tools × {DAYS_A_MONTH}{" "}
				days = {count(PLAN_ANSWERS)} AI answers a month. That is what {GROWTH} covers.
			</p>
		</Section>
	);
}

interface PlanLine {
	id: string;
	body: ReactNode;
}

function PlanCard({
	name,
	price,
	per,
	lines,
	tag,
}: {
	name: string;
	price: string;
	per?: string;
	lines: PlanLine[];
	/** Set on the plan to pick. */
	tag?: string;
}) {
	return (
		<li
			className={`relative min-w-0 rounded-card bg-white p-6 shadow-lift ${tag ? "ring-2 ring-rust" : "ring-1 ring-zinc-200"}`}
		>
			<h3 className={`${CAPTION} font-sans tracking-normal`}>{name}</h3>
			{tag ? (
				<p className="absolute top-5 right-5 rounded-full bg-rust px-2.5 py-0.5 text-[0.75rem] leading-[1.5] font-medium text-paper">
					{tag}
				</p>
			) : null}
			<p className="mt-2 flex flex-wrap items-baseline gap-x-2">
				<span className="font-heading text-[2.125rem] leading-[1.1] font-bold tracking-[-0.02em] text-ink">
					{price}
				</span>
				{per ? <span className="text-[0.9375rem] text-zinc-600">{per}</span> : null}
			</p>
			<ul className="mt-4 space-y-2.5">
				{lines.map((line) => (
					<li key={line.id} className="flex items-start gap-2.5 text-[0.9375rem] leading-[1.5] text-zinc-700">
						<Tick tone="quiet" className="mt-px size-5" />
						<span className="min-w-0">{line.body}</span>
					</li>
				))}
			</ul>
		</li>
	);
}

function Plans() {
	return (
		<Section>
			<Head label="Plans" title="What does CiteRank.com cost for 1,000 AI answers?">
				{cents(OUR_RATE.monthly)} on {GROWTH} paid monthly, or about {cents(OUR_RATE.yearly)} paid yearly. {GROWTH} is{" "}
				{usd(TOP_PLAN.monthlyUsd)} a month for {count(PLAN_ANSWERS)} AI answers on its {PLAN_TOOLS.length} AI tools.
			</Head>
			<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-3">
				<PlanCard
					name={ENTRY_PLAN.name}
					price={usd(ENTRY_PLAN.monthlyUsd)}
					per="a month"
					lines={[
						{ id: "tools", body: toolNames(planTools(ENTRY_PLAN)) },
						{ id: "questions", body: `${count(ENTRY_PLAN.prompts)} tracked questions` },
						{ id: "start", body: "A low-cost way to begin tracking" },
					]}
				/>
				<PlanCard
					name={GROWTH}
					price={usd(TOP_PLAN.monthlyUsd)}
					per="a month"
					tag="Best value"
					lines={[
						{ id: "tools", body: toolNames(PLAN_TOOLS) },
						{
							id: "questions",
							body: `${count(TOP_PLAN.prompts)} tracked questions, ${count(PLAN_ANSWERS)} AI answers a month`,
						},
						{
							id: "rate",
							body: (
								<>
									<strong className="font-semibold text-ink">{cents(OUR_RATE.monthly)} for 1,000 AI answers</strong>, or
									about {cents(OUR_RATE.yearly)} paid yearly ({usd(TOP_PLAN.yearlyUsd)} a year)
								</>
							),
						},
						{ id: "add-ons", body: "Add-ons for every other AI tool" },
					]}
				/>
				<PlanCard
					name={CUSTOM_PLAN.name}
					price="Talk to us"
					lines={[
						{ id: "tools", body: `All ${TOOL_COUNT} AI tools` },
						{ id: "size", body: "Sized to your questions and countries" },
						{ id: "quote", body: `Email us for a quote, from ${usd(CUSTOM_PLAN.fromMonthlyUsd)} a month` },
					]}
				/>
			</ul>
			<p className={`${NOTE} mt-5`}>
				A tracked question is one question in one country. Skip the trial and take {FIRST_MONTH_OFFER.percentOff}% off
				your first month.{" "}
				<Link to="/pricing" className={NOTE_LINK}>
					See full pricing
				</Link>
			</p>
		</Section>
	);
}

const PACKS = addOnsOnSale("slots");
const PACK_PRICES = [...new Set(PACKS.flatMap((pack) => (pack.monthlyUsd ? [pack.monthlyUsd] : [])))].sort(
	(a, b) => a - b,
);
const SOON_TOOLS = allTools().filter((tool) => tool.soon);
const DISCOUNTS = SLOT_DISCOUNT_STEPS.map((step) => step.percentOff);

const CELL = "px-4 py-4 align-top sm:px-5";
const HEAD_CELL = "px-4 py-3 text-left align-bottom font-medium sm:px-5";

/* One row for each price, the lowest first, then the AI tools that have no pack because they do not run yet. */
function AddOns() {
	return (
		<Section id="add-ons">
			<Head label="Add-ons" title="What do extra AI tools cost?">
				On {GROWTH} and {CUSTOM_PLAN.name} you can add tracking on any AI tool. One pack adds {SLOTS_PER_PACK} tracked
				questions on that tool, asked every day.
			</Head>
			<div className={`${CARD_LIFT} mt-10 overflow-hidden`}>
				<table className="w-full table-fixed border-collapse">
					<thead>
						<tr className={`${CAPTION} bg-paper-2`}>
							<th scope="col" className={`${HEAD_CELL} w-[7.75rem] sm:w-[19rem]`}>
								Price of a pack a month
							</th>
							<th scope="col" className={HEAD_CELL}>
								AI tools
							</th>
						</tr>
					</thead>
					<tbody>
						{PACK_PRICES.map((price, index) => (
							<tr key={price} className="border-t border-zinc-200">
								<th scope="row" className={`${CELL} text-left text-[1rem] leading-[1.5] font-semibold text-ink`}>
									{usd(price)}
									{index === 0 ? (
										<span className="mt-0.5 block text-[0.8125rem] leading-[1.45] font-normal text-zinc-600">
											about {roundRate(packRate(price))} for 1,000 AI answers
										</span>
									) : null}
								</th>
								<td className={`${CELL} text-[0.9375rem] leading-[1.6] text-zinc-700`}>
									{PACKS.filter((pack) => pack.monthlyUsd === price)
										.map((pack) => pack.label)
										.join(", ")}
								</td>
							</tr>
						))}
						{SOON_TOOLS.length > 0 ? (
							<tr className="border-t border-zinc-200">
								<th scope="row" className={`${CELL} text-left text-[1rem] leading-[1.5] font-semibold text-ink`}>
									Not on sale yet
								</th>
								<td className={`${CELL} text-[0.9375rem] leading-[1.6] text-zinc-700`}>
									<span className="flex flex-wrap gap-x-4 gap-y-1">
										{SOON_TOOLS.map((tool) => (
											<span key={tool.id}>
												{tool.label}
												<SoonTag />
											</span>
										))}
									</span>
								</td>
							</tr>
						) : null}
					</tbody>
				</table>
			</div>
			<p className={`${NOTE} mt-5`}>
				Bigger orders of extra tracking get {Math.min(...DISCOUNTS)}% to {Math.max(...DISCOUNTS)}% off.{" "}
				<Link to="/pricing" hash="add-ons" className={NOTE_LINK}>
					Add-on details on the pricing page
				</Link>
			</p>
		</Section>
	);
}

interface CompareRow {
	tool: string;
	cells: string[];
	ours?: true;
}

const COMPARE_COLUMNS = ["Middle plan", "AI tools", "AI answers a month", "Cost of 1,000"];
const NUMBER_COLUMNS = new Set(["AI answers a month", "Cost of 1,000"]);
const COMPARE_ROWS: CompareRow[] = [
	{
		tool: "CiteRank.com",
		ours: true,
		cells: [
			`${GROWTH}, ${usd(TOP_PLAN.monthlyUsd)} a month`,
			`${PLAN_TOOLS.length}, more as add-ons`,
			count(PLAN_ANSWERS),
			cents(OUR_RATE.monthly),
		],
	},
	...MARKET_RATES.map(
		({ tool, plan, rate }): CompareRow =>
			plan && rate !== undefined
				? {
						tool,
						cells: [
							`${plan.name}, ${usd(plan.monthlyUsd)} a month`,
							String(plan.platforms),
							count(marketAnswersPerMonth(plan)),
							cents(rate),
						],
					}
				: { tool, cells: ["No public price", "Not public", "Not public", "Not public"] },
	),
];
const COMPARE_GRID =
	"sm:grid sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)_minmax(0,1.3fr)_minmax(0,1.1fr)_minmax(0,0.8fr)] sm:gap-x-5";

/* Wide, the columns stand under one header row. On a phone each tool is a block, and every figure carries its column's name. */
function Comparison() {
	return (
		<Section>
			<Head label="Comparison" title="How does CiteRank.com compare on cost?">
				{LOWEST_RATE
					? `On public middle plans, CiteRank.com ${GROWTH} gives the most AI answers for each dollar among the tools below.`
					: `What 1,000 AI answers cost on CiteRank.com ${GROWTH} and on each tool's public middle plan.`}
				{NO_PRICE_LINE ? ` ${NO_PRICE_LINE}` : null}
			</Head>
			<div className={`${CARD_LIFT} mt-10 overflow-hidden`}>
				<div
					aria-hidden="true"
					className={`${CAPTION} hidden border-b border-zinc-200 bg-paper-2 px-5 py-3 ${COMPARE_GRID}`}
				>
					<span>Tool</span>
					{COMPARE_COLUMNS.map((column) => (
						<span key={column} className={NUMBER_COLUMNS.has(column) ? "text-right" : undefined}>
							{column}
						</span>
					))}
				</div>
				<ul>
					{COMPARE_ROWS.map((row) => (
						<li
							key={row.tool}
							className={`border-t border-zinc-200 px-4 py-4 first:border-t-0 sm:items-baseline sm:px-5 ${COMPARE_GRID} ${row.ours ? "bg-blue-50" : ""}`}
						>
							<h3 className="font-sans text-[1rem] leading-[1.5] font-semibold tracking-normal text-ink max-sm:mb-1.5">
								{row.tool}
							</h3>
							{row.cells.map((cell, index) => {
								const column = COMPARE_COLUMNS[index];
								return (
									<p
										key={column}
										className={`flex justify-between gap-4 text-[0.9375rem] leading-[1.5] text-zinc-700 max-sm:py-0.5 sm:block ${NUMBER_COLUMNS.has(column) ? "sm:text-right" : ""}`}
									>
										<span className="shrink-0 text-zinc-600 sm:sr-only">{column}</span>
										<span
											className={`min-w-0 max-sm:text-right ${NUMBER_COLUMNS.has(column) ? "tabular-nums" : ""} ${row.ours && index === row.cells.length - 1 ? "font-semibold text-ink" : ""}`}
										>
											{cell}
										</span>
									</p>
								);
							})}
						</li>
					))}
				</ul>
			</div>
			<p className={`${NOTE} mt-5`}>
				Public list prices, read in {MARKET_READ_IN}. AI answers = questions × AI tools × days tracked, or the figure a
				tool gives for itself. We did not test these tools.{" "}
				<Link to="/compare" className={NOTE_LINK}>
					Compare features tool by tool
				</Link>
			</p>
		</Section>
	);
}

interface Extra {
	icon: LucideIcon;
	title: string;
	text: string;
	link: ReactNode;
}

const EXTRAS: Extra[] = [
	{
		icon: ListChecks,
		title: "Ranked actions",
		text: "Each day’s changes become actions scored 0 to 100, with drafts you approve.",
		link: (
			<Link to="/actionable-ai-visibility" className={`${LINK} font-medium text-ink`}>
				How actions work
			</Link>
		),
	},
	{
		icon: Database,
		title: "Data you can check",
		text: "Every score opens the real AI answers it was counted from.",
		link: (
			<Link to="/ai-visibility-methodology" className={`${LINK} font-medium text-ink`}>
				How answers are collected
			</Link>
		),
	},
	{
		icon: Code,
		title: "API on every plan",
		text: "An API with keys and an MCP server, so your data reaches your own tools.",
		link: (
			<Link to="/docs" className={`${LINK} font-medium text-ink`}>
				Read the docs
			</Link>
		),
	},
];

function Beyond() {
	return (
		<Section>
			<Head label="More than tracking" title="What else comes with the price?">
				The cost of an answer is one part of the value. CiteRank.com also turns what it finds into work, and checks that
				the work is done.
			</Head>
			<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{EXTRAS.map((extra) => (
					<li key={extra.title} className={`${CARD_LIFT} flex min-w-0 flex-col p-6`}>
						<span
							aria-hidden="true"
							className="grid size-10 place-items-center rounded-[11px] bg-paper-2 text-ink ring-1 ring-zinc-200"
						>
							<extra.icon className="size-5" strokeWidth={1.8} />
						</span>
						<h3 className={`${SUBHEAD} mt-4 text-ink`}>{extra.title}</h3>
						<p className="mt-2 text-[0.9375rem] leading-[1.55] text-zinc-600">{extra.text}</p>
						<p className="mt-auto pt-4 text-[0.9375rem] leading-[1.5]">{extra.link}</p>
					</li>
				))}
			</ul>

			<div className="mt-10 flex flex-col gap-x-8 gap-y-5 rounded-card bg-white px-6 py-7 shadow-lift ring-1 ring-zinc-200 md:flex-row md:items-center md:justify-between md:px-8 lg:mt-14">
				<div className="min-w-0">
					<h3 className={`${SUBHEAD} text-ink`}>Try {GROWTH} on your own questions</h3>
					<p className="mt-1 text-[0.9375rem] leading-[1.55] text-zinc-600">
						Free for {TRIAL.days} days with a card, or {FIRST_MONTH_OFFER.percentOff}% off your first month with Buy
						now. Pay yearly and save {YEARLY_PERCENT_OFF}%.
					</p>
				</div>
				<div className="flex shrink-0 flex-col gap-3 sm:flex-row">
					<a
						href={cloudSignupUrl(STRIP)}
						onClick={() => trackEvent("signup_click", { from: STRIP })}
						className={ACTION}
					>
						{TRIAL_BUTTON}
					</a>
					<Link to="/pricing" hash="add-ons" className={ACTION_QUIET}>
						See add-ons
					</Link>
				</div>
			</div>
		</Section>
	);
}

const MORE = [
	{ to: "/why-citerank", label: "Overview", title: "Why CiteRank.com" },
	{ to: "/ai-visibility-methodology", label: "Numbers you can check", title: "How we collect AI answers" },
	{ to: "/actionable-ai-visibility", label: "From data to done", title: "How answers turn into actions" },
	{ to: "/ai-visibility-results", label: "Proven results", title: "How results are measured" },
] as const;

function More() {
	return (
		<Section tight>
			<nav aria-labelledby="more-on-why">
				<Label id="more-on-why">More on why teams pick CiteRank.com</Label>
				<ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
					{MORE.map((page) => (
						<li key={page.to} className="flex min-w-0">
							<Link
								to={page.to}
								className={`${CARD_LIFT} group block w-full px-5 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust`}
							>
								<span className={`${CAPTION} block`}>{page.label}</span>
								<span className="mt-1 block text-[1rem] leading-[1.4] font-semibold text-ink transition-colors duration-200 group-hover:text-rust">
									{page.title}
								</span>
							</Link>
						</li>
					))}
				</ul>
			</nav>
		</Section>
	);
}

function Questions({ items }: { items: FaqItem[] }) {
	return (
		<Section id="questions">
			<Label>FAQ</Label>
			<h2 className={`${QUESTION} mt-4`}>Questions about cost</h2>
			<div className="mt-6 max-w-[53.75rem] border-t border-zinc-200 lg:mt-8">
				{items.map((item) => (
					<details key={item.question} className="group border-b border-zinc-200">
						<summary
							className={`flex cursor-pointer list-none items-start justify-between gap-6 rounded-sm py-5 text-[1.125rem] leading-[1.4] font-medium text-ink select-none [&::-webkit-details-marker]:hidden ${FOCUS}`}
						>
							{item.question}
							<Plus
								aria-hidden="true"
								className="mt-0.5 size-5 shrink-0 text-zinc-500 transition-transform duration-200 ease-out group-open:rotate-45"
							/>
						</summary>
						<p className={`${BODY} max-w-[47.5rem] pb-6 text-zinc-600`}>{item.answer}</p>
					</details>
				))}
			</div>
		</Section>
	);
}

/** The calculator's page: the head with its four facts, the calculator, then what an answer is, what it costs here and elsewhere, what else the price holds, the questions and the close. */
export function CostCalculatorPage({ title, lede, faqs }: { title: string; lede: string; faqs: FaqItem[] }) {
	return (
		<PageShell>
			<Hero title={title} lede={lede} />
			<Unit />
			<Plans />
			<AddOns />
			<Comparison />
			<Beyond />
			<More />
			<Questions items={faqs} />
			<PlatformUsersStrip />
			<ClosingBand from={CLOSING} />
		</PageShell>
	);
}
