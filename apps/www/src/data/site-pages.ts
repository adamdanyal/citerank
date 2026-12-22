import { DAYS_A_MONTH, NO_PRICE_LINE, OTHER_RATES_LINE, OUR_RATE } from "@/components/cost-calculator-rates";
import type { ShownPage } from "@/components/features/sections";
import { MARKET_READ_IN } from "@/data/market-costs";
import {
	addOnsOnSale,
	answersPerMonth,
	CUSTOM_PLAN,
	ENTRY_PLAN,
	planTools,
	SLOT_DISCOUNT_STEPS,
	SLOTS_PER_PACK,
	STARTER_PLAN,
	TOP_PLAN,
	toolNames,
	usd,
	YEARLY_PERCENT_OFF,
} from "@/data/product";

/** A page that explains the product as a whole: why it is built this way, how it measures, how it turns data into work and what it costs. */
export interface SitePage {
	path: string;
	/** Short name for the breadcrumb. */
	name: string;
	metaTitle: string;
	metaDescription: string;
	page: ShownPage;
}

const LITE = ENTRY_PLAN.name;
const LITE_PRICE = usd(ENTRY_PLAN.monthlyUsd);
const STARTER = STARTER_PLAN.name;
const GROWTH = TOP_PLAN.name;
const CUSTOM = CUSTOM_PLAN.name;
const STARTER_PRICE = usd(STARTER_PLAN.monthlyUsd);
const GROWTH_PRICE = usd(TOP_PLAN.monthlyUsd);
const CUSTOM_PRICE = usd(CUSTOM_PLAN.fromMonthlyUsd);
const LITE_TOOLS = toolNames(planTools(ENTRY_PLAN));
const STARTER_TOOLS = toolNames(planTools(STARTER_PLAN));
const GROWTH_ONLY_TOOLS = toolNames(planTools(TOP_PLAN).filter((tool) => tool.tier === "growth"));
const GROWTH_TOOL_COUNT = planTools(TOP_PLAN).length;

const count = (value: number) => value.toLocaleString("en-US");
const cents = (value: number) => `$${value.toFixed(2)}`;

const PACKS = addOnsOnSale("slots");

export const whyPage: SitePage = {
	path: "/why-citerank",
	name: "Why CiteRank.com",
	metaTitle: "Why CiteRank.com · AI Visibility You Can Check",
	metaDescription:
		"Every CiteRank.com score opens the AI answers behind it. See how data is collected, what to do after a drop, what tracking costs and how results are measured.",
	page: {
		title: "AI visibility you can check for yourself",
		lede: "CiteRank.com asks AI tools your buyers' questions every day and keeps every answer. Each score opens the answers it was counted from, each action says why it comes first, and each result is measured after the work is done.",
		graphic: "workspace",
		sections: [],
		faqs: [
			{
				question: "How is CiteRank.com different from a score-only tracker?",
				answer:
					"A score alone tells you that a number moved. CiteRank.com keeps the answers behind the number, so you can read what changed. It then turns the change into a ranked action with tasks, and measures the result.",
			},
			{
				question: "Can I see the answers behind a score?",
				answer:
					"Yes, every score opens the answers it was counted from. Each answer shows its AI tool, its date, whether it names you and the pages it cites. A button beside the score opens its formula and its answer count.",
			},
			{
				question: "Which AI tools does CiteRank.com track?",
				answer: `${LITE} follows ${LITE_TOOLS}. ${STARTER} follows ${STARTER_TOOLS}. ${GROWTH} follows ${GROWTH_TOOL_COUNT} AI tools, adding ${GROWTH_ONLY_TOOLS}. Each question is asked once a day on ${STARTER} and ${GROWTH}, and once every 7 days on ${LITE}. More tools can be added on ${GROWTH}.`,
			},
			{
				question: "How do I know what to work on first?",
				answer:
					"Every action carries a priority score from 0 to 100. The score weighs how much the action could matter against the evidence behind it. One sentence on the action says what changed, how recently and why it matters.",
			},
			{
				question: "How do I know my work paid off?",
				answer:
					"A completed action is measured 7, 14 and 30 days after it closed, against the week before it was raised. Its change is shown beside the questions it did not touch. The result is a measurement, not proof of cause.",
			},
			{
				question: "Will CiteRank.com change my website on its own?",
				answer: `No, nothing reaches your site unless you send it. A page from the content editor arrives in your CMS as a draft, and you publish it there. On ${GROWTH}, an admin can let chosen agents publish for you, one agent at a time.`,
			},
			{
				question: "What does CiteRank.com cost?",
				answer: `${LITE} is ${LITE_PRICE} a month, ${STARTER} is ${STARTER_PRICE} and ${GROWTH} is ${GROWTH_PRICE}, or ${YEARLY_PERCENT_OFF}% less when you pay for a year. Your first check is free and needs no card. ${CUSTOM} plans are sold by contract, from ${CUSTOM_PRICE} a month.`,
			},
		],
	},
};

