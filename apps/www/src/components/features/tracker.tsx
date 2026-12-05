import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Check, Minus } from "lucide-react";
import { APP_SCREENS, type AppScreen } from "@/components/app-shot";
import { ACTION, CARD_LIFT, HEADING, LEAD, LINK, SMALL } from "@/components/citerank/v2/kit";
import { barWidth, cents, DAYS_A_MONTH, MARKET_RATES, OUR_RATE } from "@/components/cost-calculator-rates";
import type { FeatureShot } from "@/data/features";
import { MARKET_READ_IN } from "@/data/market-costs";
import {
	addOnsOnSale,
	allTools,
	CUSTOM_PLAN,
	PRODUCT_PLANS,
	planTools,
	SLOTS_PER_PACK,
	TOP_PLAN,
	toolsOnSale,
	usd,
} from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";
import { Shine } from "./hero";
import { Label, Looping, MoreLink, nth, Rich } from "./parts";
import type { ToolRow } from "./sample";

const CARD_HEAD = "font-heading text-[1.125rem] leading-[1.3] font-semibold text-ink";
const CARD_TEXT = "text-[0.875rem] leading-[1.55] text-pretty text-zinc-600";

/** A whole screen of the app, small, as the top of a card. */
function Thumb({ screen }: { screen: AppScreen }) {
	const file = (width: number) => `/product/${screen}-${width}.webp`;
	return (
		<img
			src={file(780)}
			srcSet={`${file(780)} 780w, ${file(1440)} 1440w`}
			sizes="(min-width: 1024px) 360px, (min-width: 768px) 46vw, 92vw"
			width={1440}
			height={900}
			alt={APP_SCREENS[screen]}
			loading="lazy"
			decoding="async"
			className="block aspect-[8/5] h-auto w-full rounded-[10px] bg-paper-2 object-cover object-top ring-1 ring-zinc-200"
		/>
	);
}

/** Six things a tracker follows, a card each that opens on the screen that shows it. */
export function ShotCards({ items }: { items: FeatureShot[] }) {
	return (
		<ul className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:grid-cols-3">
			{items.map((item, index) => (
				<li key={item.name} style={nth(index)} className={`${CARD_LIFT} fx-up flex min-w-0 flex-col p-3`}>
					<Thumb screen={item.screen} />
					<div className="px-1.5 pt-4 pb-2">
						<h3 className={CARD_HEAD}>{item.name}</h3>
						<p className={`${CARD_TEXT} mt-1.5`}>{item.text}</p>
					</div>
				</li>
			))}
		</ul>
	);
}

/** The steps from tracking to action, numbered over their screens, with the pages that say more and one note under them. */
export function ShotSteps({
	items,
	links,
	note,
}: {
	items: FeatureShot[];
	links?: { href: string; label: string }[];
	note?: string;
}) {
	return (
		<>
			<ol className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{items.map((item, index) => (
					<li key={item.name} style={nth(index)} className={`${CARD_LIFT} fx-up flex min-w-0 flex-col p-3`}>
						<div className="relative">
							<Thumb screen={item.screen} />
							<span
								aria-hidden="true"
								className="absolute top-2.5 left-2.5 grid size-8 place-items-center rounded-full bg-blue-100 text-[0.875rem] font-semibold text-ink ring-2 ring-white"
							>
								{index + 1}
							</span>
						</div>
						<div className="px-1.5 pt-4 pb-2">
							<h3 className={CARD_HEAD}>
								<span className="sr-only">Step {index + 1}: </span>
								{item.name}
							</h3>
							<p className={`${CARD_TEXT} mt-1.5`}>{item.text}</p>
						</div>
					</li>
				))}
			</ol>
			{links?.length ? (
				<p className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
					{links.map((link) => (
						<MoreLink key={link.href} href={link.href}>
							{link.label}
						</MoreLink>
					))}
				</p>
			) : null}
			{note ? (
				<p
					className={`${SMALL} mt-7 max-w-[52rem] rounded-r-card border-l-[3px] border-rust bg-white px-5 py-4 text-zinc-700 ring-1 ring-zinc-200`}
				>
					<Rich text={note} />
				</p>
			) : null}
		</>
	);
}

type Tool = { id: string; label: string };

