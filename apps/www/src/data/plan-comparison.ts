import { answersPerMonth, ENTRY_PLAN, type ProductPlan, planTools, TOP_PLAN, toolsOnSale } from "@/data/product";

/** What a plan gets on one row: a figure or a few words, true where it is included, false where it is not. */
export type Cell = string | boolean;

export interface CompareRow {
	label: string;
	/** Starter, Growth, Custom. */
	cells: [Cell, Cell, Cell];
}

export interface CompareGroup {
	title: string;
	rows: CompareRow[];
}

const count = (amount: number) => amount.toLocaleString("en-US");
const all = (cell: Cell): [Cell, Cell, Cell] => [cell, cell, cell];
const FROM_GROWTH: [Cell, Cell, Cell] = [false, true, true];
const CUSTOM_ONLY: [Cell, Cell, Cell] = [false, false, true];
const EVERY_PLAN = all(true);

/* A figure both plans have, and what the custom plan gets in its place. */
function scaled(value: (plan: ProductPlan) => string, custom = "Custom"): [Cell, Cell, Cell] {
	return [value(ENTRY_PLAN), value(TOP_PLAN), custom];
}

/*
 * Every limit and feature, plan by plan, in the groups the app's own screens fall into.
 * Figures the plans set come from data/product.ts; the rest are the app's fixed limits
 * (platform/web/src/config/plans.ts and platform/web/src/lib/chat/agent-rules.ts).
 */