export const methodologyPage: SitePage = {
	path: "/ai-visibility-methodology",
	name: "Methodology",
	metaTitle: "AI Visibility Methodology: How Answers Are Collected · CiteRank.com",
	metaDescription:
		"How CiteRank.com collects AI answers, how often each question is asked, how the visibility score is worked out and what happens when an answer is missing.",
	page: {
		title: "How we collect and score AI answers",
		lede: "Every figure in CiteRank.com is counted from real AI answers to the questions you track. This page says how the answers are collected, how each score is worked out and what happens when an answer is missing.",
		graphic: "platforms",
		sections: [],
		faqs: [
			{
				question: "Where do the answers come from?",
				answer: `They come from the AI tools themselves. CiteRank.com sends each tracked question to every AI tool in your plan once a day on ${STARTER} and ${GROWTH}, and once every 7 days on ${LITE}, and saves the full answer. The scores are counted from those answers, not estimated.`,
			},
			{
				question: "How is the visibility score worked out?",
				answer:
					"It is a score from 0 to 100 that blends three things. Mention rate counts for 60%, citation rate for 25% and how early you are named for 15%. A button on the score opens the formula and says how many answers it used.",
			},
			{
				question: "What happens when an AI tool gives no answer?",
				answer:
					"That day counts as not tracked for that tool, never as an answer that left you out. Google shows no AI Overview for some searches, for example. A rate that rests on fewer than 20 answers is marked Low sample.",
			},
			{
				question: "How are changes compared?",
				answer:
					"A change compares your date range with the period of the same length just before it. Only the questions answered in both periods are used, so the comparison is like for like. Visibility changes are shown in points.",
			},
			{
				question: "Can I check a number myself?",
				answer: `Yes, every score opens the answers behind it, each with its AI tool, its date and the pages it cites. You can also export the tables as CSV. The API and the MCP server give your own tools the same data on ${STARTER} and ${GROWTH}.`,
			},
		],
	},
};

