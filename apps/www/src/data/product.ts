/*
 * What the product sells, as its own settings state it: the plans, the trial
 * and the first-month offer from platform/web/src/config/plans.ts, the AI tools
 * and the price of their tracking slots from
 * platform/web/src/config/tracking-slots.ts, and the other add-ons from the
 * platform's add_on_products table. A change is made there first.
 */

export type ToolTier = "starter" | "growth" | "extra";

export interface AiTool {
	id: string;
	label: string;
	/** The model whose mark the site already draws; none for a tool it has no mark for. */
	icon?: string;
	tier: ToolTier;
}

export const AI_TOOLS: AiTool[] = [
	{ id: "chatgpt", label: "ChatGPT", icon: "chatgpt", tier: "starter" },
	{ id: "gemini", label: "Gemini", icon: "gemini", tier: "starter" },
	{ id: "google-ai-overviews", label: "Google AI Overviews", icon: "google-ai-overview", tier: "growth" },
	{ id: "google-ai-mode", label: "Google AI Mode", icon: "google-ai-mode", tier: "growth" },
	{ id: "bing-ai-mode", label: "Bing AI Mode", icon: "bing-ai-mode", tier: "growth" },
	{ id: "perplexity", label: "Perplexity", icon: "perplexity", tier: "extra" },
	{ id: "claude", label: "Claude", icon: "claude", tier: "extra" },
	{ id: "grok", label: "Grok", icon: "grok", tier: "extra" },
	{ id: "copilot", label: "Microsoft Copilot", icon: "copilot", tier: "extra" },
	{ id: "meta-ai", label: "Meta AI", icon: "meta", tier: "extra" },
	{ id: "naver", label: "Naver", tier: "extra" },
	{ id: "wenxin", label: "Wenxin (ERNIE)", tier: "extra" },
];

export interface ProductPlan {
	key: "starter" | "growth";
	name: string;
	monthlyUsd: number;
	/** One payment for the year. */
	yearlyUsd: number;
	brands: number;
	prompts: number;
	domainsPerBrand: number;
	siteAuditsPerMonth: number;
	contentBriefsPerMonth: number;
	onDemandRunsPerDay: number;
	/** AI usage a month, as a multiple of the entry plan's allowance. */
	aiUsageMultiple: number;
	storageGb: number;
	/** Whether the plan's workspaces can buy add-ons. */
	addOns: boolean;
	/** What this plan adds over the one before it. */
	adds: string[];
}

export const PRODUCT_PLANS: ProductPlan[] = [
	{
		key: "starter",
		name: "Starter",
		monthlyUsd: 49,
		yearlyUsd: 470,
		brands: 1,
		prompts: 50,
		domainsPerBrand: 3,
		siteAuditsPerMonth: 100,
		contentBriefsPerMonth: 10,
		onDemandRunsPerDay: 3,
		aiUsageMultiple: 1,
		storageGb: 5,
		addOns: false,
		adds: ["Unlimited users", "Chat, AI agents and the action list", "Connect Claude or ChatGPT to your data"],
	},
	{
		key: "growth",
		name: "Growth",
		monthlyUsd: 249,
		yearlyUsd: 2390,
		brands: 4,
		prompts: 250,
		domainsPerBrand: 10,
		siteAuditsPerMonth: 500,
		contentBriefsPerMonth: 50,
		onDemandRunsPerDay: 10,
		aiUsageMultiple: 5,
		storageGb: 25,
		addOns: true,
		adds: [
			"Tracking in more than one country",
			"Reports under your own name",
			"AI bot traffic and shopping reports",
			"Slack approvals and HubSpot",
			"Add-ons for more tracking and brands",
		],
	},
];

export const ENTRY_PLAN = PRODUCT_PLANS[0] as ProductPlan;
export const TOP_PLAN = PRODUCT_PLANS[PRODUCT_PLANS.length - 1] as ProductPlan;

/** A card is taken when the trial starts, and the plan begins when it ends. */
export const TRIAL = { days: 7, cardRequired: true } as const;

/** For a monthly plan bought outright ("Buy now"): it does not combine with the trial. */
export const FIRST_MONTH_OFFER = { percentOff: 50 } as const;

/** A year paid at once is twelve months less this, rounded to the dollar. */
export const YEARLY_PERCENT_OFF = 20;

