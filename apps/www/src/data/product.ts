/*
 * What the product sells, as its own settings state it: the plans from
 * platform/web/src/config/plans.ts and the AI tools from
 * platform/web/src/config/tracking-slots.ts. A change is made there first.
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
	siteAuditsPerMonth: number;
	contentBriefsPerMonth: number;
	onDemandRunsPerDay: number;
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
		siteAuditsPerMonth: 100,
		contentBriefsPerMonth: 10,
		onDemandRunsPerDay: 3,
		adds: ["Unlimited users", "Chat, AI agents and the action list", "Connect Claude or ChatGPT to your data"],
	},
	{
		key: "growth",
		name: "Growth",
		monthlyUsd: 249,
		yearlyUsd: 2390,
		brands: 4,
		prompts: 250,
		siteAuditsPerMonth: 500,
		contentBriefsPerMonth: 50,
		onDemandRunsPerDay: 10,
		adds: ["Tracking in more than one country", "Reports under your own name", "Extra AI tools as paid add-ons"],
	},
];

export const ENTRY_PLAN = PRODUCT_PLANS[0] as ProductPlan;
export const TOP_PLAN = PRODUCT_PLANS[PRODUCT_PLANS.length - 1] as ProductPlan;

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
