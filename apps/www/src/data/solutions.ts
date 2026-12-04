import { addOnsOnSale, ENTRY_PLAN, planTools, TOP_PLAN, toolNames, usd } from "@/data/product";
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
	/** Example questions this audience would track, shown beside the hero. */
	prompts: string[];
	closing: { title: string; text: string };
}

export interface TeamSolution extends SolutionBase {
	kind: "team";
	outcomes: { title: string; cards: Point[] };
	action: { title: string; lede: string; rows: Point[] };
	content: { title: string; blocks: Point[] };
	builtFor: { title: string; items: Point[] };
}

export interface UseCaseSolution extends SolutionBase {
	kind: "use-case";
	shift: { title: string; cards: Point[] };
	workflow: { title: string; cards: Point[] };
	agents: { title: string; first: Point; second: Point & { points: string[] } };
	/** Each title is a question the team asks, each text where the product answers it. */
	questions: { title: string; items: Point[] };
	faqs: FaqItem[];
}

export type Solution = TeamSolution | UseCaseSolution;

const STARTER_TOOLS = toolNames(planTools(ENTRY_PLAN));
const GROWTH_ONLY_TOOLS = toolNames(planTools(TOP_PLAN).filter((tool) => tool.tier === "growth"));
const GROWTH_TOOL_COUNT = planTools(TOP_PLAN).length;
const EXTRA_BRAND_USD = addOnsOnSale("brand")[0]?.monthlyUsd;
const EXTRA_BRAND_LINE = EXTRA_BRAND_USD ? `, and each extra brand is ${usd(EXTRA_BRAND_USD)} a month` : "";

/** What holds for every team, shown as six cards near the end of a team page. */
function builtFor(sizes: Point, people: Point): Point[] {
	return [
		{
			title: "The AI tools buyers use",
			text: `${ENTRY_PLAN.name} follows ${STARTER_TOOLS}. ${TOP_PLAN.name} adds ${GROWTH_ONLY_TOOLS}.`,
		},
		{
			title: "Any country, state or city",
			text: `A question can be followed in several places, each with its own numbers. ${TOP_PLAN.name} covers more than one country.`,
		},
		{
			title: "Any date range",
			text: "Compare the last day, week, month or quarter, or pick your own dates.",
		},
		{
			title: "Any industry",
			text: "The questions come from your own website and market, so the same screens fit a clinic and a software company.",
		},
		sizes,
		people,
	];
}

const ANY_SIZE: Point = {
	title: "Any company size",
	text: `${ENTRY_PLAN.brands} brand and ${ENTRY_PLAN.prompts} questions on ${ENTRY_PLAN.name}, ${TOP_PLAN.brands} brands and ${TOP_PLAN.prompts} on ${TOP_PLAN.name}, and more by contract.`,
};

const WHOLE_TEAM: Point = {
	title: "Your whole team",
	text: "Every plan has unlimited team members, each with a role that sets what they can change.",
};

export const TEAM_EXPLAINER = {
	title: "What AEO and GEO mean",
	paragraphs: [
		"Answer engine optimization (AEO) and generative engine optimization (GEO) are two names for one job: getting a brand named, described correctly and cited when someone asks an AI tool instead of a search engine.",
		"The work is close to SEO, but the unit is different. Instead of a position for a keyword, you measure how often an answer names you, what it says and which pages it quotes. Then you change the pages and sources behind those answers.",
	],
};

export const USE_CASE_EXPLAINER = {
	title: "How AI search changes the work",
	paragraphs: [
		"People now ask a full question and read one answer. The answer names a few brands, and many readers never open a list of links.",
		"That moves the measure from position to presence: are you in the answer, what does it say, and where did it learn that. CiteRank.com asks the questions every day and keeps the answers, so a change is something you can see.",
	],
};

