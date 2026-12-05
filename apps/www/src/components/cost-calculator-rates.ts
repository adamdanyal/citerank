import { MARKET_TOOLS, type MarketPlan, marketUsdPerThousand } from "@/data/market-costs";
import {
	addOnsOnSale,
	answersPerMonth,
	planTools,
	SLOTS_PER_PACK,
	TOP_PLAN,
	usd,
	usdPerThousandAnswers,
} from "@/data/product";

export type Billing = "monthly" | "yearly";

/* A rate is kept to the cent, as the page prints it, so a reader can check any sum made with it by hand. */
const toCents = (amount: number) => Math.round(amount * 100) / 100;

export const count = (value: number) => value.toLocaleString("en-US");
export const cents = (amount: number) => `$${amount.toFixed(2)}`;

/** A rate that comes out at whole dollars is written without cents: "$5", and "$5.33". */
export function roundRate(amount: number): string {
	const rate = toCents(amount);
	return Number.isInteger(rate) ? usd(rate) : cents(rate);
}

/** A month's cost: to the cent under $100, to the dollar from there. */
export function money(amount: number): string {
	return toCents(amount) < 100 ? cents(amount) : usd(Math.round(amount));
}

export const PLAN_TOOLS = planTools(TOP_PLAN);
export const PLAN_ANSWERS = answersPerMonth(TOP_PLAN);

/* product.ts counts a month in days inside answersPerMonth and names the figure nowhere else. */
export const DAYS_A_MONTH = PLAN_ANSWERS / (TOP_PLAN.prompts * PLAN_TOOLS.length);

/** What 1,000 AI answers cost on the middle plan, by how it is paid. */
export const OUR_RATE: Record<Billing, number> = {
	monthly: toCents(usdPerThousandAnswers(TOP_PLAN)),
	yearly: toCents((TOP_PLAN.yearlyUsd / 12 / PLAN_ANSWERS) * 1000),
};

export interface MarketRate {
	tool: string;
	/** Left out, with the rate, for a tool that shows no price. */
	plan?: MarketPlan;
	rate?: number;
}

/** The other tools, the lowest rate first and the ones with no public price last. */
export const MARKET_RATES: MarketRate[] = MARKET_TOOLS.map(
	({ tool, plan }): MarketRate => (plan ? { tool, plan, rate: toCents(marketUsdPerThousand(plan)) } : { tool }),
).sort((a, b) => (a.rate ?? Number.POSITIVE_INFINITY) - (b.rate ?? Number.POSITIVE_INFINITY));

const PRICED = MARKET_RATES.flatMap(({ tool, rate }) => (rate === undefined ? [] : [{ tool, rate }]));
const UNPRICED = MARKET_RATES.filter((entry) => entry.rate === undefined).map((entry) => entry.tool);
const NAMES = new Intl.ListFormat("en", { style: "long", type: "conjunction" });

/** True while no other tool's public middle plan gives 1,000 answers for less. A sentence that says so is drawn only then. */
export const LOWEST_RATE = PRICED.every((entry) => OUR_RATE.monthly < entry.rate);

/** Each priced tool's rate as a phrase, the lowest first: "$8.89 on Searchable, … and $18.15 on Peec AI". */
export const OTHER_RATES_LINE = NAMES.format(PRICED.map((entry) => `${cents(entry.rate)} on ${entry.tool}`));

/** "Profound shows no public price." Empty while every tool listed shows one. */
export const NO_PRICE_LINE =
	UNPRICED.length > 0 ? `${NAMES.format(UNPRICED)} ${UNPRICED.length === 1 ? "shows" : "show"} no public price.` : "";

/* The bars share one scale: the next round five dollars above the highest rate. */
const BAR_SCALE = Math.ceil(Math.max(OUR_RATE.monthly, ...PRICED.map((entry) => entry.rate)) / 5) * 5;

export function barWidth(rate: number): string {
	return `${((rate / BAR_SCALE) * 100).toFixed(1)}%`;
}

const PLAN_TOOL_IDS = new Set(PLAN_TOOLS.map((tool) => tool.id));

/** The lowest price of a pack of extra tracking on one of the middle plan's own AI tools. */
export const PLAN_PACK_USD = Math.min(
	...addOnsOnSale("slots").flatMap((pack) =>
		pack.toolId && PLAN_TOOL_IDS.has(pack.toolId) && pack.monthlyUsd ? [pack.monthlyUsd] : [],
	),
);

/** What 1,000 AI answers cost on a pack that is used in full. */
export function packRate(monthlyUsd: number): number {
	return (monthlyUsd / (SLOTS_PER_PACK * DAYS_A_MONTH)) * 1000;
}