/** The plan sold by contract, and what it starts at. */
export const CUSTOM_PLAN = { name: "Custom", fromMonthlyUsd: 1999, brands: 1, prompts: 3000 } as const;

export function usd(amount: number): string {
	return `$${amount.toLocaleString("en-US")}`;
}

/** A year's price as the month it works out to, to the dollar. */
export function yearlyPerMonthUsd(plan: ProductPlan): number {
	return Math.round(plan.yearlyUsd / 12);
}

export function yearlySavingUsd(plan: ProductPlan): number {
	return plan.monthlyUsd * 12 - plan.yearlyUsd;
}

/** Tracked questions one pack of extra tracking adds on its AI tool. */
export const SLOTS_PER_PACK = 100;

export type AddOnKind = "slots" | "brand" | "ai-usage" | "storage";

export interface AddOn {
	id: string;
	kind: AddOnKind;
	label: string;
	/** For a pack of extra tracking: the AI tool it is for. */
	toolId?: string;
	monthlyUsd?: number;
	yearlyUsd?: number;
	/** One payment, not a subscription. */
	onceUsd?: number;
	/** False takes the add-on off every page. An AI tool the answer supplier cannot run is off. */
	on: boolean;
}

/** Extra tracking is priced by the month, and a year costs ten of them. */
function slots(toolId: string, monthlyUsd: number, on: boolean): AddOn {
	const tool = AI_TOOLS.find((entry) => entry.id === toolId);
	return {
		id: `slots-${toolId}`,
		kind: "slots",
		label: tool?.label ?? toolId,
		toolId,
		monthlyUsd,
		yearlyUsd: monthlyUsd * 10,
		on,
	};
}

export const ADD_ONS: AddOn[] = [
	slots("chatgpt", 15, true),
	slots("gemini", 15, true),
	slots("google-ai-overviews", 15, true),
	slots("google-ai-mode", 15, true),
	slots("bing-ai-mode", 15, true),
	slots("naver", 15, false),
	slots("wenxin", 15, false),
	slots("meta-ai", 45, true),
	slots("grok", 60, true),
	slots("claude", 60, false),
	slots("copilot", 60, false),
	slots("perplexity", 60, false),
	{ id: "brand", kind: "brand", label: "Extra brand", monthlyUsd: 25, yearlyUsd: 250, on: true },
	{ id: "ai-usage-5x", kind: "ai-usage", label: "AI usage +5x", onceUsd: 39, on: true },
	{ id: "ai-usage-10x", kind: "ai-usage", label: "AI usage +10x", onceUsd: 69, on: true },
	{ id: "ai-usage-20x", kind: "ai-usage", label: "AI usage +20x", onceUsd: 129, on: true },
	{ id: "storage-25", kind: "storage", label: "Storage +25 GB", monthlyUsd: 5, on: true },
	{ id: "storage-100", kind: "storage", label: "Storage +100 GB", monthlyUsd: 15, on: true },
	{ id: "storage-250", kind: "storage", label: "Storage +250 GB", monthlyUsd: 29, on: true },
];

export function addOnsOnSale(kind?: AddOnKind): AddOn[] {
	return ADD_ONS.filter((addOn) => addOn.on && (!kind || addOn.kind === kind));
}

/** The AI tools a visitor can have: the ones a plan includes, and the ones sold as extra tracking. */
export function toolsOnSale(): AiTool[] {
	const sold = new Set(addOnsOnSale("slots").map((addOn) => addOn.toolId));
	return AI_TOOLS.filter((tool) => tool.tier !== "extra" || sold.has(tool.id));
}

export const TOOL_COUNT = toolsOnSale().length;

const TIER_ORDER: ToolTier[] = ["starter", "growth", "extra"];

/** The AI tools a plan checks without add-ons: its own tier's and every tier's below it. */
export function planTools(plan: ProductPlan): AiTool[] {
	const reach = TIER_ORDER.indexOf(plan.key);
	return AI_TOOLS.filter((tool) => TIER_ORDER.indexOf(tool.tier) <= reach);
}

/** Every question is asked once a day on each of the plan's AI tools. */
export function answersPerMonth(plan: ProductPlan): number {
	return plan.prompts * planTools(plan).length * 30;
}

export function usdPerThousandAnswers(plan: ProductPlan): number {
	return (plan.monthlyUsd / answersPerMonth(plan)) * 1000;
}

export function toolNames(tools: AiTool[]): string {
	return new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(tools.map((tool) => tool.label));
}
