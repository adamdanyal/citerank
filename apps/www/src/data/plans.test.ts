import { describe, expect, it } from "vitest";
import {
	ENTRY_PLAN,
	FIRST_CHECK,
	firstCheckTools,
	inEveryPlan,
	PRODUCT_PLANS,
	planTools,
	STARTER_PLAN,
	TOP_PLAN,
	toolsOnSale,
} from "@/data/product";
import { HEADER_BUTTON, PLAN_BUTTON, PRICE_LINE, SIGN_UP_BUTTON, START_BUTTON, START_NOTE } from "@/lib/sign-up";

describe("the plans on sale", () => {
	it("are Lite, Starter and Growth, in that order, at their prices", () => {
		expect(
			PRODUCT_PLANS.map((plan) => [plan.name, plan.monthlyUsd, plan.yearlyUsd, plan.checked, plan.agentsAndContent]),
		).toEqual([
			["Lite", 9, 86, "weekly", false],
			["Starter", 49, 470, "daily", true],
			["Growth", 249, 2390, "daily", true],
		]);
	});

	it("start from Lite's price, while Starter stays the first plan with agents", () => {
		expect(ENTRY_PLAN.name).toBe("Lite");
		expect(STARTER_PLAN.name).toBe("Starter");
		expect(planTools(ENTRY_PLAN).map((tool) => tool.label)).toEqual(["ChatGPT"]);
		expect(planTools(STARTER_PLAN).map((tool) => tool.label)).toEqual(["ChatGPT", "Google AI Overviews"]);
	});

	it("check five AI tools on Growth: Starter's two, then Google AI Mode, Bing AI Mode and Gemini", () => {
		expect(planTools(TOP_PLAN).map((tool) => tool.label)).toEqual([
			"ChatGPT",
			"Google AI Overviews",
			"Google AI Mode",
			"Bing AI Mode",
			"Gemini",
		]);
	});

	it("have ChatGPT alone in every plan", () => {
		expect(
			toolsOnSale()
				.filter(inEveryPlan)
				.map((tool) => tool.label),
		).toEqual(["ChatGPT"]);
	});

	it("name their AI tools in the card's sentence when a plan has one or two, since two Google tools share a logo", () => {
		for (const plan of PRODUCT_PLANS) {
			const tools = planTools(plan);
			if (tools.length > 2) continue;
			for (const tool of tools) expect(plan.sentence).toContain(tool.label);
		}
	});

	it("begin with a free first check that needs no card, on the four tools the free report covers", () => {
		expect(FIRST_CHECK).toEqual({ free: true, cardRequired: false });
		expect(firstCheckTools().map((tool) => tool.label)).toEqual([
			"ChatGPT",
			"Gemini",
			"Google AI Overviews",
			"Google AI Mode",
		]);
	});
});

describe("the start buttons and the lines beside them", () => {
	const texts = [SIGN_UP_BUTTON, HEADER_BUTTON, PLAN_BUTTON, START_BUTTON, START_NOTE, PRICE_LINE];

	it("never name a trial or ask for a card", () => {
		for (const text of texts) {
			expect(text).not.toMatch(/trial|card required|(?<!no )card needed/i);
		}
	});

	it("say the first check is free and plans start at $9", () => {
		expect(START_BUTTON).toBe("Start for free");
		expect(START_NOTE).toBe("No card needed. Plans from $9 a month.");
		expect(PRICE_LINE).toBe("First check free, no card. Then from $9 a month.");
	});
});

describe("the pricing cards", () => {
	it("show the same four rows on every plan and a button with its price", async () => {
		const { planRows, PAY_LINE } = await import("@/components/citerank/pricing/plans");
		expect(PRODUCT_PLANS.map((plan) => planRows(plan))).toEqual([
			[
				["AI tools", "ChatGPT"],
				["Checked", "Every 7 days"],
				["AI agents and content", "No"],
				["Brands", "1"],
			],
			[
				["AI tools", "ChatGPT, Google AI Overviews"],
				["Checked", "Every day"],
				["AI agents and content", "Yes"],
				["Brands", "1"],
			],
			[
				["AI tools", "Five"],
				["Checked", "Every day"],
				["AI agents and content", "Yes"],
				["Brands", "4"],
			],
		]);
		expect(PAY_LINE).toBe("No trial. Pay by the month or the year, and cancel any time.");
	});
});
