import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { Tooltip, TooltipContent, TooltipTrigger } from "@workspace/ui/components/tooltip";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { ACTION_WHITE } from "@/components/site-page-kit";
import {
	type AiTool,
	addOnsOnSale,
	CUSTOM_PLAN,
	PRODUCT_PLANS,
	type ProductPlan,
	planTools,
	SLOTS_PER_PACK,
	TOP_PLAN,
	toolsOnSale,
	usd,
	YEARLY_PERCENT_OFF,
	yearlyPerMonthUsd,
} from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { AppLogo, appIconId } from "../v2/app-logo";
import { ACTION, FOCUS } from "../v2/kit";

type Billing = "monthly" | "annual";

const SIGN_UP_FROM: Record<ProductPlan["key"], ReferralSource> = {
	lite: "marketing-plan-lite",
	starter: "marketing-plan-starter",
	growth: "marketing-page-cta",
};

/* The words before the price on each plan's button. */
const ACTION_WORDS: Record<ProductPlan["key"], string> = {
	lite: "Keep watching for",
	starter: "Start fixing for",
	growth: "Start for",
};

/* The plan to pick: its box is tinted and its button filled. */
const PICKED: ProductPlan["key"] = "starter";

export const PAY_LINE = "No trial. Pay by the month or the year, and cancel any time.";

const count = (amount: number) => amount.toLocaleString("en-US");
const dollarsAndCents = (amount: number) =>
	`$${amount.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 })}`;