/* What one plan says about the page's AI tool: included, sold as an add-on, or not in it. */
function access(toolId: string, plan: (typeof PRODUCT_PLANS)[number]): { included: boolean; text: string } {
	if (planTools(plan).some((entry) => entry.id === toolId)) return { included: true, text: "" };
	const pack = addOnsOnSale("slots").find((entry) => entry.toolId === toolId);
	if (plan.addOns && pack?.monthlyUsd) return { included: false, text: `+${usd(pack.monthlyUsd)} add-on` };
	return { included: false, text: "Not included" };
}

function PlanTile({
	name,
	price,
	included,
	text,
	tool,
}: {
	name: string;
	price: string;
	included: boolean;
	text: string;
	tool: string;
}) {
	return (
		<li className="min-w-0 rounded-card bg-white px-3 py-4 text-center ring-1 ring-zinc-200">
			<p className="text-[0.8125rem] leading-5 text-zinc-600">{name}</p>
			<p className="mt-1 text-[1.375rem] leading-7 font-semibold tracking-[-0.01em] text-ink tabular-nums">{price}</p>
			<p
				className={`mt-2 flex items-center justify-center gap-1 text-[0.8125rem] leading-5 font-semibold ${included ? "text-rust" : "text-zinc-600"}`}
			>
				{included ? <Check aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={2.5} /> : null}
				{!included && text === "Not included" ? <Minus aria-hidden="true" className="size-3.5 shrink-0" /> : null}
				<span className="min-w-0">{included ? tool : text}</span>
			</p>
		</li>
	);
}

/* The plans that include the tool, and what more of it costs on the plan that sells add-ons. */
function WhereIncluded({ tool }: { tool: Tool }) {
	const pack = addOnsOnSale("slots").find((entry) => entry.toolId === tool.id);
	const chip = "rounded-full bg-white px-3.5 py-1.5 font-semibold text-ink ring-1 ring-zinc-200";
	return (
		<div className={`${CARD_LIFT} fx-up flex min-w-0 flex-col p-5 sm:p-7`}>
			<h3 className="text-[0.9375rem] leading-6 font-semibold text-ink">Where {tool.label} tracking is included</h3>
			<ul className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
				{PRODUCT_PLANS.map((plan) => (
					<PlanTile
						key={plan.key}
						name={plan.name}
						price={usd(plan.monthlyUsd)}
						tool={tool.label}
						{...access(tool.id, plan)}
					/>
				))}
				<PlanTile name={CUSTOM_PLAN.name} price="Custom" included text="" tool={tool.label} />
			</ul>
			{pack?.monthlyUsd ? (
				<p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2.5 rounded-card bg-paper-2 p-4 text-[0.875rem] leading-5 text-zinc-600">
					<span>Need more on {TOP_PLAN.name}?</span>
					<span className={chip}>
						+{SLOTS_PER_PACK} {tool.label} questions
					</span>
					<span aria-hidden="true">=</span>
					<span className={chip}>{(SLOTS_PER_PACK * DAYS_A_MONTH).toLocaleString("en-US")} answers a month</span>
					<span>for</span>
					<span className={chip}>{usd(pack.monthlyUsd)}</span>
				</p>
			) : null}
			<p className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-6">
				<MoreLink href="/ai-visibility-cost-calculator">Work out your cost</MoreLink>
				<a href="/pricing" className={`${LINK} text-[0.9375rem] font-medium text-ink`}>
					See pricing
				</a>
			</p>
		</div>
	);
}

/* For a tool that is not running yet: no plan includes it and it has no price, only its status. */
function SoonStatus({ tool }: { tool: Tool }) {
	return (
		<div className={`${CARD_LIFT} fx-up flex min-w-0 flex-col p-5 sm:p-7`}>
			<h3 className="text-[0.9375rem] leading-6 font-semibold text-ink">Where {tool.label} tracking is included</h3>
			<div className="mt-4 rounded-card bg-white px-4 py-5 ring-1 ring-zinc-200">
				<p className="text-[0.8125rem] leading-5 text-zinc-600">Status</p>
				<p className="mt-1 text-[1.375rem] leading-7 font-semibold tracking-[-0.01em] text-ink">Soon</p>
				<p className="mt-2 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">
					No plan includes {tool.label} yet, and it has no price. Track the other {toolsOnSale().length} AI tools today,
					and we will publish its price when it works.
				</p>
			</div>
			<p className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-6">
				<MoreLink href="/ai-visibility-cost-calculator">Work out your cost</MoreLink>
				<a href="/pricing" className={`${LINK} text-[0.9375rem] font-medium text-ink`}>
					See pricing
				</a>
			</p>
		</div>
	);
}

