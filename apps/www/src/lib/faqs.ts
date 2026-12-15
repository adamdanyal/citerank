import {
	addOnsOnSale,
	CUSTOM_PLAN,
	ENTRY_PLAN,
	FIRST_MONTH_OFFER,
	planTools,
	SLOTS_PER_PACK,
	TOP_PLAN,
	TRIAL,
	toolNames,
	toolsOnSale,
	usd,
	usdPerThousandAnswers,
	YEARLY_PERCENT_OFF,
} from "@/data/product";
import { HOME_REPORT_ID } from "@/lib/report";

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
const EXTRA_TOOLS = toolsOnSale().filter((tool) => tool.tier === "extra");
const CHEAPEST_PACK_USD = Math.min(
	...addOnsOnSale("slots").map((addOn) => addOn.monthlyUsd ?? Number.POSITIVE_INFINITY),
);
const EXTRA_BRAND = addOnsOnSale("brand")[0];
const halfPrice = (monthlyUsd: number) => `$${((monthlyUsd * (100 - FIRST_MONTH_OFFER.percentOff)) / 100).toFixed(2)}`;

// Homepage FAQ. Rendered visibly on "/" and emitted as FAQPage JSON-LD from the
// same route, so the structured data always matches what a reader (or an AI
// crawler) sees on the page.
export const HOME_FAQS: FaqItem[] = [
	{
		question: "What is CiteRank.com?",
		answer: `CiteRank.com is an AI visibility platform. It shows how ChatGPT, Gemini and Google’s AI mention your brand, lists what to fix, and our AI agents write and update pages for your site. Plans start at $${ENTRY_PLAN.monthlyUsd} a month, with no sales call.`,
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
		answer: `CiteRank.com tracks ${toolNames(planTools(TOP_PLAN))} in its plans. ${toolNames(EXTRA_TOOLS)} can be added on ${TOP_PLAN.name} as paid add-ons. Each is asked in the tool itself, as buyers see it.`,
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
		answer: `${ENTRY_PLAN.name} is $${ENTRY_PLAN.monthlyUsd} a month for ${ENTRY_PLAN.brands} brand and ${ENTRY_PLAN.prompts} questions on ${toolNames(planTools(ENTRY_PLAN))}. ${TOP_PLAN.name} is $${TOP_PLAN.monthlyUsd} a month for ${TOP_PLAN.brands} brands and ${TOP_PLAN.prompts} questions on ${planTools(TOP_PLAN).length} AI tools. A year paid at once costs ${usd(ENTRY_PLAN.yearlyUsd)} or ${usd(TOP_PLAN.yearlyUsd)}, and custom plans start at ${usd(CUSTOM_PLAN.fromMonthlyUsd)} a month.`,
	},
	{
		question: "Is there a free trial?",
		answer: `Yes. Every plan starts with a ${TRIAL.days}-day free trial, and you need a card to start it. Your plan begins when the trial ends, unless you cancel first. Or choose Buy now, skip the trial and take ${FIRST_MONTH_OFFER.percentOff}% off your first month.`,
	},
	{
		question: "Is there a free AI visibility report?",
		answer:
			"Yes, the free AI visibility report shows how often ChatGPT, Gemini and Google’s AI name your company. Enter your website, your name and your email, and it opens on its own page in minutes. It is free, with no card and no account.",
		links: [{ text: "free AI visibility report", href: `#${HOME_REPORT_ID}` }],
	},
];