export const actionablePage: SitePage = {
	path: "/actionable-ai-visibility",
	name: "From data to done",
	metaTitle: "Actionable AI Visibility: From Data to Finished Work · CiteRank.com",
	metaDescription:
		"How CiteRank.com turns each day's changes in AI answers into ranked actions with tasks, who does the work, how a task is checked and where the page goes.",
	page: {
		title: "From AI visibility data to finished work",
		lede: "A chart tells you that something moved. CiteRank.com turns each day's changes into a short ranked list of actions, gives every action its tasks, and checks the work when it is done.",
		graphic: "actions",
		sections: [],
		faqs: [
			{
				question: "What does actionable AI visibility mean?",
				answer:
					"It means the data ends in a task, not in a chart. Each change in the answers becomes a signal, and related signals are grouped into one action. Every action lists tasks that say what to change, where and how it is checked.",
			},
			{
				question: "How many actions will I get?",
				answer:
					"At most five new actions are added for a brand each day, so the list stays short enough to work through. Related signals are grouped into one action. The list is sorted by priority score, most urgent first.",
			},
			{
				question: "How is the priority score worked out?",
				answer:
					"It runs from 0 to 100 and weighs impact, demand, severity, business value, confidence, recoverability and recency. Past results of the same kind of action at your brand move it by up to 10 points. It is worked out again each night.",
			},
			{
				question: "Can agents do the work for me?",
				answer: `An agent can prepare a draft, a brief or a fix, and then it waits for you. By default nothing is changed until you approve it. Letting an agent publish on its own needs an admin to allow that agent, and the ${GROWTH} plan.`,
			},
			{
				question: "How do I know a task is really done?",
				answer:
					"Each task says when it counts as done and how that is checked. A change on your own site is checked by fetching the page again each night. A task that passes is completed by itself and recorded in the history.",
			},
		],
	},
};

const LIST_OR = new Intl.ListFormat("en", { style: "long", type: "disjunction" });
const PACK_PRICES = [...new Set(PACKS.flatMap((pack) => (pack.monthlyUsd ? [pack.monthlyUsd] : [])))]
	.sort((a, b) => a - b)
	.map((price) => usd(price));
const PACK_DISCOUNTS = SLOT_DISCOUNT_STEPS.map((step) => step.percentOff);
const MONTHLY_COST = cents(OUR_RATE.monthly);
const YEARLY_COST = cents(OUR_RATE.yearly);

export const costPage: SitePage = {
	path: "/ai-visibility-cost-calculator",
	name: "Cost calculator",
	metaTitle: "AI Visibility Cost Calculator: Price per 1,000 Answers · CiteRank.com",
	metaDescription: `Work out your AI answers a month from your questions, AI tools and countries, then see what they cost on CiteRank.com ${GROWTH} and on other tools' middle plans.`,
	page: {
		title: "AI visibility cost calculator",
		lede: `To compare AI visibility tools fairly, look at what one AI answer costs. On CiteRank.com ${GROWTH}, 1,000 AI answers cost ${MONTHLY_COST}, or about ${YEARLY_COST} paid yearly. Move the sliders to see your own numbers.`,
		graphic: "workspace",
		sections: [],
		faqs: [
			{
				question: "What is one AI answer?",
				answer: `One AI answer is one question, asked in one country, on one AI tool, on one day. A question tracked on two AI tools gives two answers a day, or ${2 * DAYS_A_MONTH} in a month of ${DAYS_A_MONTH} days. Counting answers lets you compare prices fairly.`,
			},
			{
				question: "What does CiteRank.com cost for 1,000 AI answers?",
				answer: `On the ${GROWTH} plan, 1,000 AI answers cost ${MONTHLY_COST} when you pay by the month. That is ${GROWTH_PRICE} a month for ${count(answersPerMonth(TOP_PLAN))} AI answers across its ${GROWTH_TOOL_COUNT} AI tools. Paid by the year, at ${usd(TOP_PLAN.yearlyUsd)}, the same 1,000 AI answers cost about ${YEARLY_COST}.`,
			},
			{
				question: "How do I work out how many AI answers I need?",
				answer: `Multiply your questions by your AI tools, your countries and ${DAYS_A_MONTH} days. For example, 100 questions on 4 AI tools in 2 countries for ${DAYS_A_MONTH} days is ${count(100 * 4 * 2 * DAYS_A_MONTH)} AI answers a month. The calculator on this page does the sum for you.`,
			},
			{
				question: "What are add-on packs?",
				answer: `Packs add more tracking to ${GROWTH} and ${CUSTOM} plans. One pack adds ${SLOTS_PER_PACK} tracked questions on one AI tool, each asked once a day. A pack costs ${LIST_OR.format(PACK_PRICES)} a month, depending on the AI tool, and bigger orders get ${Math.min(...PACK_DISCOUNTS)}% to ${Math.max(...PACK_DISCOUNTS)}% off.`,
			},
			{
				question: "How does CiteRank.com's price compare with other tools?",
				answer: `On public middle plans in ${MARKET_READ_IN}, 1,000 AI answers cost ${MONTHLY_COST} on CiteRank.com ${GROWTH}. They cost ${OTHER_RATES_LINE}. ${NO_PRICE_LINE || "Each price was read on the tool's own pricing page."}`,
			},
			{
				question: "Is there a free start or a discount?",
				answer: `Yes, every account starts with a free first check, and no card is needed for it. Paying for a whole year at once costs ${YEARLY_PERCENT_OFF}% less than paying by the month.`,
			},
			{
				question: "Does the calculator include add-on AI tools?",
				answer: `No, the calculator counts the ${GROWTH_TOOL_COUNT} AI tools that ${GROWTH} includes. That keeps the comparison with other tools' middle plans fair. Prices for add-on AI tools are in the add-ons table on this page and on the pricing page.`,
			},
		],
	},
};