const NUMBER_WORDS = ["None", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/* A short list of tools is named; a longer one is counted. */
function toolsValue(tools: AiTool[]): string {
	if (tools.length <= 2) return tools.map((tool) => tool.label).join(", ");
	return NUMBER_WORDS[tools.length] ?? String(tools.length);
}

/** The same four rows on every plan's box, in the same order. */
export function planRows(plan: ProductPlan): [string, string][] {
	return [
		["AI tools", toolsValue(planTools(plan))],
		["Checked", plan.checked === "daily" ? "Every day" : "Every 7 days"],
		["AI agents and content", plan.agentsAndContent ? "Yes" : "No"],
		["Brands", String(plan.brands)],
	];
}

/** A plan's button: what it does, then the price paid for the period picked. */
export function planButton(plan: ProductPlan, yearly: boolean): string {
	return yearly
		? `${ACTION_WORDS[plan.key]} ${usd(plan.yearlyUsd)}`
		: `${ACTION_WORDS[plan.key]} ${usd(plan.monthlyUsd)}`;
}

const CUSTOM_LINES = [
	`${CUSTOM_PLAN.brands} brand and ${count(CUSTOM_PLAN.prompts)} questions to start, more by contract`,
	`All ${toolsOnSale().length} AI tools`,
	"Unlimited content briefs, opportunities and site audits",
	"10x AI usage or more",
	"Your own AI keys",
	"Custom KPIs, signals and actions",
	"SSO / SAML, priority support and an SLA",
	"Invoice billing",
];

/* The AI tools a plan does not hold, each sold as a pack of extra tracking on that tool. */
const TOOL_BY_ID = new Map(toolsOnSale().map((tool) => [tool.id, tool]));
const TOOL_ORDER = toolsOnSale().map((tool) => tool.id);
const EXTRA_PACKS = addOnsOnSale("slots")
	.filter((pack) => !planTools(TOP_PLAN).some((tool) => tool.id === pack.toolId))
	.sort((a, b) => TOOL_ORDER.indexOf(a.toolId ?? "") - TOOL_ORDER.indexOf(b.toolId ?? ""));

/* What one of those packs costs a month, from the cheapest to the dearest. */
const PACK_PRICES = EXTRA_PACKS.map((pack) => pack.monthlyUsd ?? 0);
const EXTRA_PRICE_RANGE = `${usd(Math.min(...PACK_PRICES))} to ${usd(Math.max(...PACK_PRICES))}`;

/* The switch between a month's price and a year's, inside each plan's box. Every box turns with it. */
function YearlySwitch({ plan, on, onChange }: { plan: string; on: boolean; onChange: (on: boolean) => void }) {
	return (
		<button
			type="button"
			role="switch"
			aria-checked={on}
			aria-label={`Yearly billing for ${plan}, save ${YEARLY_PERCENT_OFF}%`}
			onClick={() => onChange(!on)}
			className={`mb-1.5 flex shrink-0 items-center gap-2 rounded-full py-1 text-[0.8125rem] leading-[1.4] text-ink ${FOCUS}`}
		>
			<span
				aria-hidden="true"
				className={`relative h-4 w-7 rounded-full transition-colors duration-150 ${on ? "bg-rust" : "bg-zinc-300"}`}
			>
				<span
					className={`absolute top-0.5 left-0.5 size-3 rounded-full bg-white shadow-[0_1px_2px_rgb(26_25_23/0.25)] transition-transform duration-150 motion-reduce:transition-none ${on ? "translate-x-3" : ""}`}
				/>
			</span>
			<span aria-hidden="true">Yearly</span>
		</button>
	);
}

const TIP =
	"rounded-lg bg-white px-2 py-1.5 text-[0.75rem] leading-4 font-medium text-ink shadow-[0_6px_20px_-6px_rgb(26_25_23/0.3)] ring-1 ring-zinc-200 [&>:last-child]:hidden";

/* The tick on a tool that is in the plan. */
function TileTick() {
	return (
		<span
			aria-hidden="true"
			className="absolute -top-1 -right-1 grid size-3 place-items-center rounded-full bg-rust text-white ring-1 ring-white"
		>
			<Check className="size-2" strokeWidth={4} />
		</span>
	);
}

/* The AI tools a plan tracks, each on a small tile that names it when pointed at. */
function ToolMarks({ tools }: { tools: AiTool[] }) {
	return (
		<ul aria-label="AI tools in this plan" className="flex flex-wrap items-center gap-2">
			{tools.map((tool) => (
				<li key={tool.id}>
					<Tooltip>
						<TooltipTrigger
							type="button"
							aria-label={tool.label}
							className={`relative grid size-[26px] cursor-default place-items-center rounded-md bg-white text-[0.6875rem] font-medium text-zinc-600 ring-1 ring-inset ring-zinc-200 ${FOCUS}`}
						>
							{tool.icon ? <AppLogo id={appIconId(tool.icon)} className="size-3.5" /> : tool.label.charAt(0)}
							<TileTick />
						</TooltipTrigger>
						<TooltipContent sideOffset={6} className={TIP}>
							{tool.label}
						</TooltipContent>
					</Tooltip>
				</li>
			))}
		</ul>
	);
}

/* The AI tools a plan can add, as grey tiles. Under the pointer a tile takes its colours and names the tool and its price; nothing is picked here, because they are added in the app. */
function ExtraTools() {
	return (
		<ul aria-label="Additional AI tools" className="flex flex-wrap items-center gap-2">
			{EXTRA_PACKS.map((pack) => {
				const tool = TOOL_BY_ID.get(pack.toolId ?? "");
				// A tool that shares its mark with one in the plan is told apart by the word its name adds.
				const twin = planTools(TOP_PLAN).find((entry) => entry.icon === tool?.icon);
				const price = `${pack.label}, ${usd(pack.monthlyUsd ?? 0)} a month for ${SLOTS_PER_PACK} questions`;
				return (
					<li key={pack.id}>
						<Tooltip>
							<TooltipTrigger
								type="button"
								aria-label={price}
								className={`group relative grid size-[30px] cursor-default place-items-center rounded-lg bg-white ring-2 ring-inset ring-zinc-200 transition-shadow duration-150 hover:ring-zinc-400 ${FOCUS}`}
							>
								<span className="opacity-50 grayscale transition-[opacity,filter] duration-150 group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0">
									{tool?.icon ? <AppLogo id={appIconId(tool.icon)} className="size-3.5" /> : pack.label.charAt(0)}
								</span>
								{twin ? (
									<span
										aria-hidden="true"
										className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-sm bg-white px-0.5 text-[0.5625rem] leading-[0.75rem] font-medium text-zinc-600 ring-1 ring-zinc-200"
									>
										{pack.label.replace(twin.label, "").trim()}
									</span>
								) : null}
							</TooltipTrigger>
							<TooltipContent sideOffset={6} className={TIP}>
								{price}
							</TooltipContent>
						</Tooltip>
					</li>
				);
			})}
		</ul>
	);
}

const BLOCK_LABEL = "text-[0.8125rem] leading-[1.4] text-zinc-600";
const FIGURE = "font-heading text-[2.75rem] leading-[1.1] font-semibold tracking-[-0.04em] text-ink tabular-nums";
const PER = "text-[0.8125rem] leading-none text-zinc-600";

/* The line under a price: how the plan is billed. */
function PriceNote({ plan, yearly }: { plan: ProductPlan; yearly: boolean }) {
	if (yearly) return `Billed ${usd(plan.yearlyUsd)} a year`;
	return "Billed monthly";
}

/* The tools Growth can add, as tiles that name themselves and their price, and where they are bought. */
function PlanExtras() {
	return (
		<>
			<p className={BLOCK_LABEL}>Additional AI tools, {EXTRA_PRICE_RANGE} a month each</p>
			<div className="mt-2.5">
				<ExtraTools />
			</div>
			<p className={`${BLOCK_LABEL} mt-2.5`}>
				You add them in the app on {TOP_PLAN.name}, at {SLOTS_PER_PACK} questions a month for each tool.
			</p>
		</>
	);
}

/* One plan's box: name and price with the yearly switch, its sentence, the four rows, one button, and Growth's extra tools. */
function PlanCard({
	plan,
	yearly,
	onYearly,
	from,
}: {
	plan: ProductPlan;
	yearly: boolean;
	onYearly: (on: boolean) => void;
	from: string;
}) {
	const picked = plan.key === PICKED;
	const shown = dollarsAndCents(yearly ? yearlyPerMonthUsd(plan) : plan.monthlyUsd);
	return (
		<article
			className={`flex min-w-0 flex-col rounded-xl px-5 pt-[30px] pb-7 text-left sm:px-7 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-y-0 ${
				picked ? "bg-blue-100/60" : "bg-zinc-50"
			}`}
		>
			<div>
				<h2 className="font-heading text-[1.75rem] leading-[1.5] font-semibold text-ink">{plan.name}</h2>
				<div className="mt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
					<p className="flex items-baseline gap-1.5">
						<span className={FIGURE}>{shown}</span>
						<span className={PER}>/month</span>
					</p>
					<YearlySwitch plan={plan.name} on={yearly} onChange={onYearly} />
				</div>
				<p className={`${BLOCK_LABEL} mt-1.5 tabular-nums`}>
					<PriceNote plan={plan} yearly={yearly} />
				</p>
			</div>
			<p className="mt-5 text-[0.9375rem] leading-[1.5] text-pretty text-ink">{plan.sentence}</p>
			<dl className="mt-6">
				{planRows(plan).map(([label, value]) => (
					<div
						key={label}
						className="flex items-baseline justify-between gap-4 border-t border-zinc-200 py-[11px] text-[0.875rem] leading-[1.35]"
					>
						<dt className="text-zinc-600">{label}</dt>
						<dd className="text-right font-medium text-ink tabular-nums">{value}</dd>
					</div>
				))}
			</dl>
			<div className="mt-5">
				<a
					href={cloudSignupUrl(SIGN_UP_FROM[plan.key])}
					onClick={() => trackEvent("plan_click", { plan: plan.key, from })}
					className={`w-full tabular-nums ${picked ? ACTION : ACTION_WHITE}`}
				>
					{planButton(plan, yearly)}
					<ArrowRight className="size-4" aria-hidden="true" />
				</a>
			</div>
			<div className={plan.addOns ? "mt-6" : ""}>{plan.addOns ? <PlanExtras /> : null}</div>
		</article>
	);
}

/* The custom plan under the three: what it holds, the tools it tracks and one way to ask for it. */
function CustomCard() {
	return (
		<article className="grid min-w-0 gap-x-10 gap-y-6 rounded-xl bg-zinc-50 px-5 pt-[30px] pb-7 text-left sm:px-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
			<div className="min-w-0">
				<h2 className="font-heading text-[1.75rem] leading-[1.5] font-semibold text-ink">{CUSTOM_PLAN.name}</h2>
				<p className="text-[0.875rem] leading-[1.5] text-zinc-600">
					For large companies and agencies that manage AI visibility at scale.
				</p>
				<p className={`${FIGURE} mt-6`}>Custom</p>
				<p className={`${BLOCK_LABEL} mt-1.5 tabular-nums`}>
					From {usd(CUSTOM_PLAN.fromMonthlyUsd)} a month, billed yearly
				</p>
				<div className="mt-5">
					<p className={BLOCK_LABEL}>Included</p>
					<div className="mt-3">
						<ToolMarks tools={toolsOnSale()} />
					</div>
				</div>
				<a href="mailto:team@citerank.com?subject=Custom%20plan" className={`mt-6 w-full ${ACTION_WHITE}`}>
					Contact us
					<ArrowRight className="size-4" aria-hidden="true" />
				</a>
			</div>
			<div className="min-w-0">
				<p className={BLOCK_LABEL}>Everything in {TOP_PLAN.name}, plus:</p>
				<ul className="mt-3 sm:columns-2 sm:gap-x-8">
					{CUSTOM_LINES.map((item) => (
						<li
							key={item}
							className="flex break-inside-avoid items-center gap-2.5 border-t border-zinc-200 py-[13px] text-[0.875rem] leading-[1.35] text-ink"
						>
							<span
								aria-hidden="true"
								className="grid size-4 shrink-0 place-items-center rounded-full text-zinc-600 ring-1 ring-inset ring-zinc-300"
							>
								<Check className="size-2.5" strokeWidth={2.5} />
							</span>
							<span>{item}</span>
						</li>
					))}
				</ul>
			</div>
		</article>
	);
}

/*
 * The plans as the first thing on the pricing page: three boxes in one row from
 * a laptop up, stacked on a phone, the line on how they are paid, then the
 * custom plan under them.
 */
export function PricingPlans({ from = "pricing" }: { from?: string }) {
	const [billing, setBilling] = useState<Billing>("monthly");
	const yearly = billing === "annual";

	function turn(on: boolean) {
		setBilling(on ? "annual" : "monthly");
		trackEvent("plan_billing", { billing: on ? "annual" : "monthly", from });
	}

	return (
		<div>
			<div className="grid grid-cols-[minmax(0,1fr)] gap-y-2.5 lg:grid-cols-3 lg:gap-x-2.5 lg:gap-y-0">
				{PRODUCT_PLANS.map((plan) => (
					<PlanCard key={plan.key} plan={plan} yearly={yearly} onYearly={turn} from={from} />
				))}
			</div>
			<p className={`${BLOCK_LABEL} mt-4 text-center`}>{PAY_LINE}</p>
			<div className="mt-2.5">
				<CustomCard />
			</div>
		</div>
	);
}