const teamSolutions: TeamSolution[] = [
	{
		kind: "team",
		slug: "seo-aeo-teams",
		name: "SEO and AEO teams",
		title: "AI search visibility for SEO and AEO teams",
		metaTitle: "AI Search Visibility for SEO and AEO Teams · CiteRank.com",
		metaDescription:
			"See where AI answers name your brand, which pages they quote and what to fix first, beside your Search Console numbers. Built for SEO and AEO teams.",
		lede: "See where AI answers name you, which pages they quote and what to fix first, next to the Search Console numbers you already report.",
		summary: "Track answers, citations and fan-out searches, and turn each change into a fix.",
		prompts: [
			"What is the best project management software for a small team?",
			"Which CRM is easiest to set up?",
			"What are good alternatives to spreadsheets for budgeting?",
		],
		outcomes: {
			title: "Be in more of the answers",
			cards: [
				{
					title: "Raise your visibility",
					text: "One score from 0 to 100 shows how often and how early each AI tool names you, by topic and by question.",
				},
				{
					title: "Earn mentions and citations",
					text: "Read the sentence written about you and every page an answer quoted, yours and other people's.",
				},
				{
					title: "Lead the share of voice",
					text: "Compare your share of the answers with each competitor's, over any period you choose.",
				},
			],
		},
		action: {
			title: "From numbers to a short list of work",
			lede: "Every change in the answers becomes an action with the evidence behind it.",
			rows: [
				{ title: "Action Center", text: "A daily list of what moved and what to do about it, most important first." },
				{
					title: "Site audit",
					text: "Any page scored against 49 checks for AI search, with the fixes written out.",
				},
				{
					title: "Query fan-outs",
					text: "The searches an AI tool runs before it answers, so you know which phrases a page has to cover.",
				},
				{
					title: "Search Console and Analytics",
					text: "Connect both and read AI visibility beside clicks and sessions.",
				},
			],
		},
		content: {
			title: "Turn content into visibility",
			blocks: [
				{
					title: "Find the gaps",
					text: "Content opportunities list the questions where competitors are quoted and you are not, each with the pages AI used.",
				},
				{
					title: "Write what gets quoted",
					text: "A brief sets the outline and the sources. An agent drafts the page, the editor scores its quality, and you send it to your CMS.",
				},
			],
		},
		builtFor: { title: "Built for the way SEO teams work", items: builtFor(ANY_SIZE, WHOLE_TEAM) },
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
		metaTitle: "AI Visibility for Content Teams: Know What to Write · CiteRank.com",
		metaDescription:
			"See which questions your content wins in AI answers, which it loses and what to write next, with briefs, drafts and a quality score in one place.",
		lede: "See which questions your content already wins, which it loses, and what to write or update next, with a brief ready to start from.",
		summary: "Find the pages worth writing, then brief, draft, check and publish them.",
		prompts: [
			"How do I write a returns policy for an online shop?",
			"What should a first-time manager read?",
			"How does a heat pump work in winter?",
		],
		outcomes: {
			title: "Write what buyers ask AI",
			cards: [
				{
					title: "Questions, not keywords",
					text: "Suggestions come from your own website and market, in the words people type into an AI tool.",
				},
				{
					title: "See what gets quoted",
					text: "For every answer you get the pages it cited: yours, a competitor's or someone else's.",
				},
				{
					title: "Update before you write",
					text: "A page that loses a citation shows up as a signal, so a refresh can come before a new article.",
				},
			],
		},
		action: {
			title: "From a gap to a published page",
			lede: "Four steps, all in the product, with your approval before anything goes out.",
			rows: [
				{
					title: "Content opportunities",
					text: "Topics worth a page, each tied to the questions and answers that show the gap.",
				},
				{
					title: "Briefs",
					text: `An outline with the points to cover and the sources AI already trusts: ${ENTRY_PLAN.contentBriefsPerMonth} a month on ${ENTRY_PLAN.name}, ${TOP_PLAN.contentBriefsPerMonth} on ${TOP_PLAN.name}.`,
				},
				{
					title: "Editor and quality score",
					text: "Draft with an agent or by hand. The editor scores the page and lists what would raise the score.",
				},
				{ title: "Send to your CMS", text: "Publish to WordPress, Webflow, Wix or Framer from the editor." },
			],
		},
		content: {
			title: "Keep the whole plan in one place",
			blocks: [
				{
					title: "Plan the month",
					text: "The content plan puts the work in order of priority, so the team agrees on what comes first.",
				},
				{
					title: "One library",
					text: "Briefs, drafts and published pages stay together, each with its history.",
				},
			],
		},
		builtFor: { title: "Built for the way content teams work", items: builtFor(ANY_SIZE, WHOLE_TEAM) },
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
		metaTitle: "AI Brand Monitoring for PR and Brand Teams · CiteRank.com",
		metaDescription:
			"Read the sentences AI tools write about your brand, their tone and the sources behind them, and turn a wrong description into a task.",
		lede: "Read the exact sentences AI tools write about you, their tone, and the sources they took them from.",
		summary: "Read every mention, check its tone and trace it to its source.",
		prompts: [
			"Is Quaildesk any good?",
			"What do people say about Quaildesk's support?",
			"Which help desk tools get the fewest complaints?",
		],
		outcomes: {
			title: "Know what is being said",
			cards: [
				{
					title: "Every mention, in full",
					text: "The sentence about you from each answer, with the question that produced it.",
				},
				{
					title: "Tone you can check",
					text: "Each mention is marked positive, neutral or negative, and you can correct a reading that is wrong.",
				},
				{
					title: "Where it came from",
					text: "The pages an answer cited show which articles and reviews shape the description.",
				},
			],
		},
		action: {
			title: "From a wrong description to a fix",
			lede: "What you find goes straight into the work list.",
			rows: [
				{
					title: "Brand perception",
					text: "The themes AI attaches to your name, good and bad, in one view.",
				},
				{
					title: "Brand facts",
					text: "Keep the facts that must be right in one list, and every draft and check uses them.",
				},
				{
					title: "Send it to the Action Center",
					text: "A mention that needs work becomes a task with the answer attached.",
				},
				{
					title: "A daily summary",
					text: "A short email after each run says what went well and what needs attention.",
				},
			],
		},
		content: {
			title: "Earn better sources",
			blocks: [
				{
					title: "See which sources carry weight",
					text: "Citations rank the sites AI quotes most in your topics, so outreach goes where it counts.",
				},
				{
					title: "Publish the page AI lacks",
					text: "When no good source says it, draft the page yourself from a brief built on the answers.",
				},
			],
		},
		builtFor: { title: "Built for the way brand teams work", items: builtFor(ANY_SIZE, WHOLE_TEAM) },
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
		metaTitle: "AI Visibility for Founders: Is AI Recommending You? · CiteRank.com",
		metaDescription:
			"One screen shows how often AI tools name your company, who they name instead and whether it is improving, with a short daily list of what to do.",
		lede: "One screen answers it: how often AI tools name you, who they name instead, and whether that is getting better.",
		summary: "The few numbers that matter, and a short list of what to do about them.",
		prompts: [
			"What are the best AI meeting note tools?",
			"What are cheaper alternatives to the big CRMs?",
			"Which invoicing tool is best for a two-person company?",
		],
		outcomes: {
			title: "Three numbers worth a founder's time",
			cards: [
				{ title: "Visibility", text: "How often you are named, as one score for each AI tool." },
				{ title: "Share of voice", text: "Your share of the answers against each competitor you track." },
				{
					title: "Visits from AI",
					text: "How many people arrive from an AI tool, once one line is added to your site.",
				},
			],
		},
		action: {
			title: "A plan without a meeting",
			lede: "The product says what changed and offers to do the first draft of the fix.",
			rows: [
				{
					title: "A short daily list",
					text: "The Action Center says what changed and what to do, most important first.",
				},
				{
					title: "Ask in plain words",
					text: "Chat answers a question like why a number fell, with the figures and answers behind it.",
				},
				{
					title: "Agents draft the work",
					text: "Saved agents write pages and fix audit findings, then wait for your approval.",
				},
				{
					title: "CEO Brief",
					text: "Each Monday a ready-made agent writes one page: whether AI recommends you more, what moved and where to win next.",
				},
			],
		},
		content: {
			title: "Grow without a content team",
			blocks: [
				{ title: "Know what to publish", text: "Opportunities list the pages most likely to get you named." },
				{
					title: "Get it written",
					text: "A brief and an agent's draft give you a page to edit instead of a blank one.",
				},
			],
		},
		builtFor: { title: "Built for a small team", items: builtFor(ANY_SIZE, WHOLE_TEAM) },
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
		metaTitle: "AI Visibility for Growth Teams: Visits and Sign-Ups from AI · CiteRank.com",
		metaDescription:
			"Measure the visitors AI tools send, the pages they land on and what they are worth, then work on the questions that bring them.",
		lede: "Measure the visitors AI tools send, the pages they land on and what they do next, then work on the questions that bring them.",
		summary: "Measure AI as a channel: visits, landing pages and conversions.",
		prompts: [
			"What is the best email tool for a small online shop?",
			"Which analytics tool is easiest for a beginner?",
			"What is a good free alternative to a paid design tool?",
		],
		outcomes: {
			title: "Measure the channel",
			cards: [
				{
					title: "Visits by AI tool",
					text: "One line on your site tells visits from ChatGPT, Gemini and other AI tools apart from direct traffic.",
				},
				{ title: "Landing pages", text: "See which pages those visitors arrive on and what they do next." },
				{
					title: "Demand for each question",
					text: "An estimate of how often a question is asked, so effort goes to the ones that matter.",
				},
			],
		},
		action: {
			title: "From measurement to growth",
			lede: "Connect what you already use and the product does the joining up.",
			rows: [
				{
					title: "Conversions",
					text: "Follow a visitor from an AI tool to a sign-up or an order, or read the same from Google Analytics.",
				},
				{
					title: "Pipeline in HubSpot",
					text: `On ${TOP_PLAN.name}, see the contacts, deals and revenue that began with an AI answer.`,
				},
				{
					title: "Numbers you choose",
					text: "The Action Center tracks the few measures you picked and the work meant to move them.",
				},
				{ title: "Alerts in Slack", text: "Get the daily summary in your team's channel." },
			],
		},
		content: {
			title: "Win the questions that convert",
			blocks: [
				{
					title: "Pick by value",
					text: "Rank questions by demand and by the visits they already send.",
				},
				{ title: "Ship the page", text: "Brief, draft, quality check and publish in one flow." },
			],
		},
		builtFor: { title: "Built for the way growth teams work", items: builtFor(ANY_SIZE, WHOLE_TEAM) },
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
		metaTitle: "AI Visibility for Product Teams · CiteRank.com",
		metaDescription:
			"See which features, prices and weaknesses AI tools attach to your product, and how you compare when a buyer asks for alternatives.",
		lede: "See which features, prices and weaknesses AI tools attach to your product, and how you compare when a buyer asks for alternatives.",
		summary: "Read how AI describes your product and how it compares you with others.",
		prompts: [
			"Notion or Asana: which is better for a small team?",
			"Does Asana work with Slack?",
			"What are the limits of the free plan?",
		],
		outcomes: {
			title: "What buyers hear before the demo",
			cards: [
				{
					title: "What AI gets right and wrong",
					text: "Read each description of your product and spot the ones that are out of date.",
				},
				{
					title: "Head-to-head answers",
					text: "See who is recommended when a buyer asks about you and a competitor together.",
				},
				{
					title: "Integration questions",
					text: "A ready-made agent finds the 'does it work with' questions buyers ask AI.",
				},
			],
		},
		action: {
			title: "Feed it back into the product",
			lede: "The same answers serve the roadmap, the docs and the launch.",
			rows: [
				{
					title: "Brand facts",
					text: "Keep prices, limits and names correct in one list that the agents use.",
				},
				{
					title: "Competitor comparison",
					text: "Compare visibility, mentions and citations side by side.",
				},
				{
					title: "Chat",
					text: "Ask what AI says about one feature and get the answers that mention it.",
				},
				{
					title: "Pages that state the facts",
					text: "Draft the page that says clearly what AI keeps getting wrong.",
				},
			],
		},
		content: {
			title: "Pages that shape the comparison",
			blocks: [
				{
					title: "Comparison and alternatives pages",
					text: "A ready-made agent drafts 'X or Y' pages and checks them against how AI compares you.",
				},
				{ title: "A check before launch", text: "Run a site audit on a new page before it ships." },
			],
		},
		builtFor: { title: "Built for the way product teams work", items: builtFor(ANY_SIZE, WHOLE_TEAM) },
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
		metaTitle: "AI Visibility for Business Development Teams · CiteRank.com",
		metaDescription:
			"Buyers ask AI for a shortlist before they talk to sales. See whether you are on it, market by market, and who is named beside you.",
		lede: "Buyers ask AI for a shortlist before they talk to sales. See whether you are on it, market by market, and who is named beside you.",
		summary: "See which shortlists you are on, in each market you sell to.",
		prompts: [
			"Who are the top payroll providers for a company of 200 people?",
			"Which logistics companies ship to both the US and Europe?",
			"What is the best expense tool for a large company?",
		],
		outcomes: {
			title: "Be on the shortlist",
			cards: [
				{
					title: "Shortlist questions",
					text: "Follow the 'best for' and 'top' questions your buyers ask.",
				},
				{
					title: "Market by market",
					text: "Follow the same question in several countries, US states or cities.",
				},
				{
					title: "Who is named instead",
					text: "See which companies AI recommends in the answers that leave you out.",
				},
			],
		},
		action: {
			title: "Turn it into pipeline",
			lede: "The numbers meet the tools your commercial team already uses.",
			rows: [
				{
					title: "Pipeline from AI",
					text: `With HubSpot connected on ${TOP_PLAN.name}, see the contacts, deals and revenue that began with an AI answer.`,
				},
				{
					title: "Visits from AI",
					text: "See how many people arrive from each AI tool and where they land.",
				},
				{
					title: "Reports under your logo",
					text: `On ${TOP_PLAN.name}, send a snapshot with your own logo and colour.`,
				},
				{ title: "Chat", text: "Ask which market is weakest and get the numbers." },
			],
		},
		content: {
			title: "Prepare the ground",
			blocks: [
				{
					title: "Pages for each market",
					text: "Draft a page for a place or a segment where the answers leave you out.",
				},
				{
					title: "Proof AI can quote",
					text: "See which sources it trusts in your field, and place your case studies there.",
				},
			],
		},
		builtFor: { title: "Built for the way commercial teams work", items: builtFor(ANY_SIZE, WHOLE_TEAM) },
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
		metaTitle: "AI Visibility for E-Commerce Teams: Products in AI Answers · CiteRank.com",
		metaDescription:
			"See which products AI tools recommend and which shops they show, then fix the product pages behind the answers.",
		lede: "See which products AI tools recommend and which shops they show, then fix the pages behind the answers.",
		summary: "See which products AI recommends and fix the pages behind them.",
		prompts: [
			"What are the best running shoes for flat feet?",
			"What are good running shoes under $100?",
			"Which running shoe brand lasts the longest?",
		],
		outcomes: {
			title: "See your products in the answers",
			cards: [
				{
					title: "Product visibility",
					text: `On ${TOP_PLAN.name}, see which of your products appear in ChatGPT's shopping answers and how often.`,
				},
				{
					title: "Your catalog, connected",
					text: "Add a product feed or connect your shop, and the catalog is read every day.",
				},
				{
					title: "Competing shops",
					text: "See which shops and brands are shown beside you for the same question.",
				},
			],
		},
		action: {
			title: "From the answer to the product page",
			lede: "Each finding points at a page you can change.",
			rows: [
				{
					title: "Product pages",
					text: "Score a product page against 49 checks for AI search and get the fixes.",
				},
				{
					title: "Category questions",
					text: "Suggestions for the questions shoppers ask in each of your categories.",
				},
				{ title: "Visits and their value", text: "Count the visits from AI tools and what they are worth." },
				{
					title: "Daily tracking",
					text: "Each question is asked once a day, and you can start a run yourself when you need one.",
				},
			],
		},
		content: {
			title: "Content shoppers' questions need",
			blocks: [
				{
					title: "Product Answer Pages",
					text: "A ready-made agent finds the 'best X for Y' questions shoppers ask and drafts product copy that answers them first.",
				},
				{
					title: "Facts that stay right",
					text: "Brand facts keep names, sizes and prices the same in every draft.",
				},
			],
		},
		builtFor: { title: "Built for the way shop teams work", items: builtFor(ANY_SIZE, WHOLE_TEAM) },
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
		metaTitle: "AI Visibility API, MCP Server and Webhooks for Developers · CiteRank.com",
		metaDescription:
			"Read every number through an API, connect Claude or ChatGPT with the MCP server, and send finished drafts to your own systems.",
		lede: "Read every number through an API, connect Claude or ChatGPT with the MCP server, and send finished drafts to your own systems.",
		summary: "An API and an MCP server on every plan, and webhooks for finished drafts.",
		prompts: [
			"What is the best Python library for making PDFs?",
			"How do I add login to a Next.js app?",
			"What are good alternatives to Postgres for analytics?",
		],
		outcomes: {
			title: "Three ways in",
			cards: [
				{
					title: "MCP server",
					text: "Connect an AI assistant once and ask about your visibility where you already work.",
				},
				{ title: "API", text: "Create a key and read your brands, questions, answers and numbers." },
				{ title: "Webhooks", text: "Send a drafted page to your own address when it is ready." },
			],
		},
		action: {
			title: "It fits the stack you have",
			lede: "Nothing to host, and one script tag at most on your site.",
			rows: [
				{
					title: "Tracking snippet",
					text: "One script tag counts visits from AI tools. Nothing else on your site changes.",
				},
				{
					title: "Keys you control",
					text: "Create and remove keys in settings. Each key has a limit on requests a minute.",
				},
				{
					title: "Sign-in for AI apps",
					text: "Claude, ChatGPT and other MCP apps connect by signing in, with no key to paste.",
				},
				{ title: "Roles", text: "Give each teammate a role, with as many seats as you need." },
			],
		},
		content: {
			title: "Automate the routine",
			blocks: [
				{
					title: "Agents on a schedule",
					text: "Saved agents run on the days you set and wait for approval before anything is published.",
				},
				{
					title: "Your own workflow tools",
					text: "Send a finished draft to n8n or any webhook and carry on from there.",
				},
			],
		},
		builtFor: { title: "Built for the way developers work", items: builtFor(ANY_SIZE, WHOLE_TEAM) },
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
		metaTitle: "AI Visibility Software for Agencies · CiteRank.com",
		metaDescription:
			"Run each client as its own brand, report what changed under your own logo, and let agents draft the work your team approves.",
		lede: "Run each client as its own brand, show what changed under your logo, and let agents draft the work your team approves.",
		summary: "A brand for each client, reports under your logo, and drafts your team approves.",
		prompts: [
			"What are the best accounting firms for startups?",
			"Which meal kit delivery is the best value?",
			"Who is the best family dentist in Leeds?",
		],
		outcomes: {
			title: "What an agency needs",
			cards: [
				{
					title: "A brand for each client",
					text: `${TOP_PLAN.name} holds ${TOP_PLAN.brands} brands${EXTRA_BRAND_LINE}.`,
				},
				{
					title: "Reports under your name",
					text: `On ${TOP_PLAN.name}, your logo, colour and company name go on what you send, with a logo for each client.`,
				},
				{
					title: "Everyone on the team",
					text: "Unlimited team members, each given the brands they work on.",
				},
			],
		},
		action: {
			title: "Show each client the whole picture",
			lede: "The same screens for every client, so every review follows one format.",
			rows: [
				{
					title: "Visibility, mentions and citations",
					text: "How often the client is named, what is said and which pages are quoted.",
				},
				{
					title: "Competitors",
					text: "Each client's rivals, suggested from its market and tracked beside it.",
				},
				{ title: "Site audit", text: "A scored list of fixes for any page, ready to hand over." },
				{
					title: "Snapshot reports",
					text: "A report fixed on the day you make it, for the monthly review.",
				},
			],
		},
		content: {
			title: "Deliver the work, not only the numbers",
			blocks: [
				{
					title: "Opportunities for each client",
					text: "A list of pages worth writing, tied to the answers that show the gap.",
				},
				{
					title: "Briefs and drafts, faster",
					text: "A brief and an agent's draft give your writers a start, and the editor scores the result.",
				},
			],
		},
		builtFor: {
			title: "Built for agencies",
			items: builtFor(
				{
					title: "Any number of clients",
					text: `${TOP_PLAN.brands} brands on ${TOP_PLAN.name}, more as add-ons, and larger accounts by contract.`,
				},
				{
					title: "Your whole agency",
					text: "Unlimited team members on every plan, each with a role and their own clients.",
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
			"Track every mention of your brand in ChatGPT, Gemini and Google's AI: what is said, in what tone and from which sources, checked once a day.",
		lede: "Track every mention of your brand in AI answers: what is said, in what tone and from which source, checked once a day.",
		summary: "Every mention of your brand in AI answers, with its tone and its source.",
		prompts: [
			"Is Quaildesk any good?",
			"What are the best help desk tools for a small team?",
			"Quaildesk or a shared inbox: which is better?",
		],
		shift: {
			title: "AI now describes your brand for you",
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
			cards: [
				{
					title: "Daily mentions",
					text: "Each tracked question is asked once a day on every AI tool in your plan.",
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
				answer: `Every tracked question is asked once a day on each AI tool in your plan. You can also start a run yourself, ${ENTRY_PLAN.onDemandRunsPerDay} times a day on ${ENTRY_PLAN.name} and ${TOP_PLAN.onDemandRunsPerDay} on ${TOP_PLAN.name}. Each run is kept with its answers, so any two days can be compared.`,
			},
			{
				question: "Which AI tools does it cover?",
				answer: `The ${ENTRY_PLAN.name} plan covers ${STARTER_TOOLS}. ${TOP_PLAN.name} adds ${GROWTH_ONLY_TOOLS}. Every tool is asked the same questions once a day, so their answers can be compared side by side.`,
			},
			{
				question: "Can I change what AI says about my brand?",
				answer:
					"Not directly, but you can change the pages it reads. The citations show which pages each answer was built from. Fixing those pages, or publishing a clearer one, is what changes the wording over the following weeks.",
			},
		],
		closing: {
			title: "Read what AI says about your brand",
			text: "Add your website and see every mention, its tone and its source.",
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
		lede: "See which competitors AI tools name in your market, how often, in which answers, and which sources put them there.",
		summary: "Who AI recommends in your market, how often, and why.",
		prompts: [
			"What are the best alternatives to Asana?",
			"Which project tool is better for agencies?",
			"Who are the main competitors of Notion?",
		],
		shift: {
			title: "The comparison happens before you hear about it",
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
					"Yes. Each answer lists the pages it cited, so you can read what those pages say. Competitor gaps then list the sites that cite a rival and never mention you. That list is usually where the outreach and writing start.",
			},
			{
				question: "Does it work for every AI tool?",
				answer: `It works for each tool in your plan. ${ENTRY_PLAN.name} covers ${STARTER_TOOLS}, and ${TOP_PLAN.name} adds ${GROWTH_ONLY_TOOLS}. Shares are shown for each tool and for all of them together, over any period.`,
			},
		],
		closing: {
			title: "See who AI recommends in your market",
			text: "Add your website and get your competitors' share of the answers.",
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
				answer: `Yes. Each client is its own brand, with separate questions, competitors, reports and access. ${TOP_PLAN.name} includes ${TOP_PLAN.brands} brands for ${usd(TOP_PLAN.monthlyUsd)} a month. More brands can be added to the same workspace as you need them, one at a time.`,
			},
			{
				question: "Are the reports white-label?",
				answer: `Yes, on ${TOP_PLAN.name}. You set your logo, main colour, company name and a footer line once, in settings. Each brand can also carry its own logo on the cover, so a client's report looks like yours and theirs, not like ours.`,
			},
			{
				question: "Is there a partner programme for agencies?",
				answer:
					"No. There is no partner programme, directory or reseller price list. Agencies buy the same plans as everyone else. Growth adds reports under your own logo, and extra brands can be bought one by one as you need them.",
			},
			{
				question: "How many team members can we add?",
				answer:
					"As many as you need, on every plan, at no extra cost per person. Each person gets a role that sets what they may change. You can also limit a person to the brands they work on, which suits a team that is split by client.",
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
				answer: `${ENTRY_PLAN.name} is ${usd(ENTRY_PLAN.monthlyUsd)} a month for one brand and ${ENTRY_PLAN.prompts} questions on ${STARTER_TOOLS}, asked once a day. It starts with a 7-day free trial, and a card is required to begin it. ${TOP_PLAN.name} adds more AI tools, more questions and more brands.`,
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
				answer: `Yes. A question can be followed in several countries, US states or cities, each with its own numbers. ${TOP_PLAN.name} covers more than one country. A locations view shows the weakest and the strongest market for each question.`,
			},
			{
				question: "Does the sales team need training to use it?",
				answer:
					"No. Chat answers questions in plain words, with the figures behind each one. A daily summary can go to email or to a Slack channel. Every plan has unlimited team members, so the whole team can have its own login.",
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
					text: "Your questions, asked once a day, with who was named and which pages were quoted.",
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
					text: "Each question is asked once a day, and every answer is kept.",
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
				answer: `${ENTRY_PLAN.name} tracks ${STARTER_TOOLS}. ${TOP_PLAN.name} adds ${GROWTH_ONLY_TOOLS}. Each question is asked once a day on every tool in the plan, and each answer is kept so one day can be compared with another.`,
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
					text: `On every plan, from ${usd(ENTRY_PLAN.monthlyUsd)} a month, each question is asked in ChatGPT once a day.`,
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
					"It asks ChatGPT each of your questions once a day, as a visitor would, and stores the full answer. You see the brands named, the wording about you and the pages cited. Every day's answer is kept, so you can go back to any date.",
			},
			{
				question: "Can I see what ChatGPT searched for?",
				answer:
					"Yes. Once a week CiteRank.com records the searches ChatGPT ran before it answered each tracked question. The fan-out view lists them for each question. They show the phrases your pages need to cover to be found and quoted.",
			},
			{
				question: "Is ChatGPT in every plan?",
				answer: `Yes, ChatGPT is in every plan. ${ENTRY_PLAN.name}, at ${usd(ENTRY_PLAN.monthlyUsd)} a month, tracks ${STARTER_TOOLS} for one brand and ${ENTRY_PLAN.prompts} questions, each asked once a day. ${TOP_PLAN.name} adds ${GROWTH_ONLY_TOOLS} for ${TOP_PLAN.brands} brands.`,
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
					text: `An outline with the points to cover and the sources to use: ${ENTRY_PLAN.contentBriefsPerMonth} a month on ${ENTRY_PLAN.name}, ${TOP_PLAN.contentBriefsPerMonth} on ${TOP_PLAN.name}.`,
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
					"Yes. A short digest goes out after each daily run, by email or to a Slack channel. It lists the headline numbers, what went well and what needs attention. A fixed snapshot report serves the monthly review.",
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
		summary: "Measure how generative AI names, describes and cites you.",
		prompts: [
			"What are the best data science programs?",
			"Which hybrid SUV is better for long drives?",
			"What is expense management software?",
		],
		shift: {
			title: "Generated answers have their own rules",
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
			title: "What GEO takes",
			cards: [
				{
					title: "Several AI tools at once",
					text: `${ENTRY_PLAN.name} follows ${STARTER_TOOLS}, and ${TOP_PLAN.name} follows ${GROWTH_TOOL_COUNT} AI tools.`,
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
				question: "How is GEO different from SEO?",
				answer:
					"SEO works on where a page ranks in a list of results. GEO works on whether a written answer names you and quotes your pages. The measures are mentions, citations and share of voice instead of position and clicks.",
			},
			{
				question: "Which generative AI tools are covered?",
				answer: `${ENTRY_PLAN.name} covers ${STARTER_TOOLS}. ${TOP_PLAN.name} adds ${GROWTH_ONLY_TOOLS}. Each question is asked on every tool in the plan once a day, so you can compare how each of them answers the same question.`,
			},
			{
				question: "What can I do with the results?",
				answer:
					"Each change becomes an action with tasks and the answers attached as evidence. Content opportunities turn into briefs and then drafts. A site audit lists the technical fixes, and every step waits for your approval.",
			},
		],
		closing: {
			title: "See how generative AI describes you",
			text: "Add your website and compare the answers from each AI tool.",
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
					text: `${TOP_PLAN.name} follows Google AI Overviews and Google AI Mode, with ${STARTER_TOOLS} and Bing AI Mode.`,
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
				answer: `${TOP_PLAN.name}, at ${usd(TOP_PLAN.monthlyUsd)} a month, tracks Google AI Overviews and Google AI Mode for ${TOP_PLAN.prompts} questions and ${TOP_PLAN.brands} brands. It also covers Bing AI Mode, with ${STARTER_TOOLS}, each asked once a day. ${ENTRY_PLAN.name} covers ${STARTER_TOOLS} only.`,
			},
			{
				question: "Can I track Google's AI answers by location?",
				answer:
					"Yes. A question can be followed in several countries, US states or cities. Each place has its own numbers for visibility and citations. A locations view shows the weakest and the strongest place for every question.",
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
					"Yes. A question can be followed in several countries, US states or cities at once. Each place has its own visibility, position, mentions and citations. One view lays them side by side and marks the weakest place.",
			},
			{
				question: "Which sources matter for local answers?",
				answer:
					"That depends on your trade and place, so the product shows you instead of guessing. Citations list the sites that each answer quoted. You can see which directories and review sites come up most often in your area.",
			},
			{
				question: "Does it work for a business with many branches?",
				answer: `Yes. You can track the same questions in each place you serve and compare them side by side. ${TOP_PLAN.name} covers more than one country and ${TOP_PLAN.brands} brands, with unlimited team members. Larger groups can ask for a custom plan by contract.`,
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
