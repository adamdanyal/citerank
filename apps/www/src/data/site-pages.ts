import type { ShownPage } from "@/components/features/sections";
import {
	AI_TOOLS,
	addOnsOnSale,
	answersPerMonth,
	CUSTOM_PLAN,
	ENTRY_PLAN,
	FIRST_MONTH_OFFER,
	PRODUCT_PLANS,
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

/** A page that explains the product as a whole: why it is built this way, how it measures, how it turns data into work and what it costs. */
export interface SitePage {
	path: string;
	/** Short name for the breadcrumb. */
	name: string;
	metaTitle: string;
	metaDescription: string;
	page: ShownPage;
}

const STARTER = ENTRY_PLAN.name;
const GROWTH = TOP_PLAN.name;
const CUSTOM = CUSTOM_PLAN.name;
const STARTER_PRICE = usd(ENTRY_PLAN.monthlyUsd);
const GROWTH_PRICE = usd(TOP_PLAN.monthlyUsd);
const CUSTOM_PRICE = usd(CUSTOM_PLAN.fromMonthlyUsd);
const STARTER_TOOLS = toolNames(planTools(ENTRY_PLAN));
const GROWTH_TOOL_COUNT = planTools(TOP_PLAN).length;
const RUNS = `${ENTRY_PLAN.onDemandRunsPerDay} times a day on ${STARTER} and ${TOP_PLAN.onDemandRunsPerDay} on ${GROWTH}`;

const count = (value: number) => value.toLocaleString("en-US");
const cents = (value: number) => `$${value.toFixed(2)}`;
const brands = (value: number) => (value === 1 ? "1 brand" : `${value} brands`);

const PLAN_COST_ROWS = PRODUCT_PLANS.map((plan) => [
	plan.name,
	`${usd(plan.monthlyUsd)} a month`,
	`${count(plan.prompts)} questions on ${planTools(plan).length} AI tools`,
	count(answersPerMonth(plan)),
	cents(usdPerThousandAnswers(plan)),
]);
const PLAN_COST_COLUMNS = ["Plan", "Price", "Tracking", "Answers a month", "For 1,000 answers"];

const PACKS = addOnsOnSale("slots");
const LOWEST_PACK_USD = Math.min(...PACKS.flatMap((pack) => (pack.monthlyUsd ? [pack.monthlyUsd] : [])));
const EXTRA_BRAND = addOnsOnSale("brand")[0];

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
		sections: [
			{
				kind: "cards",
				title: "More than a score",
				columns: 2,
				items: [
					{
						name: "The answer behind every number",
						text: "Open any score and read the AI answers it was counted from, with the pages they cite.",
					},
					{
						name: "A ranked list with reasons",
						text: "Every action has a priority score from 0 to 100 and one sentence that says why it comes first.",
					},
					{
						name: "A price you can work out",
						text: `Questions times AI tools times days gives your answers a month. On ${GROWTH} that is ${cents(usdPerThousandAnswers(TOP_PLAN))} for every 1,000.`,
					},
					{
						name: "Results measured after the work",
						text: "A finished action is read again after 7, 14 and 30 days, beside the questions it did not touch.",
					},
				],
			},
			{
				kind: "steps",
				title: "From your question to your next task",
				intro: "The same seven steps run every day for every brand.",
				items: [
					{
						name: "You pick the questions",
						text: "Choose from the suggestions built from your website, or write your own.",
					},
					{ name: "Each AI tool is asked", text: "Once a day, on every AI tool in your plan." },
					{ name: "The whole answer is kept", text: "The text, the brands it names and the pages it cites." },
					{
						name: "The answer is read",
						text: "For your brand, your competitors, the tone and how early you are named.",
					},
					{
						name: "The scores are worked out",
						text: "From every answer in the dates you choose, by a formula you can open.",
					},
					{ name: "The history is kept", text: "Past answers stay, so you can compare any two periods." },
					{
						name: "The changes become work",
						text: "Each night's changes turn into signals, and the signals into ranked actions.",
					},
				],
			},
			{
				kind: "metrics",
				title: "What to do after a drop",
				intro: "A drop comes with the facts you need to act on it.",
				items: [
					{ name: "See what changed", text: "A signal names the question, the AI tool and the dates it compares." },
					{ name: "Read the answers", text: "Open the answers behind the drop and see who is named now." },
					{
						name: "Take the task",
						text: "The action names the page, the change to make and how it will be checked.",
					},
					{
						name: "Hand it on",
						text: "Open a draft in the editor, or let an agent prepare the change for your approval.",
					},
				],
			},
			{
				kind: "table",
				title: "What tracking costs",
				intro: "The price of an answer follows from the plan, so you can work it out before you pay.",
				columns: PLAN_COST_COLUMNS,
				rows: PLAN_COST_ROWS,
				note: `Both plans start with a ${TRIAL.days}-day free trial, and a card is required to begin it. ${CUSTOM} plans start at ${CUSTOM_PRICE} a month and are sold by contract.`,
			},
			{
				kind: "metrics",
				title: "How to show the work paid off",
				items: [
					{
						name: "Close the action",
						text: "Only a completed action is measured, so close it when its tasks are done.",
					},
					{
						name: "Three readings",
						text: "Its figures are read 7, 14 and 30 days after it closed, against the 7 days before it was raised.",
					},
					{
						name: "Apart from everything else",
						text: "The change is shown beside the questions the action did not touch, so a change that hit every question is told apart.",
					},
					{
						name: "A plain label",
						text: "A result is measured after the action. It is not proof that the action caused it.",
					},
				],
			},
			{
				kind: "cards",
				title: "Check how it works",
				intro: "Nothing here asks you to take a number on trust.",
				items: [
					{
						name: "Formulas on the page",
						text: "Each score card has a button that opens its formula and says how many answers it rests on.",
					},
					{
						name: "Your data in your own tools",
						text: "The API and the MCP server are part of every plan, and the tables export as CSV.",
					},
					{
						name: "Competitors scored the same way",
						text: "Your competitors are scored over the same answers by the same formula, so the numbers compare.",
					},
				],
			},
			{
				kind: "links",
				title: "Read the detail",
				items: [
					{
						href: "/ai-visibility-methodology",
						title: "How the answers are collected",
						body: "The daily run, the scores and what happens when an answer is missing.",
					},
					{
						href: "/actionable-ai-visibility",
						title: "From data to finished work",
						body: "Signals, ranked actions, tasks and who does them.",
					},
					{
						href: "/ai-visibility-cost-calculator",
						title: "What one answer costs",
						body: "Work out your answers a month and the plan that fits.",
					},
					{
						href: "/platform",
						title: "The whole platform",
						body: "Tracking, analytics, ranked work and agents on one page.",
					},
				],
			},
		],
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
				question: "What does CiteRank.com cost?",
				answer: `${STARTER} is ${STARTER_PRICE} a month and ${GROWTH} is ${GROWTH_PRICE} a month, or ${YEARLY_PERCENT_OFF}% less when you pay for a year. Both start with a ${TRIAL.days}-day free trial, and a card is required to begin it. ${CUSTOM} plans are sold by contract, from ${CUSTOM_PRICE} a month.`,
			},
		],
	},
};

