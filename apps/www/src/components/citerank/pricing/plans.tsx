import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { Tooltip, TooltipContent, TooltipTrigger } from "@workspace/ui/components/tooltip";
import { ArrowRight, Check } from "lucide-react";
import { type ReactNode, useState } from "react";
import { ACTION_WHITE } from "@/components/site-page-kit";
import {
	type AddOn,
	type AiTool,
	addOnsOnSale,
	CUSTOM_PLAN,
	FIRST_MONTH_OFFER,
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
import { PLAN_BUTTON, withExtrasButton } from "@/lib/sign-up";
import { AppLogo, appIconId } from "../v2/app-logo";
import { ACTION, FOCUS } from "../v2/kit";

type Billing = "monthly" | "annual";

const SIGN_UP_FROM: Record<ProductPlan["key"], ReferralSource> = {
	starter: "marketing-plan-starter",
	growth: "marketing-page-cta",
};

const FOR: Record<ProductPlan["key"], string> = {
	starter: "For small teams getting started with tracking and improving their AI visibility.",
	growth: "For growing teams that track their AI visibility and write content for AI search.",
};

/* About how many pages a plan's AI allowance writes or improves in a month, as the app's plan cards say it. */
const CONTENT: Record<ProductPlan["key"], { pages: number; optimizations: number }> = {
	starter: { pages: 25, optimizations: 50 },
	growth: { pages: 125, optimizations: 250 },
};

const count = (amount: number) => amount.toLocaleString("en-US");
const dollarsAndCents = (amount: number) =>
	`$${amount.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 })}`;

function lines(plan: ProductPlan): string[] {
	const content = CONTENT[plan.key];
	const shared = [
		`${plan.brands} ${plan.brands === 1 ? "brand" : "brands"}`,
		`${count(plan.prompts)} questions tracked`,
		`${planTools(plan).length} AI tools`,
	];
	const work = [
		`${count(plan.siteAuditsPerMonth)} site audits a month`,
		`${count(plan.contentBriefsPerMonth)} content briefs a month`,
		`Up to ${content.pages} new pages or ${content.optimizations} page optimizations a month`,
	];
	if (plan.key === "starter") {
		return [
			...shared,
			"Each question asked once a day",
			"Unlimited seats",
			...work,
			"Chat, AI agents and MCP",
			"Team roles and settings",
		];
	}
	return [
		...shared,
		"Tracking in more than one country",
		...work,
		`${plan.aiUsageMultiple}x AI usage`,
		"MCP that can create and change",
		"White-label reports",
		"Add-ons for more tracking and brands",
	];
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

/* A pack's price for one month, on the billing the visitor picked. A year of a pack is paid at once. */
const packPerMonth = (pack: AddOn, billing: Billing) =>
	billing === "monthly" ? (pack.monthlyUsd ?? 0) : (pack.yearlyUsd ?? 0) / 12;

const names = (packs: AddOn[]) =>
	packs.length <= 2 ? packs.map((pack) => pack.label).join(" and ") : `${packs.length} extra AI tools`;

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

/* The tick on a tool that is in the plan, or that the visitor has added. */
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

/* The AI tools a plan can add, as tiles that turn on and off. One that is on is counted into the box's price. */
function ExtraTools({ picked, onToggle }: { picked: string[]; onToggle: (id: string) => void }) {
	return (
		<ul aria-label="Additional AI tools" className="flex flex-wrap items-center gap-2">
			{EXTRA_PACKS.map((pack) => {
				const on = picked.includes(pack.id);
				const tool = TOOL_BY_ID.get(pack.toolId ?? "");
				// A tool that shares its mark with one in the plan is told apart by the word its name adds.
				const twin = planTools(TOP_PLAN).find((entry) => entry.icon === tool?.icon);
				const price = `${usd(pack.monthlyUsd ?? 0)} a month for ${SLOTS_PER_PACK} questions`;
				return (
					<li key={pack.id}>
						<Tooltip>
							<TooltipTrigger
								type="button"
								aria-pressed={on}
								aria-label={`${pack.label}, ${price}`}
								onClick={() => onToggle(pack.id)}
								className={`relative grid size-[30px] place-items-center rounded-lg bg-white ring-2 ring-inset transition-shadow duration-150 ${FOCUS} ${
									on ? "ring-rust" : "ring-zinc-200 hover:ring-zinc-400"
								}`}
							>
								<span className={on ? "" : "opacity-50 grayscale"}>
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
								{on ? <TileTick /> : null}
							</TooltipTrigger>
							<TooltipContent sideOffset={6} className={TIP}>
								{on ? `Remove ${pack.label}` : `Add ${pack.label} (additional cost)`}
							</TooltipContent>
						</Tooltip>
					</li>
				);
			})}
		</ul>
	);
}

const BLOCK_LABEL = "text-[0.8125rem] leading-[1.4] text-zinc-600";

function Card({
	name,
	about,
	price,
	billing,
	note,
	tools,
	extras,
	action,
	listLabel,
	items,
	picked = false,
}: {
	name: string;
	about: string;
	price: ReactNode;
	/** The yearly switch, on the plans that are sold by the month or the year. */
	billing?: ReactNode;
	note: ReactNode;
	tools: AiTool[];
	/** What the plan can add to its AI tools, or the sentence that says where they are added. */
	extras?: ReactNode;
	action: ReactNode;
	listLabel: string;
	items: string[];
	/** Set on the plan to pick: its box is tinted and its name carries a tag. */
	picked?: boolean;
}) {
	return (
		<article
			className={`flex min-w-0 flex-col rounded-xl px-7 pt-[30px] pb-7 text-left lg:row-span-8 lg:grid lg:grid-rows-subgrid lg:gap-y-0 ${
				picked ? "bg-blue-100/60" : "bg-zinc-50"
			}`}
		>
			<div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
				<h2 className="font-heading text-[1.75rem] leading-[1.5] font-semibold text-ink">{name}</h2>
				{picked ? (
					<span className="rounded bg-blue-200 px-[7px] py-[3px] text-[0.6875rem] leading-[0.9375rem] font-medium text-blue-800">
						Most popular
					</span>
				) : null}
			</div>
			<p className="text-[0.875rem] leading-[1.5] text-zinc-600">{about}</p>
			<div className="mt-6 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
				<p className="flex items-baseline gap-1.5">{price}</p>
				{billing}
			</div>
			<p className={`${BLOCK_LABEL} mt-1.5`}>{note}</p>
			<div className="mt-5">
				<p className={BLOCK_LABEL}>Included</p>
				<div className="mt-3">
					<ToolMarks tools={tools} />
				</div>
				{extras ? <div className="mt-6">{extras}</div> : null}
			</div>
			<div className="mt-5">{action}</div>
			<p className={`${BLOCK_LABEL} mt-7`}>{listLabel}</p>
			<ul className="mt-3">
				{items.map((item) => (
					<li
						key={item}
						className="flex items-center gap-2.5 border-t border-zinc-200 py-[13px] text-[0.875rem] leading-[1.35] text-ink"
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
		</article>
	);
}

const FIGURE = "font-heading text-[2.75rem] leading-[1.1] font-semibold tracking-[-0.04em] text-ink";
const PER = "text-[0.8125rem] leading-none text-zinc-600";

/* The line under a price: what the picked tools add, the year's bill, or the first month's offer. */
function PriceNote({
	plan,
	yearly,
	added,
	picked,
}: {
	plan: ProductPlan;
	yearly: boolean;
	added: number;
	picked: AddOn[];
}) {
	if (added > 0) {
		const base = yearly ? yearlyPerMonthUsd(plan) : plan.monthlyUsd;
		return `${usd(base)} plan + ${dollarsAndCents(added)} for ${names(picked)}${yearly ? ", billed yearly" : ""}`;
	}
	if (yearly) return `Billed ${usd(plan.yearlyUsd)} a year`;
	return (
		<>
			First month {dollarsAndCents((plan.monthlyUsd * (100 - FIRST_MONTH_OFFER.percentOff)) / 100)} with code{" "}
			<strong className="rounded bg-rust px-1.5 py-0.5 font-mono text-[0.8125rem] font-medium text-paper">
				{FIRST_MONTH_OFFER.code}
			</strong>
		</>
	);
}

/* The tools a plan can add, with what a pack holds and where it is bought; or where a plan without them finds them. */
function PlanExtras({
	plan,
	picked,
	onToggle,
}: {
	plan: ProductPlan;
	picked: string[];
	onToggle: (id: string) => void;
}) {
	if (!plan.addOns) {
		return (
			<p className={BLOCK_LABEL}>
				Additional AI tools are not on {plan.name}. You can add them on {TOP_PLAN.name} or {CUSTOM_PLAN.name}.
			</p>
		);
	}
	return (
		<>
			<p className={BLOCK_LABEL}>Additional AI tools: select to see the price</p>
			<div className="mt-2.5">
				<ExtraTools picked={picked} onToggle={onToggle} />
			</div>
			<p className={`${BLOCK_LABEL} mt-2.5`}>
				<span className="font-medium text-ink">Not included in the free trial.</span> You add them in the app once your
				paid plan starts, at {SLOTS_PER_PACK} questions a month for each tool.
			</p>
		</>
	);
}

/*
 * The three plans as the first thing on the pricing page. Each box holds its
 * price with the yearly switch beside it, the AI tools it tracks, the ones it
 * can add, one button, then what the plan holds. A tool picked in a box is
 * added to that box's price, so a visitor reads their own total.
 */
export function PricingPlans({ from = "pricing" }: { from?: string }) {
	const [billing, setBilling] = useState<Billing>("monthly");
	const [extras, setExtras] = useState<string[]>([]);
	const yearly = billing === "annual";
	const picked = EXTRA_PACKS.filter((pack) => extras.includes(pack.id));
	const extraUsd = picked.reduce((sum, pack) => sum + packPerMonth(pack, billing), 0);

	function turn(on: boolean) {
		setBilling(on ? "annual" : "monthly");
		trackEvent("plan_billing", { billing: on ? "annual" : "monthly", from });
	}

	function toggle(id: string) {
		setExtras((now) => (now.includes(id) ? now.filter((entry) => entry !== id) : [...now, id]));
		trackEvent("plan_extra_tool", { pack: id, from });
	}

	return (
		<div className="grid grid-cols-[minmax(0,1fr)] gap-y-2.5 lg:grid-cols-3 lg:gap-x-2.5 lg:gap-y-0">
			{PRODUCT_PLANS.map((plan, index) => {
				const top = plan.key === TOP_PLAN.key;
				const before = PRODUCT_PLANS[index - 1];
				const added = plan.addOns ? extraUsd : 0;
				const shown = dollarsAndCents((yearly ? yearlyPerMonthUsd(plan) : plan.monthlyUsd) + added);
				return (
					<Card
						key={plan.key}
						name={plan.name}
						about={FOR[plan.key]}
						price={
							<>
								<span className={FIGURE}>{shown}</span>
								<span className={PER}>/month</span>
							</>
						}
						billing={<YearlySwitch plan={plan.name} on={yearly} onChange={turn} />}
						note={<PriceNote plan={plan} yearly={yearly} added={added} picked={picked} />}
						tools={planTools(plan)}
						extras={<PlanExtras plan={plan} picked={extras} onToggle={toggle} />}
						action={
							<a
								href={cloudSignupUrl(SIGN_UP_FROM[plan.key])}
								onClick={() => trackEvent("plan_click", { plan: plan.key, from })}
								className={`w-full ${top ? ACTION : ACTION_WHITE}`}
							>
								{added > 0 ? withExtrasButton(shown) : PLAN_BUTTON}
								<ArrowRight className="size-4" aria-hidden="true" />
							</a>
						}
						listLabel={before ? `Everything in ${before.name}, plus:` : "This includes:"}
						items={lines(plan)}
						picked={top}
					/>
				);
			})}
			<Card
				name={CUSTOM_PLAN.name}
				about="For large companies and agencies that manage AI visibility at scale."
				price={<span className={FIGURE}>Custom</span>}
				note={`From ${usd(CUSTOM_PLAN.fromMonthlyUsd)} a month, billed yearly`}
				tools={toolsOnSale()}
				action={
					<a href="mailto:team@citerank.com?subject=Custom%20plan" className={`w-full ${ACTION_WHITE}`}>
						Contact us
						<ArrowRight className="size-4" aria-hidden="true" />
					</a>
				}
				listLabel={`Everything in ${TOP_PLAN.name}, plus:`}
				items={CUSTOM_LINES}
			/>
		</div>
	);
}