export const resultsPage: SitePage = {
	path: "/ai-visibility-results",
	name: "Proven results",
	metaTitle: "AI Visibility Results: From AI Visits to Revenue · CiteRank.com",
	metaDescription:
		"How CiteRank.com links AI answers to visits, key events, revenue and deals, sets goals for eight KPIs and measures your changes against prompts you left alone.",
	page: {
		title: "Measure what AI visibility brings in",
		lede: "CiteRank.com follows people from an AI answer to your site, and on to sign-ups, sales and deals. When you change something, it checks the result against prompts you left alone, so you can show what your work did.",
		graphic: "traffic",
		sections: [],
		faqs: [
			{
				question: "How do I measure traffic from ChatGPT and other AI tools?",
				answer:
					"Add the tracking snippet to your site, connect Google Analytics, or both. AI Traffic then counts the visits that come from AI tools and what those visitors do next. It also ranks the pages that bring the most key events or revenue.",
			},
			{
				question: "Can CiteRank.com show revenue from AI search?",
				answer: `Yes, when Google Analytics records purchases, or your shop sends orders through the conversion tag or Shopify pixel. That revenue then shows beside AI visits. On ${GROWTH} and up, HubSpot adds the deals that began with an AI answer.`,
			},
			{
				question: "What is the “What CiteRank.com did for you” report?",
				answer:
					"It lists the changes you shipped in a month and what each one did in AI answers. Each change is set against the 14 days before it went live and read again at 7, 14, 30 and 90 days. You can download the whole month as a CSV file.",
			},
			{
				question: "Why does CiteRank.com use control prompts?",
				answer:
					"AI answers move for many reasons, such as a new model, even when you change nothing. Control prompts are similar questions that your work did not touch. The gap between the two groups is the part of the change your work can claim.",
			},
			{
				question: "Which KPIs can I track in the Action Center?",
				answer:
					"Eight: AI visibility, citations, mentions, share of voice, AI referral traffic, AI conversions, AI revenue and positive sentiment. You give each one a goal. A status then says if it is on track, at risk or off track.",
			},
			{
				question: "Can I white-label reports for clients?",
				answer: `Yes, on the ${GROWTH} and ${CUSTOM} plans. Add your logo, colour, company name and footer once in Settings. Every report and its PDF then carry your look in place of ours, with a cover page that names your client.`,
			},
			{
				question: "Can I get results by email every week?",
				answer:
					"Yes. The Daily Pulse can come every day, every Monday or only when something changed, and you can add a client's email address. An agent or a scheduled chat can also send a full report to your team by email.",
			},
		],
	},
};

export const sitePages = [whyPage, methodologyPage, actionablePage, costPage, resultsPage];
