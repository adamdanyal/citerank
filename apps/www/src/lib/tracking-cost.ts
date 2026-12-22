import {
	type AiTool,
	addOnsOnSale,
	type ProductPlan,
	planTools,
	SLOTS_PER_PACK,
	STARTER_PLAN,
	TOP_PLAN,
} from "@/data/product";

const STARTER_IDS = new Set(planTools(STARTER_PLAN).map((tool) => tool.id));
const GROWTH_IDS = new Set(planTools(TOP_PLAN).map((tool) => tool.id));
const PACK_USD = new Map(addOnsOnSale("slots").map((addOn) => [addOn.toolId, addOn.monthlyUsd]));

export interface ToolPacks {
	tool: AiTool;
	packs: number;
	usd: number;
}

export interface TrackingCost {
	plan: ProductPlan;
	packs: ToolPacks[];
	monthlyUsd: number;
}

/*
 * The smallest plan that covers a number of questions on a set of AI tools, at
 * list price. Past what the top plan includes, each AI tool needs its own
 * packs: for the questions over the plan's count on a tool the plan has, and
 * for every question on a tool it does not have. A pick with a tool that has
 * no pack on sale has no list price.
 */
export function trackingCost(questions: number, tools: AiTool[]): TrackingCost | undefined {
	if (questions <= STARTER_PLAN.prompts && tools.every((tool) => STARTER_IDS.has(tool.id))) {
		return { plan: STARTER_PLAN, packs: [], monthlyUsd: STARTER_PLAN.monthlyUsd };
	}
	const packs: ToolPacks[] = [];
	for (const tool of tools) {
		const beyond = GROWTH_IDS.has(tool.id) ? Math.max(0, questions - TOP_PLAN.prompts) : questions;
		if (beyond === 0) continue;
		const price = PACK_USD.get(tool.id);
		if (!price) return undefined;
		const needed = Math.ceil(beyond / SLOTS_PER_PACK);
		packs.push({ tool, packs: needed, usd: needed * price });
	}
	return { plan: TOP_PLAN, packs, monthlyUsd: TOP_PLAN.monthlyUsd + packs.reduce((sum, pack) => sum + pack.usd, 0) };
}