export const PLAN_COMPARISON: CompareGroup[] = [
	{
		title: "AI tools and tracking",
		rows: [
			{
				label: "AI tools",
				cells: [
					`${planTools(ENTRY_PLAN).length} tools`,
					`${planTools(TOP_PLAN).length} tools`,
					`All ${toolsOnSale().length} that run today`,
				],
			},
			{ label: "Questions tracked", cells: scaled((plan) => count(plan.prompts)) },
			{ label: "How often each question is asked", cells: all("Daily") },
			{
				label: "Runs you start yourself, a day",
				cells: scaled((plan) => String(plan.onDemandRunsPerDay), "Unlimited"),
			},
			{ label: "AI answers read a month", cells: scaled((plan) => count(answersPerMonth(plan))) },
			{
				label: "Countries",
				cells: [`Within your ${ENTRY_PLAN.prompts} questions`, "More than one country", "Custom"],
			},
			{ label: "Languages you can track in", cells: all("Unlimited") },
			{ label: "Brands", cells: scaled((plan) => String(plan.brands)) },
		],
	},
	{
		title: "Visibility and competitors",
		rows: [
			{ label: "Your brand's AI visibility beside your competitors'", cells: EVERY_PLAN },
			{ label: "Visibility score, mentions, citations, tone and share of voice", cells: EVERY_PLAN },
			{ label: "Leaderboard", cells: EVERY_PLAN },
			{ label: "Tracked competitors", cells: all("Unlimited") },
			{ label: "Head-to-head and question-by-question comparisons", cells: EVERY_PLAN },
			{ label: "Breakdown by AI tool, with gaps and strengths", cells: EVERY_PLAN },
		],
	},
	{
		title: "Questions, citations and demand",
		rows: [
			{ label: "Citation tracking", cells: EVERY_PLAN },
			{ label: "Question suggestions from your own data", cells: EVERY_PLAN },
			{ label: "Estimated AI volume for tracked questions", cells: EVERY_PLAN },
			{ label: "Top questions by volume", cells: EVERY_PLAN },
			{ label: "Query fan-outs", cells: EVERY_PLAN },
			{ label: "AI shopping data", cells: FROM_GROWTH },
			{ label: "Products in your catalog", cells: [false, "50,000", "Custom"] },
			{ label: "Volume analyses a month", cells: ["4", "10", "Unlimited"] },
			{ label: "Brand positioning", cells: EVERY_PLAN },
		],
	},
	{
		title: "Action Center",
		rows: [
			{ label: "KPI frameworks", cells: EVERY_PLAN },
			{ label: "Signals and ranked actions", cells: EVERY_PLAN },
			{ label: "Tasks for each action, and a history of actions", cells: EVERY_PLAN },
			{ label: "Working on actions as a team", cells: EVERY_PLAN },
			{ label: "New kinds of signal and action on request", cells: CUSTOM_ONLY },
		],
	},
	{
		title: "Content",
		rows: [
			{ label: "Content opportunities a month", cells: ["10", "50", "Unlimited"] },
			{ label: "Content briefs a month", cells: scaled((plan) => count(plan.contentBriefsPerMonth), "Unlimited") },
			{ label: "Site audits a month", cells: scaled((plan) => count(plan.siteAuditsPerMonth), "Unlimited") },
			{ label: "Webhooks and workflows", cells: all("Unlimited") },
		],
	},
	{
		title: "AI traffic",
		rows: [
			{ label: "Domains for each brand", cells: scaled((plan) => String(plan.domainsPerBrand), "Unlimited") },
			{ label: "Visits sent by AI tools", cells: EVERY_PLAN },
			{ label: "AI crawler report", cells: FROM_GROWTH },
		],
	},
	{
		title: "AI agents and data",
		rows: [
			{ label: "Chat and AI agents", cells: EVERY_PLAN },
			{ label: "Agents running at once", cells: ["5", "25", "Custom"] },
			{ label: "File storage", cells: scaled((plan) => `${plan.storageGb} GB`) },
			{ label: "MCP server that reads your data", cells: EVERY_PLAN },
			{ label: "MCP server that creates and changes", cells: FROM_GROWTH },
			{ label: "API and agent skills", cells: EVERY_PLAN },
			{ label: "Exports of your data and reports", cells: EVERY_PLAN },
			{ label: "How far back your data goes", cells: all("All time") },
		],
	},
	{
		title: "Integrations",
		rows: [
			{ label: "Google Search Console and Google Analytics", cells: EVERY_PLAN },
			{ label: "Publishing to WordPress, Webflow, Framer and Wix", cells: EVERY_PLAN },
			{ label: "Shopify, WooCommerce, BigCommerce and product feeds", cells: EVERY_PLAN },
			{ label: "Slack alerts", cells: EVERY_PLAN },
			{ label: "Approving an agent's step from Slack", cells: FROM_GROWTH },
			{ label: "Webhooks", cells: EVERY_PLAN },
			{ label: "HubSpot", cells: FROM_GROWTH },
			{ label: "Claude, ChatGPT and other AI apps over MCP", cells: EVERY_PLAN },
			{ label: "Your own AI key", cells: CUSTOM_ONLY },
		],
	},
	{
		title: "Settings",
		rows: [
			{ label: "Languages of the app", cells: all("13") },
			{ label: "Team, roles and access", cells: EVERY_PLAN },
			{ label: "Menu access by role", cells: EVERY_PLAN },
			{ label: "Notifications", cells: EVERY_PLAN },
			{ label: "Account and organization settings", cells: EVERY_PLAN },
			{ label: "Chat settings", cells: EVERY_PLAN },
			{ label: "Content settings and author profiles", cells: EVERY_PLAN },
			{ label: "MCP and API keys", cells: EVERY_PLAN },
			{ label: "White-label reports", cells: FROM_GROWTH },
		],
	},
	{
		title: "Team and support",
		rows: [
			{ label: "Seats", cells: all("Unlimited") },
			{ label: "AI usage", cells: [`${ENTRY_PLAN.aiUsageMultiple}x`, `${TOP_PLAN.aiUsageMultiple}x`, "10x or more"] },
			{ label: "Add-ons for more tracking, brands and AI usage", cells: FROM_GROWTH },
			{ label: "Support", cells: ["Email", "Email", "Email, priority and an SLA"] },
			{ label: "Onboarding calls", cells: CUSTOM_ONLY },
			{ label: "Feature and integration requests", cells: CUSTOM_ONLY },
			{ label: "SSO / SAML", cells: CUSTOM_ONLY },
		],
	},
];
