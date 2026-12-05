import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { type ReactNode, useState } from "react";
import {
	type AiTool,
	CUSTOM_PLAN,
	FIRST_MONTH_OFFER,
	PRODUCT_PLANS,
	type ProductPlan,
	planTools,
	TOP_PLAN,
	TRIAL,
	toolsOnSale,
	usd,
	YEARLY_PERCENT_OFF,
	yearlyPerMonthUsd,
} from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { AppLogo, appIconId } from "../v2/app-logo";
import { ACTION, ACTION_QUIET, BODY, FOCUS, SMALL, SUBHEAD, Tick } from "../v2/kit";

type Billing = "monthly" | "annual";

const SIGN_UP_FROM: Record<ProductPlan["key"], ReferralSource> = {
	starter: "marketing-plan-starter",
	growth: "marketing-page-cta",
};

const FOR: Record<ProductPlan["key"], string> = {
	starter: "For small teams getting started with tracking and improving their AI visibility.",
	growth: "For growing teams that track their AI visibility and write content for AI search.",
};

/* The code a buyer types at checkout for the first-month offer, as the app's own plan settings name it. */
const OFFER_CODE = "SAVE50";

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
	"Every AI tool that runs today, Claude by contract",
	"Unlimited content briefs, opportunities and site audits",
	"10x AI usage or more",
	"Your own AI keys",
	"Custom KPIs, signals and actions",
	"SSO / SAML, priority support and an SLA",
	"Invoice billing",
];

