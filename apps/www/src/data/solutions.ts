import type { AppScreen } from "@/components/app-shot";
import {
	addOnsOnSale,
	ENTRY_PLAN,
	planTools,
	STARTER_PLAN,
	TOP_PLAN,
	toolNames,
	toolsOnSale,
	usd,
	YEARLY_PERCENT_OFF,
} from "@/data/product";
import type { FaqItem } from "@/lib/faqs";

/*
 * The solution pages: one for each team that uses the product and one for each
 * job people search for. Every claim is something the product does on the plan
 * named, and every price and limit is read from data/product.ts.
 */

export interface Point {
	title: string;
	text: string;
}

/** The page that explains a thing, and the few words its link reads. */
export interface PageRef {
	href: string;
	label: string;
}

/** The screens that were also photographed in the cut that stands beside a head. A team page shows only these. */
export type CutScreen = Extract<
	AppScreen,
	| "overview"
	| "mentions"
	| "citations"
	| "shopping"
	| "competitors"
	| "prompts"
	| "suggestions"
	| "fanout"
	| "traffic"
	| "actions"
	| "audit"
	| "content"
	| "plan"
	| "editor"
	| "agents"
	| "skills"
	| "reports"
	| "chat"
	| "mcp"
	| "settings"
>;

/** A point with the app screen that shows it and the page that explains it. */
export interface ShownPoint extends Point {
	screen: CutScreen;
	link: PageRef;
}

export type ToolKey =
	| "audit"
	| "fanout"
	| "suggestions"
	| "traffic"
	| "editor"
	| "mentions"
	| "agents"
	| "mcp"
	| "plan"
	| "citations"
	| "skills"
	| "publishing"
	| "competitors"
	| "chat"
	| "reports"
	| "languages"
	| "api"
	| "webhooks"
	| "roles"
	| "whiteLabel"
	| "shopping"
	| "catalog"
	| "shopify"
	| "analytics"
	| "hubspot"
	| "snippet"
	| "keys";

/** One part of the product a team needs: the key picks its icon. */
export interface Tool extends Point {
	key: ToolKey;
	link: PageRef;
}

interface SolutionBase {
	slug: string;
	/** Short name for cards, lists and breadcrumbs. */
	name: string;
	/** The page's h1. */
	title: string;
	metaTitle: string;
	metaDescription: string;
	lede: string;
	/** One sentence for the index card. */
	summary: string;
	/** The sign-up band at the foot; `steps` are what a new customer does first, in order. */
	closing: { title: string; text: string; steps?: string[] };
}

export interface TeamSolution extends SolutionBase {
	kind: "team";
	/** The words of the h1 that carry the marker stripe. */
	mark: string;
	hero: { screen: CutScreen; notes: [Point, Point] };
	outcomes: { title: string; lede: string; cards: ShownPoint[] };
	flow: { title: string; lede: string; steps: ShownPoint[] };
	needs: { title: string; lede: string; tools: Tool[] };
	faq: { title: string; items: FaqItem[] };
}

export interface ExtraSection {
	title: string;
	text: string;
	points?: Point[];
	table?: { head: string[]; rows: string[][] };
}

export interface UseCaseSolution extends SolutionBase {
	kind: "use-case";
	/** Example questions this audience would track, shown under the hero. */
	prompts: string[];
	/** A line under the hero's lede. */
	note?: string;
	/** `intro` may carry Markdown links. */
	shift: { title: string; intro?: string; cards: Point[] };
	workflow: { title: string; intro?: string; cards: Point[] };
	agents: { title: string; intro?: string; first: Point; second: Point & { points: string[] } };
	/** Each title is a question the team asks, each text where the product answers it. */
	questions: { title: string; intro?: string; items: Point[] };
	/** Sections the page adds after its questions: a heading with a direct answer, and points or a table under it. `text` may carry Markdown links. */
	more?: ExtraSection[];
	faqs: FaqItem[];
}

export type Solution = TeamSolution | UseCaseSolution;

const LITE_TOOLS = toolNames(planTools(ENTRY_PLAN));
const STARTER_TOOLS = toolNames(planTools(STARTER_PLAN));
const GROWTH_ONLY_TOOLS = toolNames(planTools(TOP_PLAN).filter((tool) => tool.tier === "growth"));
const GOOGLE_AI_IDS = ["google-ai-overviews", "google-ai-mode"];
const GROWTH_TOOLS_BESIDE_GOOGLE = toolNames(planTools(TOP_PLAN).filter((tool) => !GOOGLE_AI_IDS.includes(tool.id)));
const GROWTH_TOOL_COUNT = planTools(TOP_PLAN).length;
const ADD_ON_TOOLS = toolNames(toolsOnSale().filter((tool) => tool.tier === "extra"));
const EXTRA_BRAND_USD = addOnsOnSale("brand")[0]?.monthlyUsd;
const EXTRA_BRAND_LINE = EXTRA_BRAND_USD ? `, and each extra brand is ${usd(EXTRA_BRAND_USD)} a month` : "";
const LITE = ENTRY_PLAN.name;
const LITE_PRICE = usd(ENTRY_PLAN.monthlyUsd);
const STARTER = STARTER_PLAN.name;
const GROWTH = TOP_PLAN.name;

export const USE_CASE_EXPLAINER = {
	title: "How AI search changes the work",
	paragraphs: [
		"People now ask a full question and read one answer. The answer names a few brands, and many readers never open a list of links.",
		"That moves the measure from position to presence: are you in the answer, what does it say, and where did it learn that. CiteRank.com asks the questions every day and keeps the answers, so a change is something you can see.",
	],
};

const feature = (slug: string, label: string): PageRef => ({ href: `/features/${slug}`, label });

const PAGE = {
	insights: feature("answer-engine-insights", "Visibility"),
	generator: feature("prompt-generator", "Prompt suggestions"),
	prompts: feature("prompt-monitoring-volumes", "Prompts"),
	fanout: feature("query-fan-out", "Query fan-outs"),
	mentions: feature("ai-brand-mentions-sentiment", "Mentions"),
	citations: feature("citations-monitoring", "Citations"),
	traffic: feature("ai-traffic-analytics", "AI Referral Traffic"),
	shopping: feature("ai-shopping-analytics", "Products"),
	actions: feature("ai-search-actions-kpis-action-center", "Action Center"),
	audit: feature("site-audit", "Site audit"),
	competitors: feature("competitor-tracking-benchmarking", "Competitors"),
	opportunities: feature("content-intelligence-optimization", "Content opportunities"),
	editor: feature("agentic-content-editor", "Content editor"),
	plan: feature("content-plan-workflows", "Content plan"),
	chat: feature("ai-agent-chat", "Chat"),
	agents: feature("agent-center", "Agents"),
	skills: feature("skills", "Skills"),
	mcp: { href: "/integration/mcp-server", label: "MCP server" },
	api: { href: "/docs/api", label: "API reference" },
	integrations: { href: "/integration", label: "Integrations" },
	platform: { href: "/platform", label: "Platform" },
	pricing: { href: "/pricing", label: "Pricing" },
} satisfies Record<string, PageRef>;

/* Every part of the product a team page can list, said once. A page picks eight. */
const TOOLS: Record<ToolKey, Point & { link: PageRef }> = {
	audit: {
		title: "Site audit",
		text: "Any page scored against 49 checks for AI search, with the fixes written out.",
		link: PAGE.audit,
	},
	fanout: {
		title: "Query fan-out",
		text: "The web searches ChatGPT runs behind a question, so a page can cover them.",
		link: PAGE.fanout,
	},
	suggestions: {
		title: "Question suggestions",
		text: "New questions to track, drawn from your search data and your market.",
		link: PAGE.generator,
	},
	traffic: {
		title: "AI traffic analytics",
		text: "Visits that came from AI tools, and the pages they landed on.",
		link: PAGE.traffic,
	},
	editor: {
		title: "Content editor",
		text: "An agent drafts the page, you accept each change, and a score says when it is ready.",
		link: PAGE.editor,
	},
	mentions: {
		title: "Mentions and sentiment",
		text: "The sentence each AI tool writes about you, and its tone.",
		link: PAGE.mentions,
	},
	agents: {
		title: "Agents",
		text: "Saved agents run on a schedule, draft the work and wait for your approval.",
		link: PAGE.agents,
	},
	mcp: {
		title: "MCP server",
		text: "Ask about your numbers from inside Claude, ChatGPT or another AI app.",
		link: PAGE.mcp,
	},
	plan: {
		title: "Content plan",
		text: "Pages to create, improve or protect, in one ranked list.",
		link: PAGE.plan,
	},
	citations: {
		title: "Citations",
		text: "Every site and page an answer quoted, for each question and AI tool.",
		link: PAGE.citations,
	},
	skills: {
		title: "Skills",
		text: "Thirty-one built-in skills to run from Chat, on a schedule or as an agent.",
		link: PAGE.skills,
	},
	publishing: {
		title: "CMS publishing",
		text: "Send an approved page to WordPress, Webflow, Wix or Framer.",
		link: PAGE.integrations,
	},
	competitors: {
		title: "Competitors",
		text: "Your visibility beside each competitor's, down to a single question.",
		link: PAGE.competitors,
	},
	chat: {
		title: "Chat",
		text: "Ask what changed and what to do next, in plain words.",
		link: PAGE.chat,
	},
	reports: {
		title: "Reports",
		text: "A weekly report, written by an agent from your tracked answers.",
		link: PAGE.agents,
	},
	languages: {
		title: "Languages",
		text: "Track questions in any language, and use the app in one of 13.",
		link: PAGE.platform,
	},
	api: {
		title: "API",
		text: "Read your brands, questions, answers and numbers from your own code.",
		link: PAGE.api,
	},
	webhooks: {
		title: "Webhooks",
		text: "Send a finished page to n8n, Make, Zapier or an address of your own.",
		link: { href: "/integration/webhooks", label: "Webhooks" },
	},
	roles: {
		title: "Roles and access",
		text: "Unlimited team members, each with a role and the brands they work on.",
		link: PAGE.platform,
	},
	whiteLabel: {
		title: "White-label reports",
		text: `On ${GROWTH}, your logo, colour and company name go on what you send.`,
		link: PAGE.pricing,
	},
	shopping: {
		title: "AI shopping",
		text: `On ${GROWTH}, which of your products AI shopping answers show, and how often.`,
		link: PAGE.shopping,
	},
	catalog: {
		title: "Product catalog",
		text: "Give your product feed's address, and the catalog is read every day.",
		link: { href: "/integration/product-feed", label: "Product feed" },
	},
	shopify: {
		title: "Shopify",
		text: "Orders from AI visits by a Shopify pixel, and your products by feed or file.",
		link: { href: "/integration/shopify", label: "Shopify" },
	},
	analytics: {
		title: "Google Analytics",
		text: "What visitors from AI tools do on your site, beside your other channels.",
		link: { href: "/integration/google-analytics-ga4", label: "Google Analytics" },
	},
	hubspot: {
		title: "HubSpot",
		text: `On ${GROWTH}, the contacts and deals that began with an AI answer.`,
		link: { href: "/integration/hubspot", label: "HubSpot" },
	},
	snippet: {
		title: "Tracking snippet",
		text: "One script tag counts visits from AI tools. Nothing else on your site changes.",
		link: { href: "/integration/tracking-snippet", label: "Tracking snippet" },
	},
	keys: {
		title: "Keys you control",
		text: "Create and remove keys in settings. Each has a limit on requests a minute.",
		link: { href: "/docs", label: "Documentation" },
	},
};

const tools = (...keys: ToolKey[]): Tool[] => keys.map((key) => ({ key, ...TOOLS[key] }));

/* The three questions every team page ends on. Each answer keeps to three sentences and 205 to 232 characters, as lib/faqs.ts sets out. */
const SHARED_FAQS: FaqItem[] = [
	{
		question: "Which AI tools does CiteRank.com track?",
		answer: `${LITE} tracks ${LITE_TOOLS} every 7 days, and ${STARTER} tracks ${STARTER_TOOLS} once a day. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}. ${ADD_ON_TOOLS} can be added on ${GROWTH} as paid add-ons.`,
	},
	{
		question: "How much does CiteRank.com cost?",
		answer: `${LITE} is ${LITE_PRICE} a month for ${ENTRY_PLAN.prompts} questions, asked every 7 days. ${STARTER} is ${usd(STARTER_PLAN.monthlyUsd)} for ${STARTER_PLAN.prompts} questions, asked daily, and ${GROWTH} is ${usd(TOP_PLAN.monthlyUsd)} for ${TOP_PLAN.brands} brands, ${TOP_PLAN.prompts} questions and ${GROWTH_TOOL_COUNT} AI tools. A year paid at once costs ${YEARLY_PERCENT_OFF}% less than monthly.`,
	},
	{
		question: "Can I try it for free?",
		answer:
			"Yes. Every new account gets one free check on ChatGPT, Gemini, Google AI Overviews and Google AI Mode, and no card is needed. After it, you pick a plan, paid from its first day by the month or the year, and you can cancel any time.",
	},
];

const faqs = (...own: FaqItem[]): FaqItem[] => [...own, ...SHARED_FAQS];

