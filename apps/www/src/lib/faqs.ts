import { CLOUD_ENTRY_PRICE_USD, PLAN_KEYS, PLANS, type PlanKey } from "@workspace/config/plans";
import { AI_TOOLS, ENTRY_PLAN, planTools, TOP_PLAN, toolNames } from "@/data/product";

export interface FaqItem {
	question: string;
	answer: string;
	/** Phrases in `answer` to render as links. The FAQPage JSON-LD keeps the plain text. */
	links?: { text: string; href: string }[];
}

/*
 * Every answer is three short sentences of about the same length, 205 to 232
 * characters: the answer itself first, then two facts that back it. An answer
 * engine lifts a passage of about forty words, and a visitor reads a list
 * whose answers are all one size. The detail lives on the page each answer is about.
 */
/* The add-on AI tools a visitor is likeliest to know. */
const EXTRA_TOOLS = AI_TOOLS.filter((tool) => tool.tier === "extra").slice(0, 5);

const timesADay = (runsPerDay: number) => (runsPerDay === 1 ? "once a day" : `${runsPerDay} times a day`);
const planNames = (keys: readonly PlanKey[]) =>
	new Intl.ListFormat("en-GB", { type: "conjunction" }).format(keys.map((key) => PLANS[key].name));
const ONCE_A_DAY = PLANS.starter;
const ASKED_MORE_OFTEN = planNames(
	PLAN_KEYS.filter((key) => PLANS[key].standardRunsPerDay > ONCE_A_DAY.standardRunsPerDay),
);

const FREE = `No. CiteRank.com has no free plan or free trial, and no per-seat pricing either. Plans start at $${CLOUD_ENTRY_PRICE_USD}/mo with no sales call, and you can cancel any time from your billing settings. Every plan includes unlimited seats and the API.`;

// Homepage FAQ. Rendered visibly on "/" and emitted as FAQPage JSON-LD from the
// same route, so the structured data always matches what a reader (or an AI
// crawler) sees on the page.
export const HOME_FAQS: FaqItem[] = [
	{
		question: "What is CiteRank.com?",
		answer: `CiteRank.com is an AI visibility platform. It shows how ChatGPT, Gemini and Google’s AI mention your brand, then turns what it finds into a short list of actions and drafts the pages. Plans start at $${ENTRY_PLAN.monthlyUsd} a month, with no sales call.`,
	},
	{
		question: "What is answer engine optimization (AEO)?",
		answer:
			"Answer engine optimization (AEO) is the work of getting AI answer engines to mention and cite your brand. It is also called GEO or LLM optimization (LLMO). The goal is to be the source an AI quotes in its answer.",
	},
	{
		question: "What is the difference between AEO, GEO, and SEO?",
		answer:
			"SEO ranks your pages in search results. AEO and GEO are two names for one newer job: getting your brand named and cited inside AI answers. They overlap, because many AI tools search the web and cite the pages they find.",
	},
	{
		question: "Which AI tools does CiteRank.com track?",
		answer: `CiteRank.com tracks ${toolNames(planTools(TOP_PLAN))} in its plans. ${toolNames(EXTRA_TOOLS)} can be added. Each is asked in the tool itself, as your buyers see it.`,
	},
	{
		question: "How is AI visibility measured?",
		answer:
			"CiteRank.com asks AI your buyers’ questions once a day and scores the answers from 0 to 100. The score blends how many answers name you, how many quote a page of yours and how early you appear. Share of voice and tone sit beside it.",
	},
	{
		question: "How do I track my brand in ChatGPT?",
		answer:
			"Add your website to CiteRank.com and it suggests the questions your buyers ask. It then asks ChatGPT every day and keeps each answer in full. You see whether you were named, which competitors were, and which pages were quoted.",
	},
	{
		question: "Does CiteRank.com write content for me?",
		answer:
			"Yes, as drafts you approve. An AI agent writes or fixes a page from your questions and the pages AI already quotes, and checks it against the brand facts you approved. Nothing is published until you accept it.",
	},
	{
		question: "How much does CiteRank.com cost?",
		answer: `${ENTRY_PLAN.name} is $${ENTRY_PLAN.monthlyUsd} a month for ${ENTRY_PLAN.brands} brand and ${ENTRY_PLAN.prompts} questions on ${toolNames(planTools(ENTRY_PLAN))}. ${TOP_PLAN.name} is $${TOP_PLAN.monthlyUsd} a month for ${TOP_PLAN.brands} brands and ${TOP_PLAN.prompts} questions on ${planTools(TOP_PLAN).length} AI tools. A year paid at once costs $${ENTRY_PLAN.yearlyUsd.toLocaleString("en-US")} or $${TOP_PLAN.yearlyUsd.toLocaleString("en-US")}, and larger plans are quoted on request.`,
	},
];