/* How each AI tool is asked, and one thing worth knowing about it. A tool that goes off sale leaves the table with it. */
const TOOL_ROWS: Record<string, [string, string]> = {
	chatgpt: ["Asked with web search on.", "It shares a sample of the web searches it ran."],
	gemini: ["Asked in Gemini, Google's assistant.", "It is part of every plan."],
	"google-ai-overviews": [
		"Your question is run as a Google search, and the AI Overview at the top is read.",
		"Google shows no AI Overview for some searches.",
	],
	"google-ai-mode": [
		"Asked in Google's AI Mode.",
		"It is tracked apart from AI Overviews, because the two give different answers.",
	],
	"bing-ai-mode": [
		"Your question is run on Bing, and the Copilot answer is read.",
		"This is the answer Microsoft's Copilot gives on Bing.",
	],
	"meta-ai": [
		"Asked on Meta AI's own website, as a signed-out visitor sees it.",
		"It gives no answer to some product questions.",
	],
	naver: ["Asked on Naver, and its AI answer is read.", "Naver is the search service most people use in South Korea."],
	wenxin: ["Asked in Wenxin, Baidu's ERNIE assistant.", "It is used mostly in China, and it has no country setting."],
	claude: [
		"Asked through Anthropic's own API, with web search on.",
		`It is part of the ${CUSTOM} plan, and it is not sold as an add-on.`,
	],
};
const CUSTOM_PLAN_TOOLS = AI_TOOLS.filter((tool) => tool.id === "claude");
const TOOL_TABLE = [...toolsOnSale(), ...CUSTOM_PLAN_TOOLS].flatMap((tool) => {
	const row = TOOL_ROWS[tool.id];
	return row ? [[tool.label, ...row]] : [];
});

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
		sections: [
			{
				kind: "steps",
				title: "Seven steps from question to score",
				items: [
					{
						name: "Pick the questions",
						text: "You track the questions your buyers ask. Leave your brand name out, so the score shows how AI finds you by itself.",
					},
					{ name: "Ask each AI tool", text: "Each question is asked once a day on every AI tool in your plan." },
					{ name: "Keep the answer", text: "The full answer is saved with the pages it cites." },
					{
						name: "Read the answer",
						text: "Each answer is checked for your brand, your domain and your competitors.",
					},
					{
						name: "Work out the scores",
						text: "Mentions, citations and position are counted over all the answers in your date range.",
					},
					{
						name: "Keep the history",
						text: "Every day's answers are kept, so a change is always compared with what came before.",
					},
					{ name: "Put it to use", text: "The figures feed the screens, the reports, the ranked actions and Chat." },
				],
			},
			{
				kind: "table",
				title: "How each AI tool is asked",
				intro: "Every AI tool in your plan is asked once a day, each in its own way.",
				columns: ["AI tool", "How it is asked", "Worth knowing"],
				rows: TOOL_TABLE,
				note: `A question tracked in more than one place is asked in each of them. Tracking in more than one country is part of ${GROWTH}.`,
			},
			{
				kind: "metrics",
				title: "How often each question is asked",
				items: [
					{ name: "Once a day", text: "Every tracked question is asked once a day on each AI tool in your plan." },
					{ name: "When you ask for it", text: `You can also start a run yourself, ${RUNS}.` },
					{
						name: "A new question",
						text: "It gets its first answers with the next daily run, or sooner when you start a run.",
					},
					{
						name: "A new brand",
						text: "The first run starts when set-up ends, and it takes from a few minutes to one or two hours.",
					},
				],
			},
			{
				kind: "table",
				title: "How each score is worked out",
				intro:
					"The visibility score is a score from 0 to 100, not a percentage. Position counts for less while only a few answers name you, so one lucky first place cannot lift it.",
				columns: ["Score", "What it tells you", "How it is worked out"],
				rows: [
					[
						"Visibility score",
						"How present you are in the answers.",
						"100 × (0.6 × mention rate + 0.25 × citation rate + 0.15 × position), to one decimal.",
					],
					["Mention rate", "How often an answer names you.", "The share of answers that name your brand."],
					["Citation rate", "How often an answer uses your pages.", "The share of answers that cite a page of yours."],
					[
						"Position",
						"How early you are named.",
						"First place counts 1, second a half, third a third, averaged over the answers that name you.",
					],
					[
						"Share of voice",
						"Your part of all the mentions.",
						"Your mentions out of all mentions of the brands you track.",
					],
					[
						"Coverage",
						"How many questions you appear in.",
						"The share of answered questions where you appear at least once.",
					],
					[
						"Net sentiment",
						"The tone of what is said about you.",
						"The positive share minus the negative share of the answers that name you.",
					],
				],
				note: "Every answer counts, including the ones that leave you out. A rate based on fewer than 20 answers is marked Low sample and shows no change.",
			},
			{
				kind: "cards",
				title: "The answer behind every score",
				intro: "Each figure opens the answers it was counted from.",
				items: [
					{ name: "The full answer", text: "The text the AI tool gave, kept as it was." },
					{ name: "The pages it cites", text: "Every source that came with the answer, yours and other people's." },
					{
						name: "The searches behind it",
						text: "ChatGPT shares a sample of the web searches it ran. Most other AI tools do not.",
					},
					{ name: "The AI tool and the place", text: "Which AI tool answered, and for which country." },
					{ name: "The tone", text: "Whether the answer is positive, neutral, mixed or negative about you." },
					{ name: "The date", text: "The day the question was asked, so two days can be compared." },
				],
			},
			{
				kind: "metrics",
				title: "What happens when an answer is missing",
				items: [
					{
						name: "A day with no answer",
						text: "It counts as not tracked. It never counts as an answer that left you out.",
					},
					{
						name: "A tool that stays silent",
						text: "Google shows no AI Overview for some searches, and Meta AI gives no answer to some product questions. That day shows no answer for that tool.",
					},
					{
						name: "Too few answers",
						text: "A rate based on fewer than 20 answers is marked Low sample and shows no change.",
					},
					{
						name: "A result with gaps",
						text: "If tracking missed more than two nights in a week, a result that rests on mentions or citations is marked not measurable.",
					},
				],
			},
			{
				kind: "cards",
				title: "Why the data gets more reliable",
				columns: 2,
				items: [
					{ name: "A full history", text: "Past answers are kept, so any two periods can be set side by side." },
					{
						name: "Like-for-like changes",
						text: "A change compares your dates with the period of the same length before them, over the questions answered in both.",
					},
					{
						name: "Findings that repeat",
						text: "A finding seen three nights in a row, or across five questions, counts for more than one seen once.",
					},
					{
						name: "A second source",
						text: "A finding backed by Google Analytics, Search Console or a site audit is marked as confirmed.",
					},
				],
			},
			{
				kind: "cards",
				title: "Your own data you can connect",
				intro: "Tracking works without any of these. Each one adds detail.",
				items: [
					{
						name: "Google Search Console",
						text: "Google clicks beside AI visits for the same page, and the searches you do not track yet.",
					},
					{ name: "Google Analytics", text: "Visits from AI tools, and what those visitors did next." },
					{
						name: "Tracking snippet",
						text: "One line of code that records each visit from an AI tool, page by page. It sets no cookies.",
					},
					{
						name: "AI crawler logs",
						text: `Which AI bots read your pages, from your server or CDN logs, on ${GROWTH}.`,
					},
					{
						name: "Product catalog",
						text: `A product feed or your store's catalog, for the shopping reports on ${GROWTH}.`,
					},
					{ name: "HubSpot", text: `Contacts, deals and revenue that came from AI answers, on ${GROWTH}.` },
				],
			},
			{
				kind: "metrics",
				title: "How to get your data out",
				items: [
					{ name: "CSV", text: "The tables export as CSV, with the filters you have set." },
					{ name: "PDF reports", text: "A report downloads as a PDF you can attach to an email." },
					{
						name: "API and MCP server",
						text: "Read the same data from your own tools, or from Claude and ChatGPT, on every plan.",
					},
					{ name: "Your own name", text: `On ${GROWTH}, reports can carry your own name and logo.` },
				],
			},
		],
		faqs: [
			{
				question: "Where do the answers come from?",
				answer:
					"They come from the AI tools themselves. CiteRank.com sends each tracked question to every AI tool in your plan once a day and saves the full answer. The scores are counted from those answers, not estimated.",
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
				answer:
					"Yes, every score opens the answers behind it, each with its AI tool, its date and the pages it cites. You can also export the tables as CSV. The API and the MCP server give your own tools the same data on every plan.",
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
		sections: [
			{
				kind: "cards",
				title: "How data turns into work",
				items: [
					{
						name: "Signals",
						text: "After each daily run, a signal records what changed: a drop, a lost citation, a competitor gaining or a site issue.",
					},
					{
						name: "Actions",
						text: "Related signals are grouped into one action. At most five new actions are added for a brand each day.",
					},
					{
						name: "Tasks",
						text: "Every action comes with tasks that name the page, the change to make and how it is checked.",
					},
				],
			},
			{
				kind: "table",
				title: "How it decides what comes first",
				intro:
					"Every action has a priority score from 0 to 100. Critical is 90 and above, High is 75 to 89, Medium is 50 to 74 and Low is below 50.",
				columns: ["What counts", "What it looks at"],
				rows: [
					["Impact", "How much the action could matter: high, medium or low."],
					["Demand", "How much its questions, searches or pages are searched or visited."],
					["Severity", "A loss ranks above a sharp drop, and a drop above a gap or a site issue."],
					["Business value", "How commercial the searches are, or what a page is worth in Google Analytics."],
					["Confidence", "How many kinds of finding agree, and for how many nights in a row."],
					["Recoverability", "Ground you held and lost is nearer than ground you never held."],
					["Recency", "Newer evidence counts more."],
					["Past success", "Earlier actions of the same kind at your brand move the score by up to 10 points."],
				],
				note: "The score is worked out again every night from that night's evidence.",
			},
			{
				kind: "metrics",
				title: "What “Done when” means",
				intro: "A task is finished when its own test passes.",
				items: [
					{ name: "Done when", text: "Each task states what must be true for it to count as done." },
					{
						name: "Checked automatically",
						text: "For a change on your own site, the page is fetched again each night, and a task that passes is completed by itself.",
					},
					{ name: "Checked by a new run", text: "For a change in the answers, the questions are asked again." },
					{ name: "Checked by you", text: "Where neither can tell, you confirm the task yourself." },
				],
			},
			{
				kind: "cards",
				title: "Who does the work",
				intro:
					"Your team can take any task, and an agent can prepare it. Nothing outside CiteRank.com is changed without your approval.",
				columns: 2,
				items: [
					{
						name: "Content briefs",
						text: "A brief for each opportunity, built from your questions and the pages AI cites.",
					},
					{
						name: "Pages and answer sections",
						text: "The content agent drafts the page in the editor, and you accept each change.",
					},
					{
						name: "Site audit fixes",
						text: "The audit lists what keeps AI crawlers out, with a written fix for each finding.",
					},
					{
						name: "Competitor comparisons",
						text: "An overnight task reads the competitor pages AI cited and lists what they have that yours lacks.",
					},
				],
			},
			{
				kind: "cards",
				title: "Where finished work goes",
				columns: 2,
				items: [
					{
						name: "Approved drafts go to your CMS",
						text: "Webflow, Framer, WordPress, Wix or a HubSpot blog receive the page as a draft, and the publish button stays with you.",
					},
					{
						name: "Your team stays in the loop",
						text: `Slack carries alerts and the daily digest, and a webhook sends a task to your workflow tool. Slack approvals are part of ${GROWTH}.`,
					},
				],
			},
			{
				kind: "links",
				title: "The screens behind this page",
				items: [
					{
						href: "/features/ai-search-actions-kpis-action-center",
						title: "Action Center and KPIs",
						body: "The ranked list of work, and the goals it is measured by.",
					},
					{
						href: "/features/site-audit",
						title: "Site audit",
						body: "Checks that find what keeps AI crawlers out of your pages.",
					},
					{
						href: "/features/agentic-content-editor",
						title: "Content editor",
						body: "Draft the page with an agent, and accept each change yourself.",
					},
					{
						href: "/features/agent-center",
						title: "Agents",
						body: "Saved agents that prepare the repeat work and wait for you.",
					},
				],
			},
		],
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

export const costPage: SitePage = {
	path: "/ai-visibility-cost-calculator",
	name: "Cost calculator",
	metaTitle: "AI Visibility Cost Calculator: Price per 1,000 Answers · CiteRank.com",
	metaDescription:
		"Work out what AI visibility tracking costs: questions times AI tools times days gives your answers a month, the plan that fits and the price of 1,000 answers.",
	page: {
		title: "What does one AI answer cost?",
		lede: "One answer is one question, asked on one AI tool, on one day. Enter your questions and pick your AI tools to see your answers a month, the plan that fits and what every 1,000 answers cost.",
		graphic: "workspace",
		sections: [
			{
				kind: "cards",
				title: "What counts as one answer",
				intro: `${count(ENTRY_PLAN.prompts)} questions on ${planTools(ENTRY_PLAN).length} AI tools for 30 days is ${count(answersPerMonth(ENTRY_PLAN))} answers.`,
				items: [
					{ name: "One question", text: "A question your buyers ask, tracked in one place." },
					{
						name: "On one AI tool",
						text: "Each AI tool gives its own answer to the question, so each one counts.",
					},
					{
						name: "On one day",
						text: "Every question is asked once a day, so a month is about 30 answers for each question on each AI tool.",
					},
				],
			},
			{
				kind: "table",
				title: "What 1,000 answers cost on each plan",
				intro: "Divide the plan's monthly price by its answers a month, then multiply by 1,000.",
				columns: PLAN_COST_COLUMNS,
				rows: PLAN_COST_ROWS,
				note: `Paying for a year takes ${YEARLY_PERCENT_OFF}% off. A monthly plan bought without the trial is ${FIRST_MONTH_OFFER.percentOff}% off in its first month.`,
			},
			{
				kind: "table",
				title: "What extra AI tools cost",
				intro: `Extra tracking is for workspaces on ${GROWTH}. One pack adds ${SLOTS_PER_PACK} tracked questions on one AI tool.`,
				columns: ["AI tool", "A pack a month", "A pack a year", "For 1,000 answers"],
				rows: PACKS.flatMap((pack) =>
					pack.monthlyUsd && pack.yearlyUsd
						? [
								[
									pack.label,
									usd(pack.monthlyUsd),
									usd(pack.yearlyUsd),
									cents((pack.monthlyUsd / (SLOTS_PER_PACK * 30)) * 1000),
								],
							]
						: [],
				),
				note: EXTRA_BRAND?.monthlyUsd
					? `An extra brand on ${GROWTH} costs ${usd(EXTRA_BRAND.monthlyUsd)} a month.`
					: undefined,
			},
			{
				kind: "table",
				title: "What a plan includes besides tracking",
				columns: ["Plan", "Site audits a month", "Content briefs a month", "Runs you start a day", "Brands"],
				rows: PRODUCT_PLANS.map((plan) => [
					plan.name,
					count(plan.siteAuditsPerMonth),
					count(plan.contentBriefsPerMonth),
					count(plan.onDemandRunsPerDay),
					brands(plan.brands),
				]),
			},
			{
				kind: "cards",
				title: "What comes with every plan",
				columns: 2,
				items: [
					{
						name: "A ranked list of work",
						text: "Each day's changes become actions with tasks, sorted by priority.",
					},
					{
						name: "Data you can check",
						text: "Every score opens the answers it was counted from, and its formula.",
					},
					{
						name: "API and MCP server",
						text: "Read your data from your own tools, or from Claude and ChatGPT.",
					},
					{ name: "Unlimited users", text: "Your whole team can sign in, at no extra price." },
				],
			},
			{
				kind: "links",
				title: "Go further",
				items: [
					{ href: "/pricing", title: "Compare the plans", body: "Both plans, the Custom plan and every add-on." },
					{
						href: "/ai-visibility-methodology",
						title: "How the answers are collected",
						body: "What is asked, how often, and how each score is worked out.",
					},
				],
			},
		],
		faqs: [
			{
				question: "What is one AI answer?",
				answer:
					"It is one question, asked on one AI tool, on one day. A question tracked on two AI tools gives two answers a day, which is 60 in a month of 30 days. Counting answers lets you compare prices on the same footing.",
			},
			{
				question: "How is the cost of 1,000 answers worked out?",
				answer: `Divide the monthly price by the answers the plan gives in a month, then multiply by 1,000. ${GROWTH} gives ${count(answersPerMonth(TOP_PLAN))} answers a month for ${GROWTH_PRICE}, when all ${TOP_PLAN.prompts} questions are tracked on all ${GROWTH_TOOL_COUNT} AI tools. That is ${cents(usdPerThousandAnswers(TOP_PLAN))} for every 1,000 answers.`,
			},
			{
				question: "Which plan fits how much I track?",
				answer: `${STARTER} tracks ${ENTRY_PLAN.prompts} questions on ${STARTER_TOOLS}, each asked once a day. ${GROWTH} tracks ${TOP_PLAN.prompts} questions on ${GROWTH_TOOL_COUNT} AI tools and can add more in packs. A ${CUSTOM} plan, from ${count(CUSTOM_PLAN.prompts)} questions, is sold by contract from ${CUSTOM_PRICE} a month.`,
			},
			{
				question: "What do add-ons cost?",
				answer: `On ${GROWTH}, one pack adds ${SLOTS_PER_PACK} tracked questions on one AI tool, each asked once a day. Packs start at ${usd(LOWEST_PACK_USD)} a month, and the table on this page lists each AI tool's price. A year paid at once costs the same as ten months.`,
			},
			{
				question: "Does the trial cost anything?",
				answer: `The trial is free for ${TRIAL.days} days on either plan, and a card is required to start it. Your plan begins when the trial ends, and you can cancel at any time. Buying without the trial takes ${FIRST_MONTH_OFFER.percentOff}% off your first month.`,
			},
		],
	},
};

export const sitePages = [whyPage, methodologyPage, actionablePage, costPage];