const teamSolutions: TeamSolution[] = [
	{
		kind: "team",
		slug: "seo-aeo-teams",
		name: "SEO and AEO teams",
		title: "AI search visibility for SEO and AEO teams",
		mark: "SEO and AEO teams",
		metaTitle: "AI Search Visibility for SEO and AEO Teams · CiteRank.com",
		metaDescription:
			"See where AI answers name your brand, which pages they quote and what to fix first, beside your Search Console numbers. Built for SEO and AEO teams.",
		lede: "See where AI answers name you, which pages they quote and what to fix first, next to the Search Console numbers you already report.",
		summary: "Track answers, citations and fan-out searches, and turn each change into a fix.",
		hero: {
			screen: "overview",
			notes: [
				{ title: "Cited pages", text: "The pages AI tools quote" },
				{ title: "Share of voice", text: "You beside each competitor" },
			],
		},
		outcomes: {
			title: "Be in more of the answers",
			lede: "Three screens an SEO team opens every morning. Each card leads to the page about it.",
			cards: [
				{
					title: "Raise your visibility",
					text: "One score from 0 to 100 shows how often and how early each AI tool names you, by topic and by question.",
					screen: "prompts",
					link: PAGE.prompts,
				},
				{
					title: "Earn mentions and citations",
					text: "Read the sentence written about you and every page an answer quoted, yours and other people's.",
					screen: "citations",
					link: PAGE.citations,
				},
				{
					title: "Lead the share of voice",
					text: "Compare your share of the answers with each competitor's, over any period you choose.",
					screen: "competitors",
					link: PAGE.competitors,
				},
			],
		},
		flow: {
			title: "From numbers to a short list of work",
			lede: "One routine in place of five tools: track, find what changed, do the work and count the visits.",
			steps: [
				{
					title: "Track the questions",
					text: "Questions are suggested from your Search Console data and your market, then asked once a day, or every 7 days on Lite.",
					screen: "suggestions",
					link: PAGE.generator,
				},
				{
					title: "Find what changed",
					text: "See a lost citation, the AI tool where you are weakest and the topics a competitor leads.",
					screen: "overview",
					link: PAGE.insights,
				},
				{
					title: "Do the work",
					text: "The Action Center ranks what to do. An agent drafts the page or the fix and waits for your approval.",
					screen: "actions",
					link: PAGE.actions,
				},
				{
					title: "Count the visits",
					text: "See the visitors AI tools send and the pages they land on, beside your Search Console clicks.",
					screen: "traffic",
					link: PAGE.traffic,
				},
			],
		},
		needs: {
			title: "Built for the way SEO teams work",
			lede: "The checks you know from SEO, made for AI answers.",
			tools: tools("audit", "fanout", "suggestions", "traffic", "editor", "mentions", "agents", "mcp"),
		},
		faq: {
			title: "What SEO teams ask us",
			items: faqs(
				{
					question: "How is AEO different from SEO?",
					answer:
						"SEO earns a place in a list of links. AEO, short for answer engine optimization, earns a mention and a citation inside the answer an AI tool writes. The work overlaps, but AEO is measured in questions, mentions and cited pages.",
				},
				{
					question: "Does it connect to Search Console and Google Analytics?",
					answer:
						"Yes. Both connect on Starter and Growth, and each brand picks its own property. Search Console puts your Google clicks beside what AI tools say. Google Analytics shows what visitors from AI tools do once they reach your site.",
				},
				{
					question: "How do the numbers turn into tasks?",
					answer:
						"After each daily run, the Action Center groups what changed into actions and ranks them. Each action shows the answers behind it and the steps to take. An agent can draft the page or the fix, and it waits for your approval.",
				},
				{
					question: "Can I see which pages AI cites, mine and my competitors'?",
					answer:
						"Yes. Citations lists every site and page the answers quoted, for each question and AI tool. You can see which of your own pages are cited. You can also see the questions where a competitor is cited and you are not.",
				},
				{
					question: "Can I run a technical audit for AI search?",
					answer: `Yes. Site audit fetches any page, runs 49 checks in five categories and scores it out of 100. It then writes out the fixes for each check that failed. ${STARTER} includes ${STARTER_PLAN.siteAuditsPerMonth} audits a month and ${GROWTH} includes ${TOP_PLAN.siteAuditsPerMonth}.`,
				},
			),
		},
		closing: {
			title: "See where your pages stand in AI answers",
			text: "Add your website and read your first answers the same day.",
		},
	},
	{
		kind: "team",
		slug: "content-teams",
		name: "Content teams",
		title: "Know what to write for AI answers",
		mark: "AI answers",
		metaTitle: "AI Visibility for Content Teams: Know What to Write · CiteRank.com",
		metaDescription:
			"See which questions your content wins in AI answers, which it loses and what to write next, with briefs, drafts and a quality score in one place.",
		lede: "See which questions your content already wins, which it loses, and what to write or update next, with a brief ready to start from.",
		summary: "Find the pages worth writing, then brief, draft, check and publish them.",
		hero: {
			screen: "content",
			notes: [
				{ title: "Pages worth writing", text: "Listed by priority" },
				{ title: "Briefs and drafts", text: "Waiting for your approval" },
			],
		},
		outcomes: {
			title: "Write what buyers ask AI",
			lede: "Three screens that tell a writer what to create and what to refresh.",
			cards: [
				{
					title: "Questions, not keywords",
					text: "Suggestions come from your own website and market, in the words people type into an AI tool.",
					screen: "suggestions",
					link: PAGE.generator,
				},
				{
					title: "See what gets quoted",
					text: "For every answer you get the pages it cited: yours, a competitor's or someone else's.",
					screen: "citations",
					link: PAGE.citations,
				},
				{
					title: "Update before you write",
					text: "A page that loses a citation shows up as a signal, so a refresh can come before a new article.",
					screen: "plan",
					link: PAGE.plan,
				},
			],
		},
		flow: {
			title: "From a gap to a published page",
			lede: "Four steps, all in the product, with your approval before anything goes out.",
			steps: [
				{
					title: "Find the topics",
					text: "Content opportunities list the questions where competitors are quoted and you are not.",
					screen: "content",
					link: PAGE.opportunities,
				},
				{
					title: "Plan",
					text: "The content plan ranks what to create, improve or protect, so the team agrees on what comes first.",
					screen: "plan",
					link: PAGE.plan,
				},
				{
					title: "Write",
					text: "An agent drafts from a brief, or you write by hand. The editor scores the page and lists what would raise the score.",
					screen: "editor",
					link: PAGE.editor,
				},
				{
					title: "Measure",
					text: "See whether the page is cited, and count the visits AI tools send to it.",
					screen: "traffic",
					link: PAGE.traffic,
				},
			],
		},
		needs: {
			title: "Built for the way content teams work",
			lede: "From the first idea to the published page, in one place.",
			tools: tools("editor", "plan", "fanout", "suggestions", "citations", "audit", "skills", "publishing"),
		},
		faq: {
			title: "What content teams ask us",
			items: faqs(
				{
					question: "How is writing for AI answers different from writing for Google?",
					answer:
						"An AI tool lifts a short, clear passage and names the page it came from. Pages that get quoted answer the question first and cover the searches behind it. Query fan-out lists the searches ChatGPT ran for each tracked question.",
				},
				{
					question: "How does it decide what we should write next?",
					answer:
						"Content opportunities group the questions where AI answers do not name you, so one page can answer each group. The content plan then ranks what to create, improve or protect. Each item shows the answers behind it.",
				},
				{
					question: "Can it draft content for us?",
					answer:
						"Yes, as drafts you approve. In the content editor an agent writes from your brand facts and the sources AI already cites. You accept each change, and a quality score tells you when the page is ready to publish.",
				},
				{
					question: "Can we publish straight to our CMS?",
					answer:
						"Yes. A page goes from the content editor to WordPress, Webflow, Wix or Framer once you approve it. You can also send it to your own tools by webhook. Each page keeps its history, so you can see what changed.",
				},
				{
					question: "How do we know if a page worked?",
					answer:
						"Every tracked question keeps its answers from each day, so you can compare before and after. You see whether the page is now cited and whether you are named more often. Visits from AI tools to that page are counted too.",
				},
			),
		},
		closing: {
			title: "Find the next page worth writing",
			text: "Add your website and get a list of questions your content should answer.",
		},
	},
	{
		kind: "team",
		slug: "pr-brand-teams",
		name: "PR and brand teams",
		title: "See how AI describes your brand",
		mark: "your brand",
		metaTitle: "AI Brand Monitoring for PR and Brand Teams · CiteRank.com",
		metaDescription:
			"Read the sentences AI tools write about your brand, their tone and the sources behind them, and turn a wrong description into a task.",
		lede: "Read the exact sentences AI tools write about you, their tone, and the sources they took them from.",
		summary: "Read every mention, check its tone and trace it to its source.",
		hero: {
			screen: "mentions",
			notes: [
				{ title: "Tone of each mention", text: "For every AI tool" },
				{ title: "Sources behind the answers", text: "Where a pitch would count" },
			],
		},
		outcomes: {
			title: "Know what is being said",
			lede: "Read what AI says about you before your buyers do.",
			cards: [
				{
					title: "Every mention, in full",
					text: "The sentence about you from each answer, with the question that produced it.",
					screen: "mentions",
					link: PAGE.mentions,
				},
				{
					title: "Where it came from",
					text: "The pages an answer cited show which articles and reviews shape the description.",
					screen: "citations",
					link: PAGE.citations,
				},
				{
					title: "Who is named beside you",
					text: "How often AI names you next to each competitor, and who it puts first.",
					screen: "competitors",
					link: PAGE.competitors,
				},
			],
		},
		flow: {
			title: "From a wrong description to a fix",
			lede: "What you find goes straight into the work list.",
			steps: [
				{
					title: "Listen",
					text: "Each mention is marked positive, neutral or negative, and you can correct a reading that is wrong.",
					screen: "mentions",
					link: PAGE.mentions,
				},
				{
					title: "Find the source",
					text: "Citations rank the sites AI quotes most in your topics, so outreach goes where it counts.",
					screen: "citations",
					link: PAGE.citations,
				},
				{
					title: "Act",
					text: "A mention that needs work becomes a task in the Action Center, with the answer attached.",
					screen: "actions",
					link: PAGE.actions,
				},
				{
					title: "Report",
					text: "A weekly report, written by an agent, tells the people who need to know what moved.",
					screen: "reports",
					link: PAGE.agents,
				},
			],
		},
		needs: {
			title: "Built for the way brand teams work",
			lede: "Mentions, sources and reports in one workspace.",
			tools: tools("mentions", "citations", "competitors", "agents", "reports", "chat", "languages", "mcp"),
		},
		faq: {
			title: "What PR and brand teams ask us",
			items: faqs(
				{
					question: "How do I see what AI says about my brand?",
					answer:
						"Add your website and the questions people ask about you. CiteRank.com asks each one every day on each AI tool in your plan and keeps the full answer. The Mentions tab shows the sentence about you and its tone.",
				},
				{
					question: "Can it show which publications shape the answers?",
					answer:
						"Yes. Citations lists the sites and pages AI tools quoted when they answered questions about your brand and market. The ones quoted most are the outlets worth a pitch. You can narrow the list by topic, question or date.",
				},
				{
					question: "What happens when AI says something wrong about us?",
					answer:
						"A drop in tone or a new negative mention arrives as a signal in the Action Center. You open the answer, read the source it came from and plan the fix. Brand facts keep the right details in every draft an agent writes.",
				},
				{
					question: "Can I follow how AI describes our competitors?",
					answer:
						"Yes. Add each competitor and compare how often it is named, in what tone and in which answers. Share of voice shows your part of all the mentions. Competitors are suggested from your market, and you can add your own.",
				},
				{
					question: "Can I share a report with leadership?",
					answer: `Yes. A ready-made agent writes a report each week from your tracked answers. A snapshot report stays fixed on the day you make it, for a monthly review. On ${GROWTH}, a report can carry your own logo, colour and company name.`,
				},
			),
		},
		closing: {
			title: "Read what AI says about you today",
			text: "Add your website and see the sentences, their tone and their sources.",
		},
	},
	{
		kind: "team",
		slug: "founders",
		name: "Founders",
		title: "Is AI recommending your company?",
		mark: "your company?",
		metaTitle: "AI Visibility for Founders: Is AI Recommending You? · CiteRank.com",
		metaDescription:
			"One screen shows how often AI tools name your company, who they name instead and whether it is improving, with a short daily list of what to do.",
		lede: "One screen answers it: how often AI tools name you, who they name instead, and whether that is getting better.",
		summary: "The few numbers that matter, and a short list of what to do about them.",
		hero: {
			screen: "overview",
			notes: [
				{ title: "Your score", text: "One number for each AI tool" },
				{ title: "What to do next", text: "Most important first" },
			],
		},
		outcomes: {
			title: "Three numbers worth a founder's time",
			lede: "Three screens that answer what a founder asks every Monday.",
			cards: [
				{
					title: "Visibility",
					text: "How often you are named, as one score for each AI tool.",
					screen: "overview",
					link: PAGE.insights,
				},
				{
					title: "Share of voice",
					text: "Your share of the answers against each competitor you track.",
					screen: "competitors",
					link: PAGE.competitors,
				},
				{
					title: "Visits from AI",
					text: "How many people arrive from an AI tool, once one line is added to your site.",
					screen: "traffic",
					link: PAGE.traffic,
				},
			],
		},
		flow: {
			title: "A plan without a meeting",
			lede: "The product says what changed and offers to do the first draft of the fix.",
			steps: [
				{
					title: "See where you stand",
					text: "One score, your share of voice and who is named instead of you.",
					screen: "overview",
					link: PAGE.insights,
				},
				{
					title: "Ask",
					text: "Chat answers a question like why a number fell, with the figures and answers behind it.",
					screen: "chat",
					link: PAGE.chat,
				},
				{
					title: "Act",
					text: "The Action Center ranks the work. Agents draft it and wait for your approval.",
					screen: "actions",
					link: PAGE.actions,
				},
				{
					title: "Review",
					text: "Each Monday a ready-made agent writes one page on what moved and where to win next.",
					screen: "reports",
					link: PAGE.agents,
				},
			],
		},
		needs: {
			title: "Built for a small team",
			lede: "Nothing to set up, and no engineers needed.",
			tools: tools("chat", "agents", "competitors", "traffic", "editor", "audit", "reports", "mcp"),
		},
		faq: {
			title: "What founders ask us",
			items: faqs(
				{
					question: "Why should a founder care about AI search?",
					answer:
						"More buyers ask an AI tool for a shortlist before they visit any website. The answer names a few companies, and the rest are not considered at that step. Tracking the answers shows whether you are one of the few.",
				},
				{
					question: "How much time does it take each week?",
					answer:
						"A few minutes on most weeks. The Action Center lists what changed and what to do, most important first. Agents write the new pages and the fixes for your site, and each draft waits for your approval before anything is published.",
				},
				{
					question: "Do I need a developer or an SEO team?",
					answer:
						"No. You add your website, and questions and competitors are suggested from it. Tracking starts the same day, with nothing to install. One line of code on your site is needed only if you want to count the visits AI tools send.",
				},
				{
					question: "Can I see which AI answers bring customers?",
					answer:
						"Yes. Add one line to your site, or connect Google Analytics. Visits from each AI tool are then counted with the pages they land on. With conversions switched on, you can follow a visit to a sign-up or an order.",
				},
				{
					question: "Which competitor does AI recommend instead of us?",
					answer:
						"Competitor tracking sets your visibility beside each competitor's, down to a single question. You can open the answers that name a competitor and leave you out. The pages those answers cite show why they were chosen.",
				},
			),
		},
		closing: {
			title: "See your company the way AI describes it",
			text: "Add your website and read your first answers the same day.",
		},
	},
	{
		kind: "team",
		slug: "growth-teams",
		name: "Growth teams",
		title: "Turn AI answers into visits and sign-ups",
		mark: "visits and sign-ups",
		metaTitle: "AI Visibility for Growth Teams: Visits and Sign-Ups from AI · CiteRank.com",
		metaDescription:
			"Measure the visitors AI tools send, the pages they land on and what they are worth, then work on the questions that bring them.",
		lede: "Measure the visitors AI tools send, the pages they land on and what they do next, then work on the questions that bring them.",
		summary: "Measure AI as a channel: visits, landing pages and conversions.",
		hero: {
			screen: "traffic",
			notes: [
				{ title: "Visits from AI", text: "Counted for each AI tool" },
				{ title: "Conversions", text: "From your site or Google Analytics" },
			],
		},
		outcomes: {
			title: "Measure the channel",
			lede: "Three screens that tie AI answers to your funnel.",
			cards: [
				{
					title: "Visits by AI tool",
					text: "One line on your site tells visits from ChatGPT, Gemini and other AI tools apart from direct traffic.",
					screen: "traffic",
					link: PAGE.traffic,
				},
				{
					title: "Demand for each question",
					text: "An estimate of how often a question is asked, so effort goes to the ones that matter.",
					screen: "prompts",
					link: PAGE.prompts,
				},
				{
					title: "Numbers you choose",
					text: "The Action Center tracks the few measures you picked and the work meant to move them.",
					screen: "actions",
					link: PAGE.actions,
				},
			],
		},
		flow: {
			title: "From measurement to growth",
			lede: "Pick a question, ship a change and measure what it did.",
			steps: [
				{
					title: "Pick",
					text: "Choose questions that many people ask and where you are named too rarely.",
					screen: "prompts",
					link: PAGE.prompts,
				},
				{
					title: "Ship",
					text: "An agent drafts the page or the fix, and you approve it.",
					screen: "agents",
					link: PAGE.agents,
				},
				{
					title: "Measure",
					text: "Compare visibility, citations and visits from AI before and after.",
					screen: "traffic",
					link: PAGE.traffic,
				},
				{
					title: "Repeat",
					text: "After each daily run, signals point at the next question worth the work.",
					screen: "actions",
					link: PAGE.actions,
				},
			],
		},
		needs: {
			title: "Built for the way growth teams work",
			lede: "Numbers, tests and reports without another spreadsheet.",
			tools: tools("traffic", "suggestions", "agents", "competitors", "analytics", "hubspot", "editor", "mcp"),
		},
		faq: {
			title: "What growth teams ask us",
			items: faqs(
				{
					question: "Can it measure sign-ups from AI search?",
					answer:
						"Yes. One line on your site counts visits from each AI tool and the pages they land on. Switch on conversions to follow a visit to a sign-up or an order. Or read the same figures from Google Analytics, once it is connected.",
				},
				{
					question: "Which AI tools send traffic we can measure?",
					answer:
						"The tracking snippet tells visits from ChatGPT, Gemini and other AI assistants apart from direct traffic. It is one line in your site's head. Each visit is listed with the assistant it came from and the page it landed on.",
				},
				{
					question: "How do we run an experiment?",
					answer:
						"Pick a question, change a page or publish a new one, and compare the answers before and after. Every answer is kept from every day, so the two periods sit side by side. Visits from AI to that page are counted as well.",
				},
				{
					question: "Can we get the data into our own dashboards?",
					answer:
						"Yes. Starter and Growth have an API and an MCP server, so your own tools and AI assistants can read the numbers. Tables export as CSV files. Webhooks send a brand's events to n8n, Make, Zapier or any tool that takes one.",
				},
				{
					question: "How do we find questions with growing demand?",
					answer:
						"The prompt generator suggests questions from your Search Console queries, your catalog and AI research on your brand. Each one says why it is worth tracking. Tracked questions carry an estimate of how often they are asked.",
				},
			),
		},
		closing: {
			title: "Measure what AI sends you",
			text: "Add your website, add one line to it, and see the visits from AI tools.",
		},
	},
	{
		kind: "team",
		slug: "product-development",
		name: "Product teams",
		title: "Hear what AI says about your product",
		mark: "your product",
		metaTitle: "AI Visibility for Product Teams · CiteRank.com",
		metaDescription:
			"See which features, prices and weaknesses AI tools attach to your product, and how you compare when a buyer asks for alternatives.",
		lede: "See which features, prices and weaknesses AI tools attach to your product, and how you compare when a buyer asks for alternatives.",
		summary: "Read how AI describes your product and how it compares you with others.",
		hero: {
			screen: "mentions",
			notes: [
				{ title: "What buyers ask", text: "Sorted into topics" },
				{ title: "You and a competitor", text: "Compared in one answer" },
			],
		},
		outcomes: {
			title: "What buyers hear before the demo",
			lede: "Three screens that bring buyers' questions into a roadmap review.",
			cards: [
				{
					title: "What AI gets right and wrong",
					text: "Read each description of your product and spot the ones that are out of date.",
					screen: "mentions",
					link: PAGE.mentions,
				},
				{
					title: "Head-to-head answers",
					text: "See who is recommended when a buyer asks about you and a competitor together.",
					screen: "competitors",
					link: PAGE.competitors,
				},
				{
					title: "Ask in plain words",
					text: "Ask Chat what AI says about one feature and get the answers that mention it.",
					screen: "chat",
					link: PAGE.chat,
				},
			],
		},
		flow: {
			title: "Feed it back into the product",
			lede: "The same answers serve the roadmap, the docs and the launch.",
			steps: [
				{
					title: "Listen",
					text: "Follow the questions buyers bring to AI about products like yours.",
					screen: "prompts",
					link: PAGE.prompts,
				},
				{
					title: "Dig in",
					text: "Query fan-out lists the searches ChatGPT ran behind a tracked question.",
					screen: "fanout",
					link: PAGE.fanout,
				},
				{
					title: "Compare",
					text: "Set your visibility, mentions and citations beside each competitor's.",
					screen: "competitors",
					link: PAGE.competitors,
				},
				{
					title: "Share",
					text: "Chat sums up what it found, and a weekly report keeps the whole team informed.",
					screen: "reports",
					link: PAGE.chat,
				},
			],
		},
		needs: {
			title: "Built for the way product teams work",
			lede: "Evidence you can bring to the next planning meeting.",
			tools: tools("fanout", "competitors", "mentions", "chat", "reports", "languages", "mcp", "api"),
		},
		faq: {
			title: "What product teams ask us",
			items: faqs(
				{
					question: "How can AI answers help product planning?",
					answer:
						"AI answers sum up what buyers ask, which products get recommended and why. Tracking them every day shows the needs that come up again and again. It also shows the features AI credits to a competitor and not to you.",
				},
				{
					question: "Can we see which features AI mentions for competitors?",
					answer:
						"Yes. Every answer is kept in full for each question, and competitor tracking shows where each rival is named. Ask Chat which features AI gives a competitor and not you. It answers from the answers on record.",
				},
				{
					question: "Did AI notice our last release?",
					answer:
						"Add questions about the new feature and watch mentions and citations in the weeks after launch. A change shows up as a signal in the Action Center. Brand facts keep the new details right in every draft an agent writes.",
				},
				{
					question: "Can we check how AI describes our pricing?",
					answer:
						"Yes. Track questions about your price and read the full answers on each AI tool. A wrong or old figure becomes a task with the answer attached. The source behind the answer shows which page needs the correction.",
				},
				{
					question: "Can engineers pull this data into our tools?",
					answer:
						"Yes. Starter and Growth include an API and an MCP server. Claude, ChatGPT and other AI apps connect by signing in and read your brands, questions and answers. You can also create an API key in settings for your own code.",
				},
			),
		},
		closing: {
			title: "See your product the way AI describes it",
			text: "Add your website and read what AI tells buyers about it.",
		},
	},
	{
		kind: "team",
		slug: "business-development",
		name: "Business development",
		title: "Know where you stand before the first call",
		mark: "before the first call",
		metaTitle: "AI Visibility for Business Development Teams · CiteRank.com",
		metaDescription:
			"Buyers ask AI for a shortlist before they talk to sales. See whether you are on it, market by market, and who is named beside you.",
		lede: "Buyers ask AI for a shortlist before they talk to sales. See whether you are on it, market by market, and who is named beside you.",
		summary: "See which shortlists you are on, in each market you sell to.",
		hero: {
			screen: "competitors",
			notes: [
				{ title: "Each market", text: "By country, state or city" },
				{ title: "Who is named", text: "In the answers that leave you out" },
			],
		},
		outcomes: {
			title: "Be on the shortlist",
			lede: "Three screens that turn AI answers into market research.",
			cards: [
				{
					title: "Shortlist questions",
					text: "Follow the 'best for' and 'top' questions your buyers ask.",
					screen: "suggestions",
					link: PAGE.generator,
				},
				{
					title: "Market by market",
					text: "Follow the same question in several countries, US states or cities.",
					screen: "prompts",
					link: PAGE.prompts,
				},
				{
					title: "Who is named instead",
					text: "See which companies AI recommends in the answers that leave you out.",
					screen: "competitors",
					link: PAGE.competitors,
				},
			],
		},
		flow: {
			title: "Turn it into pipeline",
			lede: "The numbers meet the tools your commercial team already uses.",
			steps: [
				{
					title: "Pick a market",
					text: "Follow a question by country, US state or city, each with its own numbers.",
					screen: "prompts",
					link: PAGE.prompts,
				},
				{
					title: "Map the field",
					text: "See which companies AI names in each place, and who leads each topic.",
					screen: "competitors",
					link: PAGE.competitors,
				},
				{
					title: "Find the sources",
					text: "The directories and review sites AI quotes show where a listing would count.",
					screen: "citations",
					link: PAGE.citations,
				},
				{
					title: "Brief the team",
					text: "Ask Chat which market is weakest and get the numbers.",
					screen: "chat",
					link: PAGE.chat,
				},
			],
		},
		needs: {
			title: "Built for the way commercial teams work",
			lede: "Market research that refreshes itself every day.",
			tools: tools("competitors", "citations", "languages", "chat", "reports", "mentions", "mcp", "api"),
		},
		faq: {
			title: "What business development teams ask us",
			items: faqs(
				{
					question: "How can AI answers help us choose a new market?",
					answer:
						"Follow the same buyer questions in each place you are considering. The answers show which companies AI recommends there and how often you are named. A place where nobody is named often is one you can win early.",
				},
				{
					question: "Can we track different countries and languages?",
					answer: `Yes. A question can be followed in several countries, US states or cities, each with its own numbers. ${GROWTH} covers more than one country. Questions can be tracked in any language, and the app itself comes in 13.`,
				},
				{
					question: "Which directories and partners does AI trust?",
					answer:
						"Citations lists the sites AI tools quote for your market, with how often each one comes up. Directories, review sites and partner pages on that list are worth a listing. Competitor gaps show where a rival is cited and you are not.",
				},
				{
					question: "Can we see when a competitor gains ground?",
					answer:
						"Yes. A competitor gaining ground arrives as a signal in the Action Center, with the answers attached. Competitor tracking shows the change by question and by AI tool. You can compare any two periods you choose.",
				},
				{
					question: "Can we share findings with partners or leadership?",
					answer: `Yes. Tables export as CSV files, and Chat can sum up a market in plain words. A snapshot report stays fixed on the day you make it, so everyone reads the same numbers. On ${GROWTH}, it can go out under your own logo and colour.`,
				},
			),
		},
		closing: {
			title: "Find out which shortlists you are on",
			text: "Add your website and see who AI recommends in your market.",
		},
	},
	{
		kind: "team",
		slug: "ecommerce-teams",
		name: "E-commerce teams",
		title: "Get your products into AI shopping answers",
		mark: "AI shopping answers",
		metaTitle: "AI Visibility for E-Commerce Teams: Products in AI Answers · CiteRank.com",
		metaDescription:
			"See which products AI tools recommend and which shops they show, then fix the product pages behind the answers.",
		lede: "See which products AI tools recommend and which shops they show, then fix the pages behind the answers.",
		summary: "See which products AI recommends and fix the pages behind them.",
		hero: {
			screen: "shopping",
			notes: [
				{ title: "Your products", text: "In AI shopping answers" },
				{ title: "Page checks", text: "49 checks on any product page" },
			],
		},
		outcomes: {
			title: "See your products in the answers",
			lede: "Three screens that show where your products stand in AI shopping answers.",
			cards: [
				{
					title: "Product visibility",
					text: `On ${GROWTH}, see which of your products appear in ChatGPT's shopping answers and how often.`,
					screen: "shopping",
					link: PAGE.shopping,
				},
				{
					title: "Competing shops",
					text: "See which shops and brands are shown beside you for the same question.",
					screen: "competitors",
					link: PAGE.competitors,
				},
				{
					title: "Product pages",
					text: "Score a product page against 49 checks for AI search and get the fixes.",
					screen: "audit",
					link: PAGE.audit,
				},
			],
		},
		flow: {
			title: "From the answer to the product page",
			lede: "Each finding points at a page you can change.",
			steps: [
				{
					title: "Track",
					text: "Follow the questions shoppers ask in each of your categories.",
					screen: "suggestions",
					link: PAGE.generator,
				},
				{
					title: "Compare",
					text: `On ${GROWTH}, see which products share the shelf with yours, and why some of yours are missing.`,
					screen: "shopping",
					link: PAGE.shopping,
				},
				{
					title: "Fix",
					text: "An agent drafts product copy that answers the shopper's question first, for you to approve.",
					screen: "editor",
					link: PAGE.editor,
				},
				{
					title: "Measure",
					text: "Count the visits from AI tools and what they are worth.",
					screen: "traffic",
					link: PAGE.traffic,
				},
			],
		},
		needs: {
			title: "Built for the way shop teams work",
			lede: "It works with your shop, your catalog and your analytics.",
			tools: tools("shopping", "catalog", "shopify", "editor", "traffic", "competitors", "audit", "agents"),
		},
		faq: {
			title: "What e-commerce teams ask us",
			items: faqs(
				{
					question: "How do AI tools choose which products to show?",
					answer:
						"They read product data, reviews, shop pages and the articles they trust. Clear titles, full details and correct prices make a product easier to pick. Site audit checks a product page against 49 points for AI search.",
				},
				{
					question: "Can I see which of my products AI recommends?",
					answer: `Yes. On ${GROWTH}, the Products screen shows which of your products ChatGPT's shopping answers put on the shelf, and how often. It shows why some of them are missing. It also shows which shops and brands appear beside you.`,
				},
				{
					question: "Does it work with Shopify?",
					answer:
						"Yes. Orders from AI visits come from a Shopify pixel, and your products from a feed or a file. A direct store connection is not available yet. WooCommerce and BigCommerce stores connect with a read-only key.",
				},
				{
					question: "Can it rewrite product descriptions?",
					answer:
						"Yes, as drafts you approve. A ready-made agent finds the 'best X for Y' questions shoppers ask and drafts product copy that answers them first. Brand facts keep names, sizes and prices the same in every draft.",
				},
				{
					question: "Can I track the US and Europe separately?",
					answer: `Yes. A question can be followed in several countries, US states or cities, each with its own numbers. ${GROWTH} covers more than one country. One view compares the places side by side and marks the weakest market.`,
				},
			),
		},
		closing: {
			title: "See which products AI recommends",
			text: "Add your shop's website and read the answers shoppers get.",
		},
	},
	{
		kind: "team",
		slug: "developers",
		name: "Developers",
		title: "AI visibility data in your own tools",
		mark: "your own tools",
		metaTitle: "AI Visibility API, MCP Server and Webhooks for Developers · CiteRank.com",
		metaDescription:
			"Read every number through an API, connect Claude or ChatGPT with the MCP server, and send finished drafts to your own systems.",
		lede: "Read every number through an API, connect Claude or ChatGPT with the MCP server, and send finished drafts to your own systems.",
		summary: "An API and an MCP server on Starter and Growth, and webhooks for finished drafts.",
		hero: {
			screen: "mcp",
			notes: [
				{ title: "API and MCP server", text: `On ${STARTER} and ${GROWTH}` },
				{ title: "Webhooks", text: "For finished drafts" },
			],
		},
		outcomes: {
			title: "Three ways in",
			lede: "Three ways a technical team puts the data to work.",
			cards: [
				{
					title: "MCP server",
					text: "Connect an AI assistant once and ask about your visibility where you already work.",
					screen: "mcp",
					link: PAGE.mcp,
				},
				{
					title: "API",
					text: "Create a key and read your brands, questions, answers and numbers.",
					screen: "settings",
					link: PAGE.api,
				},
				{
					title: "Skills and agents",
					text: "Run a built-in skill from Chat, or save it as an agent that runs on a schedule.",
					screen: "skills",
					link: PAGE.skills,
				},
			],
		},
		flow: {
			title: "It fits the stack you have",
			lede: "Nothing to host, and one script tag at most on your site.",
			steps: [
				{
					title: "Connect",
					text: "Claude, ChatGPT and other MCP apps connect by signing in, with no key to paste.",
					screen: "mcp",
					link: PAGE.mcp,
				},
				{
					title: "Read",
					text: "Create a key in settings and read every number from your own code.",
					screen: "settings",
					link: PAGE.api,
				},
				{
					title: "Automate",
					text: "Saved agents run on the days you set and wait for approval before anything is published.",
					screen: "agents",
					link: PAGE.agents,
				},
				{
					title: "Ship",
					text: "Audit a page, then send the finished draft to n8n or any webhook.",
					screen: "audit",
					link: PAGE.audit,
				},
			],
		},
		needs: {
			title: "Built for the way developers work",
			lede: "An API, an MCP server and webhooks on Starter and Growth.",
			tools: tools("api", "mcp", "snippet", "agents", "skills", "audit", "webhooks", "keys"),
		},
		faq: {
			title: "What developers ask us",
			items: faqs(
				{
					question: "Does CiteRank.com have an API?",
					answer:
						"Yes. Starter and Growth include an API: create a key in settings and read your brands, questions, answers and numbers. Each key has a limit on requests a minute. The API reference in the docs lists every call you can make.",
				},
				{
					question: "How does the MCP server work?",
					answer:
						"Connect Claude, ChatGPT or another MCP app once, by signing in, with no key to paste. The assistant can then read your brands, questions and site audits and answer in plain words. Starter and Growth include the MCP server.",
				},
				{
					question: "Is there anything to host?",
					answer:
						"No. CiteRank.com is a hosted product, so there is nothing to install or keep running. At most you add one script tag to your site, to count visits from AI tools. Everything else works from your browser or your own code.",
				},
				{
					question: "Can we use webhooks?",
					answer:
						"Yes. Each brand can send its events to a workflow tool by webhook: new content opportunities, daily updates, tasks and finished pages. It works with n8n, Make, Zapier or any tool that takes one. Starter and Growth include webhooks.",
				},
				{
					question: "Which integrations are available?",
					answer: `Search Console, Google Analytics, WordPress, Webflow, Wix, Framer, Slack and webhooks connect on ${STARTER} and ${GROWTH}. Shops connect through WooCommerce, BigCommerce or a product feed. HubSpot is part of the ${GROWTH} plan.`,
				},
			),
		},
		closing: {
			title: "Connect your first tool",
			text: "Add your website, create a key and read your first answers.",
		},
	},
	{
		kind: "team",
		slug: "agencies",
		name: "Agencies",
		title: "AI visibility for every client",
		mark: "every client",
		metaTitle: "AI Visibility Software for Agencies · CiteRank.com",
		metaDescription:
			"Run each client as its own brand, report what changed under your own logo, and let agents draft the work your team approves.",
		lede: "Run each client as its own brand, show what changed under your logo, and let agents draft the work your team approves.",
		summary: "A brand for each client, reports under your logo, and drafts your team approves.",
		hero: {
			screen: "reports",
			notes: [
				{ title: "Reports under your name", text: `With your logo, on ${GROWTH}` },
				{ title: "Unlimited team members", text: `On ${STARTER} and ${GROWTH}` },
			],
		},
		outcomes: {
			title: "What an agency needs",
			lede: "Three screens that turn AI search into a service you can sell.",
			cards: [
				{
					title: "Reports under your name",
					text: `On ${GROWTH}, your logo, colour and company name go on what you send, with a logo for each client.`,
					screen: "reports",
					link: PAGE.agents,
				},
				{
					title: "A comparison for every pitch",
					text: "Each client's rivals, suggested from its market and tracked beside it.",
					screen: "competitors",
					link: PAGE.competitors,
				},
				{
					title: "Work you can hand over",
					text: "A ranked list of what to do for each client, with the answers behind every item.",
					screen: "actions",
					link: PAGE.actions,
				},
			],
		},
		flow: {
			title: "Show each client the whole picture",
			lede: "The same screens for every client, so every review follows one format.",
			steps: [
				{
					title: "Pitch",
					text: "Add a prospect's website as a brand, then compare them with their rivals.",
					screen: "competitors",
					link: PAGE.competitors,
				},
				{
					title: "Deliver",
					text: "A content plan, drafts and site fixes for each client.",
					screen: "plan",
					link: PAGE.plan,
				},
				{
					title: "Automate",
					text: "A ready-made agent writes one report for each brand on the 1st of the month.",
					screen: "agents",
					link: PAGE.agents,
				},
				{
					title: "Prove",
					text: "Show visibility, citations and visits from AI before and after the work.",
					screen: "traffic",
					link: PAGE.traffic,
				},
			],
		},
		needs: {
			title: "Built for agencies",
			lede: `${GROWTH} holds ${TOP_PLAN.brands} brands${EXTRA_BRAND_LINE}.`,
			tools: tools("whiteLabel", "roles", "reports", "agents", "editor", "audit", "api", "mcp"),
		},
		faq: {
			title: "What agencies ask us",
			items: faqs(
				{
					question: "Can we manage several clients in one account?",
					answer: `Yes. Each client is its own brand, with separate questions, competitors and reports. ${GROWTH} includes ${TOP_PLAN.brands} brands${EXTRA_BRAND_LINE}. You switch between clients inside one workspace, with one sign-in.`,
				},
				{
					question: "Are the reports white-label?",
					answer: `Yes. On ${GROWTH}, your logo, colour and company name go on the reports you send, with a logo for each client. A snapshot report stays fixed on the day you make it. That suits a monthly review, since the numbers no longer move.`,
				},
				{
					question: "Can clients log in themselves?",
					answer:
						"Yes. Starter and Growth have unlimited team members, so a client can have a seat of their own at no extra cost. Each person gets a role that sets what they can change. You also choose which brands each person can open.",
				},
				{
					question: "How can we use it to win new clients?",
					answer:
						"Add a prospect's website as a brand. Its first run shows how often ChatGPT, Gemini and Google's AI name the company, and where. A competitor comparison then shows who is named in their place.",
				},
				{
					question: "How many team members can we add?",
					answer:
						"As many as your agency needs. Starter and Growth have unlimited team members at no extra cost, and each one gets a role. Agents take on the routine work, such as writing a report for each client at the start of the month.",
				},
			),
		},
		closing: {
			title: "Add your first client",
			text: "Add a client's website and read its first answers the same day.",
		},
	},
];