// Pricing page FAQ.
export const PRICING_FAQS: FaqItem[] = [
	{
		question: "What is AI visibility?",
		answer:
			"AI visibility is how often AI tools such as ChatGPT and Gemini name your brand and quote your pages when buyers ask them questions. It matters because an AI answer names only a few brands. CiteRank.com measures it every day.",
	},
	{
		question: "What makes CiteRank.com different?",
		answer: `CiteRank.com shows the real answers behind every figure, asked once a day in each AI tool itself. It then ranks what to fix, and our AI agents write and update pages for your site. ${TOP_PLAN.name} works out to $${usdPerThousandAnswers(TOP_PLAN).toFixed(2)} for every 1,000 answers.`,
	},
	{
		question: "Is CiteRank.com free?",
		answer: `No, but every plan starts with a ${TRIAL.days}-day free trial. You need a card to start it, and your plan begins when the trial ends. Plans start at ${usd(ENTRY_PLAN.monthlyUsd)} a month, or ${usd(ENTRY_PLAN.yearlyUsd)} a year, with unlimited team members and no sales call.`,
	},
	{
		question: "Do I need a credit card to start the free trial?",
		answer: `Yes. The ${TRIAL.days}-day free trial needs a card, and your plan starts by itself when the trial ends. You can cancel at any time before then from your billing settings. There is no free plan and no trial without a card.`,
	},
	{
		question: `How does the ${FIRST_MONTH_OFFER.percentOff}% off offer work?`,
		answer: `Choose Buy now instead of the free trial and your first month costs ${FIRST_MONTH_OFFER.percentOff}% less. It is for monthly plans, so ${ENTRY_PLAN.name} starts at ${halfPrice(ENTRY_PLAN.monthlyUsd)} and ${TOP_PLAN.name} at ${halfPrice(TOP_PLAN.monthlyUsd)}. It cannot be combined with the trial or with yearly billing.`,
	},
	{
		question: "Can I cancel my CiteRank.com plan any time?",
		answer: `Yes. Monthly plans have no minimum term, and you cancel from your billing settings. A yearly plan is one payment for twelve months, at ${YEARLY_PERCENT_OFF}% less than paying monthly. You never need a sales call to start or to stop.`,
	},
	{
		question: "Which plan is right for me?",
		answer: `Pick ${ENTRY_PLAN.name} for ${ENTRY_PLAN.brands} brand and ${ENTRY_PLAN.prompts} questions on ${toolNames(planTools(ENTRY_PLAN))}. Pick ${TOP_PLAN.name} for up to ${TOP_PLAN.brands} brands, ${TOP_PLAN.prompts} questions on ${planTools(TOP_PLAN).length} AI tools and reports under your own name. Past that, a custom plan starts at ${CUSTOM_PLAN.prompts.toLocaleString("en-US")} questions.`,
	},
	{
		question: `Do you offer custom plans beyond ${TOP_PLAN.name}?`,
		answer: `Yes. Custom plans start at ${usd(CUSTOM_PLAN.fromMonthlyUsd)} a month and are sold by contract. They begin at ${CUSTOM_PLAN.brands} brand and ${CUSTOM_PLAN.prompts.toLocaleString("en-US")} tracked questions, and more brands and single sign-on can be added. Email team@citerank.com to talk it through.`,
		links: [{ text: "team@citerank.com", href: "mailto:team@citerank.com" }],
	},
	{
		question: "Can agencies white-label CiteRank.com?",
		answer: `Yes, on ${TOP_PLAN.name}: reports can go out under your own name. The plan covers ${TOP_PLAN.brands} brands with unlimited team members, and each extra brand is ${usd(EXTRA_BRAND?.monthlyUsd ?? 0)} a month. If you manage more brands than that, ask us about a custom plan.`,
	},
	{
		question: "What add-ons can I buy?",
		answer: `${TOP_PLAN.name} and custom plans can add extra tracking, brands, AI usage and storage. A pack of ${SLOTS_PER_PACK} more tracked questions on one AI tool starts at ${usd(CHEAPEST_PACK_USD)} a month. Each extra brand costs ${usd(EXTRA_BRAND?.monthlyUsd ?? 0)} a month, or ${usd(EXTRA_BRAND?.yearlyUsd ?? 0)} for a year.`,
	},
	{
		question: "Can I add more AI tools to my plan?",
		answer: `Yes, on ${TOP_PLAN.name} and custom plans. A pack adds ${SLOTS_PER_PACK} tracked questions on one AI tool, from ${usd(CHEAPEST_PACK_USD)} a month, and ${toolNames(EXTRA_TOOLS)} are added this way. A tool marked Soon is not tracked yet, so it has no pack.`,
	},
	{
		question: "Do I need to talk to sales to sign up?",
		answer: `No. ${ENTRY_PLAN.name} and ${TOP_PLAN.name} are self-serve: you sign up, start the trial and begin tracking without a demo or a sales call. Both include unlimited team members, the API and the MCP server. Only a custom plan needs a conversation.`,
	},
	{
		question: "How often does CiteRank.com run my prompts?",
		answer: `Every question is asked once a day on each AI tool in your plan. You can also start a run yourself, up to ${ENTRY_PLAN.onDemandRunsPerDay} times a day on ${ENTRY_PLAN.name} and ${TOP_PLAN.onDemandRunsPerDay} on ${TOP_PLAN.name}. Each answer is kept in full, so you can read what the AI said.`,
	},
	{
		question: "Does CiteRank.com have an API or MCP server?",
		answer:
			"Yes. Every plan includes an API and an MCP server. Claude, ChatGPT and other AI apps connect by signing in, then read your brands, questions and site audits. You can also connect with an API key from your settings.",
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
			"No. The CiteRank.com service is not open source, and there is nothing to install or to host yourself. You sign up and use it in your browser, and we look after the servers, the daily tracking runs and the updates.",
	},
	{
		question: "Does CiteRank.com require an annual contract?",
		answer: `No. CiteRank.com is billed month to month, and you can cancel any time. Yearly billing is optional and costs ${YEARLY_PERCENT_OFF}% less. Only a custom plan, for more brands or questions than the listed plans, goes through a conversation.`,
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
export const COMPARE_FAQS: FaqItem[] = [
	{
		question: "How do AI visibility tools differ?",
		answer:
			"Mostly in four things: which AI engines they track, how often they run your questions, whether they keep each full answer and its cited sources, and whether they only measure or also help you act on what they find. The comparisons on this page set the tools side by side on each.",
	},
	{
		question: "Which AI engines do these tools track?",
		answer:
			"It depends on the tool, and often on the plan. The table on this page shows which of ten AI engines, among them ChatGPT, Gemini, Perplexity and Google AI Overviews, each of the most-compared tools tracks.",
	},
	{
		question: "Do SEO suites such as Semrush and Ahrefs track AI answers?",
		answer:
			"Yes. Semrush and Ahrefs have both added AI visibility features to their suites, and each has a comparison here. They suit teams already paying for the suite. A dedicated tracker is built only for AI answers, so compare the engines covered and the detail kept for each answer.",
	},
	{
		question: "Is CiteRank.com included in every comparison?",
		answer:
			"Yes. Each comparison adds CiteRank.com as one more column, measured on the same feature list as the others, so you can see where it is ahead and where it is not.",
	},
	{
		question: "How current are these comparisons?",
		answer:
			"The day this directory was last updated is shown at the top of the page. Tools change their features and plans often, so check a maker's own site before you buy.",
	},
];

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
		answer: `The right tool depends on which AI tools you need to track, your budget, and whether you need extras such as an API or white-label reports. This directory compares 100+ tools feature by feature. CiteRank.com starts at ${usd(ENTRY_PLAN.monthlyUsd)}/mo.`,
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
	{
		question: "How do GEO tools compare with traditional SEO tools like Semrush and Ahrefs?",
		answer:
			"Traditional SEO tools track rankings on a results page, while GEO tools sample AI answers and record mentions, citations, and competitor share. Semrush and Ahrefs now offer AI tracking, and Profound, Peec AI, and OtterlyAI focus on it.",
	},
	{
		question: "Which software tracks brand sentiment in AI search across ChatGPT, Perplexity, and Gemini?",
		answer:
			"Choose a tool that reports how each engine describes your brand, not only whether it mentions you. On this list, ZipTie and Gumshoe both report sentiment. CiteRank.com tracks AI answers daily and keeps every answer in full.",
	},
];
