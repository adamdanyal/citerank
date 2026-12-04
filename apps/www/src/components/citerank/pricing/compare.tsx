import { PRODUCT_PLANS, type ProductPlan, planTools, toolNames, usd } from "@/data/product";
import { BODY, LIST_CARD, SMALL } from "../v2/kit";

const NONE = "Not included";
const count = (amount: number) => amount.toLocaleString("en-US");

/* One row for each thing a plan sets, in the order a buyer asks about them: the price, how much it tracks, the work it does, then what only the larger plan has. */
const ROWS: { label: string; value: (plan: ProductPlan) => string }[] = [
	{ label: "Price a month", value: (plan) => usd(plan.monthlyUsd) },
	{ label: "A year paid at once", value: (plan) => usd(plan.yearlyUsd) },
	{ label: "Brands", value: (plan) => String(plan.brands) },
	{ label: "Questions tracked", value: (plan) => count(plan.prompts) },
	{ label: "AI tools", value: (plan) => toolNames(planTools(plan)) },
	{ label: "How often each question is asked", value: () => "Once a day" },
	{ label: "Runs you start yourself", value: (plan) => `${plan.onDemandRunsPerDay} a day` },
	{ label: "Domains per brand", value: (plan) => String(plan.domainsPerBrand) },
	{ label: "Team members", value: () => "Unlimited" },
	{ label: "Site audits", value: (plan) => `${count(plan.siteAuditsPerMonth)} a month` },
	{ label: "Content briefs", value: (plan) => `${count(plan.contentBriefsPerMonth)} a month` },
	{
		label: "AI usage",
		value: (plan) => (plan.aiUsageMultiple === 1 ? "Included" : `${plan.aiUsageMultiple} times Starter’s`),
	},
	{ label: "Files", value: (plan) => `${plan.storageGb} GB` },
	{ label: "Chat, AI agents and the action list", value: () => "Included" },
	{ label: "API and MCP access", value: () => "Included" },
	{ label: "Slack alerts", value: () => "Included" },
	{ label: "Slack approvals", value: (plan) => (plan.key === "growth" ? "Included" : NONE) },
	{ label: "HubSpot", value: (plan) => (plan.key === "growth" ? "Included" : NONE) },
	{ label: "Reports under your own name", value: (plan) => (plan.key === "growth" ? "Included" : NONE) },
	{ label: "AI bot traffic report", value: (plan) => (plan.key === "growth" ? "Included" : NONE) },
	{ label: "Shopping analytics", value: (plan) => (plan.key === "growth" ? "Included" : NONE) },
	{ label: "Add-ons", value: (plan) => (plan.addOns ? "Available" : NONE) },
];

const COLUMNS = "sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]";

/*
 * The two plans, limit by limit. On a phone a row is its name with the two
 * values under it, each under its plan's name; from a tablet up the plans'
 * names stand once, over two columns. Nothing scrolls sideways at any width.
 */
export function Compare() {
	return (
		<ul className={`${LIST_CARD} max-sm:[&>li:nth-child(2)]:border-t-0`}>
			<li aria-hidden="true" className={`hidden gap-x-6 py-4 sm:grid ${COLUMNS}`}>
				<span />
				{PRODUCT_PLANS.map((plan) => (
					<span key={plan.key} className={`${BODY} font-medium text-ink`}>
						{plan.name}
					</span>
				))}
			</li>
			{ROWS.map((row) => (
				<li
					key={row.label}
					className={`grid grid-cols-2 gap-x-6 gap-y-2 border-t border-zinc-200 py-4 sm:items-baseline ${COLUMNS}`}
				>
					<p className={`${BODY} col-span-2 font-medium text-ink sm:col-span-1`}>{row.label}</p>
					{PRODUCT_PLANS.map((plan) => {
						const value = row.value(plan);
						return (
							<p key={plan.key} className={`${BODY} min-w-0 ${value === NONE ? "text-zinc-500" : "text-zinc-700"}`}>
								<span className={`${SMALL} block text-zinc-500 sm:sr-only`}>{plan.name}</span>
								{value}
							</p>
						);
					})}
				</li>
			))}
		</ul>
	);
}