function BillingSwitch({ billing, onChange }: { billing: Billing; onChange: (billing: Billing) => void }) {
	const options: { value: Billing; label: string; tag?: string }[] = [
		{ value: "monthly", label: "Monthly" },
		{ value: "annual", label: "Yearly", tag: `Save ${YEARLY_PERCENT_OFF}%` },
	];
	return (
		<fieldset className="mx-auto inline-flex w-fit max-w-full gap-1 rounded-full bg-zinc-100 p-1">
			<legend className="sr-only">Billing period</legend>
			{options.map((option) => (
				<button
					key={option.value}
					type="button"
					aria-pressed={billing === option.value}
					onClick={() => onChange(option.value)}
					className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-[0.9375rem] font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 ${FOCUS} ${
						billing === option.value
							? "bg-white text-ink shadow-card ring-1 ring-zinc-200"
							: "text-zinc-600 hover:text-ink"
					}`}
				>
					{option.label}
					{option.tag ? (
						<span className="rounded-full bg-rust/10 px-2 py-0.5 text-[0.75rem] font-medium text-rust">
							{option.tag}
						</span>
					) : null}
				</button>
			))}
		</fieldset>
	);
}

function ToolMarks({ tools }: { tools: AiTool[] }) {
	return (
		<ul aria-label="AI tools in this plan" className="flex flex-wrap items-center gap-2">
			{tools.map((tool) => (
				<li
					key={tool.id}
					title={tool.label}
					className="grid size-7 place-items-center rounded-full bg-white text-[0.75rem] font-medium text-zinc-600 ring-1 ring-zinc-200"
				>
					{tool.icon ? <AppLogo id={appIconId(tool.icon)} className="size-4" /> : tool.label.charAt(0)}
					<span className="sr-only">{tool.label}</span>
				</li>
			))}
		</ul>
	);
}

function Card({
	name,
	about,
	price,
	note,
	action,
	under,
	tools,
	listLabel,
	items,
	tags,
	tinted = false,
}: {
	name: string;
	about: string;
	price: ReactNode;
	note: ReactNode;
	action: ReactNode;
	/** One quiet line under the button. */
	under: string;
	tools: AiTool[];
	listLabel: string;
	items: string[];
	/** Set on the plan to pick: the pills that sit on its top edge. */
	tags?: string[];
	tinted?: boolean;
}) {
	return (
		<article
			className={`relative flex min-w-0 flex-col rounded-card p-6 text-left shadow-lift lg:p-8 ${tinted ? "bg-paper-2" : "bg-white"} ${
				tags ? "ring-2 ring-rust" : "ring-1 ring-zinc-200"
			}`}
		>
			{tags ? (
				<p className="absolute inset-x-0 -top-3.5 flex justify-center gap-1.5">
					{tags.map((tag, index) => (
						<span
							key={tag}
							className={`rounded-full px-3 py-1 text-[0.8125rem] leading-tight font-medium ${index === 0 ? "bg-rust text-paper" : "bg-white text-rust ring-1 ring-rust"}`}
						>
							{tag}
						</span>
					))}
				</p>
			) : null}
			<h2 className={`${SUBHEAD} text-ink`}>{name}</h2>
			<p className={`${SMALL} mt-2 min-h-[2.75rem] text-zinc-600`}>{about}</p>
			<p className="mt-5 flex flex-wrap items-baseline gap-x-2">{price}</p>
			<p className={`${SMALL} mt-3 min-h-[1.5rem] text-zinc-600`}>{note}</p>
			<div className="mt-5">{action}</div>
			<p className={`${SMALL} mt-3 text-center text-zinc-600`}>{under}</p>
			<div className="mt-5">
				<ToolMarks tools={tools} />
			</div>
			<p className="mt-6 border-t border-zinc-200 pt-6 text-[0.9375rem] font-medium text-ink">{listLabel}</p>
			<ul className="mt-4 space-y-3">
				{items.map((item) => (
					<li key={item} className="flex items-start gap-3 text-[1rem] leading-snug text-zinc-700">
						<Tick tone="quiet" className="mt-px size-5" />
						<span>{item}</span>
					</li>
				))}
			</ul>
		</article>
	);
}

const FIGURE =
	"font-mono text-[clamp(2.25rem,1.2vw+1.625rem,2.75rem)] leading-none font-bold tracking-[-0.025em] text-ink tabular-nums";

/* The three plans as the first thing on the pricing page: a price, one button, the AI tools, then what the plan holds. */
export function PricingPlans({ from = "pricing" }: { from?: string }) {
	const [billing, setBilling] = useState<Billing>("monthly");

	return (
		<div>
			<BillingSwitch billing={billing} onChange={setBilling} />
			<div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-10 lg:grid-cols-3">
				{PRODUCT_PLANS.map((plan, index) => {
					const picked = plan.key === TOP_PLAN.key;
					const before = PRODUCT_PLANS[index - 1];
					return (
						<Card
							key={plan.key}
							name={plan.name}
							about={FOR[plan.key]}
							price={
								<>
									<span className={FIGURE}>
										{usd(billing === "monthly" ? plan.monthlyUsd : yearlyPerMonthUsd(plan))}
									</span>
									<span className={`${BODY} text-zinc-600`}>a month</span>
								</>
							}
							note={
								billing === "monthly" ? (
									<>
										First month {dollarsAndCents((plan.monthlyUsd * (100 - FIRST_MONTH_OFFER.percentOff)) / 100)} with
										code{" "}
										<strong className="rounded bg-rust/10 px-1.5 py-0.5 font-mono text-[0.8125rem] font-medium text-rust">
											{OFFER_CODE}
										</strong>
									</>
								) : (
									`Billed ${usd(plan.yearlyUsd)} a year`
								)
							}
							action={
								<a
									href={cloudSignupUrl(SIGN_UP_FROM[plan.key])}
									onClick={() => trackEvent("plan_click", { plan: plan.key, from })}
									className={`w-full ${picked ? ACTION : ACTION_QUIET}`}
								>
									Get started
									<ArrowRight className="size-4" aria-hidden="true" />
								</a>
							}
							under={`${TRIAL.days}-day free trial. Cancel any time.`}
							tools={planTools(plan)}
							listLabel={before ? `Everything in ${before.name}, plus:` : "This includes:"}
							items={lines(plan)}
							tags={picked ? ["Most popular", `${planTools(plan).length} AI tools`] : undefined}
						/>
					);
				})}
				<Card
					name={CUSTOM_PLAN.name}
					about="For large companies and agencies that manage AI visibility at scale."
					price={<span className={FIGURE}>Custom</span>}
					note={`From ${usd(CUSTOM_PLAN.fromMonthlyUsd)} a month, billed yearly`}
					action={
						<a href="mailto:team@citerank.com?subject=Custom%20plan" className={`w-full ${ACTION_QUIET}`}>
							Contact us
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
					}
					under="Sold by contract. We reply by email."
					tools={toolsOnSale()}
					listLabel={`Everything in ${TOP_PLAN.name}, plus:`}
					items={CUSTOM_LINES}
					tinted
				/>
			</div>
		</div>
	);
}