const useCaseSolutions: UseCaseSolution[] = [
	{
		kind: "use-case",
		slug: "ai-brand-monitoring",
		name: "AI brand monitoring",
		title: "AI brand monitoring: know what AI says about you",
		metaTitle: "AI Brand Monitoring: Track What AI Says About Your Brand · CiteRank.com",
		metaDescription:
			"Track every mention of your brand in ChatGPT, Gemini and Google's AI: what is said, in what tone and from which sources, checked daily or weekly.",
		lede: "Track every mention of your brand in AI answers: what is said, in what tone and from which source, checked daily or weekly.",
		note: "Buyers now ask AI tools about vendors before they visit a site. Gartner's survey of B2B buyers, run from [August through September 2025](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights), shows that 45% turned to GenAI chiefly for vendor and product details.",
		summary: "Every mention of your brand in AI answers, with its tone and its source.",
		prompts: [
			"Is Quaildesk any good?",
			"What are the best help desk tools for a small team?",
			"Quaildesk or a shared inbox: which is better?",
		],
		shift: {
			title: "AI now describes your brand for you",
			intro: "AI tools now write one description of your brand for buyers. Monitoring shows you what it says.",
			cards: [
				{ title: "One answer, not ten links", text: "A buyer asks one question and reads one description of you." },
				{
					title: "The wording is not yours",
					text: "AI writes that description from whatever it has read about you.",
				},
				{
					title: "It changes without notice",
					text: "The same question can get a different answer next week, and nobody tells you.",
				},
			],
		},
		workflow: {
			title: "What monitoring takes",
			intro:
				"Monitoring means asking AI the questions buyers ask, every day, and keeping each answer with its tone and sources.",
			cards: [
				{
					title: "Daily mentions",
					text: "Each tracked question is asked once a day on every AI tool in your plan, or every 7 days on Lite.",
				},
				{
					title: "Tone",
					text: "Each mention is marked positive, neutral or negative, and you can correct a wrong reading.",
				},
				{ title: "Sources", text: "The pages behind an answer show where a description came from." },
			],
		},
		agents: {
			title: "Let the routine run itself",
			intro: "Agents and signals handle the daily check, so you only act on what moved.",
			first: {
				title: "Visibility Watch",
				text: "A ready-made agent checks your numbers on a schedule and reports what moved.",
			},
			second: {
				title: "Action Center",
				text: "After each daily run, changes become signals you can act on or dismiss.",
				points: ["A drop in visibility", "A lost citation", "A competitor gaining ground"],
			},
		},
		questions: {
			title: "Questions brand monitoring answers",
			intro: "Each question below matches one view in CiteRank.com.",
			items: [
				{ title: "Is AI naming us?", text: "Visibility shows how often, for each AI tool and each question." },
				{ title: "What does it say?", text: "Mentions quote the sentence, word for word." },
				{ title: "Is the tone right?", text: "Every mention carries its tone, and you can see it over time." },
				{ title: "Who else is named?", text: "Competitors lists them with their share of the answers." },
				{ title: "Where did it learn that?", text: "Citations list the pages each answer quoted." },
				{ title: "Did it change this week?", text: "Pick two periods and compare them." },
			],
		},
		faqs: [
			{
				question: "What is AI brand monitoring?",
				answer:
					"It is a daily check of what AI tools say when people ask about your brand or your market. CiteRank.com asks the questions and keeps every answer it gets. You see each mention, its tone and the pages it came from.",
			},
			{
				question: "How often are the answers checked?",
				answer: `Every tracked question is asked once a day on each AI tool in your plan, or every 7 days on ${LITE}. You can also start a run yourself, ${STARTER_PLAN.onDemandRunsPerDay} times a day on ${STARTER_PLAN.name} and ${TOP_PLAN.onDemandRunsPerDay} on ${TOP_PLAN.name}. Each run is kept with its answers, so any two days can be compared.`,
			},
			{
				question: "Which AI tools does it cover?",
				answer: `The ${LITE} plan covers ${LITE_TOOLS}, and ${STARTER} covers ${STARTER_TOOLS}. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}. Every tool is asked the same questions once a day, or every 7 days on ${LITE}, so their answers can be compared side by side.`,
			},
			{
				question: "Can I change what AI says about my brand?",
				answer:
					"Not directly, but you can change the pages it reads. The citations show which pages each answer was built from. Fixing those pages, or publishing a clearer one, is what changes the wording over the following weeks.",
			},
			{
				question: "How much does AI brand monitoring cost?",
				answer: `CiteRank.com plans begin at ${LITE_PRICE} a month, and every new account gets a free first check. No card is needed to start.`,
			},
		],
		more: [
			{
				title: "What to look for in a platform for managing AI answer reputation in 2027",
				text: `A good platform shows what AI tools such as Gemini say about your brand, and where each answer came from, so you can correct what is wrong. CiteRank.com asks the questions buyers ask on ${LITE_TOOLS} every 7 days on ${LITE}, on ${STARTER_TOOLS} once a day on ${STARTER}, and on ${GROWTH_ONLY_TOOLS} as well with ${GROWTH}. It keeps every answer with its tone and the pages it quoted. AI answers can't be edited directly, so inaccurate ones are fixed by correcting or clarifying the pages they were built from.`,
				points: [
					{ title: "Coverage", text: "The AI tools your buyers actually use, all asked the same questions." },
					{ title: "Daily checks with history", text: "Answers kept for every run, so you can compare any two days." },
					{
						title: "Exact wording and tone",
						text: "The sentence quoted word for word, marked positive, neutral or negative.",
					},
					{ title: "Sources", text: "The pages behind each answer, so you know what to fix." },
					{ title: "Signals you can act on", text: "A drop in visibility or a lost citation flagged after each run." },
				],
			},
		],
		closing: {
			title: "Read what AI says about your brand",
			text: "Add your website and see every mention, its tone and its source.",
			steps: [
				"Add your website.",
				"Pick the questions buyers ask about you.",
				"Review mentions, tone and sources each day.",
			],
		},
	},
	{
		kind: "use-case",
		slug: "ai-competitor-analysis",
		name: "AI competitor analysis",
		title: "AI competitor analysis: see who AI recommends instead of you",
		metaTitle: "AI Competitor Analysis: Who AI Recommends in Your Market · CiteRank.com",
		metaDescription:
			"See which competitors AI tools name in your market, how often, in which answers and from which sources, and where they beat you.",
		lede: "See which competitors AI tools name in your market in 2027, how often, in which answers, and which sources put them there.",
		summary: "Who AI recommends in your market, how often, and why.",
		prompts: [
			"What are the best alternatives to Asana?",
			"Which project tool is better for agencies?",
			"Who are the main competitors of Notion?",
		],
		shift: {
			title: "The comparison happens before you hear about it",
			intro: "AI answers name only a few brands, so the first job is seeing which ones and why.",
			cards: [
				{
					title: "AI builds the shortlist",
					text: "A buyer asks for the best options and gets three or four names.",
				},
				{
					title: "Rivals you did not expect",
					text: "The answers can name companies you never counted as competitors.",
				},
				{
					title: "Sources explain the order",
					text: "The pages an answer cites show why one name came before another.",
				},
			],
		},
		workflow: {
			title: "What the analysis takes",
			cards: [
				{
					title: "Competitors, suggested and tracked",
					text: "The product suggests rivals from your market, and you add or merge the rest.",
				},
				{
					title: "Share of voice",
					text: "Your share of the answers beside each competitor's, by AI tool and by topic.",
				},
				{
					title: "Competitor gaps",
					text: "The pages that cite a rival and not you, listed in one place.",
				},
			],
		},
		agents: {
			title: "Turn the gaps into work",
			first: {
				title: "Competitor Watch",
				text: "A ready-made agent finds where a competitor took your place in the answers and drafts the changes.",
			},
			second: {
				title: "Action Center",
				text: "A competitor gaining ground becomes a signal with the answers attached.",
				points: ["Which rival gained", "In which answers", "What to publish or fix"],
			},
		},
		questions: {
			title: "Questions the analysis answers",
			items: [
				{ title: "Who does AI recommend most?", text: "Share of voice ranks every tracked competitor." },
				{ title: "Where do they beat us?", text: "Compare by topic, by question and by AI tool." },
				{ title: "Why them?", text: "Citations show the pages that named them." },
				{
					title: "Which sources favour them?",
					text: "Competitor gaps list the sites that cite a rival and not you.",
				},
				{ title: "Are we catching up?", text: "Pick two periods and compare the shares." },
				{
					title: "Who should we track?",
					text: "Suggestions come from your market, and you can add any name yourself.",
				},
			],
		},
		faqs: [
			{
				question: "What is AI competitor analysis?",
				answer:
					"It shows which companies AI tools recommend when buyers ask about your market. CiteRank.com counts every name in every answer. You see each competitor's share next to yours, by AI tool, by topic and by question.",
			},
			{
				question: "How are competitors chosen?",
				answer:
					"The product suggests them from your own website and market when you set up a brand. You can add, remove or merge names at any time. Every competitor you track is then counted in each new answer, on every AI tool.",
			},
			{
				question: "Can I see why a competitor is recommended?",
				answer:
					"Yes, each answer lists the pages it cited, so you can read what those pages say. Competitor gaps then list the sites that cite a rival and never mention you. That list is usually where the outreach and writing start.",
			},
			{
				question: "Does it work for every AI tool?",
				answer: `It works for each tool in your plan. ${LITE} covers ${LITE_TOOLS}, ${STARTER} covers ${STARTER_TOOLS}, and ${TOP_PLAN.name} adds ${GROWTH_ONLY_TOOLS}. Shares are shown for each tool and for all of them together, over any period.`,
			},
			{
				question: "Which AI share of voice tools can I compare in 2027?",
				answer: "Compare tool coverage, question frequency and kept answers. CiteRank.com asks daily.",
			},
			{
				question: "How is AI share of voice different from SEO share of voice?",
				answer: "SEO counts Google rankings; AI counts how often answers name you.",
			},
		],
		more: [
			{
				title: "Which AI share of voice tools should you compare in 2027?",
				text: "Check which AI tools are covered, how often questions run, and whether [share of voice](https://www.shadow.inc/resources/how-to-measure-ai-share-of-voice) comes with sources. CiteRank.com asks daily.",
			},
			{
				title: "AI share of voice vs traditional SEO share of voice",
				text: "Traditional share of voice follows Google rankings. [AI share of voice](https://previsible.com/seo-strategy/share-of-model-vs-share-of-voice/) counts how often answers name you.",
			},
			{
				title: "Best software to monitor competitor citations in LLMs",
				text: "CiteRank.com shows which competitors AI tools name and cite instead of you, with share of voice by AI tool and topic and competitor gaps. Unlike manual prompting, it asks each question daily and keeps every answer with its sources. Compare any tool on AI tools covered, how often questions run, and sources shown.",
			},
		],
		closing: {
			title: "See who AI recommends in your market",
			text: "Add your website and get your competitors' share of the answers.",
			steps: [
				"Add your website and confirm the suggested rivals.",
				"Track the questions buyers ask each AI tool.",
				"Read share of voice and gaps, then fix them.",
			],
		},
	},
	{
		kind: "use-case",
		slug: "ai-for-agencies",
		name: "AI for agencies",
		title: "AI visibility tools for agencies",
		metaTitle: "AI Visibility Tools for Agencies: Tracking, Reports and Content · CiteRank.com",
		metaDescription:
			"Offer AI visibility as a service: track each client, report under your own logo, and let agents prepare the work your team signs off.",
		lede: "Offer AI visibility as a service: track each client, report under your own logo, and let agents prepare the work your team signs off.",
		summary: "Track each client, report under your logo and deliver the work.",
		prompts: [
			"Who is the best family dentist in Leeds?",
			"What are the best accounting firms for startups?",
			"Which meal kit delivery is the best value?",
		],
		shift: {
			title: "Clients have started asking about AI",
			cards: [
				{
					title: "A new question in every review",
					text: "Clients want to know whether AI recommends them.",
				},
				{
					title: "SEO reports do not answer it",
					text: "Rankings and clicks say nothing about who an AI answer names.",
				},
				{
					title: "The work is familiar",
					text: "Pages, sources and technical fixes, measured in a new place.",
				},
			],
		},
		workflow: {
			title: "What an agency workflow takes",
			cards: [
				{
					title: "One workspace for all clients",
					text: `Each client is a brand with its own questions, competitors and reports. ${TOP_PLAN.name} holds ${TOP_PLAN.brands}.`,
				},
				{
					title: "Reports under your logo",
					text: `On ${TOP_PLAN.name}, snapshots carry your logo, colour and company name.`,
				},
				{ title: "Access by client", text: "Give each teammate the brands they work on." },
			],
		},
		agents: {
			title: "Let agents prepare the client work",
			first: {
				title: "Agency Client Reporter",
				text: "A ready-made agent writes one report for each brand on the 1st of the month: last month against the month before.",
			},
			second: {
				title: "Action Center",
				text: "Each client gets its own list of what changed and what to do.",
				points: ["Fixes from the site audit", "Pages worth writing", "Sources worth earning"],
			},
		},
		questions: {
			title: "Questions agencies answer",
			items: [
				{ title: "Which clients gained or lost?", text: "Each brand shows its change against the period before." },
				{ title: "What do we send the client?", text: "A snapshot report fixes the month's numbers." },
				{ title: "What do we do next?", text: "The Action Center lists it for each brand." },
				{ title: "Who on the team sees what?", text: "Roles and brand access decide it." },
				{ title: "Can it carry our brand?", text: `Yes, on ${TOP_PLAN.name}: logo, colour and company name.` },
				{
					title: "What does one more client cost?",
					text: EXTRA_BRAND_USD
						? `${usd(EXTRA_BRAND_USD)} a month for an extra brand on ${TOP_PLAN.name}.`
						: `Extra brands are an add-on on ${TOP_PLAN.name}.`,
				},
			],
		},
		faqs: [
			{
				question: "Can an agency use CiteRank.com for several clients?",
				answer: `Yes, each client is its own brand, with separate questions, competitors, reports and access. ${TOP_PLAN.name} includes ${TOP_PLAN.brands} brands for ${usd(TOP_PLAN.monthlyUsd)} a month. More brands can be added to the same workspace as you need them, one at a time.`,
			},
			{
				question: "Are the reports white-label?",
				answer: `Yes, on ${TOP_PLAN.name}. You set your logo, main colour, company name and a footer line once, in settings. Each brand can also carry its own logo on the cover, so a client's report looks like yours and theirs, not like ours.`,
			},
			{
				question: "Is there a partner programme for agencies?",
				answer:
					"No, there is no partner programme, directory or reseller price list. Agencies buy the same plans as everyone else. Growth adds reports under your own logo, and extra brands can be bought one by one as you need them.",
			},
			{
				question: "How many team members can we add?",
				answer:
					"As many as you need, on Starter and Growth, at no extra cost per person. Each person gets a role that sets what they may change. You can also limit a person to the brands they work on, which suits a team that is split by client.",
			},
		],
		closing: {
			title: "Add your first client",
			text: "Add a client's website and read its first answers the same day.",
		},
	},
	{
		kind: "use-case",
		slug: "ai-marketing",
		name: "AI marketing",
		title: "AI marketing: get your brand into the answers",
		metaTitle: "AI Marketing: Get Your Brand into AI Answers · CiteRank.com",
		metaDescription:
			"Treat AI answers as a marketing channel: measure how often you are named, what brings visits, and what to publish to be named more.",
		lede: "Treat AI answers as a marketing channel: measure how often you are named, what brings visits, and what to publish to be named more.",
		summary: "AI answers as a channel you can measure and grow.",
		prompts: [
			"What is the best email tool for a small online shop?",
			"Which accounting software do freelancers recommend?",
			"What is the easiest way to start a newsletter?",
		],
		shift: {
			title: "A channel with no ad slots",
			cards: [
				{ title: "Buyers ask before they browse", text: "The first step is now a question to an AI tool." },
				{
					title: "You cannot buy the answer",
					text: "A place in it is earned by what your pages and other sources say.",
				},
				{
					title: "It can be measured",
					text: "Ask the same questions every day and the numbers follow.",
				},
			],
		},
		workflow: {
			title: "What an AI marketing workflow takes",
			cards: [
				{
					title: "Visibility and share of voice",
					text: "How often you are named, and how that compares with competitors.",
				},
				{
					title: "Visits from AI",
					text: "One line on your site counts visitors from AI tools and the pages they land on.",
				},
				{
					title: "Content opportunities",
					text: "The questions where a page of yours would most likely be quoted.",
				},
			],
		},
		agents: {
			title: "Let agents carry the weekly work",
			first: {
				title: "Content Plan Builder",
				text: "A ready-made agent plans three to five pages for the week from your opportunities and open actions.",
			},
			second: {
				title: "Action Center",
				text: "Each day's changes arrive as a short list, most important first.",
				points: ["What changed", "The answers that show it", "What to do next"],
			},
		},
		questions: {
			title: "Questions marketers answer",
			items: [
				{ title: "Are we in the answers?", text: "Visibility says how often, for each AI tool." },
				{ title: "Is it sending visitors?", text: "AI Traffic counts them by AI tool and by page." },
				{ title: "What are they worth?", text: "Conversions follow a visitor from an AI tool to a sign-up." },
				{ title: "Who is ahead of us?", text: "Share of voice ranks the competitors." },
				{ title: "What should we publish?", text: "Content opportunities list it in order." },
				{ title: "Did the campaign help?", text: "Compare the weeks before and after." },
			],
		},
		faqs: [
			{
				question: "What is AI marketing?",
				answer:
					"Here it means getting your brand named and cited when buyers ask an AI tool for advice. It is measured by asking those questions every day and keeping the answers. The work is in your pages and in the sources AI already trusts.",
			},
			{
				question: "Can I advertise inside AI answers?",
				answer:
					"CiteRank.com does not sell or place ads in AI answers. It measures the unpaid answer, the part you earn with your pages. You see how often you are named, what is said about you and which pages the answer quoted.",
			},
			{
				question: "How do I know if AI sends me customers?",
				answer:
					"Add one line to your site and visits from AI tools are counted apart from other traffic. You see the AI tool it came from and the page it landed on. With conversions on, a visit is followed to a sign-up or an order.",
			},
			{
				question: "What does it cost to start?",
				answer: `${LITE} is ${LITE_PRICE} a month for ${ENTRY_PLAN.prompts} questions on ${LITE_TOOLS}, asked every 7 days. ${STARTER} is ${usd(STARTER_PLAN.monthlyUsd)} for ${STARTER_PLAN.prompts} questions, asked once a day, and the first check is free with no card. ${GROWTH} adds more AI tools, more questions and more brands.`,
			},
		],
		closing: {
			title: "Measure AI as a marketing channel",
			text: "Add your website and see how often AI names you.",
		},
	},
	{
		kind: "use-case",
		slug: "ai-sales",
		name: "AI sales",
		title: "AI sales: be on the shortlist before the first call",
		metaTitle: "AI Sales: Be on the Shortlist AI Gives Your Buyers · CiteRank.com",
		metaDescription:
			"Buyers ask AI for a shortlist before they speak to sales. See whether you are on it, what is said about you, and which deals began with an AI answer.",
		lede: "Buyers ask AI for a shortlist before they speak to sales. See whether you are on it, what is said about you, and which deals began there.",
		summary: "See the shortlists AI gives your buyers, and the deals that began there.",
		prompts: [
			"Who are the top payroll providers for a company of 200 people?",
			"What is the best CRM for a sales team of ten?",
			"Which contract tools do legal teams recommend?",
		],
		shift: {
			title: "The first conversation is not with you",
			cards: [
				{ title: "Research starts with a question", text: "A buyer asks AI who to consider." },
				{
					title: "The shortlist is short",
					text: "An answer names a few companies, and the rest are not on the list.",
				},
				{
					title: "Objections arrive ready-made",
					text: "What AI says about your price or limits comes with the buyer to the call.",
				},
			],
		},
		workflow: {
			title: "What a sales team needs from it",
			cards: [
				{
					title: "Shortlist questions",
					text: "Follow the 'best' and 'top' questions for your market, by country, state or city.",
				},
				{
					title: "What is said about you",
					text: "Mentions quote the sentences buyers read, with their tone.",
				},
				{
					title: "Pipeline from AI",
					text: `On ${TOP_PLAN.name} with HubSpot connected, see the contacts, deals and revenue that began with an AI answer.`,
				},
			],
		},
		agents: {
			title: "Keep the team informed without a meeting",
			first: {
				title: "Weekly Report",
				text: "A ready-made agent sums up the week's changes for the brand.",
			},
			second: {
				title: "Chat",
				text: "Ask a question in plain words and get the figures and answers behind it.",
				points: ["Which market is weakest?", "What does AI say about our price?", "Who is named instead of us?"],
			},
		},
		questions: {
			title: "Questions sales teams answer",
			items: [
				{ title: "Are we on the shortlist?", text: "Visibility shows it for each question." },
				{ title: "Who is on it instead?", text: "Competitors lists the names and their share." },
				{ title: "What will the buyer have read?", text: "Mentions show the sentences." },
				{ title: "Which markets are weak?", text: "The locations view compares them." },
				{ title: "Did AI bring this deal?", text: `The pipeline view shows it, on ${TOP_PLAN.name} with HubSpot.` },
				{ title: "What should marketing fix first?", text: "The Action Center ranks it." },
			],
		},
		faqs: [
			{
				question: "How does AI affect B2B sales?",
				answer:
					"Buyers ask an AI tool who to consider before they contact anyone. The answer names a few companies and describes each of them in a sentence or two. CiteRank.com shows whether you are named and what the buyer was told about you.",
			},
			{
				question: "Can I see which deals came from AI?",
				answer: `Yes, on ${TOP_PLAN.name} with HubSpot connected. The pipeline view shows contacts, deals and revenue that began with an AI answer. It breaks them down by AI tool and by the page the visitor first landed on, for any period.`,
			},
			{
				question: "Can I track answers in different markets?",
				answer: `Yes, a question can be followed in several countries, US states or cities, each with its own numbers. ${TOP_PLAN.name} covers more than one country. A locations view shows the weakest and the strongest market for each question.`,
			},
			{
				question: "Does the sales team need training to use it?",
				answer:
					"No, Chat answers questions in plain words, with the figures behind each one. A daily summary can go to email or to a Slack channel. Starter and Growth have unlimited team members, so the whole team can have its own login.",
			},
		],
		closing: {
			title: "Find out which shortlists you are on",
			text: "Add your website and see who AI recommends to your buyers.",
		},
	},
	{
		kind: "use-case",
		slug: "ai-seo",
		name: "AI SEO",
		title: "AI SEO: be named in the answer, not only ranked under it",
		metaTitle: "AI SEO: Be Named and Cited in AI Answers · CiteRank.com",
		metaDescription:
			"SEO for AI answers: track where you are named and cited, see the searches AI runs before it answers, and audit pages against 49 checks.",
		lede: "Track where AI answers name and cite you, see the searches AI runs before it answers, and fix the pages that hold you back.",
		summary: "Mentions, citations, fan-out searches and a site audit for AI search.",
		prompts: [
			"What is the best project management software?",
			"How do I choose a standing desk?",
			"Which running shoes are best for flat feet?",
		],
		shift: {
			title: "Search has a new first screen",
			cards: [
				{ title: "An answer before the links", text: "Many searches now open on an AI answer." },
				{
					title: "Mentions and citations",
					text: "Being named and being quoted are the two things to win.",
				},
				{
					title: "Query fan-outs",
					text: "AI runs several searches of its own before it answers, and your pages have to match those.",
				},
			],
		},
		workflow: {
			title: "What an AI SEO workflow takes",
			cards: [
				{
					title: "AI visibility tracking",
					text: "Your questions, asked daily or weekly, with who was named and which pages were quoted.",
				},
				{
					title: "A site audit for AI search",
					text: "Any page scored against 49 checks, with the fixes written out.",
				},
				{
					title: "Search Console in the same view",
					text: "Connect it and read AI visibility beside clicks and impressions.",
				},
			],
		},
		agents: {
			title: "Let agents handle the repetitive work",
			first: {
				title: "Fan-out Gap Filler",
				text: "Every Monday a ready-made agent finds the sub-questions where no answer named you and drafts a section for each.",
			},
			second: {
				title: "Crawler & Technical Fixer",
				text: "A ready-made agent reads each page's audit and lists what keeps AI crawlers out.",
				points: [
					"AI bots blocked in robots.txt",
					"Bots turned away by a firewall",
					"Text that needs JavaScript to appear",
				],
			},
		},
		questions: {
			title: "Questions AI SEO teams answer",
			items: [
				{ title: "Where are we named?", text: "Visibility shows it by question and by AI tool." },
				{ title: "Which pages get quoted?", text: "Citations list them, yours and other people's." },
				{ title: "Which pages lost a citation?", text: "A lost citation arrives as a signal." },
				{ title: "What does AI search for first?", text: "Fan-outs show the searches it ran." },
				{ title: "Is the site ready?", text: "The audit scores each page and lists the fixes." },
				{ title: "Did the fix work?", text: "Compare the weeks before and after." },
			],
		},
		faqs: [
			{
				question: "What is AI SEO?",
				answer:
					"It is the work of being named and cited in AI answers, not only ranked in a list of links. You measure it by asking real questions every day. You improve it through your pages and the sources AI already trusts.",
			},
			{
				question: "How is it different from normal SEO?",
				answer:
					"Normal SEO aims at a position in the results for a keyword. AI SEO aims at a place inside the written answer itself. The measures change to how often you are named, what is said about you and which pages are quoted.",
			},
			{
				question: "What is a query fan-out?",
				answer:
					"It is the set of searches an AI tool runs by itself before it writes an answer. CiteRank.com records them for your tracked questions. They show which phrases your pages have to cover to be found and quoted.",
			},
			{
				question: "What does the site audit check?",
				answer:
					"It scores a page against 49 checks for AI search, from what crawlers can read to how clearly the page answers. Each failed check comes with a written fix. You can send the whole list to the Action Center as tasks.",
			},
		],
		closing: {
			title: "See where you stand in AI search",
			text: "Add your website and read your first answers the same day.",
		},
	},
	{
		kind: "use-case",
		slug: "answer-engine-optimization",
		name: "Answer engine optimization",
		title: "Answer engine optimization software",
		metaTitle: "Answer Engine Optimization (AEO) Software · CiteRank.com",
		metaDescription:
			"AEO software that tracks how AI tools answer your buyers' questions, shows who they name and cite, and turns each gap into a page or a fix.",
		lede: "Track how AI tools answer your buyers' questions, see who they name and cite, and turn each gap into a page or a fix.",
		summary: "Track the answers, find the gaps, and do the work that closes them.",
		prompts: [
			"What is the best savings account for a first home?",
			"How do I choose a project management tool?",
			"Is a heat pump worth it in a cold climate?",
		],
		shift: {
			title: "The answer is the new result",
			cards: [
				{ title: "People ask in full sentences", text: "A question replaces two or three keywords." },
				{ title: "One answer is read", text: "It names a few brands and quotes a few pages." },
				{
					title: "The answer has sources",
					text: "Change what those sources say and the answer follows.",
				},
			],
		},
		workflow: {
			title: "What AEO takes, step by step",
			cards: [
				{
					title: "Find the questions",
					text: "Suggestions come from your website and market, and you choose which to follow.",
				},
				{
					title: "Track the answers",
					text: "Each question is asked once a day, or every 7 days on Lite, and every answer is kept.",
				},
				{
					title: "Close the gaps",
					text: "Opportunities, briefs, drafts and audits turn a missing mention into work.",
				},
			],
		},
		agents: {
			title: "Let agents do the first pass",
			first: {
				title: "Prompt Portfolio Manager",
				text: "Every Monday a ready-made agent proposes questions to start following and ones to pause.",
			},
			second: {
				title: "Action Center",
				text: "Every change after a daily run becomes a signal, and signals become actions with tasks.",
				points: ["Ranked by importance", "With the answers as evidence", "Marked done when the number moves"],
			},
		},
		questions: {
			title: "Questions AEO answers",
			items: [
				{ title: "Which questions matter?", text: "Suggestions and demand estimates show them." },
				{ title: "Are we in the answers?", text: "Visibility gives one score for each AI tool." },
				{ title: "What is quoted?", text: "Citations list every page behind an answer." },
				{ title: "Who wins instead?", text: "Share of voice ranks the competitors." },
				{ title: "What do we change?", text: "The Action Center lists the work." },
				{ title: "Is it working?", text: "Compare any two periods." },
			],
		},
		faqs: [
			{
				question: "What is answer engine optimization?",
				answer:
					"It is the work of getting a brand named and cited when people ask an AI tool a question. You follow the questions buyers ask and read the answers daily. Then you improve the pages and sources those answers use.",
			},
			{
				question: "Is AEO the same as GEO?",
				answer:
					"In practice, yes. Answer engine optimization and generative engine optimization describe the same job under two names. Both measure whether AI answers name you, and both work on the pages behind those answers.",
			},
			{
				question: "Which answer engines can I track?",
				answer: `${LITE} tracks ${LITE_TOOLS}, and ${STARTER} tracks ${STARTER_TOOLS}. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}. Each question is asked once a day on every tool in the plan, or every 7 days on ${LITE}, and each answer is kept so one day can be compared with another.`,
			},
			{
				question: "How long before I see results?",
				answer:
					"The first answers arrive the day you add your website. Changes to what AI says take longer and depend on your market and your pages. Keeping every daily answer lets you see the moment a change in your pages shows up.",
			},
		],
		closing: {
			title: "Start with the questions your buyers ask",
			text: "Add your website and get a list of questions worth following.",
		},
	},
	{
		kind: "use-case",
		slug: "chatgpt-seo",
		name: "ChatGPT SEO",
		title: "ChatGPT SEO: be the brand ChatGPT recommends",
		metaTitle: "ChatGPT SEO: Track and Improve Your Brand in ChatGPT · CiteRank.com",
		metaDescription:
			"Track what ChatGPT says when buyers ask about your market: whether it names you, what it says, which pages it quotes and what it searches for first.",
		lede: "Track what ChatGPT says when buyers ask about your market: whether it names you, what it says and which pages it quotes.",
		summary: "What ChatGPT says about you, the pages it quotes and what it searches for.",
		prompts: [
			"What are the best AI meeting note tools?",
			"Which budgeting app is best for couples?",
			"What should I look for in a standing desk?",
		],
		shift: {
			title: "ChatGPT is where many buyers start",
			cards: [
				{ title: "A question, then a recommendation", text: "ChatGPT names brands in its answer." },
				{
					title: "It searches the web",
					text: "For many questions it runs its own searches and quotes what it finds.",
				},
				{
					title: "Answers vary",
					text: "The same question can be answered differently from one day to the next.",
				},
			],
		},
		workflow: {
			title: "What ChatGPT SEO takes",
			cards: [
				{
					title: "Daily ChatGPT tracking",
					text: `From ${STARTER}, at ${usd(STARTER_PLAN.monthlyUsd)} a month, each question is asked in ChatGPT once a day. ${LITE} asks every 7 days.`,
				},
				{
					title: "The searches behind the answer",
					text: "Fan-outs show what ChatGPT searched for before it answered a tracked question.",
				},
				{
					title: "Shopping answers",
					text: `On ${TOP_PLAN.name}, see which of your products ChatGPT shows.`,
				},
			],
		},
		agents: {
			title: "Let agents close the gaps",
			first: {
				title: "Fan-out Gap Filler",
				text: "Every Monday a ready-made agent finds the sub-questions where no answer named you and drafts a section for each.",
			},
			second: {
				title: "Citation Win-back",
				text: "A ready-made agent works on the pages that used to be quoted and no longer are.",
				points: ["Finds the lost citation", "Reads what replaced it", "Drafts the update"],
			},
		},
		questions: {
			title: "Questions ChatGPT SEO answers",
			items: [
				{ title: "Does ChatGPT name us?", text: "Visibility shows how often, question by question." },
				{ title: "What does it say?", text: "Mentions quote its sentences about you." },
				{ title: "Which pages does it quote?", text: "Citations list them for every answer." },
				{ title: "What does it search for?", text: "Fan-outs record the searches." },
				{ title: "Who does it prefer?", text: "Share of voice ranks competitors in ChatGPT alone." },
				{ title: "Does it send visits?", text: "AI Traffic counts visitors who came from ChatGPT." },
			],
		},
		faqs: [
			{
				question: "What is ChatGPT SEO?",
				answer:
					"It is the work of being named and quoted when someone asks ChatGPT about your market. You track real questions every day. You improve the result by fixing your pages and earning the sources ChatGPT quotes.",
			},
			{
				question: "How does CiteRank.com track ChatGPT?",
				answer:
					"It asks ChatGPT each of your questions once a day, or every 7 days on Lite, as a visitor would, and stores the full answer. You see the brands named, the wording about you and the pages cited. Every answer is kept, so you can go back to any date.",
			},
			{
				question: "Can I see what ChatGPT searched for?",
				answer:
					"Yes, once a week CiteRank.com records the searches ChatGPT ran before it answered each tracked question. The fan-out view lists them for each question. They show the phrases your pages need to cover to be found and quoted.",
			},
			{
				question: "Is ChatGPT in every plan?",
				answer: `Yes, ChatGPT is in every plan. ${LITE}, at ${LITE_PRICE} a month, asks every 7 days. ${STARTER}, at ${usd(STARTER_PLAN.monthlyUsd)}, tracks ${STARTER_TOOLS} for one brand and ${STARTER_PLAN.prompts} questions, each asked once a day. ${TOP_PLAN.name} adds ${GROWTH_ONLY_TOOLS} for ${TOP_PLAN.brands} brands.`,
			},
		],
		closing: {
			title: "See what ChatGPT says about you",
			text: "Add your website and read ChatGPT's answers to your buyers' questions.",
		},
	},
	{
		kind: "use-case",
		slug: "content-marketing",
		name: "Content marketing",
		title: "Content marketing for AI answers",
		metaTitle: "Content Marketing for AI Answers: Briefs, Drafts and Quality · CiteRank.com",
		metaDescription:
			"Plan content from the questions buyers ask AI: find the gaps, get a brief, draft with an agent, check quality and publish to your CMS.",
		lede: "Plan content from the questions buyers ask AI: find the gaps, get a brief, draft with an agent, check the quality and publish.",
		summary: "From a gap in the answers to a published page.",
		prompts: [
			"How do I write a returns policy for an online shop?",
			"What is a good onboarding checklist for new staff?",
			"How do I compare business bank accounts?",
		],
		shift: {
			title: "Content is now read by AI first",
			cards: [
				{ title: "AI quotes pages", text: "An answer is built from a few pages it chose to trust." },
				{
					title: "A clear answer gets quoted",
					text: "A page that answers the question directly is easier to quote.",
				},
				{
					title: "Old pages matter",
					text: "An update to a page AI already reads can do more than a new article.",
				},
			],
		},
		workflow: {
			title: "What the content workflow takes",
			cards: [
				{
					title: "Opportunities",
					text: "Topics worth a page, each tied to the answers that show the gap.",
				},
				{
					title: "Briefs",
					text: `An outline with the points to cover and the sources to use: ${STARTER_PLAN.contentBriefsPerMonth} a month on ${STARTER_PLAN.name}, ${TOP_PLAN.contentBriefsPerMonth} on ${TOP_PLAN.name}.`,
				},
				{
					title: "Editor and quality score",
					text: "Write with an agent or by hand, and see what would raise the score before you publish.",
				},
			],
		},
		agents: {
			title: "Let agents plan and draft",
			first: {
				title: "Content Plan Builder",
				text: "Every Monday a ready-made agent plans three to five pages for the week.",
			},
			second: {
				title: "Send to your CMS",
				text: "A finished page goes out from the editor, after your approval.",
				points: ["WordPress, Webflow, Wix or Framer", "A webhook to your own tools", "Each page's history kept"],
			},
		},
		questions: {
			title: "Questions content marketers answer",
			items: [
				{ title: "What should we write next?", text: "Opportunities list it in order of priority." },
				{ title: "What should the page cover?", text: "The brief sets the outline and the sources." },
				{ title: "Is the draft good enough?", text: "The quality score says what is missing." },
				{ title: "Which old pages need work?", text: "A lost citation arrives as a signal." },
				{ title: "Did the page get quoted?", text: "Citations show it after the next runs." },
				{ title: "What is the plan this month?", text: "The content plan holds it for the team." },
			],
		},
		faqs: [
			{
				question: "How does content get into AI answers?",
				answer:
					"AI tools build an answer from pages they find and trust. A page that answers the question clearly, with sources, is easier to quote. CiteRank.com shows which pages were quoted for each of your tracked questions.",
			},
			{
				question: "What is a content opportunity?",
				answer:
					"It is a topic where a page of yours could be quoted in AI answers and is not yet. Each one is tied to the questions and answers that show the gap. You can turn it into a brief and then into a draft in a few clicks.",
			},
			{
				question: "Does the product write the content?",
				answer:
					"An agent can draft a page from a brief, and you edit and approve it before it goes anywhere. Nothing is published unless you allow it. The editor scores the page and lists what would raise the score before it goes out.",
			},
			{
				question: "Which CMS can I publish to?",
				answer:
					"You can send a finished page from the editor to WordPress, Webflow, Wix or Framer. A webhook can pass it to other tools, such as n8n. You connect your site once in settings, and each page still waits for your approval.",
			},
		],
		closing: {
			title: "Find the next page worth writing",
			text: "Add your website and get a list of topics your content should cover.",
		},
	},
	{
		kind: "use-case",
		slug: "digital-marketing",
		name: "Digital marketing",
		title: "Digital marketing for the age of AI answers",
		metaTitle: "Digital Marketing for AI Answers: Measure and Grow Visibility · CiteRank.com",
		metaDescription:
			"Add AI answers to your marketing mix: measure visibility beside search and analytics, count the visits AI sends, and act on a short daily list.",
		lede: "Add AI answers to your marketing mix: measure visibility beside search and analytics, count the visits AI sends, and act on a short daily list.",
		summary: "AI answers measured beside search, analytics and the rest of your mix.",
		prompts: [
			"What is the best online course platform?",
			"Which meal kit delivery is the best value?",
			"What are the best hotels in Lisbon for families?",
		],
		shift: {
			title: "One more place buyers decide",
			cards: [
				{ title: "Search, social and now AI", text: "AI answers have joined the places people look." },
				{
					title: "Analytics hides it",
					text: "Many tools count a visit from an AI tool as direct or referral traffic.",
				},
				{
					title: "The mix needs a number",
					text: "A channel you cannot measure does not get a budget.",
				},
			],
		},
		workflow: {
			title: "What a marketing team connects",
			cards: [
				{
					title: "Google Search Console",
					text: "Real search queries and impressions beside your AI visibility.",
				},
				{
					title: "Google Analytics",
					text: "Sessions and conversions from your GA4 property in the same view.",
				},
				{
					title: "The tracking snippet",
					text: "One line on your site tells each AI tool's visits apart.",
				},
			],
		},
		agents: {
			title: "Let agents report and suggest",
			first: {
				title: "AI Traffic → Signups",
				text: "Every Monday a ready-made agent reports the visits AI tools sent last week, by tool and by landing page.",
			},
			second: {
				title: "A daily summary",
				text: "After each run a short digest says what went well and what needs attention.",
				points: ["By email", "In a Slack channel", "For each brand"],
			},
		},
		questions: {
			title: "Questions digital marketers answer",
			items: [
				{ title: "How visible are we in AI?", text: "One score for each AI tool, and one for all." },
				{ title: "How does that compare with search?", text: "Search Console sits in the same view." },
				{ title: "How many visits does AI send?", text: "AI Traffic counts them by tool and page." },
				{ title: "Do they convert?", text: "Conversions follow them to a sign-up or an order." },
				{ title: "Where should the effort go?", text: "The Action Center ranks the work." },
				{ title: "What do I show my manager?", text: "A snapshot report fixes the numbers." },
			],
		},
		faqs: [
			{
				question: "Where do AI answers fit in digital marketing?",
				answer:
					"They sit beside search, social and email as a place where buyers decide. The difference is that you earn a place in an answer and cannot buy one. CiteRank.com gives the channel numbers you can report next to the others.",
			},
			{
				question: "Does it connect to Google Analytics and Search Console?",
				answer:
					"Yes, both of them. You connect them once in settings with a Google sign-in for the account that owns them. Search queries, sessions and conversions then appear beside your AI visibility, so one view covers search and AI together.",
			},
			{
				question: "How are visits from AI counted?",
				answer:
					"You add one script line to your site. It tells visits from ChatGPT, Gemini and other AI tools apart from other traffic. You see the AI tool, the landing page and, with conversions on, what the visit led to.",
			},
			{
				question: "Can the team get a regular summary?",
				answer:
					"Yes, a short digest goes out after each daily run, by email or to a Slack channel. It lists the headline numbers, what went well and what needs attention. A fixed snapshot report serves the monthly review.",
			},
		],
		closing: {
			title: "Add AI answers to your reporting",
			text: "Add your website and see the numbers for a channel you could not measure before.",
		},
	},
	{
		kind: "use-case",
		slug: "generative-engine-optimization",
		name: "Generative engine optimization",
		title: "Generative engine optimization software",
		metaTitle: "Generative Engine Optimization (GEO) Software · CiteRank.com",
		metaDescription:
			"GEO software that measures how generative AI tools name, describe and cite your brand, and gives you the pages, fixes and sources to improve it.",
		lede: "Measure how generative AI tools name, describe and cite your brand, then work on the pages and sources behind their answers.",
		note: "In 2027, CiteRank.com asks each question once a day on 13 AI tools and keeps every answer.",
		summary: "Measure how generative AI names, describes and cites you.",
		prompts: [
			"What are the best data science programs?",
			"Which hybrid SUV is better for long drives?",
			"What is expense management software?",
		],
		shift: {
			title: "How do GEO tools differ from traditional SEO tools in 2027?",
			intro:
				"Each AI tool writes its own answer from sources, so [GEO differs from traditional SEO](https://online.hbs.edu/blog/post/generative-engine-optimization): you track presence, not rank.",
			cards: [
				{ title: "Written, not listed", text: "The tool writes an answer instead of listing pages." },
				{
					title: "Built from sources",
					text: "It draws on pages it has read and pages it finds at that moment.",
				},
				{
					title: "Different in each tool",
					text: "ChatGPT, Gemini and Google's AI can answer the same question differently.",
				},
			],
		},
		workflow: {
			title: "How does B2B generative engine optimization software measure AI search visibility?",
			intro: "Ask real questions every day and track mentions, citations and share of voice across AI tools.",
			cards: [
				{
					title: "Several AI tools at once",
					text: `${LITE} follows ${LITE_TOOLS}, ${STARTER} follows ${STARTER_TOOLS}, and ${GROWTH} follows ${GROWTH_TOOL_COUNT} AI tools.`,
				},
				{
					title: "Mentions and citations",
					text: "What is written about you, and the pages each answer drew on.",
				},
				{
					title: "Pages built to be quoted",
					text: "Briefs, drafts and a quality score for pages that answer clearly.",
				},
			],
		},
		agents: {
			title: "Let agents keep it moving",
			intro:
				"Agents turn each daily run into work: they win back lost citations and act on the signals CiteRank.com finds.",
			first: {
				title: "Citation Win-back",
				text: "A ready-made agent works on the pages that used to be quoted and no longer are.",
			},
			second: {
				title: "Action Center",
				text: "Signals from each daily run turn into actions with tasks.",
				points: [
					"Visibility, citation and mention signals",
					"Technical signals from the site audit",
					"Competitor signals",
				],
			},
		},
		questions: {
			title: "Questions GEO answers",
			intro:
				"GEO shows whether AI tools name you, how they describe you, which sources they use and what to publish next.",
			items: [
				{ title: "Do generated answers name us?", text: "Visibility shows how often, for each tool." },
				{ title: "How are we described?", text: "Mentions quote the wording and mark its tone." },
				{ title: "Which sources are used?", text: "Citations list the pages and the sites." },
				{ title: "Do the tools agree?", text: "Compare the same question across tools." },
				{ title: "What do we publish?", text: "Opportunities and briefs set it out." },
				{ title: "Is it improving?", text: "Compare any two periods." },
			],
		},
		faqs: [
			{
				question: "What is generative engine optimization?",
				answer:
					"It is the work of being named, described correctly and cited by AI tools that write their answers. You measure it by asking real questions daily. You improve it through your pages and the sources those tools use.",
			},
			{
				question: "How is generative engine optimization (GEO) different from traditional SEO?",
				answer:
					"SEO works on where a page ranks in a list of results. GEO works on whether a written answer names you and quotes your pages. The measures are mentions, citations and share of voice instead of position and clicks.",
			},
			{
				question: "Which AI tools does brand visibility monitoring cover, from ChatGPT to Gemini?",
				answer: `${LITE} covers ${LITE_TOOLS}, and ${STARTER} covers ${STARTER_TOOLS}. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}. Each question is asked on every tool in the plan once a day, or every 7 days on ${LITE}, so you can compare how each of them answers the same question.`,
			},
			{
				question: "What can I do with the results?",
				answer:
					"Each change becomes an action with tasks and the answers attached as evidence. Content opportunities turn into briefs and then drafts. A site audit lists the technical fixes, and every step waits for your approval.",
			},
			{
				question: "How do you measure GEO with AI citations and share of voice?",
				answer:
					"Ask the same questions daily and count how often answers name you and which pages they cite. Share of voice compares your presence with other brands over time.",
			},
			{
				question: "What should B2B GEO software track for AI search visibility?",
				answer:
					"Look for daily tracking of mentions, citations and competitors across several AI tools, with every answer kept. CiteRank.com does this on 13 AI tools.",
			},
			{
				question: "Which GEO analysis tools should you compare in 2027, by features and pricing?",
				answer: `Compare how many AI tools each covers, how often it asks, whether it keeps answers, and what it costs. CiteRank.com costs from ${LITE_PRICE} a month, and the first check is free.`,
			},
		],
		more: [
			{
				title: "Top GEO tools to improve AI search ranking results",
				text: "The right GEO tool asks real questions every day on several AI tools, keeps every answer, and turns what it finds into work on your pages; compare more AI visibility tools by the same criteria.",
				table: {
					head: ["Tool", "What it tracks", "How it helps"],
					rows: [
						[
							"CiteRank.com",
							"Mentions, citations and share of voice on 13 AI tools, asked once a day with every answer kept.",
							"Turns each daily run into tasks, briefs and drafts, and agents work to win back lost citations. Every step waits for your approval.",
						],
						[
							"Dedicated AI visibility trackers",
							"Whether AI answers name your brand and which sources they cite.",
							"Show where you appear and where competitors do. Check how many AI tools they cover, how often they ask and whether they keep answers.",
						],
						[
							"Traditional SEO suites with AI add-ons",
							"Page rankings in result lists, plus some AI answer signals.",
							"Keep classic SEO work in one place. Position and clicks do not show whether a written answer names you.",
						],
					],
				},
			},
		],
		closing: {
			title: "See how generative AI describes you",
			text: "Add your website and compare the answers from each AI tool.",
			steps: [
				"Add your website.",
				"Review each day's answers across AI tools.",
				"Act on the tasks and briefs it creates.",
			],
		},
	},
	{
		kind: "use-case",
		slug: "google-ai-mode-seo",
		name: "Google AI Mode SEO",
		title: "Google AI Mode SEO: be named in Google's AI answers",
		metaTitle: "Google AI Mode SEO: Track AI Mode and AI Overviews · CiteRank.com",
		metaDescription:
			"Track Google AI Mode and AI Overviews for your questions: whether you are named, which pages Google quotes, and how that sits beside Search Console.",
		lede: "Track Google AI Mode and AI Overviews for your questions: whether you are named, which pages Google quotes, and how that sits beside Search Console.",
		summary: "Google AI Mode and AI Overviews, tracked beside Search Console.",
		prompts: [
			"Who is the best plumber near me?",
			"What are the best hotels in Lisbon for families?",
			"Which online bank has the lowest fees?",
		],
		shift: {
			title: "Google answers before it lists",
			cards: [
				{ title: "AI Overviews", text: "A written answer can sit above the usual results." },
				{ title: "AI Mode", text: "A whole conversation can replace the results page." },
				{
					title: "Place matters",
					text: "Google's answers change with the searcher's country, state or city.",
				},
			],
		},
		workflow: {
			title: "What tracking Google's AI takes",
			cards: [
				{
					title: "Both of Google's AI answers",
					text: `${TOP_PLAN.name} follows Google AI Overviews and Google AI Mode, with ${GROWTH_TOOLS_BESIDE_GOOGLE}.`,
				},
				{
					title: "Tracking by place",
					text: "Follow a question by country, US state or city, each with its own numbers.",
				},
				{
					title: "Search Console beside it",
					text: "Connect it and read queries and impressions next to your AI visibility.",
				},
			],
		},
		agents: {
			title: "Let agents find the missing phrases",
			first: {
				title: "Prompt Portfolio Manager",
				text: "Every Monday a ready-made agent proposes questions to follow, drawing on your Search Console queries.",
			},
			second: {
				title: "Site audit",
				text: "Score a page against 49 checks for AI search and get the fixes.",
				points: ["What crawlers can read", "How clearly the page answers", "Trust and authorship"],
			},
		},
		questions: {
			title: "Questions it answers",
			items: [
				{ title: "Does AI Mode name us?", text: "Visibility shows it for each question." },
				{ title: "Do AI Overviews quote us?", text: "Citations list the pages Google used." },
				{ title: "Does it differ by city?", text: "The locations view compares places." },
				{ title: "Which queries matter?", text: "Search Console queries feed the suggestions." },
				{ title: "Who does Google prefer?", text: "Share of voice ranks competitors in Google's AI." },
				{ title: "Is the page ready?", text: "The site audit scores it." },
			],
		},
		faqs: [
			{
				question: "What is Google AI Mode?",
				answer:
					"It is the part of Google Search that answers in a conversation instead of a list of links. AI Overviews are the written answers above normal results. CiteRank.com tracks both for the questions you choose, once a day.",
			},
			{
				question: "Which plan tracks Google's AI answers?",
				answer: `${TOP_PLAN.name}, at ${usd(TOP_PLAN.monthlyUsd)} a month, tracks Google AI Overviews and Google AI Mode for ${TOP_PLAN.prompts} questions and ${TOP_PLAN.brands} brands. It also covers ${GROWTH_TOOLS_BESIDE_GOOGLE}, each asked once a day. ${STARTER_PLAN.name} covers ${STARTER_TOOLS} only.`,
			},
			{
				question: "Can I track Google's AI answers by location?",
				answer:
					"Yes, a question can be followed in several countries, US states or cities. Each place has its own numbers for visibility and citations. A locations view shows the weakest and the strongest place for every question.",
			},
			{
				question: "Does it replace Google Search Console?",
				answer:
					"No, it adds to it. Search Console shows queries, impressions and clicks from the normal results. CiteRank.com shows whether Google's AI answers name you and quote your pages, and it can display both of them in one view.",
			},
		],
		closing: {
			title: "See what Google's AI says about you",
			text: `Add your website and follow your questions in Google AI Mode and AI Overviews on ${TOP_PLAN.name}.`,
		},
	},
	{
		kind: "use-case",
		slug: "local-ai-seo",
		name: "Local AI SEO",
		title: "Local AI SEO: be the business AI names in your area",
		metaTitle: "Local AI SEO: Be the Business AI Recommends Nearby · CiteRank.com",
		metaDescription:
			"Track AI answers place by place: whether AI names your business in each city, who it names instead, and which local sources it trusts.",
		lede: "Track AI answers place by place: whether AI names your business in each city, who it names instead, and which sources it trusts.",
		summary: "AI answers tracked by country, state and city.",
		prompts: [
			"Who is the best plumber near me?",
			"Who should I call for a burst pipe in Denver?",
			"Which dentists in Austin take new patients?",
		],
		shift: {
			title: "Local search now includes AI answers",
			cards: [
				{ title: "'Near me', asked to AI", text: "People ask an AI tool who to call." },
				{
					title: "Other sites shape the answer",
					text: "AI draws on directories, reviews and local pages as well as yours.",
				},
				{
					title: "Every place is different",
					text: "The same question gets another answer in the next city.",
				},
			],
		},
		workflow: {
			title: "What local tracking takes",
			cards: [
				{
					title: "Questions by place",
					text: "Follow a question in several countries, US states or cities, each with its own numbers.",
				},
				{
					title: "Local competitors",
					text: "See who is named in each place when you are not.",
				},
				{
					title: "The sources AI trusts",
					text: "Citations show which directories and review sites the answers quote.",
				},
			],
		},
		agents: {
			title: "Work on the places that matter",
			first: {
				title: "The locations view",
				text: "One row for each question and one column for each place, with the weakest and strongest marked.",
			},
			second: {
				title: "Local fixes",
				text: "Each gap points at something you can change.",
				points: ["A page for a place you serve", "A listing on a site AI quotes", "A fix from the site audit"],
			},
		},
		questions: {
			title: "Questions local teams answer",
			items: [
				{ title: "Does AI recommend us in each city?", text: "The locations view shows it." },
				{ title: "Who does it name instead?", text: "Competitors lists them for each place." },
				{ title: "Which sites does it trust?", text: "Citations rank them." },
				{ title: "Where are we missing?", text: "The gap column marks the weakest place." },
				{ title: "Which pages need work?", text: "The site audit scores each one." },
				{ title: "Is AI sending local visits?", text: "AI Traffic counts them by landing page." },
			],
		},
		faqs: [
			{
				question: "What is local AI SEO?",
				answer:
					"It is the work of being the business an AI tool names when someone nearby asks who to call. Answers differ from one place to the next, even for the same question. CiteRank.com tracks each question in the places you serve.",
			},
			{
				question: "Can I track answers city by city?",
				answer:
					"Yes, a question can be followed in several countries, US states or cities at once. Each place has its own visibility, position, mentions and citations. One view lays them side by side and marks the weakest place.",
			},
			{
				question: "Which sources matter for local answers?",
				answer:
					"That depends on your trade and place, so the product shows you instead of guessing. Citations list the sites that each answer quoted. You can see which directories and review sites come up most often in your area.",
			},
			{
				question: "Does it work for a business with many branches?",
				answer: `Yes, you can track the same questions in each place you serve and compare them side by side. ${TOP_PLAN.name} covers more than one country and ${TOP_PLAN.brands} brands, with unlimited team members. Larger groups can ask for a custom plan by contract.`,
			},
		],
		closing: {
			title: "See which places AI recommends you in",
			text: "Add your website and compare the answers place by place.",
		},
	},
];

export const solutions: Solution[] = [...teamSolutions, ...useCaseSolutions];

export function getSolution(slug: string): Solution | undefined {
	return solutions.find((solution) => solution.slug === slug);
}

export const teamPages = teamSolutions;
export const useCasePages = useCaseSolutions;
