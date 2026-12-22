import { describe, expect, it } from "vitest";
import { ENTRY_PLAN, FIRST_CHECK, PRODUCT_PLANS, planTools, STARTER_PLAN } from "@/data/product";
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
		expect(planTools(ENTRY_PLAN).map((tool) => tool.label)).toEqual(["ChatGPT", "Gemini"]);
	});

	it("begin with a free first check that needs no card", () => {
		expect(FIRST_CHECK).toEqual({ free: true, cardRequired: false });
	});
});

describe("the start buttons and the lines beside them", () => {
	const texts = [SIGN_UP_BUTTON, HEADER_BUTTON, PLAN_BUTTON, START_BUTTON, START_NOTE, PRICE_LINE];

	it("never name a trial or ask for a card", () => {
		for (const text of texts) {
			expect(text).not.toMatch(/trial|card required|card needed/i);
		}
	});

	it("say the first check is free and plans start at $9", () => {
		expect(START_BUTTON).toBe("Start for $0");
		expect(START_NOTE).toBe("No card. Plans from $9 a month.");
		expect(PRICE_LINE).toBe("First check free, no card. Then from $9 a month.");
	});
});

describe("the pricing cards", () => {
	it("show the same four rows on every plan and a button with its price", async () => {
		const { planRows, planButton, PAY_LINE } = await import("@/components/citerank/pricing/plans");
		expect(PRODUCT_PLANS.map((plan) => planRows(plan))).toEqual([
			[
				["AI tools", "ChatGPT, Gemini"],
				["Checked", "Every 7 days"],
				["AI agents and content", "No"],
				["Brands", "1"],
			],
			[
				["AI tools", "ChatGPT, Gemini"],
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
		expect(PRODUCT_PLANS.map((plan) => planButton(plan, false))).toEqual([
			"Keep watching for $9",
			"Start fixing for $49",
			"Start for $249",
		]);
		expect(planButton(ENTRY_PLAN, true)).toBe("Keep watching for $86 a year");
		expect(PAY_LINE).toBe("No trial. Pay by the month or the year, and cancel any time.");
	});
});