/* What 1,000 answers cost on each tool's middle plan, ours first, as bars on one scale. */
function CostBars() {
	const rows = [
		{ tool: "CiteRank.com", rate: OUR_RATE.monthly, ours: true },
		...MARKET_RATES.flatMap(({ tool, rate }) => (rate === undefined ? [] : [{ tool, rate, ours: false }])),
	];
	return (
		<div className={`${CARD_LIFT} fx-up min-w-0 p-5 sm:p-7`}>
			<h3 className="text-[0.9375rem] leading-6 font-semibold text-ink">
				Cost per 1,000 AI answers on the middle plan{" "}
				<span className="text-[0.8125rem] font-normal text-zinc-600">· lower is better</span>
			</h3>
			<ul className="mt-5 space-y-3.5">
				{rows.map((row, index) => (
					<li
						key={row.tool}
						className="grid grid-cols-[6.5rem_minmax(0,1fr)_3.5rem] items-center gap-3 text-[0.875rem] leading-5"
					>
						<span className={`truncate ${row.ours ? "font-semibold text-ink" : "text-zinc-700"}`}>{row.tool}</span>
						<span aria-hidden="true" className="block h-2 overflow-hidden rounded-full bg-paper-2">
							<span
								style={{ ...nth(index), width: barWidth(row.rate) }}
								className={`fx-grow block h-full rounded-full ${row.ours ? "bg-ink" : "bg-zinc-300"}`}
							/>
						</span>
						<span className={`text-right tabular-nums ${row.ours ? "font-semibold text-ink" : "text-zinc-700"}`}>
							{cents(row.rate)}
						</span>
					</li>
				))}
			</ul>
			<p className="mt-5 text-[0.75rem] leading-5 text-zinc-600">
				AI answers = questions × AI tools × days tracked. Public prices, read in {MARKET_READ_IN}.
			</p>
		</div>
	);
}

/** What the page's AI tool costs, set beside what other tools charge for the same answers. */
export function ToolCost({ tool }: { tool: Tool }) {
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
			{allTools().find((entry) => entry.id === tool.id)?.soon ? (
				<SoonStatus tool={tool} />
			) : (
				<WhereIncluded tool={tool} />
			)}
			<CostBars />
		</div>
	);
}

/** The trial on a card of its own, with three figures of the kind the first day shows. */
export function CheckCard({
	label,
	title,
	text,
	row,
	from,
}: {
	label: string;
	title: string;
	text: string;
	row: ToolRow;
	from: ReferralSource;
}) {
	const figures = [
		{ value: row.visibility, name: "visibility score" },
		{ value: row.coverage, name: "of questions name you" },
		{ value: `${row.share}%`, name: "share of voice" },
	];
	return (
		<Looping
			className={`${CARD_LIFT} mt-4 grid grid-cols-[minmax(0,1fr)] gap-10 p-6 sm:p-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center`}
		>
			<div className="min-w-0">
				<Label look="tracker">{label}</Label>
				<h2 className={`${HEADING} max-w-[18ch] text-ink`}>{title}</h2>
				<p className={`${LEAD} mt-5 max-w-[56ch] text-zinc-600`}>{text}</p>
				<a
					href={cloudSignupUrl(from)}
					onClick={() => trackEvent("signup_click", { from })}
					className={`${ACTION} relative mt-8 overflow-hidden`}
				>
					{TRIAL_BUTTON}
					<ArrowRight aria-hidden="true" className="size-4" />
					<Shine />
				</a>
				<p className={`${SMALL} mt-4 text-zinc-600`}>{TRIAL_NOTE}</p>
			</div>
			<figure className="min-w-0">
				<figcaption className="sr-only">
					A sample of three figures the first day shows: a visibility score, coverage and share of voice.
				</figcaption>
				<ul aria-hidden="true" className="grid grid-cols-3 gap-2 sm:gap-3">
					{figures.map((figure, index) => (
						<li key={figure.name} style={nth(index)} className="fx-pop min-w-0 rounded-card bg-paper-2 p-3 sm:p-4">
							<p className="text-[1.5rem] leading-8 font-semibold tracking-[-0.02em] text-ink tabular-nums sm:text-[1.75rem]">
								{figure.value}
							</p>
							<p className="mt-1 text-[0.75rem] leading-4 text-zinc-600">{figure.name}</p>
						</li>
					))}
				</ul>
				<p aria-hidden="true" className="mt-3 text-right text-[0.75rem] leading-5 text-zinc-600">
					What you see on the first day
				</p>
			</figure>
		</Looping>
	);
}
