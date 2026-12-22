/*
 * What the product sells, as its own settings state it: the plans
 * from platform/web/src/config/plans.ts, the AI tools
 * and the price of their tracking slots from
 * platform/web/src/config/tracking-slots.ts, the volume discount on those slots
 * from platform/web/src/lib/billing/slot-discount.ts, and the other add-ons
 * from the platform's add_on_products table. A change is made there first.
 */

export type ToolTier = "starter" | "growth" | "extra";

export interface AiTool {
	id: string;
	label: string;
	/** The model whose mark the site already draws; none for a tool it has no mark for. */
	icon?: string;
	tier: ToolTier;
	/** True while the product does not sell the tool yet. The site lists it with a "Soon" tag, and sells and counts nothing for it. */
	soon: boolean;
}

/* Every AI tool the product names, in the order the site lists them. */
const AI_TOOLS: AiTool[] = [
	{ id: "chatgpt", label: "ChatGPT", icon: "chatgpt", tier: "starter", soon: false },
	{ id: "google-ai-overviews", label: "Google AI Overviews", icon: "google-ai-overview", tier: "starter", soon: false },
	{ id: "google-ai-mode", label: "Google AI Mode", icon: "google-ai-mode", tier: "growth", soon: false },
	{ id: "bing-ai-mode", label: "Bing AI Mode", icon: "bing-ai-mode", tier: "growth", soon: false },
	{ id: "gemini", label: "Gemini", icon: "gemini", tier: "growth", soon: false },
	{ id: "claude", label: "Claude", icon: "claude", tier: "extra", soon: false },
	{ id: "perplexity", label: "Perplexity", icon: "perplexity", tier: "extra", soon: false },
	{ id: "copilot", label: "Microsoft Copilot", icon: "copilot", tier: "extra", soon: false },
	{ id: "grok", label: "Grok", icon: "grok", tier: "extra", soon: false },
	{ id: "deepseek", label: "DeepSeek", icon: "deepseek", tier: "extra", soon: true },
	{ id: "meta-ai", label: "Meta AI", icon: "meta", tier: "extra", soon: false },
	{ id: "naver", label: "Naver", icon: "naver", tier: "extra", soon: false },
	{ id: "wenxin", label: "Wenxin (ERNIE)", icon: "wenxin", tier: "extra", soon: false },
	{ id: "chatgpt-ads", label: "ChatGPT Ads", icon: "chatgpt", tier: "extra", soon: false },
];

const TIER_ORDER: ToolTier[] = ["starter", "growth", "extra"];

/* A sentence names the running tools in the order a buyer gets them: a plan's own first, then what the next plan adds. */
const RUNNING_TOOLS = AI_TOOLS.filter((tool) => !tool.soon).sort(
	(a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier),
);

/** Every AI tool the site lists, running or marked soon. Only a grid or a list of the tools reads this. */
export function allTools(): AiTool[] {
	return [...AI_TOOLS];
}

/** The AI tools running today: the ones a plan includes, and the ones sold as extra tracking. Prices, counts and every sentence about what is tracked read this. */
export function toolsOnSale(): AiTool[] {
	return [...RUNNING_TOOLS];
}

export interface ProductPlan {
	key: "lite" | "starter" | "growth";
	name: string;
	/** The one sentence a plan's card opens on. */
	sentence: string;
	monthlyUsd: number;
	/** One payment for the year. */
	yearlyUsd: number;
	brands: number;
	prompts: number;
	domainsPerBrand: number;
	siteAuditsPerMonth: number;
	contentBriefsPerMonth: number;
	onDemandRunsPerDay: number;
	/** AI usage a month, as a multiple of Starter's allowance. */
	aiUsageMultiple: number;
	storageGb: number;
	/** Whether the plan's workspaces can buy add-ons. */
	addOns: boolean;
	/** How often each tracked question is asked. */
	checked: "weekly" | "daily";
	/** Whether our AI agents write and update pages for the customer's site. */
	agentsAndContent: boolean;
	/** What this plan adds over the one before it. */
	adds: string[];
}

