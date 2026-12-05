/*
 * What other AI visibility tools charge for 1,000 AI answers, worked out from
 * each tool's own public pricing on `readOn`. The plan is the middle one of the
 * plans it prices, or its only priced plan. None of these tools was tested.
 */

export interface MarketPlan {
	name: string;
	monthlyUsd: number;
	/** Questions the plan tracks. Left out where the tool sells answers and counts no questions. */
	prompts?: number;
	/** AI tools each question is asked on. */
	platforms: number;
	/** Answers a month where the tool's own page gives the figure. It then stands in for prompts × platforms × 30. */
	statedAnswers?: number;
}

export interface MarketTool {
	tool: string;
	/** Left out for a tool that shows no price. */
	plan?: MarketPlan;
	/** The pages the figures were read on, the pricing page first. */
	urls: string[];
	readOn: string;
}

const READ_ON = "2026-12-05";
const DAYS_TRACKED = 30;

export const MARKET_TOOLS: MarketTool[] = [
	{
		tool: "Searchable",
		plan: { name: "Scale", monthlyUsd: 400, prompts: 500, platforms: 3 },
		urls: ["https://www.searchable.com/pricing"],
		readOn: READ_ON,
	},
	{
		tool: "OtterlyAI",
		// Its pricing page showed euros when read, and its own pricing post gives the same plan in dollars. The answers are its "credits": one question checked once on one AI tool.
		plan: { name: "Standard", monthlyUsd: 189, prompts: 120, platforms: 4, statedAnswers: 15000 },
		urls: ["https://otterly.ai/pricing", "https://otterly.ai/blog/new-pricing-choose-your-ai-search-engines/"],
		readOn: READ_ON,
	},
	{
		tool: "Scrunch",
		// Core is its only priced plan, sold by "responses" a month with no count of questions.
		plan: { name: "Core", monthlyUsd: 250, platforms: 8, statedAnswers: 15000 },
		urls: ["https://scrunch.com/pricing"],
		readOn: READ_ON,
	},
	{
		tool: "Peec AI",
		plan: { name: "Pro", monthlyUsd: 245, prompts: 150, platforms: 3 },
		urls: ["https://peec.ai/pricing"],
		readOn: READ_ON,
	},
	{
		tool: "Profound",
		urls: ["https://www.tryprofound.com/pricing"],
		readOn: READ_ON,
	},
];

export function marketAnswersPerMonth(plan: MarketPlan): number {
	return plan.statedAnswers ?? (plan.prompts ?? 0) * plan.platforms * DAYS_TRACKED;
}

export function marketUsdPerThousand(plan: MarketPlan): number {
	return (plan.monthlyUsd / marketAnswersPerMonth(plan)) * 1000;
}

/** The month the prices were read, as a footnote names it: "December 2026". */
export const MARKET_READ_IN = new Date(`${READ_ON}T00:00:00Z`).toLocaleDateString("en-US", {
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});