// Pricing page FAQ.
export const PRICING_FAQS: FaqItem[] = [
	{
		question: "Is CiteRank.com free?",
		answer: FREE,
	},
	{
		question: "Do you offer custom plans beyond the Business plan?",
		answer: `Yes. If you need more than the ${PLANS.business.maxBrands} brands and ${PLANS.business.maxPrompts} prompts on Business, or more frequent checks, we can price a custom plan. Business checks each prompt up to ${PLANS.business.standardRunsPerDay} times a day. Email team@citerank.com to talk it through.`,
		links: [{ text: "team@citerank.com", href: "mailto:team@citerank.com" }],
	},
	{
		question: "Can agencies white-label CiteRank.com?",
		answer: `No. CiteRank.com has no white-label option. Agencies track client brands on one account with unlimited seats: ${PLANS.pro.maxBrands} brands on Pro and ${PLANS.business.maxBrands} on Business. If you manage more brands than that, get in touch about a custom plan.`,
	},
	{
		question: "Can I cancel my CiteRank.com plan any time?",
		answer:
			"Yes. Plans are billed month to month, or yearly to save two months. You can cancel any time from your billing settings, and there is no minimum term. You never need a sales call, whether to start or to stop a plan.",
	},
	{
		question: "Do I need a credit card to get started?",
		answer:
			"Yes. Every CiteRank.com plan is paid, so you pay by card when you sign up. Then you add your website, choose your AI tools and start tracking. There is no free plan or free trial, and you can cancel any time.",
	},
	{
		question: "Do I need to talk to sales to sign up for the tracker?",
		answer:
			"No. The tracker is self-serve: you sign up, pick a plan and start tracking without a demo or a sales call. Every plan includes unlimited seats, the API and the MCP server. Only a custom plan needs a conversation.",
	},
	{
		question: "How often does CiteRank.com run my prompts?",
		answer: `${ONCE_A_DAY.name} asks each prompt ${timesADay(ONCE_A_DAY.standardRunsPerDay)} in ChatGPT. ${ASKED_MORE_OFTEN} ask each prompt up to ${PLANS.basic.standardRunsPerDay} times a day on every AI tool you choose. Premium models such as GPT Search answer with web search on and are asked once a day.`,
	},
	{
		question: "Does CiteRank.com have an API or MCP server?",
		answer:
			"Yes. Every plan includes a REST API and an MCP server. Tools like Claude Code, Codex and Cursor can read your visibility data and manage your prompts. API keys can be read-only or read-write, and limited to specific brands.",
	},
];

// About page FAQ. Company facts answer engines get wrong when a brand leaves
// them unstated: who runs it, where it is, and how it is paid for.
export const ABOUT_FAQS: FaqItem[] = [
	{
		question: "Who founded CiteRank.com?",
		answer:
			"Adam Danyal and Julia Danyal founded CiteRank.com. Adam has more than 2 million LinkedIn followers and Julia more than 360,000. They also run Chief AI Leader, an AI certification for leaders, and the AI For Leaders newsletter.",
	},
	{
		question: "Who owns CiteRank.com?",
		answer:
			"CiteRank.com is a trading name of Danx Digital Limited. The company is registered in the United Kingdom under company number 13275434. It runs the CiteRank.com AI Visibility Tracker and its websites from London.",
	},
	{
		question: "Where is CiteRank.com based?",
		answer:
			"CiteRank.com is based in London, in the United Kingdom. Danx Digital Limited, the company behind it, is registered at 86-90 Paul Street, London EC2A 4NE. The tracker is a hosted web app, so you can use it from anywhere.",
	},
	{
		question: "Is CiteRank.com open source?",
		answer:
			"No. CiteRank.com is a hosted product built on Elmo, an open-source AI visibility tracker. The CiteRank.com service itself is not open source, and there is nothing to self-host. You sign up and use it in your browser.",
		links: [{ text: "Elmo", href: "https://github.com/elmohq/elmo" }],
	},
	{
		question: "Does CiteRank.com require an annual contract?",
		answer:
			"No. CiteRank.com is billed month to month, and you can cancel any time. Yearly billing is optional and saves two months. Only a custom plan, for more brands or checks than the listed plans, goes through a conversation.",
	},
	{
		question: "Is CiteRank.com an AEO, GEO, or AI SEO tool?",
		answer:
			"All three. AEO, GEO and AI SEO are names for the same work. That work is getting your brand mentioned and cited in AI answers from ChatGPT, Perplexity and AI Overviews. CiteRank.com measures that visibility so you can improve it.",
	},
	{
		question: "Where does the name CiteRank.com come from?",
		answer:
			"The name joins cite and rank. Cite is what an AI does when it names a source, and rank is where a brand stands against its competitors in an answer. CiteRank.com tracks both: the sources AI cites and where you rank.",
	},
];

// AI Visibility Tool Directory FAQ.
export const DIRECTORY_FAQS: FaqItem[] = [
	{
		question: "What is an AI visibility tool?",
		answer:
			"An AI visibility tool tracks how AI answer engines like ChatGPT and Gemini mention and cite your brand. It measures how often you appear in AI answers. It also shows which competitors appear and which sources the models cite.",
	},
	{
		question: "What is answer engine optimization (AEO)?",
		answer:
			"Answer engine optimization (AEO), also called generative engine optimization (GEO), is the work of getting AI to mention and cite your brand. AI visibility tools measure that presence. You can then track and improve it over time.",
	},
	{
		question: "How do I choose the best AI visibility tool?",
		answer: `The right tool depends on which AI tools you need to track, your budget, and whether you need extras such as an API or white-label reports. This directory compares 100+ tools feature by feature. CiteRank.com starts at $${CLOUD_ENTRY_PRICE_USD}/mo.`,
	},
	{
		question: "How does AI visibility tracking work?",
		answer:
			"AI visibility tracking runs a fixed set of prompts across AI tools on a schedule. It records whether each answer mentions your brand, cites your site and how it describes you. Sampling over time shows trends one check would miss.",
	},
	{
		question: "Can you track brand mentions in ChatGPT?",
		answer:
			"Yes. AI visibility software asks ChatGPT your prompts on a schedule and records whether it mentions or cites your brand. Answers vary between runs, so one manual check is unreliable. CiteRank.com does this on every plan.",
	},
];