export const PRODUCT_PLANS: ProductPlan[] = [
	{
		key: "lite",
		name: "Lite",
		sentence: "See what ChatGPT says about your business, once a week.",
		monthlyUsd: 9,
		yearlyUsd: 86,
		brands: 1,
		prompts: 25,
		domainsPerBrand: 3,
		siteAuditsPerMonth: 0,
		contentBriefsPerMonth: 0,
		onDemandRunsPerDay: 0,
		aiUsageMultiple: 0,
		storageGb: 1,
		addOns: false,
		checked: "weekly",
		agentsAndContent: false,
		adds: ["ChatGPT, checked every 7 days"],
	},
	{
		key: "starter",
		name: "Starter",
		sentence:
			"See what ChatGPT and Google AI Overviews say every day. Our AI agents write and update pages for your site.",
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
		checked: "daily",
		agentsAndContent: true,
		adds: [
			"Unlimited users",
			"Questions asked every day",
			"Chat, AI agents and the action list",
			"Connect Claude or ChatGPT to your data",
		],
	},
	{
		key: "growth",
		name: "Growth",
		sentence: "The same for four brands on five AI tools.",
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
		checked: "daily",
		agentsAndContent: true,
		adds: [
			"Tracking in more than one country",
			"Reports under your own name",
			"AI bot traffic and shopping reports",
			"HubSpot connection",
			"Add-ons for more tracking and brands",
		],
	},
];

/** The lowest price: read it where a sentence says what a plan starts from. */
export const ENTRY_PLAN = PRODUCT_PLANS[0] as ProductPlan;
/** The first plan with daily checks, AI agents and content: read it where a sentence says what those include. */
export const STARTER_PLAN = PRODUCT_PLANS.find((plan) => plan.key === "starter") as ProductPlan;
export const TOP_PLAN = PRODUCT_PLANS[PRODUCT_PLANS.length - 1] as ProductPlan;

/** Every new account's questions are asked once on the first check's tools below, free and with no card. A plan is paid from its first day. */
export const FIRST_CHECK = { free: true, cardRequired: false } as const;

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
	/** False takes the add-on off every page. */
	on: boolean;
}

/** Extra tracking is priced by the month, and a year costs ten of them. It is on sale while its AI tool runs. */
function slots(toolId: string, monthlyUsd: number): AddOn {
	const tool = AI_TOOLS.find((entry) => entry.id === toolId);
	return {
		id: `slots-${toolId}`,
		kind: "slots",
		label: tool?.label ?? toolId,
		toolId,
		monthlyUsd,
		yearlyUsd: monthlyUsd * 10,
		on: tool?.soon === false,
	};
}

export const ADD_ONS: AddOn[] = [
	slots("chatgpt", 15),
	slots("gemini", 15),
	slots("google-ai-overviews", 15),
	slots("google-ai-mode", 15),
	slots("bing-ai-mode", 15),
	slots("naver", 15),
	slots("wenxin", 15),
	slots("meta-ai", 45),
	slots("chatgpt-ads", 45),
	slots("grok", 60),
	slots("claude", 60),
	slots("copilot", 60),
	slots("perplexity", 60),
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

/**
 * The volume discount on extra tracking. A rate comes off only the part of a
 * month's packs, at list price, that lies above its step and below the next.
 */
export const SLOT_DISCOUNT_STEPS = [
	{ fromMonthlyUsd: 500, percentOff: 5 },
	{ fromMonthlyUsd: 1000, percentOff: 10 },
	{ fromMonthlyUsd: 2000, percentOff: 15 },
	{ fromMonthlyUsd: 4000, percentOff: 20 },
] as const;

export const TOOL_COUNT = toolsOnSale().length;

/** What the free first check asks: the tools Starter checks, so the report shows what that plan keeps up to date. */
const FIRST_CHECK_TOOL_IDS = ["chatgpt", "google-ai-overviews"];

export function firstCheckTools(): AiTool[] {
	return FIRST_CHECK_TOOL_IDS.flatMap((id) => RUNNING_TOOLS.filter((tool) => tool.id === id));
}

/** The AI tools a plan checks without add-ons: its own tier's and every tier's below it. Lite checks ChatGPT alone. */
export function planTools(plan: ProductPlan): AiTool[] {
	if (plan.key === "lite") return RUNNING_TOOLS.filter((tool) => tool.id === "chatgpt");
	const reach = TIER_ORDER.indexOf(plan.key);
	return RUNNING_TOOLS.filter((tool) => TIER_ORDER.indexOf(tool.tier) <= reach);
}

export function inEveryPlan(tool: AiTool): boolean {
	return PRODUCT_PLANS.every((plan) => planTools(plan).some((entry) => entry.id === tool.id));
}

/** Every question is asked on each of the plan's AI tools once a day, or once every 7 days. */
export function answersPerMonth(plan: ProductPlan): number {
	const runs = plan.checked === "daily" ? 30 : Math.round(30 / 7);
	return plan.prompts * planTools(plan).length * runs;
}

export function usdPerThousandAnswers(plan: ProductPlan): number {
	return (plan.monthlyUsd / answersPerMonth(plan)) * 1000;
}

export function toolNames(tools: AiTool[]): string {
	return new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(tools.map((tool) => tool.label));
}
