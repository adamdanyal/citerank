import type { AppScreen } from "@/components/app-shot";
import { cents, LOWEST_RATE, OUR_RATE } from "@/components/cost-calculator-rates";
import { SKILL_PICKS } from "@/components/features/data-agents";
import { BRAND } from "@/components/features/sample";
import { MARKET_READ_IN } from "@/data/market-costs";
import {
	type AiTool,
	addOnsOnSale,
	allTools,
	CUSTOM_PLAN,
	ENTRY_PLAN,
	firstCheckTools,
	inEveryPlan,
	PRODUCT_PLANS,
	planTools,
	SLOTS_PER_PACK,
	STARTER_PLAN,
	TOP_PLAN,
	toolNames,
	toolsOnSale,
	usd,
	YEARLY_PERCENT_OFF,
} from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import { glossaryPath } from "@/lib/glossary-paths";
import { NOTIFY_BUTTON, START_NOTE } from "@/lib/sign-up";

/** Which product screen is drawn for a feature; each is built in components/feature-graphics.tsx. */
export type FeatureGraphicKey =
	| "workspace"
	| "platforms"
	| "prompts"
	| "suggestions"
	| "volumes"
	| "fan-out"
	| "mentions"
	| "citations"
	| "traffic"
	| "shopping"
	| "actions"
	| "audit"
	| "competitors"
	| "opportunities"
	| "editor"
	| "plan"
	| "chat"
	| "agents"
	| "skills"
	| "tracker";

/** A drawn sample of one of the app's cards; each is built in components/features. */
export type FeatureFigure =
	| "status-line"
	| "rivals"
	| "by-tool"
	| "changes"
	| "topics"
	| "missing"
	| "sources"
	| "cite-rivals"
	| "cite-questions"
	| "cite-pages"
	| "cite-gaps"
	| "top-actions"
	| "kpis"
	| "content-plan"
	| "brief"
	| "quality"
	| "impact"
	| "quotes"
	| "sentiment"
	| "perception"
	| "beside"
	| "tracked"
	| "volumes"
	| "referrals"
	| "page-status"
	| "bots"
	| "live-visits"
	| "chat-tour"
	| "chat-hub"
	| "chat-report"
	| "chat-content"
	| "chat-questions"
	| "chat-actions"
	| "agent-library"
	| "skill-grid"
	| "skill-areas"
	| "shop-stream"
	| "shop-screen"
	| "shop-questions"
	| "shop-rivals"
	| "shop-products"
	| "shop-merchants"
	| "editor-steps"
	| "fix-heading"
	| "fix-evidence"
	| "fix-schema"
	| "fix-sources"
	| "audit-compare"
	| "audit-trend"
	| "why-score"
	| "basket"
	| "plan-board"
	| "agent-suggestion"
	| "agent-log"
	| "agent-results"
	| "signal-opportunity"
	| "signal-drop"
	| "signal-team"
	| "write-me"
	| "write-agent"
	| "write-team"
	| "library"
	| "prompt-ideas"
	| "fanout-table"
	| "fanout-frequent"
	| "fanout-by-prompt";

/** What stands beside a drawn sample in a section of two halves: a card of ticked points, or of tagged rows. */
export type FeatureAside = {
	kind: "points" | "tags";
	icon?: FeatureIcon;
	title: string;
	items: FeatureItem[];
	note?: string;
};

/** The mark a card opens on, named by what it stands for. */
export type FeatureIcon =
	| "target"
	| "trend"
	| "gauge"
	| "list"
	| "pencil"
	| "lock"
	| "history"
	| "user"
	| "users"
	| "bot"
	| "chat"
	| "code"
	| "download"
	| "eye"
	| "zap"
	| "tag"
	| "plus"
	| "scale"
	| "book"
	| "trophy"
	| "quote"
	| "search"
	| "bag"
	| "box"
	| "ruler"
	| "grid"
	| "sparkles"
	| "clipboard"
	| "chart"
	| "check";

export type FeatureGroup = "analytics" | "action" | "agents" | "trackers";

/** The family of pages a page follows: how its section heads and its steps are set. */
export type FeatureLook = "editorial" | "product" | "tracker" | "platform";

export interface FeatureItem {
	name: string;
	text: string;
	icon?: FeatureIcon;
	/** The AI tool whose own mark opens the card, by its model's name. */
	logo?: string;
	/** One or two words on a small pill beside the name. */
	tag?: string;
	/** Where the card leads, with the words of its link. */
	href?: string;
	link?: string;
	/** A small drawn sample at the foot of the card. */
	figure?: FeatureFigure;
}

/** One of the app's figures as a card: its name, a sample value and what it counts. */
export interface FeatureStat {
	name: string;
	value: string;
	change?: string;
	text: string;
}

export interface FeatureLink {
	title: string;
	href: string;
	kind: "Glossary" | "Guide";
}

/** The card beside a page's headline: one of the app's lists, read out row by row and summed up at its foot. */
export interface FeatureScan {
	icon: FeatureIcon;
	title: string;
	status: string;
	scope: string;
	range: string;
	rows: { name: string; note: string; value: string }[];
	result: { value: string; unit: string; title: string; chips: string[] };
}

/** How a page opens. */
export type FeatureHero =
	/** The words beside a drawn card; `shot` sets the app's own screen under them. */
	| { kind: "scan"; scan: FeatureScan; shot?: boolean }
	| { kind: "figure"; figure: FeatureFigure; shot?: boolean }
	/** The platform page: the words in the middle, then the app's window with its tabs. */
	| { kind: "window" }
	/** A tracker: the words beside the app's screen, its own button and line under them, then three promises. */
	| { kind: "tool"; button: string; note: string; promises: FeatureItem[] };

/** A card that opens on a photo of one of the app's screens. */
export type FeatureShot = FeatureItem & { screen: AppScreen };

interface SectionFrame {
	/** A hairline over the section, where a new part of the page starts. */
	rule?: boolean;
	/** The name a link on the page jumps to. */
	id?: string;
}

/** A page is a list of sections in the order a reader meets them. */
export type FeatureSection = SectionFrame &
	(
		| { kind: "metrics"; title: string; intro?: string; items: FeatureItem[] }
		| { kind: "stats"; title: string; intro?: string; items: FeatureStat[] }
		| {
				kind: "cards";
				title: string;
				intro?: string;
				items: FeatureItem[];
				columns?: 2 | 3 | 4 | 5;
				tint?: boolean;
				center?: boolean;
				/** The cards open on 01, 02 and so on. */
				numbered?: boolean;
				/** The cards stand with no head over them; the title is then read out only. */
				quiet?: boolean;
				/** A link beside the head, to the feature's own page. */
				more?: { href: string; label: string };
				/** Further rows of cards under the first, each under its own small label. */
				groups?: { label: string; items: FeatureItem[] }[];
				/** A chain of steps under the cards. */
				flow?: string[];
				note?: string;
		  }
		| { kind: "roles"; title: string; intro?: string; items: FeatureItem[] }
		| {
				kind: "steps";
				title: string;
				intro?: string;
				items: FeatureItem[];
				note?: string;
				/** Features to go on to, a card each under the steps. */
				slugs?: string[];
				/** The bars under the step cards fill in turn, over and over; in a relay each empties as the next fills. */
				loop?: boolean | "relay";
		  }
		| { kind: "table"; title: string; intro?: string; columns: string[]; rows: string[][]; note?: string }
		/** Plain words under a head: paragraphs, then steps in order. Both take links and bold. */
		| { kind: "prose"; title: string; text: string[]; steps?: string[] }
		| { kind: "split"; title: string; text: string; points?: string[]; graphic: FeatureGraphicKey }
		| { kind: "figure"; title: string; intro?: string; figure: FeatureFigure; note?: string }
		| { kind: "code"; title: string; text: string; code: string; note?: string }
		| { kind: "links"; title: string; intro?: string; slugs: string[]; current?: FeatureItem }
		/** What the page's AI tool costs: the plans that include it, or its add-on. */
		| { kind: "plans"; title: string; intro?: string }
		/** Every AI tool the site lists, each linked to its tracker page; `legend` says what the tags under them mean. */
		| { kind: "tools"; title: string; intro?: string; note?: string; legend?: boolean }
		/** Cards that open on the app's screens; as `steps` they are numbered, with links and a note under them. */
		| {
				kind: "shots";
				title: string;
				intro?: string;
				items: FeatureShot[];
				steps?: boolean;
				links?: { href: string; label: string }[];
				note?: string;
		  }
		/** What the page's AI tool costs beside what other tools charge, then how to start on a card of its own. */
		| { kind: "cost"; title: string; intro?: string; check?: { title: string; text: string } }
		/** For an AI tool that is not running yet: the free first check on the tools that run today, a way to hear when it opens, and three figures. */
		| { kind: "early"; title: string; text: string; counts: FeatureCount[] }
		/** A drawn sample with a card of points beside it. */
		| { kind: "pair"; title: string; intro?: string; figure: FeatureFigure; aside: FeatureAside }
		/** Cells of two, each with its words over a drawn sample. */
		| { kind: "showcase"; title: string; intro?: string; items: (FeatureItem & { figure: FeatureFigure })[] }
		/** The page's subject as one plain question: a short answer, numbered points, then a chain of what follows. */
		| {
				kind: "answer";
				title: string;
				lead: string;
				answer: string;
				items: FeatureItem[];
				closing: { title: string; text: string; flow: string[] };
		  }
		/** The row of AI tools that stands where other pages line up customers' logos. */
		| { kind: "strip"; title: string }
		| { kind: "reading"; title: string; links: FeatureLink[] }
		| { kind: "cta"; title: string; text: string; as?: "card" }
	);

/** An outside source: a sentence of ours that links it, then a line in the source's own words. */
export interface FeatureSource {
	/** The sentence, with the linked words between two bars: "Tone is scored with |sentiment analysis|." */
	text: string;
	href: string;
	quote: string;
	cite: string;
}

export interface FeatureAction {
	href: string;
	label: string;
}

/** A figure under a page's head. One without a value is a plain note. */
export interface FeatureCount {
	value?: string;
	label: string;
}

export interface ProductFeature {
	slug: string;
	group: FeatureGroup;
	/** Short name for cards, breadcrumbs and links. */
	name: string;
	/** H1. */
	title: string;
	/** The words of the title that stand on a band of tint. */
	mark?: string;
	metaTitle: string;
	metaDescription: string;
	/** Hero sentence: a self-contained answer to "what does this do". */
	lede: string;
	/** One sentence for the index card. */
	summary: string;
	graphic: FeatureGraphicKey;
	look?: FeatureLook;
	hero?: FeatureHero;
	/** The head's second button, where it leads somewhere other than the platform overview. */
	second?: FeatureAction;
	/** Short figures in a row under the head's buttons. */
	counts?: FeatureCount[];
	/** A head of words alone, with no screen or card under or beside them. */
	wordsOnly?: boolean;
	/** One outside source on the page's subject, under the questions. */
	source?: FeatureSource;
	/** The AI tool a tracker page is about. */
	tool?: { id: string; label: string };
	/** What the page's AI tool cannot run yet, by name. The page then offers to say when it is ready, where the others offer the free first check. */
	soon?: string;
	sections: FeatureSection[];
	faqs: FaqItem[];
}

const LITE = ENTRY_PLAN.name;
const LITE_PRICE = usd(ENTRY_PLAN.monthlyUsd);
const STARTER = STARTER_PLAN.name;
const GROWTH = TOP_PLAN.name;
const STARTER_PRICE = usd(STARTER_PLAN.monthlyUsd);
const GROWTH_PRICE = usd(TOP_PLAN.monthlyUsd);
const CUSTOM = CUSTOM_PLAN.name;
const CUSTOM_PRICE = usd(CUSTOM_PLAN.fromMonthlyUsd);
const LITE_TOOLS = toolNames(planTools(ENTRY_PLAN));
const STARTER_TOOLS = toolNames(planTools(STARTER_PLAN));
const GROWTH_TOOL_COUNT = planTools(TOP_PLAN).length;
const GROWTH_ONLY_TOOLS = toolNames(planTools(TOP_PLAN).filter((tool) => tool.tier === "growth"));
const ADD_ON_TOOL_COUNT = toolsOnSale().length - GROWTH_TOOL_COUNT;
const ANSWER_RATE = cents(OUR_RATE.monthly);
const RATE_NOTE = LOWEST_RATE ? ", the lowest of the tools we compared" : ", from the public plan prices";
const PAID_PLANS = `${STARTER} and ${GROWTH}`;
const RUNS = `${STARTER_PLAN.onDemandRunsPerDay} times a day on ${STARTER} and ${TOP_PLAN.onDemandRunsPerDay} on ${GROWTH}`;

const term = (slug: string, title: string): FeatureLink => ({ kind: "Glossary", title, href: glossaryPath(slug) });

const WHO_WRITES: FeatureItem[] = [
	{ name: "You", text: "Write in the editor yourself, with the brief and the sources beside the page." },
	{ name: "The content agent", text: "It drafts the page from your data, and its changes wait for you." },
	{ name: "A colleague", text: "A teammate takes the page, and everyone sees who is on it." },
];

const PAGE_TYPES: FeatureItem[] = [
	{
		name: "Step-by-step guides",
		icon: "list",
		text: "Clear steps AI can lift whole for questions that ask how something is done.",
	},
	{
		name: "Comparison pages",
		icon: "scale",
		text: "The differences between two options, set out so AI can quote them when people weigh up a choice.",
	},
	{
		name: "Alternatives pages",
		icon: "users",
		text: "Your product beside the well-known options people look at in its place.",
	},
	{
		name: "Best-of lists",
		icon: "trophy",
		text: "Options ranked in a numbered list, with a table of how each one compares.",
	},
	{
		name: "FAQ pages",
		icon: "chat",
		text: "Direct answers to common questions, in the form people ask them of AI.",
	},
	{
		name: "Buying guides",
		icon: "bag",
		text: "What to choose and why, for shoppers weighing up the products in a category.",
	},
	{
		name: "Product pages",
		icon: "box",
		text: "Clear product facts at the top of the page, where AI reads them first.",
	},
	{
		name: "Feature pages",
		icon: "sparkles",
		text: "One feature at a time, with what it does and who it is for.",
	},
	{ name: "Pricing pages", icon: "tag", text: "Plans and prices set out plainly, so AI quotes the right figure." },
	{
		name: "Case studies",
		icon: "book",
		text: "What a customer did and what changed, the first-hand proof AI looks for.",
	},
	{
		name: "Landing pages",
		icon: "target",
		text: "A page for one need or one audience, built around the prompts behind it.",
	},
	{
		name: "Blog posts",
		icon: "pencil",
		text: "Articles that answer a topic in depth, with a heading for each search AI runs.",
	},
];

const FEATURES: ProductFeature[] = [
	{
		slug: "answer-engine-insights",
		source: {
			text: "Research on |generative engine optimization| found that how visible a site is in AI answers can be measured, and raised.",
			href: "https://arxiv.org/abs/2311.09735",
			quote:
				"Generative Engines typically satisfy queries by synthesizing information from multiple sources and summarizing them using LLMs.",
			cite: 'Aggarwal et al., "GEO: Generative Engine Optimization" (arXiv:2311.09735)',
		},
		group: "analytics",
		name: "Visibility",
		title: "See where AI names your brand, and why",
		mark: "names your brand",
		metaTitle: "Answer Engine Insights: AI Visibility Analytics · CiteRank.com",
		metaDescription:
			"One overview of how AI answers treat your brand: a visibility score, mentions, citations, tone and share of voice, with the reasons each one moved.",
		lede: "The Visibility overview reads every answer your tracked questions got. It shows your score, who is named beside you, which AI tool is weakest and what moved since the last period.",
		summary: "Your daily view of how AI answers treat your brand, with the reasons behind every change.",
		graphic: "workspace",
		hero: {
			kind: "scan",
			shot: true,
			scan: {
				icon: "chart",
				title: "AI visibility",
				status: "Next run in 13h",
				scope: `${BRAND} · 50 questions`,
				range: "Last 30 days",
				rows: [
					{ name: "ChatGPT · 68.4", note: "Coverage 96% · share of voice 23.9% · avg. #1.4", value: "+5.1" },
					{ name: "Gemini · 63.0", note: "Coverage 94% · share of voice 21.2% · avg. #1.5", value: "+2.4" },
					{
						name: "Google AI Overviews · 57.8",
						note: "Coverage 90% · share of voice 18.6% · avg. #1.7",
						value: "+0.9",
					},
					{ name: "Google AI Mode · 55.1", note: "Coverage 88% · share of voice 17.4% · avg. #1.6", value: "−1.3" },
					{ name: "Why it changed", note: "Pricing +7.8 · ChatGPT +5.1 · Data residency −1.4", value: "3 gains" },
				],
				result: {
					value: "61.7",
					unit: "visibility",
					title: "#1 of 5 brands",
					chips: ["+4.2 in 30 days", "95% coverage", "20.7% share of voice", "4.5 pts ahead"],
				},
			},
		},
		sections: [
			{
				kind: "figure",
				title: "Know where you stand in one line",
				intro: `Every tracked question is asked once a day, or every 7 days on ${LITE}, and each answer is read for your brand. The top of the overview then says it in one line you can read in five seconds: your score, your place, the gap to the next brand and what moved most.`,
				figure: "status-line",
			},
			{
				kind: "stats",
				title: "Nine figures on one page",
				intro:
					"No more adding numbers up from different tools. Every figure sits on one page, set against the period before, and a Formulas panel shows how each one is counted.",
				items: [
					{
						name: "Visibility",
						value: "61.7",
						change: "+4.2",
						text: "One score from 0 to 100 for how often and how early answers name you, with your place among the brands you track.",
					},
					{
						name: "Coverage",
						value: "95%",
						change: "+5",
						text: "The share of your tracked questions where at least one answer names you.",
					},
					{
						name: "Share of voice",
						value: "20.7%",
						change: "+0.2",
						text: "Your mentions out of all mentions of the brands you track.",
					},
					{
						name: "Mentions · Citations",
						value: "412 · 96",
						text: "How often answers name your brand, and how often they show one of your pages as a source.",
					},
					{
						name: "Citation rate",
						value: "32%",
						change: "+3",
						text: "The share of answers that cite one of your pages.",
					},
					{
						name: "Avg. position · Net sentiment",
						value: "#1.5 · +72",
						text: "Where you are named when an answer lists brands, and how much of what AI says about you is positive.",
					},
				],
			},
			{
				kind: "figure",
				title: "See who is named ahead of you",
				intro:
					"Pin up to five competitors and follow their lines beside yours. The leaderboard gives each brand its score, change, coverage and share of voice, and names the AI tool where the brand above leads you most. For a question-by-question view, open [competitor tracking](/features/competitor-tracking-benchmarking).",
				figure: "rivals",
			},
			{
				kind: "figure",
				title: "Compare the AI tools side by side",
				intro: `ChatGPT, Gemini and Google's AI often disagree about who to recommend. One table gives each AI tool its own visibility, coverage, share of voice and position, so you know where to work first. ${STARTER} tracks ${STARTER_TOOLS}, and ${GROWTH} tracks ${GROWTH_TOOL_COUNT} AI tools.`,
				figure: "by-tool",
			},
			{
				kind: "figure",
				title: "See why your score moved",
				intro:
					"A score that goes up or down says little alone. The overview splits every change into the AI tools, topics and questions behind it, each with its score before and after, so you can explain the number and act on it.",
				figure: "changes",
			},
			{
				kind: "figure",
				title: "Find the topics where competitors lead",
				intro:
					"One table sets your score in each topic beside each competitor's and shows the gap to the leader. Keep the topics you lead, and take the widest gap as the next page to write.",
				figure: "topics",
			},
			{
				kind: "figure",
				title: "Track the questions you are missing",
				intro:
					"Suggested topics and questions you do not follow yet, each with an estimated monthly volume and the brand that leads it today. Track them in one click, send them to the [Action Center](/features/ai-search-actions-kpis-action-center) or ask for a content suggestion.",
				figure: "missing",
			},
			{
				kind: "steps",
				rule: true,
				title: "How CiteRank.com measures your visibility",
				items: [
					{ name: "Choose questions", text: "The questions your buyers ask, by topic and country." },
					{
						name: "Ask",
						text: `Each one is asked once a day on every AI tool in your plan, or every 7 days on ${LITE}.`,
					},
					{ name: "Read", text: "Each answer is checked for brands, links and position." },
					{ name: "Score", text: "Figures add up by AI tool, topic and brand." },
					{ name: "Explain", text: "Every change is traced to what caused it." },
					{ name: "Act", text: "Track new questions, or send the work to your team." },
				],
				note: "The score is 60% mention rate, 25% citation rate and 15% position, and the Formulas panel shows how every figure is counted.",
			},
			{
				kind: "roles",
				title: "Made for owners and marketing teams",
				intro: "One page, read differently by each team.",
				items: [
					{
						name: "Owners and growth leads",
						text: "See in one line whether AI names you more than last month, and which AI tool made the difference.",
					},
					{
						name: "SEO and AEO teams",
						text: "Follow coverage and position for each question, and find the AI tool that lags behind the rest.",
					},
					{
						name: "Writers and editors",
						text: "Take the topics where a competitor leads as a ready list of pages to write next.",
					},
					{
						name: "Brand and press teams",
						text: "Report share of voice and tone against competitors, with an export or a ready report.",
					},
				],
			},
			{
				kind: "cta",
				title: "See where AI recommends you, and where it does not",
				text: "Add your brand, your competitors and the questions your buyers ask. CiteRank.com shows your visibility after every run, and what to do next.",
			},
			{
				kind: "reading",
				title: "Read more",
				links: [
					term("ai-visibility-score", "What a visibility score is"),
					term("share-of-voice", "What share of voice means in AI search"),
					term("ai-visibility", "What AI visibility is"),
				],
			},
		],
		faqs: [
			{
				question: "What is AI search analytics?",
				answer:
					"AI search analytics measures how AI answers treat your brand. It counts how often answers name you, cite your pages and place you ahead of competitors. CiteRank.com asks your tracked questions every day and reads each answer.",
			},
			{
				question: "What does answer engine insights show?",
				answer:
					"It is the overview of how AI answers treat your brand. It shows a visibility score, mentions, citations, tone and share of voice for the period you pick. Each figure opens the real answers it was counted from.",
			},
			{
				question: "What should an answer engine insights tool show?",
				answer:
					"It should show a score, the answers behind it and the reason for each change. Look for a leaderboard of competitors, a table for each AI tool and a view by topic. You should be able to open any figure and read the answers.",
			},
			{
				question: "How is the visibility score calculated?",
				answer:
					"The score runs from 0 to 100. Sixty percent comes from how many answers name you, a quarter from how many cite your pages, and the rest from how early you are named. A score of 0 means no answer named or cited you.",
			},
			{
				question: "Which figures belong on an AI visibility dashboard?",
				answer:
					"Nine figures cover it: visibility, mentions, citations, net sentiment, tracked questions, coverage, share of voice, average position and citation rate. Each is set against the period before. A rate built on few answers says so.",
			},
			{
				question: "How do I track share of voice against competitors?",
				answer:
					"Add your competitors, and each answer is checked for their names as well as yours. Share of voice is your mentions out of all mentions of the brands you track. The leaderboard and the table of AI tools show it for each period.",
			},
			{
				question: "How is AI visibility different from website traffic?",
				answer:
					"AI visibility counts how often you appear inside AI answers, often with no click at all. Website traffic counts the visits that follow. AI traffic analytics shows those visits, so the two together give the whole picture.",
			},
			{
				question: "Which AI tools does the overview cover?",
				answer: `On ${STARTER} you track ${STARTER_TOOLS}. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}, which makes ${GROWTH_TOOL_COUNT} tools in all. Each tool has its own row in the table, so you can see where you are weakest.`,
			},
			{
				question: "When do the figures refresh?",
				answer: `Every tracked question is asked once a day, or every 7 days on ${LITE}, and the figures follow that run. You can also start a run yourself, ${RUNS}. A rate built on fewer than 20 answers is marked as a low sample.`,
			},
		],
	},
	{
		slug: "prompt-generator",
		source: {
			text: "Finding questions to track is the AI search form of |keyword research|: learn what people really ask before you choose what to follow.",
			href: "https://en.wikipedia.org/wiki/Keyword_research",
			quote:
				"a practice search engine optimization (SEO) professionals use to find and analyze search terms that users enter into search engines",
			cite: 'Wikipedia, "Keyword research"',
		},
		look: "product",
		group: "analytics",
		name: "Prompt suggestions",
		title: "Find the questions worth tracking next",
		mark: "worth tracking next",
		metaTitle: "Prompt Generator: Find AI Search Questions to Track · CiteRank.com",
		metaDescription:
			"Suggested questions to track in AI search, from your Search Console and Analytics data, your product catalog and AI research on your brand.",
		lede: "The prompt generator suggests new questions to follow, from your own search data, your product catalog and AI research on your brand. Each one says why it is worth a place on your list.",
		summary: "Suggested questions to track, each with a topic, a reason and the evidence behind it.",
		graphic: "suggestions",
		sections: [
			{ kind: "strip", title: "The AI tools tracked today" },
			{
				kind: "pair",
				title: "Which prompts should you track next?",
				intro:
					"The ones your buyers already ask. Suggestions are built from your Search Console or Google Analytics data and from AI research on your category, and each one explains itself so you can decide in seconds.",
				figure: "prompt-ideas",
				aside: {
					kind: "points",
					icon: "sparkles",
					title: "Every suggestion explains itself",
					items: [
						{ name: "A topic.", text: "Where the prompt fits in your list, so related prompts stay together." },
						{
							name: "The evidence.",
							text: "Impressions from Search Console when the query already reaches your site, or an estimated AI volume.",
						},
						{ name: "A reason.", text: "One plain line on why the prompt matters for your brand." },
						{
							name: "Where it came from.",
							text: "Search Console, Google Analytics or AI research, shown on every row.",
						},
					],
				},
			},
			{
				kind: "cards",
				title: "Real demand, AI research and your own list",
				intro:
					"Mix all three. Every prompt ends up in the same tracked list with the same figures, however it arrived.",
				items: [
					{
						name: "Search Console or Google Analytics",
						icon: "search",
						text: "Queries and pages that already bring visitors to your site, turned into the questions people ask AI.",
					},
					{
						name: "AI research",
						icon: "sparkles",
						text: "AI reads your brand, your topics and the answers already tracked, and suggests the prompts you are missing.",
					},
					{
						name: "Your own prompts",
						icon: "plus",
						text: "Add one prompt or import up to 1,000 from a file, then pick its topic and the AI tools it runs on.",
					},
				],
			},
			{
				kind: "steps",
				title: "What happens after you add a prompt?",
				intro:
					"It joins your tracked prompts and is asked on the AI tools in your plan. From then on it gets visibility, citations, volume and AI searches like every other prompt.",
				loop: true,
				items: [
					{
						name: "Review and add",
						text: "Read the reason, check the topic and the evidence, then add one prompt or the whole list.",
					},
					{
						name: "Measure it",
						text: "After its first run the prompt shows visibility, mentions, citations, position and an estimated AI volume.",
					},
					{
						name: "Act on it",
						text: "A prompt you lose can become a content opportunity, and the searches behind each answer show what a page must cover.",
					},
				],
				slugs: [
					"content-intelligence-optimization",
					"content-plan-workflows",
					"agentic-content-editor",
					"answer-engine-insights",
				],
			},
			{
				kind: "links",
				title: "How does the prompt generator fit with the rest?",
				intro:
					"Three views of the same prompts: which to add, how you do on them, and what AI searches while answering them.",
				slugs: ["prompt-monitoring-volumes", "query-fan-out"],
				current: {
					name: "Prompt suggestions",
					icon: "sparkles",
					text: "Suggests prompts from your search data and AI research, each with a reason.",
				},
			},
			{
				kind: "cta",
				as: "card",
				title: "Make every prompt you win count",
				text: "Each prompt you win brings more mentions, more citations and more buyers. CiteRank.com keeps finding the next one.",
			},
		],
		faqs: [
			{
				question: "What does the prompt generator do?",
				answer:
					"A prompt is a question your buyers ask an AI tool. The generator suggests new questions for you to track, each with a topic label and a short reason. You choose which of them join your list and which you dismiss.",
			},
			{
				question: "Which sources feed the suggestions?",
				answer:
					"They come from four places: AI research on your brand, your Search Console queries, your Google Analytics pages and, for a shop, your product catalog. Each row shows its evidence. A filter shows one source at a time.",
			},
			{
				question: "What comes with each suggestion?",
				answer:
					"Each one has a topic label and one line on why it matters for your brand. A suggestion from Search Console shows its impressions over 28 days. One from AI research shows an estimated monthly AI volume as a range.",
			},
			{
				question: "How do I add suggested prompts?",
				answer:
					"Click the plus sign to add one, edit its wording first, or add the whole list at once. A suggestion you do not want can be dismissed. New prompts get their first answers with the next daily run, on each AI tool in your plan.",
			},
			{
				question: "How many suggestions do I get?",
				answer:
					"Each refresh writes up to 100 ideas, or 50 on a plan that tracks 50 questions. The list is kept until you add or dismiss its entries. Questions you already track are left out, so nothing appears on the list twice.",
			},
			{
				question: "Do I need Search Console or Google Analytics?",
				answer:
					"No. Without them, suggestions come from AI research on your brand, your topics and the answers already tracked. Once you connect either one, a share of each refresh is drawn from your own search and visit data.",
			},
			{
				question: "Can I add my own prompts?",
				answer:
					"Yes. Add one prompt at a time, or import up to 1,000 at once from a file or a pasted list. Each one gets a topic and the AI tools it runs on, and is tracked from then on just like the prompts you add from suggestions.",
			},
			{
				question: "What are topic suggestions?",
				answer:
					"They are ideas for new topics to group your prompts under, written by AI from your brand. Add one with a click, then assign prompts to it. Topics you already track and ideas you dismissed are never suggested to you again.",
			},
			{
				question: "How do I know which prompts are worth tracking?",
				answer:
					"Start with the questions your buyers really ask: the ones with impressions in Search Console, or the highest estimated volume. Then add the ones where a rival is named and you are not. Each reason tells you why it matters.",
			},
			{
				question: "Do suggestions count toward my plan?",
				answer: `Only the questions you add to your list are counted, never the suggestions themselves. ${LITE} tracks ${ENTRY_PLAN.prompts} questions, ${STARTER} ${STARTER_PLAN.prompts} and ${GROWTH} ${TOP_PLAN.prompts}. When your plan is full, the page tells you so before anything is added to it.`,
			},
		],
	},
	{
		slug: "prompt-monitoring-volumes",
		source: {
			text: "In the |GEO study|, visibility is measured one query at a time, which is how CiteRank.com scores each question you track.",
			href: "https://arxiv.org/abs/2311.09735",
			quote:
				"a new paradigm of search engines that use generative models to gather and summarize information to answer user queries",
			cite: 'Aggarwal et al., "GEO: Generative Engine Optimization" (arXiv:2311.09735)',
		},
		look: "product",
		group: "analytics",
		name: "Prompts",
		title: "Track every question, and how many people ask it",
		metaTitle: "Prompt Tracking and AI Search Volumes · CiteRank.com",
		metaDescription:
			"Track the questions buyers ask AI tools: visibility, mentions, citations and position for each one, with an estimated monthly AI search volume.",
		lede: "Tracked prompts lists each question you follow with its visibility, mentions, citations and position on every AI tool, beside an estimate of how many people ask it each month.",
		summary: "Every tracked question with its results, its answers and an estimated monthly volume.",
		graphic: "prompts",
		mark: "every question",
		sections: [
			{ kind: "strip", title: "The AI tools tracked today" },
			{
				kind: "pair",
				title: "How visible are you for the questions buyers ask AI?",
				intro: `CiteRank.com asks each tracked question on every AI tool in your plan once a day, or every 7 days on ${LITE}, and keeps the answer. For each question you see whether you were **named**, whether your pages were **cited**, where you appeared and how many people ask it.`,
				figure: "tracked",
				aside: {
					kind: "points",
					icon: "eye",
					title: "Every answer, run by run",
					items: [
						{
							name: "Results for every question.",
							text: "Visibility, mentions, citations and position over 24 hours, 7, 30 or 90 days, or your own dates.",
						},
						{ name: "By AI tool.", text: "Open a question to read the answer each AI tool gave." },
						{
							name: "Every run kept.",
							text: "The answers themselves, run by run, so you can see when something changed.",
						},
						{
							name: "By place.",
							text: "The same question tracked in several countries, US states or cities.",
						},
					],
				},
			},
			{
				kind: "pair",
				title: "How many people ask AI this question?",
				intro:
					"No AI tool publishes how often a question is asked, so CiteRank.com estimates it. Each volume is shown as a **range** and marked as an estimate, so you can tell which questions matter most.",
				figure: "volumes",
				aside: {
					kind: "tags",
					icon: "chart",
					title: "How the estimate works",
					items: [
						{
							name: "Step 1",
							text: "Each question is matched to five related keywords and their monthly Google searches.",
						},
						{ name: "Step 2", text: "Their median is multiplied by the share of searches that now get an AI answer." },
						{
							name: "Result",
							text: "A monthly range with a confidence level, for ranking questions, not a measured count.",
						},
					],
				},
			},
			{
				kind: "figure",
				title: "Which topics do you own, and which does a competitor take?",
				intro:
					"Group questions into topics and read your score in each one beside your competitors', with the gap to the leader. Topic suggestions name the themes you do not cover yet.",
				figure: "topics",
			},
			{
				kind: "links",
				title: "Where do your questions come from, and what do AI tools search for them?",
				intro:
					"Three views of the same questions: which ones to add, how you do on them, and what AI tools search while answering them.",
				current: {
					name: "Prompts",
					icon: "chart",
					text: "Visibility, mentions, citations and position for every question, with an estimated AI volume beside it.",
				},
				slugs: ["prompt-generator", "query-fan-out"],
			},
			{
				kind: "cta",
				as: "card",
				title: "Track the questions your buyers ask",
				text: "Pick your questions from the suggestions and read the first answers the same day.",
			},
		],
		faqs: [
			{
				question: "What does prompt tracking record?",
				answer:
					"Prompt tracking asks the AI tools the same questions every day and records each answer. You see whether your brand was named, what was said about it and which pages were cited. The history shows how that changes over time.",
			},
			{
				question: "Which figures do I get for each question?",
				answer:
					"Each question shows its visibility, mentions, citations and average position. Open it to read the answer from every AI tool, run by run. When it has a volume, a card shows the estimated AI searches a month.",
			},
			{
				question: "How is AI search volume estimated?",
				answer:
					"It starts from the monthly Google searches for five keywords related to the question. Their median is multiplied by the share of searches that now get an AI answer, 45% by default. The result is shown as a range.",
			},
			{
				question: "How many tracked questions does a plan include?",
				answer: `${STARTER} tracks ${STARTER_PLAN.prompts} questions once a day on ${STARTER_TOOLS}, and ${LITE} ${ENTRY_PLAN.prompts} every 7 days on ${LITE_TOOLS}. ${GROWTH} tracks ${TOP_PLAN.prompts} questions on ${GROWTH_TOOL_COUNT} AI tools and can buy more tracking in packs of ${SLOTS_PER_PACK}. A question tracked in two countries counts as two toward your plan.`,
			},
			{
				question: "What are topics?",
				answer:
					"Topics group related questions, such as pricing or set-up. For each topic you see your score beside your competitors' and the gap to the leader. That tells you where you lead and which theme to write about next.",
			},
			{
				question: "Does it suggest new questions to track?",
				answer:
					"Yes. Question suggestions come from your Search Console data, your catalog and AI research on your brand. Topic suggestions name the themes you do not cover yet, and you can track any of them with one click.",
			},
			{
				question: "How often are questions asked?",
				answer: `Each tracked question is asked once a day on every AI tool in your plan, or every 7 days on ${LITE}, and every run is kept. You can also start a run yourself, ${RUNS}. Past answers stay, so you can compare any two periods.`,
			},
			{
				question: "Is the AI volume a measured count?",
				answer:
					"No. No AI tool publishes how often a question is asked, so every volume is an estimate. It is shown as a range with a confidence level and marked as an estimate, so use it to rank questions, not to forecast traffic.",
			},
			{
				question: "Which AI tools can I track questions on?",
				answer: `${STARTER} tracks questions on ${STARTER_TOOLS}. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}, which makes ${GROWTH_TOOL_COUNT} AI tools in all. More AI tools can be added on ${GROWTH} as paid add-ons, on the same questions.`,
			},
			{
				question: "Can I filter by date and location?",
				answer: `Yes. Pick the last day, 7 days, 30 days, 90 days or your own dates, and every figure follows that range. On ${GROWTH}, a question can be tracked in more than one country, and a filter shows each place on its own.`,
			},
			{
				question: "How does question tracking link to the rest of CiteRank.com?",
				answer:
					"Each tracked question feeds your visibility score, the competitor views and the content plan. A weak question can become an action or a content suggestion in one click. The pages AI cites for it are listed on the Citations tab.",
			},
		],
	},
	{
		slug: "query-fan-out",
		source: {
			text: "Fan-out is a relative of |query expansion|, an older search method that rewrites one query into several to find more of the right pages.",
			href: "https://en.wikipedia.org/wiki/Query_expansion",
			quote:
				"Query expansion (QE) is the process of reformulating a given query to improve retrieval performance in information retrieval operations",
			cite: 'Wikipedia, "Query expansion"',
		},
		group: "analytics",
		name: "Query fan-outs",
		title: "Query fan-out: the searches AI runs before it answers",
		mark: "Query fan-out",
		metaTitle: "Query Fan-Out: The Searches Behind AI Answers · CiteRank.com",
		metaDescription:
			"See the web searches ChatGPT ran behind your tracked questions, how often each ran and which questions it came from, and turn them into pages.",
		lede: "Query fan-out is the set of web searches an AI tool runs before it writes an answer. CiteRank.com shows which ones ran for each tracked prompt, so you can cover them, track them and earn the citation.",
		summary: "The web searches ChatGPT ran behind your tracked questions, by frequency and by question.",
		graphic: "fan-out",
		hero: { kind: "figure", figure: "fanout-table" },
		sections: [
			{
				kind: "steps",
				title: "One prompt can start many hidden searches",
				intro:
					"**What is query fan-out?** It is how an AI tool turns one question into several narrower web searches before it answers. Those searches decide which pages, brands and sources the answer is built from.",
				items: [
					{ name: "The prompt", text: "Someone asks a broad question, such as which tool to buy." },
					{ name: "The searches", text: "AI breaks it into narrower searches of its own." },
					{ name: "The sources", text: "Pages, forums, videos and reviews come back from those searches." },
					{ name: "The weighing", text: "AI compares what it found and puts it together." },
					{ name: "The answer", text: "Brands, products and citations appear in what it writes." },
				],
			},
			{
				kind: "showcase",
				rule: true,
				title: "Look across all your prompts, or one prompt at a time",
				intro:
					"High frequency shows the searches that come back again and again across your prompts. By prompt shows the exact searches behind each tracked prompt.",
				items: [
					{
						name: "Find the searches AI keeps running",
						text: "See the searches AI repeats across many answers. They point to the themes, comparisons and questions your pages should cover.",
						figure: "fanout-frequent",
					},
					{
						name: "See how each answer was researched",
						text: "Open any tracked prompt to see the searches it started, which engine ran them, their intent and how often each one ran.",
						figure: "fanout-by-prompt",
					},
				],
			},
			{
				kind: "cards",
				rule: true,
				title: "Turn the searches into more AI answers won",
				intro:
					"Query fan-out ties your tracked prompts to your content, your citations and your competitors, so the searches turn into work you can measure.",
				numbered: true,
				items: [
					{
						name: "Find pages to write",
						tag: "Content opportunities",
						text: "Turn searches AI keeps running into new guides, comparisons, FAQ pages or supporting pages.",
					},
					{
						name: "Improve the pages you have",
						tag: "Content editor",
						text: "Add the missing subtopics, comparisons, facts and direct answers to the page that targets the prompt.",
					},
					{
						name: "Track new demand",
						tag: "Prompt tracking",
						text: "Add a search to your tracked prompts with + and measure your mentions, citations and rivals on it.",
					},
					{
						name: "Find the sources AI uses",
						tag: "Citations",
						text: "Track a search to see which forums, videos, review sites and articles AI cites for it.",
					},
					{
						name: "Spot where rivals lead",
						tag: "Competitors",
						text: "See the searches where a rival's brand keeps coming up and yours does not.",
					},
					{
						name: "Read the intent",
						tag: "Intent",
						text: "Tell comparison, best-of, how-to and pricing searches apart before you plan a page.",
					},
				],
			},
			{
				kind: "steps",
				rule: true,
				title: "From a search AI ran to a result you can measure",
				intro:
					"Query fan-out turns what AI looks up into prompts to track, pages to write and citations to win, and each one can be measured.",
				items: [
					{ name: "Observe", text: "Read the searches behind your tracked answers." },
					{ name: "Prioritize", text: "Start with the most frequent and the most commercial." },
					{ name: "Track", text: "Add the searches that matter as prompts, with one click." },
					{ name: "Improve", text: "Write or change the page so it covers them." },
					{ name: "Measure", text: "Follow mentions, citations and rivals on them." },
				],
			},
			{
				kind: "cta",
				title: "See the searches behind every AI answer",
				text: "Find the searches AI runs for your prompts, track the ones that matter and turn them into pages AI cites.",
			},
			{ kind: "strip", title: "The AI tools tracked today" },
		],
		faqs: [
			{
				question: "What does query fan-out mean?",
				answer:
					"Query fan-out is what an AI tool does before it answers. It turns one question into several narrower web searches and reads the pages they return. The answer and its citations are then built from those pages.",
			},
			{
				question: "How does CiteRank.com see these searches?",
				answer:
					"It reads them from the answers to your tracked prompts, so they are searches AI really ran and not guesses. They are listed on the Fan-outs tab of the Prompts page. Each one shows how often it ran over the dates you pick.",
			},
			{
				question: "Which AI tools share their searches?",
				answer:
					"New searches come from ChatGPT, which shares them on a sample of days. Gemini, Google AI Overviews, Google AI Mode, Bing AI Mode and Meta AI do not share theirs. Their chips on the tab say so, with the reason.",
			},
			{
				question: "What does the high frequency view show?",
				answer:
					"It lists every search behind your tracked questions, the most common first. Each row shows how often it ran, which questions it came from and its intent. A search box and a date range help you narrow the list.",
			},
			{
				question: "What does the by prompt view show?",
				answer:
					"It lists your tracked prompts, each with how many of its answers ran a search and how many searches they ran. Open a prompt to see its searches. Each one shows the engine, how many times it ran and its intent.",
			},
			{
				question: "Can I track a search as a question?",
				answer:
					"Any search on the list can be added to your tracked questions in one step. It then gets its own answers, figures and history on every AI tool in your plan. It counts toward your plan like any other question.",
			},
			{
				question: "How does query fan-out help my content?",
				answer:
					"The searches show what AI looks up before it names a brand. Give each one a heading or a clear answer on the page that targets the prompt, and your page covers what AI wants to know. Searches it misses show what to add.",
			},
			{
				question: "Can query fan-out help me earn citations?",
				answer:
					"Yes. AI cites the pages it finds through these searches, so a page that answers them well has a better chance of being cited. Track a search to see which pages and sites AI cites for it, and whether yours is one.",
			},
			{
				question: "Can I use it to research competitors?",
				answer:
					"Yes. Track a search as a prompt, and you see which brands AI names for it and which sites it cites. Where a rival keeps appearing on searches that leave you out, you know which pages and sites to work on first.",
			},
			{
				question: "Why does the tab open on seven days?",
				answer:
					"One day of answers holds only a few searches, so a week gives a truer picture of what AI looks up. You can switch to 24 hours, 30 or 90 days, or dates of your own. The range you pick carries over between tabs.",
			},
		],
	},
	{
		slug: "ai-brand-mentions-sentiment",
		source: {
			text: "Tone is scored with |sentiment analysis|, the method companies already use to read reviews and survey answers.",
			href: "https://en.wikipedia.org/wiki/Sentiment_analysis",
			quote:
				"Sentiment analysis is widely applied to voice of the customer materials such as reviews and survey responses",
			cite: 'Wikipedia, "Sentiment analysis"',
		},
		group: "analytics",
		name: "Mentions",
		title: "Read what AI says about you, word for word",
		metaTitle: "AI Brand Mentions and Sentiment Tracking · CiteRank.com",
		metaDescription:
			"Every AI answer that names your brand: the exact sentence, its tone, your position among competitors and the words AI uses beside your name.",
		lede: "The Mentions tab shows every answer that names your brand, the sentence that does it, its tone, and the competitors named beside you.",
		summary: "Every mention of your brand in AI answers, its tone and the words used beside your name.",
		graphic: "mentions",
		mark: "word for word",
		hero: {
			kind: "scan",
			shot: true,
			scan: {
				icon: "quote",
				title: "AI brand mentions",
				status: "Tracking 5 AI tools",
				scope: `${BRAND} · 50 questions`,
				range: "Last 30 days",
				rows: [
					{ name: "ChatGPT · #1 of 4", note: "“…is the easiest to set up for small teams…”", value: "Positive" },
					{ name: "Gemini · #1 of 2", note: "“…costs less per seat than Queueloft…”", value: "Neutral" },
					{
						name: "Google AI Overviews · #1 of 3",
						note: "“…picks include Quaildesk for fast set-up…”",
						value: "Positive",
					},
					{ name: "Google AI Mode · #2 of 5", note: "“…keeps its free plan to three agents…”", value: "Neutral" },
					{ name: "Bing AI Mode · #1 of 4", note: "“…a shared inbox on every plan…”", value: "Positive" },
				],
				result: {
					value: "+72",
					unit: "net sentiment",
					title: "Mostly positive",
					chips: ["412 mentions", "23.9% mention rate", "avg. #1.5"],
				},
			},
		},
		sections: [
			{
				kind: "cards",
				title: "Track brand mentions on every AI tool",
				intro:
					"Add the questions your buyers ask, and each one is asked every day. Every answer is read and the ones that name you are counted. Four figures tell you where you stand.",
				numbered: true,
				columns: 4,
				items: [
					{ name: "Total mentions", text: "Each time an answer names your brand or your domain." },
					{ name: "Mention rate", text: "The share of answers that name you." },
					{
						name: "Net sentiment",
						text: "How much of what AI says about you is positive, less how much is negative.",
					},
					{
						name: "Average position",
						text: "How early your name comes when an answer lists brands. Lower is better.",
					},
				],
			},
			{
				kind: "figure",
				title: "Read the sentence behind each mention",
				intro:
					"Every mention opens on the words AI used, with the question, the AI tool, your place in the list and the brands named next to you. Correct a tone that was tagged wrongly, or export the answers as a CSV.",
				figure: "quotes",
			},
			{
				kind: "table",
				rule: true,
				title: "Brand mentions and citations in AI answers",
				columns: ["Question", "Mention", "Citation"],
				rows: [
					[
						"What is it?",
						"An answer names your brand or your domain.",
						"An answer shows one of your pages as a source.",
					],
					["Does it need a link?", "No, most mentions have none.", "Yes, it links to one of your pages."],
					["What does it tell you?", "Whether AI recommends or describes you.", "Whether AI relies on your pages."],
					[
						"What fixes it?",
						"Reviews, comparisons and coverage on other sites.",
						"Pages that answer the question well and can be read by AI.",
					],
					["Where do you see it?", "On the Mentions tab.", "On the Citations tab."],
				],
			},
			{
				kind: "figure",
				title: "How tone is scored",
				intro:
					"Each answer that names you is tagged positive, neutral or negative toward your brand. Net sentiment is the positive share less the negative one, and a figure built on fewer than 20 answers is marked as a low sample.",
				figure: "sentiment",
			},
			{
				kind: "figure",
				title: "The words AI puts beside your name",
				intro:
					"The terms used in the sentences that name you are counted by fixed rules, not by a model, and set beside each competitor's. The biggest gap is the quality a competitor is credited with and you are not.",
				figure: "perception",
			},
			{
				kind: "figure",
				title: "Who AI names alongside you",
				intro:
					"See which brands appear in the same answers as you, how often, and what moved since the period before. For a full head-to-head, open [competitor tracking](/features/competitor-tracking-benchmarking).",
				figure: "beside",
			},
			{
				kind: "roles",
				title: "Made for brand, press, search and content teams",
				intro: "One set of answers, read four ways.",
				items: [
					{ name: "Brand and press", text: "Catch a wrong or negative description before buyers read it." },
					{ name: "SEO", text: "See which questions name you and which leave you out." },
					{ name: "Writers", text: "Write to the qualities AI does not yet credit you with." },
					{ name: "Marketing leads", text: "Follow share of voice against the brands you compete with." },
				],
			},
			{
				kind: "steps",
				title: "From question to action",
				items: [
					{ name: "Add questions", text: "Start with what your buyers type into AI." },
					{
						name: "Ask",
						text: `Each one is asked once a day on every AI tool in your plan, or every 7 days on ${LITE}.`,
					},
					{ name: "Find", text: "Each answer is checked for your brand name and your domain." },
					{ name: "Tag", text: "An answer that names you gets a tone." },
					{ name: "Look back", text: "Figures are set against the period before." },
					{ name: "Pass it on", text: "Turn a group of answers into an action, or have a page idea drawn up." },
				],
			},
			{
				kind: "cta",
				title: "Read today's answers about your brand",
				text: "Add your brand and read the sentences that name it the same day.",
			},
		],
		faqs: [
			{
				question: "How do I find out whether ChatGPT names my brand?",
				answer: `Add the questions your buyers ask and CiteRank.com asks ChatGPT each of them once a day, or every 7 days on ${LITE}. Every answer is checked for your brand name and your domain. The Mentions tab then lists each answer that names you.`,
			},
			{
				question: "Is a mention the same as a citation?",
				answer:
					"A mention is an answer that names your brand in its text. A citation is an answer that shows one of your pages as a source. You can have either one without the other, so each has its own tab and its own figures.",
			},
			{
				question: "How is sentiment worked out?",
				answer:
					"Each answer that names you is tagged positive, neutral or negative toward your brand. Net sentiment takes the positive share and subtracts the negative one. You can correct a tag, and every figure then counts the new one.",
			},
			{
				question: "Can I see what AI says about competitors?",
				answer:
					"You see which competitors are named in the same answers as you, and the words AI uses beside each brand. Tone is scored for your own brand only. Their own visibility and citations are on the Competitors page.",
			},
			{
				question: "Can I follow sentiment over time?",
				answer:
					"Yes. Net sentiment is shown for the period you pick and set against the period before, for each AI tool. A chart follows mentions and tone day by day, so a change in how AI describes you is easy to spot early.",
			},
			{
				question: "What does a position like #2 of 5 mean?",
				answer:
					"It means the answer listed five brands and named yours second. Position counts only answers that list brands, and a lower number is better. The average position across answers sits beside your mentions on the tab.",
			},
			{
				question: "What is an unlinked brand mention?",
				answer:
					"It is an answer that names your brand in its text without linking to your site. Most mentions in AI answers are like this. They still shape what buyers think of you, so they are counted and read the same way.",
			},
			{
				question: "Which AI tools are tracked for mentions?",
				answer: `Every AI tool in your plan. ${STARTER} tracks ${STARTER_TOOLS}, and ${GROWTH} adds ${GROWTH_ONLY_TOOLS}. More AI tools can be added on ${GROWTH} as paid add-ons, each read the same way for tone.`,
			},
			{
				question: "Do brand mentions in AI answers help SEO?",
				answer:
					"A mention is not a link, so it does not pass ranking signals the way a backlink does. It still shapes what buyers think of you before they search. AI traffic analytics shows the visits that come to your site from AI answers.",
			},
		],
	},
	{
		slug: "citations-monitoring",
		source: {
			text: "Many AI tools answer through |retrieval-augmented generation|: they fetch web pages first, then write the answer and cite them.",
			href: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation",
			quote: "With RAG, LLMs first refer to a specified set of documents, then respond to user queries.",
			cite: 'Wikipedia, "Retrieval-augmented generation"',
		},
		group: "analytics",
		name: "Citations",
		title: "Know which pages AI quotes, and whose",
		metaTitle: "AI Citation Monitoring and Competitor Gaps · CiteRank.com",
		metaDescription:
			"The sites and pages AI tools cite for your tracked questions, how often, by which tool, and the sources that cite a competitor and not you.",
		lede: "The Citations tab lists the sites and pages AI tools cited in their answers to your tracked questions. It shows how often, and whether each source names you or a competitor.",
		summary: "The domains and pages behind AI answers, with the gaps where a competitor is cited and you are not.",
		graphic: "citations",
		hero: {
			kind: "scan",
			scan: {
				icon: "quote",
				title: "Top cited sources",
				status: "Updated after each run",
				scope: `${BRAND} · all AI tools`,
				range: "Last 30 days",
				rows: [
					{ name: "reddit.com · Forum", note: "Cited by ChatGPT, Gemini and Google AI Overviews", value: "9.0%" },
					{ name: "youtube.com · Video", note: "Cited by ChatGPT and Gemini", value: "7.4%" },
					{ name: "g2.com · Review site", note: "Cited by ChatGPT and Google AI Mode", value: "6.8%" },
					{ name: "techradar.com · News", note: "Cited by Gemini and Google AI Overviews", value: "5.7%" },
					{ name: "queueloft.com · Competitor", note: "Cited in 61 answers that leave you out", value: "4.9%" },
				],
				result: {
					value: "1,603",
					unit: "citations",
					title: "312 sites · 5.1 per answer",
					chips: ["96 of your pages", "18 gap sites", "+42 in 30 days"],
				},
			},
		},
		sections: [
			{
				kind: "figure",
				title: "See where AI tools get their answers",
				intro:
					"Find out which news sites, forums, review sites, videos and competitor pages AI tools rely on in your market. See which kinds of content they quote most.",
				figure: "sources",
			},
			{
				kind: "showcase",
				rule: true,
				title: "Turn citations into pages to write and sites to reach",
				items: [
					{
						name: "Compare your citations with competitors'",
						text: "Set your own pages apart from other sites, and see which brand earns the most citations for your tracked questions.",
						figure: "cite-rivals",
					},
					{
						name: "Read citations question by question",
						text: "See which sites and pages appear for each tracked question, and narrow by topic, AI tool and region.",
						figure: "cite-questions",
					},
					{
						name: "Open the most cited pages",
						text: "Open any cited page, see which questions and AI tools cite it, and learn what makes it worth quoting.",
						figure: "cite-pages",
					},
					{
						name: "Find the sites that leave you out",
						text: "Third-party sites that AI cites when it names a competitor and not you, strongest first. They are your outreach list.",
						figure: "cite-gaps",
					},
				],
			},
			{
				kind: "steps",
				rule: true,
				title: "Build a citation plan from real answers",
				items: [
					{
						name: "Track",
						text: "Follow the pages cited for you and your competitors, by question, AI tool and topic.",
					},
					{ name: "Inspect", text: "Open the cited pages and read what they cover and how they are built." },
					{ name: "Discover", text: "List the sites that cite a competitor and not you, and the pages that win most." },
					{ name: "Position", text: "Write or improve the page, and ask the sites AI trusts to include you." },
				],
			},
			{
				kind: "cta",
				title: "Find the sources behind every AI answer",
				text: "Track citations, compare them with your competitors' and find where your brand needs to appear. Citations fill in from your first day.",
			},
			{
				kind: "answer",
				title: "How do I find out which AI tools cite my website?",
				lead: "Track citations on every AI tool in your plan, and tie each one to the question, the answer and the page that earned it.",
				answer:
					"Track the questions your buyers ask on each AI tool, then read which pages every answer cites. CiteRank.com does this once a day, or every 7 days on Lite, and lists your own pages, your competitors' pages and the other sites that shape the answers.",
				items: [
					{
						name: "Citations on every AI tool",
						text: "See whether your site is cited by each AI tool in your plan, side by side.",
					},
					{ name: "The exact pages", text: "See which of your pages are cited, beyond whether your domain appears." },
					{
						name: "Tied to questions",
						text: "See which tracked question each citation came from, and the topics where your pages earn them.",
					},
					{
						name: "Competitor citations",
						text: "Find the questions where a competitor's page is cited in place of yours.",
					},
					{
						name: "Other sites",
						text: "See which news sites, forums, review sites and videos shape the answers in your market.",
					},
					{
						name: "Change over time",
						text: "Follow citations won and lost after each page you publish or fix. A lost one becomes a signal.",
					},
				],
				closing: {
					title: "See which sources shape AI answers",
					text: "A citation is only the start. Each one leads back to the question and the answer that showed it, so you know what to do next.",
					flow: ["Question", "AI answer", "Citation", "Page", "Next step"],
				},
			},
			{ kind: "strip", title: "The AI tools tracked today" },
			{
				kind: "table",
				title: "Which AI visibility monitoring tools cover ChatGPT, Perplexity and Gemini?",
				intro: "Compare tools on coverage and whether they show the cited page.",
				columns: ["Kind", "Coverage", "Cited pages"],
				rows: [
					["Manual checks", "A few prompts", "Noted by hand"],
					["SEO suites", "Mostly search", "Varies"],
					["CiteRank.com", "13 AI tools, daily", "By question"],
				],
			},
			{
				kind: "prose",
				title: "How do you measure generative engine optimization with AI citations?",
				text: ["Compare how often AI answers cite you and competitors for the same questions, daily."],
			},
		],
		faqs: [
			{
				question: "What does citation monitoring record?",
				answer:
					"It records the web pages AI tools show as sources in their answers to your questions. You see which domains and pages are cited, how often and by which tool. It also shows whether those pages name your brand.",
			},
			{
				question: "Where do I see which of my pages AI cites?",
				answer:
					"Track the questions your buyers ask, then open the Citations tab. It lists the pages of yours that were cited, for each AI tool in your plan. Filter by tool, topic or question to see exactly where each citation came from.",
			},
			{
				question: "Can I see competitors' citations?",
				answer:
					"The tab shows which sources are cited when a competitor is named. Competitor gaps lists the third-party sites that cite them and not you, strongest first. You can add a frequently cited brand as a competitor from there.",
			},
			{
				question: "What can I do with a citation gap?",
				answer:
					"A gap is a site AI already uses for your questions, where you are missing. You can ask that site to include you, or write the page that deserves the citation. The gap closes when a later answer cites your page.",
			},
			{
				question: "Can I track my citations and competitors' citations apart?",
				answer:
					"Yes. The Citations tab can show your own site, your competitors' sites or every source at once. Each brand's citations are counted apart, so you can see which brand earns more of them for the questions you track.",
			},
			{
				question: "Can I open a cited page and read it?",
				answer:
					"Yes. Every cited page opens with the questions and AI tools that cite it, and a link to the page itself. Read it to learn what makes it worth quoting, then use that on a page of your own or on one you update.",
			},
			{
				question: "How does citation data help with content?",
				answer:
					"It shows which pages AI already trusts for your questions, and what those pages cover. Use that to plan new pages and fill gaps in the ones you have. You can also reach the sites that cite your competitors and not you.",
			},
			{
				question: "Which kinds of source can I find?",
				answer:
					"Each cited site is sorted by kind: your own site, a competitor, a review site, news or a community. You can see how much of what AI cites comes from each kind. The list also shows which of those sites matter most.",
			},
			{
				question: "Which tools monitor brand citations in ChatGPT, Perplexity and Gemini?",
				answer:
					"CiteRank.com tracks 13 AI tools daily, ChatGPT, Perplexity and Gemini included, with each cited page by question.",
			},
			{
				question: "How do I measure AI citations and share of voice?",
				answer: "Track the same questions daily and compare citations by brand.",
			},
		],
	},
	{
		slug: "ai-traffic-analytics",
		source: {
			text: "AI traffic adds one thing to ordinary |web analytics|: each visit is tied to the AI tool that sent it.",
			href: "https://en.wikipedia.org/wiki/Web_analytics",
			quote:
				"Web analytics is the measurement, collection, analysis, and reporting of web data to understand and optimize web usage.",
			cite: 'Wikipedia, "Web analytics"',
		},
		group: "analytics",
		name: "AI Referral Traffic",
		title: "Count the visits AI answers send you",
		metaTitle: "AI Traffic Analytics: Visits From AI Assistants · CiteRank.com",
		metaDescription:
			"Count the visits your site gets from AI assistants, the pages they land on, what they convert to, and which AI bots read your pages.",
		lede: "AI traffic analytics counts the visits that reach your site from AI assistants, the pages they land on and what those visitors do next.",
		summary:
			"Visits from AI assistants, the pages they land on, what they convert to, and which AI bots read your site.",
		graphic: "traffic",
		sections: [
			{
				kind: "cards",
				title: "Four sources, one page",
				columns: 2,
				items: [
					{
						name: "Tracking snippet",
						text: "One line in your site's head counts AI visits page by page, as they happen.",
					},
					{
						name: "Google Analytics",
						text: "Adds engaged visits, key events, revenue and the AI share of all your traffic.",
					},
					{
						name: "Google Search Console",
						text: "Adds your Google clicks, so you can see where AI may be taking them.",
					},
					{
						name: "AI bot logs",
						text: `From Cloudflare, Vercel, Fastly, Netlify or any server's logs, on ${GROWTH}.`,
					},
				],
			},
			{
				kind: "figure",
				title: "AI visits by assistant",
				intro:
					"A visit counts when it comes from an AI assistant's site, or from a link tagged with its name. See which assistants send visitors, how that changes, and how many of those visitors stay and do something, beside your Google visitors.",
				figure: "referrals",
			},
			{
				kind: "cards",
				title: "From a visit to a sale",
				items: [
					{
						name: "Conversions",
						text: "Turn conversions on and the snippet follows an AI visitor for 30 days, then credits the sign-up or order to the pages they read.",
					},
					{
						name: "Revenue",
						text: "Purchase revenue from Google Analytics is shown beside the AI visits that earned it.",
					},
					{
						name: "Pipeline",
						text: `With HubSpot connected, the contacts, deals and revenue that came from AI answers, on ${GROWTH}.`,
					},
				],
			},
			{
				kind: "figure",
				title: "Find pages AI cites but nobody visits",
				intro:
					"Every page is sorted by status: AI visits, cited without visits, or neither. Each one carries a next step, such as adding questions for the page or fixing a broken link that AI sends people to.",
				figure: "page-status",
			},
			{
				kind: "cards",
				title: "What AI is doing to your Google traffic",
				columns: 2,
				items: [
					{
						name: "Page by page",
						text: "Search Console clicks beside AI visits for the same page, over the same dates.",
					},
					{
						name: "Queries you do not track",
						text: "Google queries that bring visits and are not on your tracked list yet.",
					},
				],
			},
			{
				kind: "figure",
				title: "See which AI bots read your site",
				intro: `A visit is a person clicking a link in an answer. A bot counts when its name and its operator's published addresses both match. Connect a log source, send logs from any server or upload a file, on ${GROWTH}.`,
				figure: "bots",
			},
			{
				kind: "table",
				title: "Questions your analytics tool cannot answer",
				columns: ["Question", "Analytics alone", "With CiteRank.com"],
				rows: [
					[
						"Which assistant sent the visit?",
						"Often filed under direct or referral traffic.",
						"Named, assistant by assistant.",
					],
					["Which answer led to it?", "Not known.", "The tracked questions that cite the landing page."],
					["Is a page cited but not visited?", "Not known.", "Yes: each one is listed with what to do."],
					["Do AI bots read the page?", "Not shown.", `Shown from your logs, on ${GROWTH}.`],
				],
			},
			{
				kind: "figure",
				title: "Recent AI visits, as they happen",
				intro: "Every AI visit is listed with its time, the assistant and the page it landed on, newest first.",
				figure: "live-visits",
			},
			{
				kind: "cta",
				title: "Count your AI visits from today",
				text: "Paste one line into your site and AI visits are counted from then on.",
			},
			{ kind: "strip", title: "The AI tools tracked today" },
		],
		faqs: [
			{
				question: "What does AI traffic analytics measure?",
				answer:
					"It measures the real visits your site gets from AI assistants such as ChatGPT and Gemini. You see how many came, which pages they landed on and what they did next. Most analytics tools file these visits under direct traffic.",
			},
			{
				question: "How do I start tracking AI traffic?",
				answer:
					"Paste one line of code into your site's head, or connect Google Analytics. The snippet then records each AI visit live, page by page. Search Console and your server logs can be added later for more detail on each page.",
			},
			{
				question: "Which AI assistants are counted?",
				answer:
					"Visits from ChatGPT, Perplexity, Claude, Gemini, Copilot, Grok, Meta AI and several smaller assistants are counted. Links from Bing's Copilot answers are shown as Bing. A visit with no referrer is counted as direct.",
			},
			{
				question: "Can I see revenue from AI visits?",
				answer: `When Google Analytics sends purchase revenue, it is shown beside the AI visits that earned it. Conversions can also be credited to the pages an AI visitor read. Pipeline from a connected HubSpot account is part of ${GROWTH}.`,
			},
			{
				question: "Which AI assistants have their own row?",
				answer:
					"A visit counts when it comes from an AI assistant's own site, such as ChatGPT, Gemini, Perplexity, Copilot or Claude. A link tagged with an assistant's name counts too. Each assistant gets its own row, with its visits and change.",
			},
			{
				question: "What is an engaged AI visit?",
				answer:
					"It is an AI visit where the visitor stayed and did something, as Google Analytics counts it. The share of engaged AI visits is set beside your Google visitors. That shows whether AI sends people who are ready to act.",
			},
			{
				question: "What is a page cited but not visited?",
				answer:
					"It is a page that AI answers cite, which gets no AI visits. It may be cited for questions nobody clicks on, or behind a broken link. Each one is listed with a next step, such as adding questions or fixing the link.",
			},
			{
				question: "Can I see which AI bots read my site?",
				answer: `Yes, on ${GROWTH}. Connect Cloudflare, Vercel, Fastly or Netlify, send logs from any server, or upload a file. A bot counts only when its name and its operator's published addresses both match, so fake bots are left out.`,
			},
			{
				question: "How does AI traffic show up in Google Analytics?",
				answer:
					"Google Analytics often files AI visits under direct or referral traffic. Connect your GA4 property, and CiteRank.com sorts those sessions by AI assistant and adds their conversions. On days the snippet runs, its own count is used.",
			},
			{
				question: "Can I see visits from Google AI Overviews?",
				answer:
					"No. Google counts clicks from AI Overviews and AI Mode as normal Google search clicks, so they cannot be split out. With Search Console you can see pages whose views rose while their clicks fell, a sign that AI may be answering.",
			},
			{
				question: "What is the difference between AI visits and AI bot traffic?",
				answer:
					"An AI visit is a person who clicked a link in an AI answer and landed on your site. AI bot traffic is the AI companies' software reading your pages to train or to answer. The two are counted on separate tabs.",
			},
		],
	},
	{
		slug: "ai-shopping-analytics",
		source: {
			text: "AI shopping cards now do part of the work of |comparison shopping sites|: they set products side by side inside the answer.",
			href: "https://en.wikipedia.org/wiki/Comparison_shopping_website",
			quote:
				"a vertical search engine that shoppers use to filter and compare products based on price, features, reviews and other criteria",
			cite: 'Wikipedia, "Comparison shopping website"',
		},
		group: "analytics",
		name: "Products",
		title: "See where your products stand in AI shopping answers",
		mark: "AI shopping answers",
		metaTitle: "AI Shopping Analytics: Product Visibility in AI Answers · CiteRank.com",
		metaDescription:
			"For online shops: see which of your products turn up when buyers ask AI what to buy, how much of the shelf you hold, and why the rest are missing.",
		lede: `For brands that sell online, the Products tab shows which of your products AI shopping answers put on their shelf, which questions show product cards, and how you compare with rival shops. It is part of ${GROWTH}.`,
		summary:
			"See which of your products turn up when buyers ask AI what to buy, how much of the shelf is yours and why the rest are missing.",
		graphic: "shopping",
		hero: { kind: "figure", figure: "shop-stream" },
		sections: [
			{
				kind: "figure",
				title: "See which products AI puts forward, and why",
				intro:
					"For every shopping question you track, see the products AI shows in order, where you stand among them, and what to fix on the shelves where you are missing.",
				figure: "shop-screen",
			},
			{
				kind: "showcase",
				title: "Everything you need to read AI shopping shelves",
				items: [
					{
						name: "Find the questions that show products",
						text: "See which tracked questions bring up product cards, and the AI tools and regions behind them.",
						figure: "shop-questions",
					},
					{
						name: "Compare your shelf with rival shops",
						text: "See how many products each rival has on the shelf, and its share of it, beside your own.",
						figure: "shop-rivals",
					},
					{
						name: "Follow your own products",
						text: "Each product in your catalog with the shelves it appears on, how often, and how ready it is.",
						figure: "shop-products",
					},
					{
						name: "See where AI sends shoppers",
						text: "Which shops AI links each product to, your own or someone else's, and resellers that list it for less.",
						figure: "shop-merchants",
					},
				],
			},
			{
				kind: "cta",
				title: "Turn your place on the shelf into sales",
				text: `See where your products appear, which rivals are winning and which questions to work on first. The Products tab is part of ${GROWTH}.`,
			},
			{ kind: "strip", title: "The AI tools tracked today" },
		],
		faqs: [
			{
				question: "What does AI shopping analytics show?",
				answer:
					"It tracks the product cards AI assistants show when a buyer asks what to buy. You see which of your products appear, how much of the shelf you hold and who has the rest. It is made for brands that sell online.",
			},
			{
				question: "How are product cards tracked?",
				answer:
					"Your shopping questions are asked on the AI tools that show product cards, and every card is kept. Each card is stored with its question, its place on the shelf, its price and its shop. You can filter them by AI tool and region.",
			},
			{
				question: "Which shopping figures can I see?",
				answer:
					"The Shelf view shows your share of the product slots, your products on the shelf and where AI sends shoppers. Categories shows each category's share and its rival. Products and Readiness cover your own catalog and feed.",
			},
			{
				question: "What is shelf share?",
				answer:
					"Shelf share is the part of the product slots in AI answers that your products hold, across the shopping questions you track. Other brands hold the rest, and the Competitors view lists them. A shelf of ideas has no brand to count.",
			},
			{
				question: "Can I see which questions bring product cards?",
				answer:
					"Yes. Each shopping question has its latest shelf, with the products in order, their prices and their shops. A question that only brings ideas, with no brand or price, is marked as such and listed last, so you can tell them apart.",
			},
			{
				question: "Can I compare my products with competitors' products?",
				answer:
					"Yes. The Competitors view lists your competitors' products in AI answers, counted from every shopping answer tracked in the period. Categories names the rival ahead of you in each category, and each shelf shows who is on it.",
			},
			{
				question: "Can I see where AI sends shoppers?",
				answer:
					"Yes. The Shelf view shows the shops AI sends shoppers to, and the resellers that sell your products for less than you do. Each card on a shelf also names its shop, which tells you whose product pages AI is reading from today.",
			},
			{
				question: "Which plan includes it?",
				answer: `The Products tab is part of ${GROWTH}, at ${GROWTH_PRICE} a month. ${STARTER} tracks mentions and citations for the same questions, without the product shelf. You can change plan from your billing settings whenever you need to.`,
			},
			{
				question: "Do I need a product feed?",
				answer:
					"You can start without one and see the products AI already showed for your questions. A feed or a store connection adds your full catalog and a readiness check. The feed is read again every day, so changes show up.",
			},
			{
				question: "Why is my product missing from an answer?",
				answer:
					"Every shelf where you are missing has a “Why not you?” link that opens the reasons. The readiness checklist lists what AI shopping needs from your catalog and feed. Fix those first, then watch the next shelves.",
			},
		],
	},
	{
		slug: "ai-search-actions-kpis-action-center",
		source: {
			text: "Each goal is a |key performance indicator| with a target and a trend, so you can see whether finished actions moved it.",
			href: "https://en.wikipedia.org/wiki/Performance_indicator",
			quote:
				"KPIs may measure progress toward operational targets such as quality levels, efficiency, or customer satisfaction or toward broader strategic goals.",
			cite: 'Wikipedia, "Performance indicator"',
		},
		look: "product",
		group: "action",
		name: "Action Center",
		title: "Turn what changed into a short list of work",
		mark: "a short list of work",
		metaTitle: "Action Center: AI Search Actions and KPIs · CiteRank.com",
		metaDescription:
			"A ranked daily list of AI search work, the signals behind each action, tasks written for your brand, and KPIs that show whether it paid off.",
		lede: "The Action Center reads each day's answers, groups what changed into actions, ranks them and tracks whether they worked.",
		summary: "A ranked daily list of work, the signals behind it, and KPIs that show whether it paid off.",
		graphic: "actions",
		sections: [
			{ kind: "strip", title: "The AI tools tracked today" },
			{
				kind: "pair",
				title: "What should your team work on next?",
				intro:
					"CiteRank.com groups related signals into one action and ranks it with a **priority score**. Each action has a kind, the questions and pages it affects and a list of **tasks**, so the next step is never a guess.",
				figure: "top-actions",
				aside: {
					kind: "points",
					icon: "target",
					title: "Every action explains itself",
					items: [
						{ name: "Why this priority.", text: "A plain reason for the action's place on the list, from 0 to 100." },
						{
							name: "The signals behind it.",
							text: "Six pages with no AI traffic become one action with six signals, not six rows.",
						},
						{
							name: "Tasks in order.",
							text: "Steps written for your brand and your kind of site, which you can ask to be written again.",
						},
						{
							name: "An agent to run.",
							text: "Hand the action to an agent, which drafts the work and waits for your approval.",
						},
					],
					note: "Five kinds of action: **Growth**, **Protect**, **Recover**, **Fix** and **Compete**.",
				},
			},
			{
				kind: "pair",
				title: "Which numbers tell you it is working?",
				intro:
					"Set goals for **AI visibility**, **citations**, **mentions**, **share of voice**, **AI referral traffic** and **positive sentiment**. Signals show what moved them, as new answers, visits and audits arrive.",
				figure: "kpis",
				aside: {
					kind: "tags",
					icon: "trend",
					title: "Six kinds of signals",
					items: [
						{ name: "Visibility", text: "Your score dropped or rose on a tool, a topic or a question." },
						{ name: "Citation", text: "A page gained or lost citations." },
						{ name: "Mention", text: "How often, or in what tone, answers name you has changed." },
						{ name: "Traffic", text: "A page AI cites gets no AI visits, or AI visits moved." },
						{ name: "Technical", text: "A site audit found something that keeps AI from reading a page." },
						{ name: "Competitor", text: "A competitor gained ground on your questions." },
					],
				},
			},
			{
				kind: "steps",
				title: "How does a signal become a result?",
				intro:
					"The Action Center runs the same loop every day: find what changed, turn it into work, then check that the work paid off.",
				items: [
					{
						name: "Detect",
						text: "New signals arrive with each day's answers, visits and audits, each with its kind and what it affects.",
					},
					{
						name: "Act",
						text: "Related signals become one ranked action with tasks, and an agent can draft the work.",
					},
					{
						name: "Measure",
						text: "Finished actions move to History with what was measured afterwards, so you see which work moved your KPIs.",
					},
				],
				slugs: [
					"answer-engine-insights",
					"prompt-monitoring-volumes",
					"content-plan-workflows",
					"agentic-content-editor",
				],
			},
			{
				kind: "links",
				title: "Where do the signals come from?",
				intro:
					"The Action Center sits on top of the rest of CiteRank.com. Its signals come from your AI answers, your AI traffic and your site audits.",
				current: {
					name: "Action Center",
					icon: "target",
					text: "KPIs, signals, ranked actions with tasks, and a history of what each action changed.",
				},
				slugs: ["ai-traffic-analytics", "site-audit"],
			},
			{
				kind: "cta",
				as: "card",
				title: "Turn what changed into your next step",
				text: "New actions are added after each day's tracking run, highest priority first.",
			},
			{
				kind: "reading",
				title: "Read more",
				links: [
					term("aeo-answer-engine-optimization", "What answer engine optimization is"),
					term("ai-citations", "What an AI citation is"),
					term("brand-mentions", "What a brand mention is"),
				],
			},
		],
		faqs: [
			{
				question: "What is the Action Center?",
				answer:
					"It is where daily changes in AI answers become work. Signals such as a lost citation or a visibility drop are grouped into actions and ranked by priority. Each action lists its evidence and the tasks to do.",
			},
			{
				question: "How is priority decided?",
				answer:
					"Every action has a score from 0 to 100. It weighs how much the action could matter against the evidence behind it. The score sets the order of the list, and a link explains why each action sits where it does.",
			},
			{
				question: "Which KPIs can I track?",
				answer:
					"There are eight: AI visibility, share of voice, mentions, citations, positive sentiment, and the visits, conversions and revenue AI brings. Each shows its value, goal and status. A new brand starts with a suggested set.",
			},
			{
				question: "Can I see what an action changed?",
				answer:
					"The History tab lists actions once they start, with what was measured afterwards. A result is measured after the action, not proven to be caused by it. If the problem comes back later, a new signal is raised for it.",
			},
			{
				question: "What do Growth, Protect, Recover, Fix and Compete mean?",
				answer:
					"They are the five kinds of action. Growth is ground you could win, Protect is ground you hold that is slipping, and Recover is ground you lost. Fix covers issues on your own site, and Compete covers places a competitor leads.",
			},
			{
				question: "What are signals?",
				answer:
					"Signals are changes worth knowing about, such as a visibility drop, a lost citation or a new competitor. Each has a kind, an impact and what it affects. Related signals are grouped into one action, so you never work through rows.",
			},
			{
				question: "What does an action contain?",
				answer:
					"Each action has a priority score, the reason for its place, the signals behind it and the tasks to do. The tasks are written for your brand and your kind of site. You can ask for them to be written again at any time.",
			},
			{
				question: "Can agents help with the tasks?",
				answer:
					"Yes. You can hand an action to an agent, which drafts the work, such as a new page or a fix to one you have. Nothing goes live without your approval, and every change waits on a card for you to accept, edit or reject.",
			},
			{
				question: "How often are new actions added?",
				answer:
					"New actions are added after each day's tracking run, highest priority first. The Today tab shows what changed since your last visit and what waits for you. Each action says in one line why it sits where it does.",
			},
			{
				question: "Where do the signals come from?",
				answer:
					"Visibility, citation, mention and competitor signals come from your daily AI answers. Traffic signals come from your connected analytics, and technical signals come from site audits. All of them meet in one ranked list.",
			},
		],
	},
	{
		slug: "site-audit",
		source: {
			text: "A classic |website audit| checks what search engines see. This one adds the checks that matter to AI answers.",
			href: "https://en.wikipedia.org/wiki/Website_audit",
			quote:
				"A website audit is a comprehensive evaluation of the factors that influence a website's visibility in search engines.",
			cite: 'Wikipedia, "Website audit"',
		},
		group: "action",
		name: "Site audit",
		title: "Score any page for AI search",
		mark: "AI search",
		metaTitle: "Site Audit for AI Search: 49 Checks, One Score · CiteRank.com",
		metaDescription:
			"Audit any page for AI search: 49 checks in five categories, a score out of 100 and written fixes for everything that failed.",
		lede: "Site audit checks any page against 49 signals AI answers rely on, scores it out of 100 and writes a fix for every check it fails.",
		summary: "A score out of 100 for any page, from 49 checks, with written fixes for what failed.",
		graphic: "audit",
		hero: {
			kind: "scan",
			shot: true,
			scan: {
				icon: "gauge",
				title: "Site audit",
				status: "Auditing the page",
				scope: `${BRAND.toLowerCase()}.com/blog/help-desk-for-startups`,
				range: "Run audit",
				rows: [
					{ name: "Fetch the page", note: "Its text, links, markup and robots.txt", value: "Done" },
					{ name: "Check the structure", note: "Headings, FAQ markup, lists and tables", value: "25%" },
					{ name: "Read the content", note: "A direct answer, readability and depth", value: "25%" },
					{ name: "Weigh authority and E-E-A-T", note: "Sources, figures, the author, case studies", value: "40%" },
					{ name: "Write the fixes", note: "Drafts and code you can copy", value: "AI" },
				],
				result: {
					value: "67",
					unit: "out of 100",
					title: "Needs work",
					chips: ["31 passed", "6 warnings", "12 failed", "49 checks"],
				},
			},
		},
		sections: [
			{
				kind: "cards",
				title: "49 checks in five categories",
				intro:
					"Find out whether AI tools can fetch, read, understand, trust and cite a page. Each category looks at a different layer of it, and carries its own weight in the score.",
				columns: 5,
				numbered: true,
				items: [
					{
						name: "Structure",
						tag: "25%",
						text: "Headings, FAQ markup, lists, tables, alt text and main text that is there without JavaScript.",
					},
					{
						name: "Content",
						tag: "25%",
						text: "Whether the page answers its question directly, completely and in words that read easily.",
					},
					{
						name: "Authority",
						tag: "20%",
						text: "An author byline, citations, statistics, links to trusted sources and how fresh it is.",
					},
					{
						name: "E-E-A-T",
						tag: "20%",
						text: "First-person evidence, author credentials, case studies and your brand as a known entity.",
					},
					{
						name: "Trust",
						tag: "10%",
						text: "AI bot access, HTTPS, a canonical address and a meta description, checked as the page is fetched.",
					},
				],
			},
			{
				kind: "showcase",
				rule: true,
				title: "A written fix for every check that fails",
				items: [
					{
						name: "Make the heading name the question",
						text: "A clearer H1 tells AI tools which question the page answers, so it is matched to the right ones.",
						figure: "fix-heading",
					},
					{
						name: "Add what you saw yourself",
						text: "A sentence on what your own team tried or found shows experience. Only you can fill in the result.",
						figure: "fix-evidence",
					},
					{
						name: "Paste the markup in",
						text: "Where a check fails on markup, the fix is a code block written for the page, ready to copy.",
						figure: "fix-schema",
					},
					{
						name: "Back your claims with sources",
						text: "Link each figure to where it comes from, and add a quote AI tools can lift with its source.",
						figure: "fix-sources",
					},
				],
			},
			{
				kind: "roles",
				title: "Use it at every stage of a page",
				intro: "Audit your own pages, your rivals' pages and the pages AI cites, all with the same 49 checks.",
				items: [
					{
						name: "Before you publish",
						text: "Check a draft's headings, answers, markup, sources and trust basics while it can still change.",
					},
					{
						name: "Pages you already have",
						text: "Find weak headings, missing answers, markup errors, old figures and thin sections on live pages.",
					},
					{
						name: "Your rivals' pages",
						text: "Audit a competitor's page to see where its structure, sources or E-E-A-T beat yours.",
					},
					{
						name: "Pages AI cites",
						text: "Audit the pages AI answers quote for your questions, and find what they have in common.",
					},
				],
			},
			{
				kind: "figure",
				rule: true,
				title: "Compare pages with the same 49 checks",
				figure: "audit-compare",
			},
			{
				kind: "steps",
				rule: true,
				title: "From an address to a better page",
				items: [
					{ name: "Enter", text: "Paste the address of any public page." },
					{ name: "Check", text: "49 weighted checks run in about 30 seconds." },
					{ name: "Sort", text: "Fixes are ordered high, medium or low." },
					{ name: "Draft", text: "Each fix comes written for the page." },
					{ name: "Fix", text: "Copy the draft and change the page." },
					{ name: "Audit again", text: "See the new score and what changed." },
				],
			},
			{
				kind: "figure",
				title: "Watch the score rise over time",
				intro:
					"Audit a page again after each real change, and follow structure, content, authority, E-E-A-T and trust as they move.",
				figure: "audit-trend",
			},
			{
				kind: "cta",
				title: "Build pages AI tools can read, trust and cite",
				text: "Audit drafts, improve the pages you have, measure your rivals' pages and turn every failed check into a change you can make.",
			},
			{ kind: "strip", title: "The AI tools tracked today" },
			{
				kind: "reading",
				title: "Read more",
				links: [
					term("llms-txt", "What llms.txt is"),
					term("structured-data", "What structured data is"),
					term("ai-crawlers", "What an AI crawler is"),
				],
			},
		],
		faqs: [
			{
				question: "What does a site audit check?",
				answer:
					"It runs 49 checks in five categories: structure, content, authority, E-E-A-T and trust. Together they show whether an AI tool can read, understand and rely on the page. The page then gets one score out of 100.",
			},
			{
				question: "How is the audit score worked out?",
				answer:
					"Each category scores the average of its checks, and the total weighs structure and content at 25% each, authority and E-E-A-T at 20% and trust at 10%. A check that cannot run is left out. It never lowers the score.",
			},
			{
				question: "Does the audit tell me how to fix a page?",
				answer:
					"Every failed check comes with a written recommendation in plain words. Many include a drafted sentence or a code block you can copy as it is. Details only you know are left in square brackets for you to complete.",
			},
			{
				question: "Can I audit a competitor's page?",
				answer:
					"Yes. Paste the address of any public page, your own or a rival's, and it gets the same 49 checks and the same score. Audits of other sites are listed with your pages but kept out of your own site's overall score.",
			},
			{
				question: "How do I compare my page with a rival's?",
				answer:
					"Audit both pages and read their reports side by side, category by category. The gap shows where the rival's page does better, such as authority or E-E-A-T. The fixes on your report then tell you what to change.",
			},
			{
				question: "Can I audit a page before it goes live?",
				answer:
					"Yes, as long as the draft has an address the audit can open. Check its headings, answers, markup and sources before you publish, then fix what fails. Audit the live page again once it is out to confirm the score.",
			},
			{
				question: "Can I audit the pages AI already cites?",
				answer:
					"Yes. Open a page that AI answers often cite and run it through the same checks as yours. Its report shows how the page is built and sourced, which tells you what your own page may be missing for the same question.",
			},
			{
				question: "Can I see my score improve over time?",
				answer:
					"Yes. Audit a page again after you change it, and the report shows its new score with the change since the last audit. The Overview tab charts your site score day by day, with each category scored beside it.",
			},
			{
				question: "How many audits are included?",
				answer: `${STARTER} includes ${STARTER_PLAN.siteAuditsPerMonth} site audits a month and ${GROWTH} includes ${TOP_PLAN.siteAuditsPerMonth}. One audit is one page checked once. The count starts again at the start of each month, and the Overview tab shows how many audits you have left.`,
			},
			{
				question: "Can the audit check my whole site?",
				answer:
					"You can audit pages one at a time, in bulk, or let auto-audit work through them by itself. The Issues tab lists the pages most worth checking next. Each audited page keeps its history, so you see its score change.",
			},
		],
	},
	{
		slug: "competitor-tracking-benchmarking",
		source: {
			text: "CiteRank.com applies plain |benchmarking| to AI answers: every brand is scored on the same questions and the same AI tools.",
			href: "https://en.wikipedia.org/wiki/Benchmarking",
			quote:
				"Benchmarking is the practice of comparing business processes and performance metrics to industry bests and best practices from other companies.",
			cite: 'Wikipedia, "Benchmarking"',
		},
		look: "product",
		group: "action",
		name: "Competitors",
		title: "Measure yourself against the brands AI names instead",
		metaTitle: "AI Competitor Tracking and Benchmarking · CiteRank.com",
		metaDescription:
			"Compare your AI visibility with each competitor across your tracked questions and AI tools, down to the single question and the answer itself.",
		lede: "The Competitors page compares your AI visibility with each competitor you track, across your questions and AI tools, and shows where each of you leads.",
		summary: "Your AI visibility beside each competitor's, down to the single question and answer.",
		graphic: "competitors",
		mark: "the brands AI names instead",
		sections: [
			{ kind: "strip", title: "The AI tools tracked today" },
			{
				kind: "pair",
				title: "Compare your AI visibility with competitors",
				intro:
					"Add the brands you compete with, and every tracked answer is checked for them as well as you. A leaderboard ranks each brand by score and share of voice, with the AI tool where the brand above leads you most.",
				figure: "rivals",
				aside: {
					kind: "points",
					icon: "users",
					title: "Track the right competitors",
					items: [
						{
							name: "Build your list.",
							text: "Add a competitor by name and website, accept a suggestion, or add one straight from a cited source.",
						},
						{
							name: "Gaps and strengths.",
							text: "Up to ten questions where a competitor beats you, widest gap first, and up to ten where you lead.",
						},
						{ name: "Inside the answer.", text: "Open any answer to read how each brand was described." },
					],
				},
			},
			{
				kind: "pair",
				title: "Compare competitors question by question",
				intro:
					"A head-to-head view puts your score beside one competitor's for every tracked question and AI tool. Search it to find a single question, and turn any gap into an action or a content suggestion.",
				figure: "by-tool",
				aside: {
					kind: "points",
					icon: "scale",
					title: "Benchmark what matters",
					items: [
						{ name: "Visibility and mentions.", text: "Each brand's score, and how often it is named." },
						{ name: "Citations.", text: "Whose pages AI cites, and the sources that cite a competitor and not you." },
						{
							name: "Topics and AI tools.",
							text: "Where a competitor is strong on one tool or topic and weak on another.",
						},
						{ name: "A next goal.", text: "Such as passing the brand just above you." },
					],
				},
			},
			{
				kind: "cards",
				title: "Benchmark your AI search results against competitors",
				items: [
					{
						name: "See every brand at a glance",
						icon: "trophy",
						text: "Each tracked brand gets the same 0 to 100 visibility score, ranked from highest to lowest, with its change on the period before.",
					},
					{
						name: "Compare question by question",
						icon: "scale",
						text: "See which brand leads for each tracked question and on each AI tool, with the widest gaps listed first.",
					},
					{
						name: "Read the answers behind it",
						icon: "eye",
						text: "Open any answer to see how each brand was named and which pages were cited, so every figure can be checked.",
					},
				],
			},
			{
				kind: "links",
				title: "Explore the other analytics",
				slugs: ["answer-engine-insights", "prompt-monitoring-volumes", "ai-traffic-analytics"],
			},
			{
				kind: "answer",
				title: "How do you benchmark your brand against competitors in AI search?",
				lead: "Track the same questions for your brand and your competitors, and compare who is named, cited and recommended on each AI tool.",
				answer:
					"Ask the questions your buyers ask on every AI tool in your plan, every day, and check each answer for your brand and your competitors. Then compare visibility, mentions, citations, share of voice and tone, and track how they change.",
				items: [
					{ name: "Compare question visibility", text: "See who is named for each tracked question, and how early." },
					{ name: "Follow competitor mentions", text: "How often each brand is named, and in which answers." },
					{ name: "Benchmark citations", text: "Whose pages AI cites, and which sites cite a competitor and not you." },
					{ name: "Measure share of voice", text: "Your mentions out of all mentions of the brands you track." },
					{ name: "Watch it over time", text: "What moved since the period before, so a new rival is noticed early." },
					{ name: "Compare by AI tool", text: "Where a competitor leads on one AI tool and trails on another." },
				],
				closing: {
					title: "Turn competitor gaps into work",
					text: "Each gap names a question and an AI tool where a competitor scores higher. Send it to the Action Center or ask for a content suggestion.",
					flow: ["Gap", "Action", "Page", "Next answer"],
				},
			},
			{
				kind: "cards",
				title: "Compare AI visibility platforms",
				intro:
					"See CiteRank.com side by side with the tools people often weigh it against, on price, free options and the AI tools each one tracks.",
				more: { href: "/compare", label: "See all comparisons" },
				items: [
					{
						name: "CiteRank.com vs Ahrefs",
						icon: "scale",
						text: "Ahrefs sells AI visibility as Brand Radar, a part of its SEO toolset.",
						href: "/compare/citerank-vs-ahrefs",
						link: "Compare",
					},
					{
						name: "CiteRank.com vs Semrush",
						icon: "scale",
						text: "Semrush adds AI visibility tracking to its SEO suite.",
						href: "/compare/citerank-vs-semrush",
						link: "Compare",
					},
					{
						name: "CiteRank.com vs Profound",
						icon: "scale",
						text: "Profound is a platform built for AI visibility, now sold by quote only.",
						href: "/compare/citerank-vs-profound",
						link: "Compare",
					},
				],
			},
			{
				kind: "cta",
				as: "card",
				title: "See who AI names instead of you",
				text: "Competitors are suggested for you during set-up, and you choose which to keep.",
			},
		],
		faqs: [
			{
				question: "How do I compare my AI visibility with a competitor's?",
				answer:
					"Add the competitor's name and website on the Competitors page. Each tracked answer is then checked for that brand as well as yours. A head-to-head view shows both scores for every question and every AI tool in your plan.",
			},
			{
				question: "Is there a limit on competitors?",
				answer:
					"The plans set no limit on the number of competitors. A competitor is counted from the day you add it, across the questions you already track. A short list of real rivals gives a clearer leaderboard than a long one.",
			},
			{
				question: "Can it suggest competitors for me?",
				answer:
					"Set-up proposes competitors from research on your market, and you choose which to keep. More can be suggested later from the Competitors page. A brand cited often for your questions can be added from the Citations tab.",
			},
			{
				question: "What do I do with a gap?",
				answer:
					"Each gap names a question and an AI tool where a competitor scores higher than you. You can turn it into an action or a content suggestion from the same row. Later answers then show whether the gap is closing.",
			},
			{
				question: "Can I see competitors on each AI tool?",
				answer:
					"Yes. The head-to-head view gives your score and a competitor's for every AI tool in your plan. A brand can lead on one tool and trail on another, so the view shows where to work first and where you already lead.",
			},
			{
				question: "Can I compare competitors' citations?",
				answer:
					"Yes. The Citations tab shows whose pages AI cites for your questions, and the third-party sites that cite a competitor and not you. Those sites are your outreach list, with the most often cited ones at the top.",
			},
			{
				question: "How do I measure share of voice in AI answers?",
				answer:
					"Add your competitors, and each tracked answer is checked for every brand. Share of voice is your mentions out of all mentions of the brands you track. The leaderboard shows it for each brand and each period.",
			},
			{
				question: "Can I see how AI describes a competitor?",
				answer:
					"Yes. Open any answer to read how each brand was described in it. The words AI uses beside each brand's name are counted too, so you can see which qualities AI gives your competitors and which it gives you.",
			},
			{
				question: "What is AI competitor benchmarking?",
				answer:
					"It compares how often AI answers name and cite your brand with how often they name and cite your competitors. Every brand is scored on the same questions and the same AI tools. That shows where a rival leads and where you do.",
			},
			{
				question: "Can I track competitors in Google AI Overviews?",
				answer: `Yes, on ${STARTER} and ${GROWTH}, which both track Google AI Overviews. Each answer is checked for your brand and every competitor you track. The head-to-head view then shows both scores for Google AI Overviews in its own row.`,
			},
		],
	},
	{
		slug: "content-intelligence-optimization",
		source: {
			text: "The |GEO study| found that what works differs from one subject to the next, which is why opportunities here are grouped by topic.",
			href: "https://arxiv.org/abs/2311.09735",
			quote:
				"the efficacy of these strategies varies across domains, underscoring the need for domain-specific optimization methods",
			cite: 'Aggarwal et al., "GEO: Generative Engine Optimization" (arXiv:2311.09735)',
		},
		look: "product",
		group: "action",
		name: "Content opportunities",
		title: "Know what to write next for AI search",
		mark: "what to write next",
		metaTitle: "Content Opportunities for AI Search · CiteRank.com",
		metaDescription:
			"A list of pages to write or improve so AI answers name you, each built from related questions, with the demand behind it and a brief on request.",
		lede: "Content intelligence shows teams how to optimize content for LLMs. It groups tracked prompts and the searches AI runs by topic, then ranks the pages to create or improve so AI assistants cite your brand. Each becomes a brief, a draft or a task in a click.",
		summary: "A list of pages to write or improve, built from the questions where AI does not name you yet.",
		graphic: "opportunities",
		counts: [
			{
				label:
					"Built for SEO leads, content marketers and product marketers at B2B SaaS companies whose brand is missing from AI answers for key prompts.",
			},
		],
		sections: [
			{ kind: "strip", title: "The AI tools tracked today" },
			{
				kind: "steps",
				title: "What does content intelligence do?",
				intro:
					"It tells you which page to write or improve next so AI answers start naming you. CiteRank.com reads your tracked prompts, the searches AI runs behind them and the pages it cites, then turns each gap into a **content opportunity** with a score and a next step.",
				loop: true,
				items: [
					{
						name: "Find",
						icon: "search",
						text: "Prompts where a rival is named and you are not, and searches no page of yours answers, become opportunities.",
					},
					{
						name: "Score",
						icon: "target",
						text: "Each one gets a score from 0 to 100 from demand, your visibility gap, the competitor gap and intent, so the list is already in order.",
					},
					{
						name: "Act",
						icon: "zap",
						text: "Send it to the Action Center, build a brief or open it in the editor. Its status follows it from New to Done.",
					},
				],
			},
			{
				kind: "prose",
				title: "How do you optimize brand content for LLMs and AI bots?",
				text: [
					"Start with the prompts your buyers ask, fix the gaps where AI names someone else, and publish pages built to answer them. Google's [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and LinkedIn's [guide to optimizing owned content for AI discovery](https://www.linkedin.com/business/marketing/blog/content-marketing/introducing-a-guide-to-optimizing-your-owned-content-for-ai-discovery) are useful companions to this process.",
				],
				steps: [
					"Track the prompts your buyers ask AI tools.",
					"Find prompts where a rival is named and you are not.",
					"Group related prompts so one page answers the whole need.",
					"Pick the page type that fits the wording of the prompt.",
					"Review every suggested change, publish, then watch your AI citations and AI visits in [your AI visibility data](/actionable-ai-visibility).",
				],
			},
			{
				kind: "pair",
				title: "What is inside an opportunity?",
				intro:
					"One view holds what you need to decide: the pages of yours it touches, what to build, the prompts and searches behind it, and why it scored as it did. To choose what to work on first, start at the top of the list: the highest score has the most demand and the widest gap.",
				figure: "why-score",
				aside: {
					kind: "points",
					title: "In one panel",
					items: [
						{
							name: "Your site.",
							text: "The pages that already cover part of the topic, with their AI citations and visits, so you expand before you write anew.",
						},
						{
							name: "Recommended assets.",
							text: "The main page and any supporting pieces, on your site or on others. Each can be sent on its own.",
						},
						{
							name: "Opportunity basket.",
							text: "The prompts grouped under the topic and the searches AI ran for them.",
						},
						{
							name: "Source data.",
							text: "Estimated AI volume, your visibility, the competitor gap, keywords and the rivals AI cites.",
						},
						{
							name: "Content brief.",
							text: "One click turns the opportunity into a brief with a title, an outline and keywords.",
						},
					],
				},
			},
			{
				kind: "pair",
				title: "Why are prompts grouped by topic?",
				intro:
					"People rarely ask AI one question. They ask several related ones, and AI runs its own searches before it answers. Grouping them by topic lets you build one strong page for the whole need, in place of a thin page for each question.",
				figure: "basket",
				aside: {
					kind: "points",
					title: "One page for the whole need",
					items: [
						{
							name: "Cover the real need.",
							text: "The page answers the questions people ask next, not only the first.",
						},
						{
							name: "No pages that compete.",
							text: "Related prompts land on one page, not on three posts chasing the same answer.",
						},
						{ name: "See what AI looks up.", text: "Its searches show the facts AI wants before it cites a source." },
						{ name: "One source for the work.", text: "The same basket feeds the brief, the plan and the editor." },
					],
					note: "Topics and prompts come from [prompt tracking](/features/prompt-monitoring-volumes). Add your own prompts or accept the ones suggested to you.",
				},
			},
			{
				kind: "pair",
				title: "What happens after you pick an opportunity?",
				intro:
					"It moves into your [content plan](/features/content-plan-workflows), the ranked list of pages to create, optimize or protect. Each draft then moves through In review, Ready and Published, and the library keeps everything you and the agent wrote.",
				figure: "plan-board",
				aside: {
					kind: "tags",
					title: "Three kinds of work",
					items: [
						{
							name: "Create",
							text: "New pages AI looks for: opportunities with no page behind them yet, ranked beside everything else.",
						},
						{
							name: "Optimize",
							text: "Pages losing ground. The row says which signal dropped and since when.",
						},
						{
							name: "Protect",
							text: "Pages AI already quotes. Edit them with care, so a rewrite does not cost the citations you have.",
						},
					],
					note: "**Priority** rows your team marks come first, and the rest follow by score.",
				},
			},
			{
				kind: "cards",
				title: "Who writes the page once it is in the plan?",
				intro:
					"Click **Send to Editor** and the opportunity opens in the [content editor](/features/agentic-content-editor). The content agent drafts or rewrites the page from the same prompts, AI searches and cited pages, and leaves each change as a suggestion you accept or reject.",
				items: [
					{
						name: "Drafts from your data",
						icon: "bot",
						text: "The brief ties each heading to a search AI ran, so the page answers what AI looks up.",
						figure: "agent-suggestion",
					},
					{
						name: "You approve every change",
						icon: "check",
						text: "The agent never accepts its own suggestions and never publishes. Passages AI already quotes stay as they are.",
						figure: "agent-log",
					},
					{
						name: "Results come back",
						icon: "trend",
						text: "Once the page is live, the editor shows the citations, AI visits and conversions it brings in.",
						figure: "agent-results",
					},
				],
			},
			{
				kind: "cards",
				title: "Where else can an opportunity go?",
				intro:
					"Not every team writes inside CiteRank.com. Each opportunity can leave the app the way your team already works.",
				columns: 4,
				items: [
					{
						name: "Action Center",
						icon: "target",
						text: "Send to Action Center makes it a task with an owner, ranked with your other AI search work.",
					},
					{
						name: "Webhooks",
						icon: "zap",
						text: "Send opportunities to your workflow tool, such as Zapier or n8n, as they appear.",
					},
					{
						name: "MCP and API",
						icon: "code",
						text: "Your own agents can read opportunities and briefs through the MCP server and the API.",
					},
					{
						name: "Export",
						icon: "download",
						text: "Download opportunities as a CSV file, or one opportunity as a Word file to share.",
					},
				],
			},
			{
				kind: "cards",
				title: "Turn opportunities into pages AI can use",
				intro:
					"From guides and comparisons to FAQ pages and buying guides, each opportunity gets the page type that fits what people ask.",
				center: true,
				items: PAGE_TYPES,
			},
			{
				kind: "table",
				title: "A simple rule: match the page type to the wording of the prompt",
				columns: ["Prompt wording", "Page type"],
				rows: [
					["How do I…", "Step-by-step guide"],
					["X vs Y", "Comparison page"],
					["Alternatives to X", "Alternatives page"],
					["Best X for…", "Best-of list"],
					["What is… / Does X…", "FAQ page or feature page"],
					["How much does X cost", "Pricing page"],
				],
			},
			{
				kind: "prose",
				title: "Who should use content intelligence, and when?",
				text: [
					"It fits SEO leads, content marketers and product marketers at B2B SaaS companies. It is most useful when your brand is missing from AI answers for key prompts and you need to know which page to write first.",
					"It is not the right first step if you do not yet track any prompts. Begin with [how answers are collected](/ai-visibility-methodology), then come back. When you are ready, view a sample opportunity in the app, or check [AI visibility results](/ai-visibility-results) first.",
				],
			},
			{
				kind: "cta",
				as: "card",
				title: "Make every prompt you win count",
				text: "Each prompt you win brings more brand mentions in AI, more citations and more buyers. CiteRank.com keeps finding the next one.",
			},
		],
		faqs: [
			{
				question: "What is a content opportunity?",
				answer:
					"It is a page worth writing or improving, found from your tracking data. Each one groups related questions where AI does not name you yet. It shows the demand behind those questions and who leads them today.",
			},
			{
				question: "Does CiteRank.com write the content for me?",
				answer:
					"It can. Write this has the content agent build a brief and draft the page, or suggest changes to a page you already have. Every change waits in the editor for you to accept, and nothing is ever published for you.",
			},
			{
				question: "Where do opportunities come from?",
				answer:
					"They are suggested on their own after each day's tracking run. You can also ask for new ones with a focus of your choice. Suggestions stay within the questions you track, and one that overlaps an open opportunity is skipped.",
			},
			{
				question: "How are opportunities ranked?",
				answer:
					"Each one gets a score from 0 to 100, measured over the last 30 days of answers. Demand counts for 40%, your visibility gap for 30%, the competitor gap for 20% and search intent for 10%. The list can be sorted highest first.",
			},
			{
				question: "What can I do with an opportunity?",
				answer:
					"Send it to the editor, have the agent write it, build a brief or add it to the content plan. You can also send it to the Action Center or your workflow tool. If it misses the mark, ask for another angle or dismiss it.",
			},
			{
				question: "Why are prompts grouped by topic?",
				answer:
					"People ask AI several related questions, and AI runs its own searches before it answers. Grouping them lets one strong page answer the whole need. Thin pages for each question would only split the citations between them.",
			},
			{
				question: "What kinds of page does it suggest?",
				answer:
					"It picks the page type that fits the need, such as a guide, a comparison, a best-of list, an FAQ page or a buying guide. The types follow your site type. A shop gets product pages, and an app gets feature pages.",
			},
			{
				question: "What does a content brief contain?",
				answer:
					"A brief gives a writer the title, the type of content, the outline and the keywords. AI writes it from the opportunity's data, in your brand's language. You can write the page in the editor or send the brief on.",
			},
			{
				question: "How many briefs can I generate?",
				answer: `${STARTER} includes ${STARTER_PLAN.contentBriefsPerMonth} content briefs a month and ${GROWTH} includes ${TOP_PLAN.contentBriefsPerMonth}. A brief is counted at the moment it is generated, not when you open it. Opening an opportunity, reading it or dismissing it does not use one of them.`,
			},
			{
				question: "Can I send opportunities to my own tools?",
				answer:
					"Yes. A webhook sends new opportunities to tools such as Zapier or n8n, and the MCP server and API let your own agents read them. You can also export every opportunity that matches your filters as a CSV file.",
			},
		],
	},
	{
		slug: "agentic-content-editor",
		source: {
			text: "The study that named |generative engine optimization| tested how changes to a page change its visibility in AI answers, which is the job of this editor.",
			href: "https://arxiv.org/abs/2311.09735",
			quote:
				"Generative Engine Optimization (GEO), the first novel paradigm to aid content creators in improving their content visibility in generative engine responses",
			cite: 'Aggarwal et al., "GEO: Generative Engine Optimization" (arXiv:2311.09735)',
		},
		look: "product",
		group: "action",
		name: "Content editor",
		title: "Write the page with an agent, and stay in charge",
		mark: "with an agent",
		metaTitle: "Agentic Content Editor for AI Search · CiteRank.com",
		metaDescription:
			"An editor where an AI agent drafts the page from your brand facts and the sources AI cites, you accept each change, and a quality score says when it is ready.",
		lede: "The content editor is where pages are written. An AI agent drafts from your brand facts and the sources AI already cites, you accept each change, and a quality score tells you when the page is ready.",
		summary: "An editor where an AI agent drafts the page, you accept each change, and a score says when it is ready.",
		graphic: "editor",
		sections: [
			{ kind: "strip", title: "The AI tools tracked today" },
			{
				kind: "figure",
				title: "What is an agentic content editor?",
				intro:
					"It is an editor where an AI agent drafts from your own data and you make every decision. It plans the page, writes it with you and shows what it did once it is live.",
				figure: "editor-steps",
			},
			{
				kind: "pair",
				title: "How do you know what to write or improve next?",
				intro:
					"The content plan lists the pages to **create**, **improve** or **protect**, each with the reason behind it and who is on it. Open a page from the plan, and the editor starts from its brief.",
				figure: "content-plan",
				aside: {
					kind: "tags",
					icon: "list",
					title: "Three kinds of page work",
					items: [
						{ name: "Create", text: "A question AI answers without you, where a new page could be cited." },
						{ name: "Improve", text: "A page of yours that lost citations or scores low on quality." },
						{ name: "Protect", text: "A page AI already cites, kept fresh so it stays cited." },
					],
				},
			},
			{
				kind: "pair",
				title: "How does the agent write from your own data?",
				intro:
					"The agent writes from your brand facts and from the pages AI cites for the question. A brief beside the page holds the outline, the questions and the keywords, and you can rebuild it at any time.",
				figure: "brief",
				aside: {
					kind: "points",
					icon: "book",
					title: "Where the agent gets its facts",
					items: [
						{ name: "Your brand facts.", text: "Facts you keep about your brand are used as you wrote them." },
						{
							name: "Looked-up facts.",
							text: "A price, a limit or a statistic is looked up and linked to the page it came from.",
						},
						{ name: "Your input.", text: "A fact it cannot find stays in square brackets for you." },
					],
				},
			},
			{
				kind: "cards",
				title: "How do you stay in control of what the agent changes?",
				items: [
					{
						icon: "pencil",
						name: "Suggestions, not edits",
						text: "The agent's changes wait in the page until you accept or reject them.",
					},
					{
						icon: "check",
						name: "A status on every page",
						text: "Working, needs you, ready or done, so nobody has to guess.",
					},
					{ icon: "history", name: "A history", text: "Earlier versions of the page are kept, so you can go back." },
				],
			},
			{
				kind: "cards",
				title: "Which rules does every page follow?",
				columns: 2,
				items: [
					{
						icon: "ruler",
						name: "Rules for this page",
						text: "The Rules tab holds what the agent must follow for the page.",
					},
					{
						icon: "user",
						name: "Your own standards",
						text: "Brand standards you set once are applied to every draft.",
					},
				],
			},
			{
				kind: "pair",
				title: "Is the page ready to publish?",
				intro:
					"Every draft gets a quality score and a short list of what is still open, so you know when the page is ready.",
				figure: "quality",
				aside: {
					kind: "points",
					icon: "gauge",
					title: "Before you publish",
					items: [
						{
							name: "A quality score.",
							text: "Scores for readability, E-E-A-T and trust, each with what would raise it.",
						},
						{ name: "To-dos.", text: "A short list of what is still open on the page." },
						{
							name: "An author and markup.",
							text: "A named author, a reviewer where needed, and article markup for search engines.",
						},
					],
				},
			},
			{
				kind: "pair",
				title: "What does a page bring in after it goes live?",
				intro:
					"Send the page to your CMS as a draft and publish it there. Then follow when AI bots first read it, and what each change did in AI answers.",
				figure: "impact",
				aside: {
					kind: "points",
					icon: "trend",
					title: "Once the page is out",
					items: [
						{
							name: "Send it to your CMS.",
							text: "Webflow, Framer, WordPress, Wix or your HubSpot blog receive the page as a draft.",
						},
						{ name: "See when AI reads it.", text: "The library shows when AI bots first visit a published page." },
						{
							name: "See what it did.",
							text: "A monthly page lists what you shipped and what each change did in AI answers.",
						},
					],
				},
			},
			{
				kind: "cards",
				title: "Who does the work: you, the agent or your team?",
				items: WHO_WRITES,
			},
			{
				kind: "cards",
				title: "Write every kind of page AI cites",
				intro: "The same editor, brief and checks work for any page your buyers' questions call for.",
				items: PAGE_TYPES,
			},
			{
				kind: "cta",
				as: "card",
				title: "Draft your next page with an agent",
				text: "Start from an opportunity, a tracked question or a blank page.",
			},
		],
		faqs: [
			{
				question: "What does an agentic content editor do?",
				answer:
					"It is an editor where an AI agent does the drafting and you make the decisions. The agent writes from your brand facts and from the sources AI cites for your questions. The agent proposes, and you accept or reject each change.",
			},
			{
				question: "Does the agent publish pages by itself?",
				answer: `In your own work nothing is published or sent without your click. Sending to a CMS creates a draft there, and you publish it there yourself. On ${GROWTH}, an admin can allow chosen agents to publish on their own.`,
			},
			{
				question: "How does it avoid made-up facts?",
				answer:
					"The agent looks up each fact a page needs and links it to the page it came from. A fact that no trusted page has is left out of the sentence. Anything only you know stays in square brackets for you to fill in.",
			},
			{
				question: "Which CMS can it send to?",
				answer:
					"Pages can be sent to Webflow, Framer, WordPress, Wix or a HubSpot blog, where they arrive as drafts. You can also send them to a workflow tool by webhook. Word and HTML exports cover any system that is not on the list.",
			},
			{
				question: "How is it different from an AI writer?",
				answer:
					"An AI writer turns a prompt into text. This editor starts from your tracked questions, the pages AI cites and your brand facts. Each change waits for you, and the page is then followed to see what it did in AI answers.",
			},
			{
				question: "Can it improve pages I already have?",
				answer:
					"Yes. Open an existing page, and the agent suggests changes against its brief and the sources AI cites. You accept or reject each one, and earlier versions are kept, so a page AI already cites can be kept fresh, not rewritten.",
			},
			{
				question: "How does it decide what to write next?",
				answer:
					"The content plan lists pages to create, improve or protect, each with its reason. The reasons come from your tracked questions, lost citations and quality scores. You choose the page, and the editor starts from its brief.",
			},
			{
				question: "Can I use my own style guide?",
				answer:
					"Yes. Brand standards you set once are applied to every draft the agent writes for you. The Rules tab holds what the agent must follow for one page, and you can change those rules whenever that page needs it.",
			},
			{
				question: "How do I know if a page worked?",
				answer:
					"The library shows when AI bots first visit a published page. A monthly page lists what you shipped and what each change did in AI answers. A result is measured after the change, and it is not proven to be caused by it.",
			},
			{
				question: "What data does the content agent use?",
				answer:
					"It writes from your tracked questions, the searches AI runs for them and the pages AI cites today. It also uses your Search Console queries when they are about the page. You can untick any source and rebuild the draft without it.",
			},
			{
				question: "Which page types can it write?",
				answer:
					"It writes many kinds of page, from step-by-step guides and comparison pages to pricing pages and blog posts. Each kind follows a shape that AI finds easy to quote. You pick the kind, or keep the one the page's brief suggests.",
			},
			{
				question: "Does it work with chat and the Action Center?",
				answer:
					"Yes. Chat opens beside the page, and the content agent leaves its suggestions in the draft for you to accept. You can send a draft to the Action Center, assign it to a teammate and mark it ready when it is done.",
			},
			{
				question: "Who is the content editor for?",
				answer:
					"It is for marketing and content teams who want their pages named and cited in AI answers. One person can write with the agent, or a whole team can share the work. Starter and Growth include unlimited users, so nobody is left out.",
			},
		],
	},
	{
		slug: "content-plan-workflows",
		source: {
			text: "The content plan turns your |content strategy| for AI search into one ranked list your whole team can work through.",
			href: "https://en.wikipedia.org/wiki/Content_strategy",
			quote: "Content strategy guides the planning, development, and management of content.",
			cite: 'Wikipedia, "Content strategy"',
		},
		look: "product",
		group: "action",
		name: "Content plan",
		title: "Content plan and workflows for AI search",
		mark: "Content plan and workflows",
		metaTitle: "Content Plan and Workflows for AI Search · CiteRank.com",
		metaDescription:
			"A ranked plan of the pages to create, optimize or protect for AI search, with who is on each one and where it stands, from draft to published.",
		lede: "The content plan ranks the pages to create, optimize or protect for AI answers and gives a reason for each. Assign each page and follow it from a draft to a published page.",
		summary: "A ranked list of pages to create, optimize or protect, with who is on each one and where it stands.",
		graphic: "plan",
		sections: [
			{ kind: "strip", title: "The AI tools tracked today" },
			{
				kind: "pair",
				title: "What is a content plan for AI search?",
				intro:
					"It is one ranked list of the pages that decide whether AI answers cite you. Each page is sorted into **Create**, **Optimize** or **Protect**, gets a priority score and carries the reason it is there.",
				figure: "plan-board",
				aside: {
					kind: "tags",
					title: "Four ways to read the plan",
					items: [
						{
							name: "Create",
							text: "Topics where AI cites your rivals and no page of yours answers. The row says who is cited in your place.",
						},
						{
							name: "Optimize",
							text: "Pages AI used to quote that are now cited less, with the size of the drop.",
						},
						{
							name: "Protect",
							text: "Pages AI already relies on. Change them with care, so a rewrite does not cost the citations you have.",
						},
						{
							name: "Priority",
							text: "Rows your team marks as a priority, so the pages that matter this week stay on top.",
						},
					],
				},
			},
			{
				kind: "cards",
				title: "Where do the pages in your plan come from?",
				intro:
					"From your own AI search data. Each row names the signal behind it and a tag says where it came from, so nobody has to guess why a page is on the list. See [content opportunities](/features/content-intelligence-optimization).",
				items: [
					{
						name: "Content opportunities",
						icon: "search",
						text: "When AI cites rivals for a topic and barely cites you, the opportunity lands in the plan as a page to create or protect.",
						figure: "signal-opportunity",
					},
					{
						name: "Citation drops",
						icon: "trend",
						text: "When a page AI used to quote is cited at least 20% less, it moves to Optimize with the size of the drop.",
						figure: "signal-drop",
					},
					{
						name: "Your team",
						icon: "users",
						text: "Start a page yourself with New content, or mark a row as a priority so it stays near the top for everyone.",
						figure: "signal-team",
					},
				],
				groups: [
					{
						label: "Beside the plan",
						items: [
							{
								name: "AI visits",
								icon: "chart",
								text: "The AI visits and key events of the period sit above the list, beside real traffic.",
							},
							{
								name: "Page types AI cites",
								icon: "grid",
								text: "See which page types AI cites in your topics, and the type you are missing.",
							},
							{
								name: "Time range",
								icon: "history",
								text: "Switch between 7, 30 and 90 days to see what changed this week or this quarter.",
							},
							{
								name: "Priority score",
								icon: "gauge",
								text: "Every row gets a score from 0 to 100, so the top of the list is where to start.",
							},
						],
					},
				],
			},
			{
				kind: "steps",
				title: "How does a page move from draft to published?",
				intro:
					"Every row has one next step: Open draft, Create, Optimize or View. Once a draft exists, it moves through the same stages, and the library shows where each page stands.",
				loop: "relay",
				items: [
					{
						name: "Being written",
						icon: "pencil",
						text: "The draft is open in the editor. You, a teammate or the content agent is working on it.",
					},
					{
						name: "In review",
						icon: "eye",
						text: "Suggestions are ready to check. Nothing on the page changes until someone accepts them.",
					},
					{
						name: "Ready",
						icon: "check",
						text: "The draft is marked ready in the editor and can go to your site.",
					},
					{
						name: "Published",
						icon: "zap",
						text: "The page is live on your site, or sent there through your CMS.",
					},
				],
				note: "**Archived** keeps old drafts out of the way without deleting them.",
			},
			{
				kind: "cards",
				title: "Who writes the page: you, the agent or your team?",
				intro:
					"You choose for each page. **Open draft** takes the row into the [content editor](/features/agentic-content-editor) with its brief, sources and rules beside the text. The agent leaves every change as a suggestion, and never publishes on its own.",
				items: [
					{
						name: "Me",
						icon: "user",
						text: "Write in the editor with the brief, sources and rules beside you, and ask Chat about the page without leaving it.",
						figure: "write-me",
					},
					{
						name: "Content agent",
						icon: "bot",
						text: "The agent drafts the page while you do something else. You review it in the library and accept what you want.",
						figure: "write-agent",
					},
					{
						name: "Team",
						icon: "users",
						text: "Send it to the Action Center as a task with an owner. Marking the draft ready moves the task on.",
						figure: "write-team",
					},
				],
			},
			{
				kind: "figure",
				title: "Where do you see everything you and the agent wrote?",
				intro:
					"In the **library**. It lists every page made or changed in CiteRank.com, by you or by the agent, with its type, method, status and dates. Filter it, export it, or open any page in the editor again.",
				figure: "library",
			},
			{
				kind: "links",
				title: "How do the content tools fit together?",
				intro:
					"Three parts of one loop: find what AI is missing, decide what to work on, then write and approve the page.",
				slugs: ["content-intelligence-optimization", "agentic-content-editor"],
				current: {
					name: "Content plan and workflows",
					icon: "list",
					text: "Ranks every page to create, optimize or protect, assigns it and follows each draft until it is published.",
				},
			},
			{
				kind: "cards",
				title: "Plan every page type AI search cites",
				intro:
					"From guides and comparisons to FAQ pages and buying guides, your plan covers the kinds of page AI answers cite for each topic.",
				center: true,
				items: PAGE_TYPES,
			},
			{
				kind: "cta",
				as: "card",
				title: "Make every prompt you win count",
				text: "Each prompt you win brings more mentions, more citations and more buyers. CiteRank.com keeps finding the next one.",
			},
		],
		faqs: [
			{
				question: "What does the content plan do?",
				answer:
					"It is a ranked list of the pages to create, improve or protect so AI answers name you more often. Each row has a priority score and the reason it is listed. The plan covers the last 7, 30 or 90 days, as you choose.",
			},
			{
				question: "What do Create, Optimize and Protect mean?",
				answer:
					"Create is a new page AI needs that your site does not have yet. Optimize is a page losing ground, or one an opportunity says to improve. Protect is a page AI already quotes often, which you should edit with care.",
			},
			{
				question: "How are the rows ranked?",
				answer:
					"Each row gets a priority score from 0 to 100. It is built from how urgent the row is, the opportunity behind it, the page's AI visits and how often AI cites it. Rows your team marks as a priority come first.",
			},
			{
				question: "When is a page losing ground?",
				answer:
					"A page is losing ground when it is cited at least 20% less per tracked answer than in the period before. It needs at least three citations to count. A week with fewer tracking runs does not move it, since it is counted per answer.",
			},
			{
				question: "What are the draft statuses?",
				answer:
					"A draft the agent wrote waits In review until a person checks its suggestions. Ready means it is approved to go out, and Published means it is live on your site. Archived keeps old drafts out of the way without deleting them.",
			},
			{
				question: "Who can work on a page?",
				answer:
					"A page can go to you, a colleague or the content agent. The plan shows who is on each one, and the library lists every draft with its status. Drafts the agent wrote wait in review until a person looks at them.",
			},
			{
				question: "Does the content agent publish on its own?",
				answer:
					"No. The agent leaves every change as a suggestion in the editor, and it never accepts its own suggestions. A person on your team marks the page ready, and it goes live only when you or your own CMS publishes it.",
			},
			{
				question: "What is the library?",
				answer:
					"It lists every page made or changed in CiteRank.com, by you, a teammate or the agent. Each row shows the type, method, status and dates. You can filter it by status or date, export it, or open any page in the editor.",
			},
			{
				question: "How does the plan connect to content opportunities?",
				answer:
					"Opportunities with no page behind them land in the plan as pages to create, and the rest as pages to improve or defend. Send to Plan puts an opportunity at the top. A score from the opportunity counts toward its row.",
			},
			{
				question: "Can I see AI traffic next to the plan?",
				answer:
					"Yes. A line above the plan shows the AI visits your site had in the period and, with Google Analytics connected, the key events, orders and revenue. It also shows which page types AI cites most in your topics.",
			},
		],
	},
	{
		slug: "ai-agent-chat",
		source: {
			text: "Chat runs on a |large language model|, the same kind of model that writes the AI answers you track.",
			href: "https://en.wikipedia.org/wiki/Large_language_model",
			quote: "LLMs can typically generate, summarize, translate, and analyze text in many contexts.",
			cite: 'Wikipedia, "Large language model"',
		},
		group: "agents",
		name: "Chat",
		title: "Turn your tracking data into answers, reports and finished work",
		mark: "answers, reports and finished work",
		metaTitle: "Chat: Ask Your AI Visibility Data · CiteRank.com",
		metaDescription:
			"Ask questions about your tracked answers, citations, competitors and AI traffic in plain words, and let Chat write reports, draft pages and do the work with your approval.",
		lede: "Chat reads your AI visibility and competitor data and answers in plain words. Ask it a question, or ask for a report, a page or a list of actions, and it does the work step by step with your approval.",
		summary: "Ask questions about your data in plain words, and let Chat do the work step by step.",
		graphic: "chat",
		sections: [
			{
				kind: "figure",
				title: "Chat does the work, you have the last word",
				intro:
					"Ask a question, hand over a job or open Chat beside any page. It reads your data, drafts the change and waits for your OK before anything goes live.",
				figure: "chat-tour",
			},
			{
				kind: "figure",
				title: "Ask anything about your AI visibility",
				intro:
					"One chat reads every part of your tracking: visibility, citations, mentions, competitors, questions and content. Ask in plain words, with no dashboard to dig through.",
				figure: "chat-hub",
			},
			{
				kind: "showcase",
				title: "From tracking data to finished work",
				items: [
					{
						name: "Make reports from live data",
						text: "Ask for a report and Chat writes it from your current figures: share of voice, mentions, citations and competitors.",
						figure: "chat-report",
					},
					{
						name: "Write and improve pages",
						text: "Chat reads your questions, your rivals' cited pages and your content opportunities, then drafts a page or rewrites one.",
						figure: "chat-content",
					},
					{
						name: "Get quick answers",
						text: "Ask a plain question and get a straight answer, with figures that match the page beside it.",
						figure: "chat-questions",
					},
					{
						name: "Turn findings into actions",
						text: "Send what Chat found to the Action Center, where it is ranked with the rest of the week's work.",
						figure: "chat-actions",
					},
				],
			},
			{
				kind: "steps",
				title: "How a question turns into finished work",
				items: [
					{ name: "Ask", text: "On the Chat page, or in the panel beside any other page." },
					{ name: "Read", text: "Chat picks the data and the dates your question needs." },
					{ name: "Weigh", text: "It compares the figures, finds the gaps and checks its numbers." },
					{ name: "Deliver", text: "You get an answer, a report, an action or a draft to approve." },
				],
			},
			{
				kind: "code",
				title: "Use the same data in Claude or ChatGPT",
				text: "An MCP server lets the AI apps you already use read your CiteRank.com data. You sign in from the app, so there is no key to paste. API keys are there for your own tools.",
				code: "MCP server address\nhttps://app.citerank.com/api/mcp",
				note: `Chat inside CiteRank.com needs no AI key of your own. It runs on a monthly AI allowance that is part of ${PAID_PLANS}. On ${CUSTOM}, it can run on your own AI provider keys.`,
			},
			{
				kind: "cta",
				title: "Ask less, find more, act on it",
				text: "Turn your tracking data into answers, reports, pages and actions, all from one chat.",
			},
			{ kind: "strip", title: "The AI tools tracked today" },
		],
		faqs: [
			{
				question: "What can I ask Chat?",
				answer:
					"Anything about your tracked answers, mentions, citations, competitors and AI traffic. Chat reads your own data for the dates you name and shows what it read. Its figures match the ones on the page it sits beside.",
			},
			{
				question: "Do I need my own AI key?",
				answer: `Chat runs on a monthly AI allowance that is part of ${PAID_PLANS}, so there is no key to set up. ${GROWTH} includes ${TOP_PLAN.aiUsageMultiple} times the allowance of ${STARTER}. One-time top-ups are sold on ${GROWTH} if you need more in a busy month.`,
			},
			{
				question: "Can Chat change things by itself?",
				answer:
					"Only as far as you choose to let it. You pick a mode: ask first, ask before changes, or full auto, which needs the Growth plan. In your own chats nothing is published or sent anywhere without your click on a card.",
			},
			{
				question: "Can I use my data in Claude or ChatGPT?",
				answer:
					"An MCP server lets those apps read your CiteRank.com data once you sign in from the app. API keys are also available, for your own tools and scripts. Both the MCP server and the API are included in Starter and Growth.",
			},
			{
				question: "Can Chat write a report?",
				answer:
					"Yes. Ask for a report and Chat writes it from your current figures, such as share of voice, mentions and citations. It is saved with your other reports, and you can undo a report Chat made for 30 days after it was made.",
			},
			{
				question: "Can Chat write and improve pages?",
				answer:
					"Chat can draft a new page, change a draft in your library or rewrite a page to its open rules. Each version is saved as a draft with what changed. Sending it to your CMS or publishing it always waits for your click.",
			},
			{
				question: "Which data does Chat read?",
				answer:
					"Chat reads the same data as the app's pages: visibility, mentions, citations, competitors, questions and AI traffic. It also reads site audits and content. On a page, it reads the dates, filters and rows on screen.",
			},
			{
				question: "Who on my team can use Chat?",
				answer:
					"Chat is in Starter and Growth, for everyone on your team. People in read-only roles can ask but not change anything. Admins and managers can also have Chat track new questions, add competitors and send work to the Action Center.",
			},
		],
	},
	{
		slug: "agent-center",
		source: {
			text: "These agents fit the usual meaning of an |AI agent|, with one limit: changes to your site wait for your approval.",
			href: "https://en.wikipedia.org/wiki/AI_agent",
			quote:
				"An AI agent is an artificial intelligence system that can autonomously pursue goals, make decisions and take actions.",
			cite: 'Wikipedia, "AI agent"',
		},
		group: "agents",
		name: "Agents",
		look: "product",
		title: "AI agents that keep your AI visibility work moving",
		mark: "AI agents",
		metaTitle: "AI Agents for AI Visibility Work · CiteRank.com",
		metaDescription:
			"Saved agents that run on a schedule, on a signal or when something happens, draft the work for your brand and wait for your approval.",
		lede: "An agent is a saved skill that runs again and again: on a schedule, when the Action Center finds a signal, or when a page goes live or a brand is added. It reports what changed, drafts the work and waits for your OK.",
		summary: "Saved agents that run on a schedule or a signal, draft the work and wait for your approval.",
		graphic: "agents",
		second: { href: "/features/skills", label: "Explore 700+ skills" },
		counts: [
			{ value: "20+", label: "ready-to-use agents" },
			{ value: "700+", label: "skills" },
			{ value: "3", label: "modes, from ask first to full auto" },
		],
		sections: [
			{
				kind: "cards",
				title: "Skill, mode, connections and model",
				intro: "Every agent is four choices. Start from a ready-to-use agent, or build your own with New agent.",
				columns: 4,
				items: [
					{
						icon: "book",
						name: "Skill",
						text: "What the agent knows how to do, such as /report or /fanout, with up to two follow-on skills.",
					},
					{
						icon: "gauge",
						name: "Mode",
						text: `How much it does alone: ask me first, ask before changes, or full auto on ${GROWTH}.`,
					},
					{
						icon: "grid",
						name: "Connections",
						text: "The data and tools it may use, such as Search Console, Google Analytics or your CMS.",
					},
					{
						icon: "sparkles",
						name: "Model",
						text: `The AI model it runs on, from your plan's AI allowance. ${CUSTOM} can run on your own keys.`,
					},
				],
			},
			{
				kind: "figure",
				title: "Agents for each goal, ready on day one",
				intro:
					"Filter by goal and turn one on. Each card says what the agent does, its skill, its mode and what starts it. Nothing turns on until you turn it on.",
				figure: "agent-library",
			},
			{
				kind: "cards",
				title: "When agents start work",
				intro:
					"On a schedule, when the Action Center raises a signal, or when something happens. You can also run any agent by hand with Run now.",
				items: [
					{
						icon: "history",
						name: "On a schedule",
						text: "Every morning, every Monday or on the 1st of the month, in your own time zone.",
					},
					{
						icon: "zap",
						name: "On a signal",
						text: "When the Action Center raises a signal that matches, such as lost citations.",
					},
					{
						icon: "plus",
						name: "On an event",
						text: "When a page goes live, a brand is added or your product catalog syncs.",
					},
				],
			},
			{
				kind: "steps",
				title: "The agent works, you decide",
				items: [
					{
						name: "It finds the work",
						text: "It reads your visibility, citations and signals, and works out what changed.",
					},
					{
						name: "It drafts the fix",
						text: "Pages, sections and fixes are written from your brand facts and sources.",
					},
					{
						name: "You give the OK",
						text: "Nothing goes live without your OK, unless an admin lets that agent publish.",
					},
				],
			},
			{ kind: "strip", title: "The AI tools tracked today" },
		],
		faqs: [
			{
				question: "What is an agent?",
				answer:
					"An agent is a saved skill, mode, set of connections and model that runs in Chat again and again. It starts on a schedule, on a signal, on an event or when you click Run now. Each agent has a page with its runs and its AI use.",
			},
			{
				question: "Can I build my own agent?",
				answer:
					"Yes. Admins and managers click New agent and pick a skill, its triggers, its mode, its connections and its model in four short steps. Save it as a draft to keep it off, or turn it on straight away when you are ready.",
			},
			{
				question: "Will an agent do things on its own?",
				answer: `Only if you choose that for the agent. An agent set to ask first asks before every step, and the default asks before every change. Publishing on its own needs an admin to allow that agent, and the ${GROWTH} plan.`,
			},
			{
				question: "Are there ready-made agents?",
				answer:
					"A set of ready-to-use agents covers common jobs, such as a weekly report or winning back lost citations. Each card says what the agent does, what starts it and its mode. Nothing turns on until you turn it on.",
			},
			{
				question: "What do agents cost to run?",
				answer: `Agents use the same monthly AI allowance as Chat, which is part of ${PAID_PLANS}. Each agent's own page shows how much of the allowance that agent has used. On ${GROWTH}, a one-time top-up adds more for the rest of the month.`,
			},
		],
	},
	{
		slug: "skills",
		source: {
			text: "Each skill is a piece of |prompt engineering| for one job, written once and used again by Chat and by agents.",
			href: "https://en.wikipedia.org/wiki/Prompt_engineering",
			quote:
				"Prompt engineering is the process of structuring natural language inputs (known as prompts) to produce specified outputs from a generative AI model.",
			cite: 'Wikipedia, "Prompt engineering"',
		},
		group: "agents",
		name: "Skills",
		look: "product",
		title: "More than 700 skills for Chat and your agents",
		mark: "Chat and your agents",
		metaTitle: "Skills for Chat and Agents · CiteRank.com",
		metaDescription:
			"Skills tell Chat and agents what to read, which steps to take and what the result should look like. Thirty-one are built in, more than 700 are in the library, and you can add your own.",
		lede: "A skill is a written playbook for one marketing job, such as winning back a citation. Run one in Chat with a slash command, or give it to an agent. Thirty-one come built in, and a library holds more than 700.",
		summary: "Built-in skills for common AI visibility jobs, a library of shared ones, and your own.",
		graphic: "skills",
		second: { href: "/features/agent-center", label: "See agents" },
		wordsOnly: true,
		counts: [
			{ value: "700+", label: "skills" },
			{ value: "10", label: "kinds of marketing work" },
			{ label: `On ${PAID_PLANS}` },
		],
		sections: [
			{
				kind: "figure",
				title: "Skills made for AI answers",
				intro:
					"These skills read your CiteRank.com data: visibility, citations, questions, competitors and Action Center signals. The ready-to-use agents run on them.",
				figure: "skill-grid",
			},
			{
				kind: "figure",
				title: "A library of more than 700 marketing skills",
				intro:
					"The library lists 701 skills that other people share openly, for every part of marketing. Some sit in more than one group. Open any of them to read exactly what it does before you add it.",
				figure: "skill-areas",
			},
			{
				kind: "cards",
				title: "A few library skills worth a closer look",
				items: SKILL_PICKS.map((pick) => ({ name: pick.name, text: pick.text, tag: pick.area })),
			},
			{
				kind: "steps",
				title: "Run it in Chat, or hand it to an agent",
				items: [
					{
						name: "Start it with a slash",
						text: "Type / in Chat and pick a skill, such as /faq or /compare. It runs on your data at once.",
					},
					{
						name: "Hand it to an agent",
						text: "Give an agent the skill, and the same steps run on a schedule or on a signal.",
					},
					{ name: "Check the result", text: "Changes wait for your OK, and reports land in your inbox and in Chat." },
				],
			},
			{ kind: "strip", title: "The AI tools tracked today" },
		],
		faqs: [
			{
				question: "What is a skill?",
				answer:
					"A skill is a set of instructions that teaches Chat how to do one job well. It says what to read, the steps to take and what the result looks like. You start one by typing a slash at the start of a message.",
			},
			{
				question: "How many skills come built in?",
				answer:
					"Thirty-one skills come built in for AI visibility work. A library lists more than 700 that other people share for marketing jobs. Admins and managers can also save the steps they repeat as skills of their own.",
			},
			{
				question: "Can I write my own skill?",
				answer:
					"Admins and managers can save steps they repeat as a skill. Start by telling Chat in a sentence what the skill should do. It asks at most two questions and then shows a draft, which you can change before you save it.",
			},
			{
				question: "Can an agent use a skill?",
				answer:
					"Every agent is built around one skill. The agent then adds a mode, connections, a model and a trigger to it. The same skill can then run every Monday, or whenever a matching signal appears in the Action Center.",
			},
			{
				question: "Where do the library skills come from?",
				answer:
					"They are skills other people share on GitHub under the MIT license. Each one is checked and cleaned before it is listed, and only its instructions come in. You can read a skill's file, its scan and its license before you add it.",
			},
			{
				question: "Which plans include skills?",
				answer:
					"The built-in skills are part of Starter and Growth, in Chat and in agents. Adding skills from the library, or bringing in your own, needs a paid plan. Your plan also sets how many of your own skills your workspace can keep.",
			},
		],
	},
];

/** What is particular to each AI tool: how it is asked, and one thing worth knowing about it. */
const TRACKER_NOTES: Record<
	string,
	{
		asks: string;
		note: string;
		dated?: string;
		costIntro?: string;
		sections?: FeatureSection[];
		faqs?: FaqItem[];
	}
> = {
	chatgpt: {
		asks: `CiteRank.com asks ChatGPT, with web search on, your buyers' questions once a day, or every 7 days on ${LITE}.`,
		note: "ChatGPT also shares a sample of the web searches it ran, so you can see what was behind an answer.",
	},
	gemini: {
		asks: "CiteRank.com asks Gemini, Google's assistant, your buyers' questions once a day.",
		note: `Gemini is in the free first check, and ${GROWTH} tracks it every day.`,
		dated: `As of ${MARKET_READ_IN}, 1,000 AI answers on the ${GROWTH} plan cost ${ANSWER_RATE} on CiteRank.com${RATE_NOTE}. We used public prices read that month.`,
		sections: [
			{
				kind: "table",
				title: "How CiteRank.com compares with other ways to track Gemini",
				intro:
					"You can follow Gemini by hand, with a traditional rank tracker, or with a tracker built for AI answers. Here is how the three differ on what matters for Gemini.",
				columns: ["Option", "What it follows", "How often", "Full answer kept", "Next steps"],
				rows: [
					[
						"Checking Gemini by hand",
						"The answers you read yourself, one question at a time",
						"Whenever you remember to ask",
						"Only if you save it",
						"You work out the gaps yourself",
					],
					[
						"Traditional rank tracking",
						"Link positions in search results, not the words of an AI answer",
						"Depends on the tool",
						"No, it follows positions",
						"Position changes, not answer gaps",
					],
					[
						"CiteRank.com",
						"Mentions, citations, competitors named and the pages cited in Gemini",
						"Every question asked once a day",
						"Yes, every figure opens the full answer with its date",
						"Gaps become ranked tasks, and agents draft the work for your approval",
					],
				],
			},
		],
	},
	"google-ai-overviews": {
		asks: "CiteRank.com runs your buyers' questions as Google searches once a day and reads the AI Overview at the top.",
		note: "Google does not show an AI Overview for every search. A day without one is recorded as no answer.",
		dated: `As of ${MARKET_READ_IN}, 1,000 AI answers on ${GROWTH} cost ${ANSWER_RATE} at public prices.`,
		costIntro: `Google AI Overviews is in ${STARTER} at ${STARTER_PRICE} a month, in ${GROWTH} at ${GROWTH_PRICE} and in every ${CUSTOM} plan. ${LITE}, at ${LITE_PRICE} a month, does not include it.`,
		sections: [
			{
				kind: "prose",
				title: "How do you monitor brand mentions and citations in AI answer engines?",
				text: [
					"Ask the questions your buyers ask in each engine, repeat them daily and record who is named and which pages are cited. CiteRank.com does this for ChatGPT, Gemini and Google AI Overviews. For methods, see [Adobe's guide to tracking brand mentions in AI search](https://business.adobe.com/blog/track-brand-mentions-in-ai-search) and [Built In's overview of tools and methods](https://builtin.com/articles/track-brand-mentions-ai-search).",
				],
			},
			{
				kind: "table",
				title: "How CiteRank.com compares with other ways to track",
				columns: ["Option", "How it works", "Watch for"],
				rows: [
					["Checking by hand", "You search each question yourself", "Hard to repeat every day"],
					[
						"A classic SEO rank tracker",
						"Follows where your links rank",
						"May not read mentions or citations in the AI answer",
					],
					[
						"CiteRank.com",
						"Asks each question once a day and reads the answer",
						`Google AI Overviews needs ${STARTER}, ${GROWTH} or ${CUSTOM}`,
					],
				],
			},
		],
	},
	"google-ai-mode": {
		asks: "CiteRank.com asks Google's AI Mode your buyers' questions once a day.",
		note: "AI Mode is tracked apart from AI Overviews, because the two give different answers. Tracking it is one part of [answer engine optimization](https://aisearch.similarweb.com/blog/answer-engine-optimization/).",
		dated: `In ${MARKET_READ_IN}, public prices put 1,000 AI answers on CiteRank.com's ${GROWTH} plan at ${ANSWER_RATE}${RATE_NOTE}.`,
		costIntro: `Google AI Mode tracking is included in ${GROWTH}, at ${GROWTH_PRICE} a month, and in every ${CUSTOM} plan. ${STARTER}, at ${STARTER_PRICE} a month, does not include it.`,
		sections: [
			{
				kind: "table",
				title: "What are the alternatives to rank tracking for answer engines in 2027?",
				intro:
					"Classic rank trackers report where a page sits in a results list. [AI rank tracking](https://www.elsner.com/blog/ai-rank-tracking-explained/) reads the answer itself: who is named and which pages are cited. The table compares the kinds of tool by what they check.",
				columns: [
					"Kind of tool",
					"What it checks",
					"Reads the full Google AI Mode answer",
					"Shows cited pages and competitors",
				],
				rows: [
					["Classic rank tracker", "Page position in search results", "No", "No"],
					["Single-surface AI tracker", "Answers on one AI surface only", "Depends on the surface", "Partly"],
					[
						"AI visibility platform such as CiteRank.com",
						"Mentions, citations and competitors across AI tools, asked once a day",
						`Yes, on ${GROWTH} and ${CUSTOM}`,
						"Yes, with the full answer kept",
					],
				],
			},
		],
		faqs: [
			{
				question: "Which AI search visibility tracking tools are alternatives to rank tracking?",
				answer:
					"Rank tracking shows a page's position, not what an answer engine says. The alternatives are single-surface AI trackers and AI visibility platforms that read answers across several AI tools. CiteRank.com is the second kind: it asks your questions daily and shows mentions, citations and competitors.",
			},
		],
	},
	"bing-ai-mode": {
		asks: "CiteRank.com runs your buyers' questions on Bing once a day and reads the Copilot answer.",
		note: "This is the answer Microsoft's Copilot gives on Bing, tracked as Bing AI Mode.",
	},
	"meta-ai": {
		asks: "CiteRank.com asks Meta AI your buyers' questions once a day, on its own website.",
		note: "Meta AI gives no answer to some product questions. That day is recorded as no answer, not as an error.",
	},
	naver: {
		asks: "CiteRank.com asks Naver your buyers' questions once a day and reads its AI answer.",
		note: "Naver is the search service most people use in South Korea.",
	},
	wenxin: {
		asks: "CiteRank.com asks Wenxin, Baidu's ERNIE assistant, your buyers' questions once a day.",
		note: "Wenxin is used mostly in China, and it has no country setting.",
	},
	claude: {
		asks: "CiteRank.com asks Claude, Anthropic's assistant, your buyers' questions once a day.",
		note: "Claude answers from its own web search, so the pages it cites can differ from the other tools'.",
	},
	perplexity: {
		asks: "CiteRank.com asks Perplexity your buyers' questions once a day and keeps the pages it cites.",
		note: "Perplexity lists its sources under every answer, so its citations are among the easiest to act on.",
		dated: `In public prices read in ${MARKET_READ_IN}, 1,000 AI answers on ${GROWTH} cost ${ANSWER_RATE}${RATE_NOTE}.`,
		sections: [
			{
				kind: "table",
				title: "How CiteRank.com compares with other ways to track Perplexity",
				intro:
					"You can track Perplexity by hand, with a tool that only reports a score, or with CiteRank.com. This table compares the three by the same criteria.",
				columns: ["What you need", "Checking by hand", "A tool that only reports a score", "CiteRank.com"],
				rows: [
					["How often questions are asked", "When you remember to", "Varies by tool, so check", "Once a day"],
					[
						"Full answer behind each figure",
						"Only if you save it yourself",
						"Varies by tool, so check",
						"Yes, every figure opens the full answer with its date and cited pages",
					],
					[
						"Mentions, citations and competitors",
						"You read and count them yourself",
						"Often a score without the sources behind it",
						"Counted separately, with the pages cited and the competitors named",
					],
					[
						"Next steps",
						"You decide what to fix",
						"Often left to you",
						"Gaps become ranked actions, and agents draft the work for your approval",
					],
					[
						"Cost",
						"Your time",
						"Varies by tool, so check",
						`From ${STARTER_PRICE} a month; Perplexity is a ${trackerPackPrice("perplexity")} add-on on ${GROWTH} for each ${SLOTS_PER_PACK} tracked questions`,
					],
				],
			},
		],
	},
	copilot: {
		asks: "CiteRank.com asks the Microsoft Copilot app your buyers' questions once a day.",
		note: "The Copilot app is tracked apart from Bing AI Mode, which is the answer Copilot gives on Bing.",
	},
	grok: {
		asks: "CiteRank.com asks Grok, xAI's assistant, your buyers' questions once a day.",
		note: "Grok draws on posts from X as well as the web, so its sources can differ from the other tools'.",
	},
	"chatgpt-ads": {
		asks: "CiteRank.com asks the version of ChatGPT that carries ads your buyers' questions once a day.",
		note: "It is tracked apart from ChatGPT, so you can see whether the two answer a question differently.",
	},
};

const TRACKER_SLUGS: Record<string, string> = {
	"google-ai-overviews": "google-ai-overviews-rank-tracker",
	naver: "naver-ai-visibility-tracker",
	wenxin: "ernie-visibility-tracker",
	claude: "claude-ai-visibility-tracker",
	copilot: "microsoft-copilot-visibility-tracker",
};

export function trackerSlug(toolId: string): string {
	return TRACKER_SLUGS[toolId] ?? `${toolId}-visibility-tracker`;
}

function trackerPlanAnswer(tool: AiTool): string {
	if (inEveryPlan(tool)) {
		return `${tool.label} is included in every plan, starting with ${LITE} at ${LITE_PRICE} a month, which asks each question every 7 days. ${STARTER}, at ${STARTER_PRICE}, tracks ${STARTER_PLAN.prompts} questions on it, each asked once a day. ${GROWTH}, at ${GROWTH_PRICE} a month, tracks ${TOP_PLAN.prompts} questions and adds ${GROWTH_TOOL_COUNT - planTools(STARTER_PLAN).length} more AI tools to it.`;
	}
	if (tool.tier === "starter") {
		return `${tool.label} is included from ${STARTER}, at ${STARTER_PRICE} a month, which tracks ${STARTER_PLAN.prompts} questions on it, each asked once a day. ${GROWTH}, at ${GROWTH_PRICE} a month, tracks ${TOP_PLAN.prompts} questions and adds ${GROWTH_TOOL_COUNT - planTools(STARTER_PLAN).length} more AI tools to it. ${LITE}, at ${LITE_PRICE} a month, is limited to ${LITE_TOOLS}, so it does not include this one.`;
	}
	if (tool.tier === "growth") {
		return `${tool.label} is part of the ${GROWTH} plan, which costs ${GROWTH_PRICE} a month. ${GROWTH} tracks ${TOP_PLAN.prompts} questions on ${GROWTH_TOOL_COUNT} AI tools, each asked once a day. ${STARTER}, at ${STARTER_PRICE} a month, is limited to ${STARTER_TOOLS}, so it does not include this one.`;
	}
	const addOn = addOnsOnSale("slots").find((entry) => entry.toolId === tool.id);
	const price = addOn?.monthlyUsd ? usd(addOn.monthlyUsd) : "a set price";
	return `${tool.label} is sold as a paid add-on for workspaces on the ${GROWTH} plan. It costs ${price} a month for each pack of ${SLOTS_PER_PACK} tracked questions, each asked once a day. Paying for a whole year at once costs the same as ten months.`;
}

/* What a tool is called inside a sentence, where its short name on a list would read oddly. */
const TRACKER_PROSE_NAMES: Record<string, string> = { "chatgpt-ads": "ChatGPT with ads" };

/* Where a tool's tracking is sold, in the words of the line under a tracker's buttons. */
function trackerAvailability(tool: AiTool, label: string): string {
	if (inEveryPlan(tool)) return `${label} is in every plan.`;
	if (tool.tier === "starter") return `${label} is in ${STARTER}, ${GROWTH} and ${CUSTOM}.`;
	if (tool.tier === "growth") return `${label} is in ${GROWTH} and ${CUSTOM}.`;
	return `${label} is a ${GROWTH} add-on.`;
}

function trackerPackPrice(toolId: string): string {
	const addOn = addOnsOnSale("slots").find((entry) => entry.toolId === toolId);
	return addOn?.monthlyUsd ? usd(addOn.monthlyUsd) : "a set price";
}

function trackerCostAnswer(tool: AiTool, label: string): string {
	if (inEveryPlan(tool)) {
		return `${label} is in every plan: ${LITE} at ${LITE_PRICE} a month, ${STARTER} at ${STARTER_PRICE}, ${GROWTH} at ${GROWTH_PRICE} and ${CUSTOM}. On ${GROWTH}, 1,000 AI answers cost ${ANSWER_RATE}${RATE_NOTE}. Extra ${label} questions cost ${trackerPackPrice(tool.id)} a month for every ${SLOTS_PER_PACK}.`;
	}
	if (tool.tier === "starter") {
		return `${label} is in ${STARTER} at ${STARTER_PRICE} a month, ${GROWTH} at ${GROWTH_PRICE} and ${CUSTOM}, and not in ${LITE}. On ${GROWTH}, 1,000 AI answers cost ${ANSWER_RATE}${RATE_NOTE}. Extra ${label} questions cost ${trackerPackPrice(tool.id)} a month for every ${SLOTS_PER_PACK}.`;
	}
	if (tool.tier === "growth") {
		return `${label} is in ${GROWTH}, at ${GROWTH_PRICE} a month, and in every ${CUSTOM} plan. On ${GROWTH}, 1,000 AI answers cost ${ANSWER_RATE}${RATE_NOTE}. ${STARTER}, at ${STARTER_PRICE} a month, covers ${STARTER_TOOLS} and not this AI tool.`;
	}
	return `${label} is a ${GROWTH} add-on at ${trackerPackPrice(tool.id)} a month for each ${SLOTS_PER_PACK} tracked questions, each asked once a day. ${GROWTH} itself costs ${GROWTH_PRICE} a month and includes ${GROWTH_TOOL_COUNT} AI tools. ${CUSTOM} plans include every AI tool we track, by contract.`;
}

function trackerCostTitle(tool: AiTool): string {
	if (inEveryPlan(tool)) return "In every plan, at a low cost per answer";
	if (tool.tier === "starter") return `In ${STARTER} and ${GROWTH}, at a low cost per answer`;
	if (tool.tier === "growth") return `In ${GROWTH}, at a low cost per answer`;
	return `A ${GROWTH} add-on, at a low cost per answer`;
}

function trackerCheckText(tool: AiTool, label: string): string {
	const start =
		"Start CiteRank.com with a free first check. Add your brand and the questions your buyers ask, and read the answers before you decide.";
	if (tool.tier === "extra") {
		return `${start} ${label} is then added on ${GROWTH}, in packs of ${SLOTS_PER_PACK} tracked questions.`;
	}
	return `${start} No card is needed to start, and a plan can be cancelled any time.`;
}

function trackerFreeCheckAnswer(tool: AiTool, label: string): string {
	const asked = firstCheckTools();
	if (asked.some((entry) => entry.id === tool.id)) {
		return `Yes. Every new account gets one free check, and ${label} is one of the ${asked.length} AI tools it asks. Add your brand and the questions your buyers ask, and read the first answers on the same day. No card is needed for it, and a plan is paid from its first day.`;
	}
	const where = tool.tier === "extra" ? `added on ${GROWTH} as a paid add-on` : `tracked on ${GROWTH}`;
	return `Not for ${label}. Every new account gets one free check, with no card, on ${toolNames(asked)}. ${label} is ${where}.`;
}

function trackerShots(label: string): FeatureShot[] {
	return [
		{
			screen: "prompts",
			name: `Track ${label} questions`,
			text: `The questions your buyers ask ${label}, asked again every day.`,
		},
		{
			screen: "mentions",
			name: `See when ${label} names you`,
			text: "How often your brand is named, for which questions and in what tone.",
		},
		{
			screen: "citations",
			name: `Follow ${label}'s sources`,
			text: "Every site and page it cites: yours, your competitors' and other sites.",
		},
		{
			screen: "competitors",
			name: "Compare with competitors",
			text: `Your place and share of voice beside the brands ${label} names.`,
		},
		{
			screen: "overview",
			name: `Check your visibility in ${label}`,
			text: "One score, your place among the brands and the full answer behind it.",
		},
		{
			screen: "actions",
			name: "Signals when something moves",
			text: "A daily signal when mentions, citations or competitors change.",
		},
	];
}

function trackerPath(label: string): FeatureShot[] {
	return [
		{
			screen: "prompts",
			name: "Track your questions",
			text: `Add your brand and the questions that matter. ${label} is asked every day.`,
		},
		{
			screen: "competitors",
			name: "Find the gaps",
			text: "See where competitors are named and you are not, and the sources behind them.",
		},
		{
			screen: "actions",
			name: "Rank the work",
			text: "Gaps become ranked tasks, and agents draft the work for your approval.",
		},
		{
			screen: "traffic",
			name: "Measure the result",
			text: "Ship the fixes, then follow the visits and sign-ups that AI sends you.",
		},
	];
}

function trackerFaqs(tool: AiTool, label: string): FaqItem[] {
	return [
		{
			question: `What is a ${label} visibility tracker?`,
			answer: `It is software that asks ${label} the questions your buyers ask and reads every answer. It records whether your brand is named, which pages are cited and which competitors appear. Over time it shows what changed.`,
		},
		{
			question: `How can I track my brand in ${label}?`,
			answer: `Pick the questions your buyers ask, and each one is asked ${inEveryPlan(tool) ? `once a day, or every 7 days on ${LITE}` : "once a day"}. Every answer is checked for your brand, your website and the competitors it names. The results add up to a visibility score you can follow.`,
		},
		{
			question: `Does it track mentions and citations in ${label}?`,
			answer:
				"Yes, each is counted on its own. A mention is an answer that names your brand, and a citation is an answer that shows one of your pages as a source. You can have either one without the other, so both matter.",
		},
		{
			question: `Can I see which questions make ${label} name me?`,
			answer:
				"Yes. Every tracked question has its own row, showing whether you were named, your position and the pages cited. Open any row to read the full answer, and set it beside the answers to each of your other questions.",
		},
		{
			question: `How can I improve my visibility in ${label}?`,
			answer:
				"Start with the questions where a competitor is named and you are not, and the pages cited there. The Action Center turns those gaps into ranked tasks. Agents can write the new pages and fixes for your site, for you to approve.",
		},
		{ question: `Which plans include ${label}?`, answer: trackerPlanAnswer(tool) },
		{
			question: `How do I see when ${label} names my brand?`,
			answer:
				"Add your brand and the questions your buyers ask. Each day's answers are read, and every one that names you is listed with its date, its tone and the pages it cites. Each drop or gain since the day before becomes a signal.",
		},
		{
			question: `Is there a free ${label} visibility check?`,
			answer: trackerFreeCheckAnswer(tool, label),
		},
		{ question: `How much does ${label} tracking cost?`, answer: trackerCostAnswer(tool, label) },
		{
			question: `What is the best ${label} visibility tracker?`,
			answer: `Look for daily answers, the full answer behind every figure, citation and competitor data, and a clear list of what to fix next. CiteRank.com gives you all four in one place. On ${GROWTH}, 1,000 AI answers cost ${ANSWER_RATE}.`,
		},
	];
}

/* The three cards under a tracker's head. The first opens on what its answers show, so a tool not running yet can say it in the future tense. */
function trackerPromises(answers: string): FeatureItem[] {
	return [
		{
			icon: "eye",
			name: "Real answers",
			text: `${answers}, with its date and the pages it cites.`,
			href: "/ai-visibility-methodology",
			link: "How answers are collected",
		},
		{
			icon: "zap",
			name: "Clear next steps",
			text: "Drops and gaps become ranked actions, and agents draft the work for your approval.",
			href: "/actionable-ai-visibility",
			link: "From signal to action",
		},
		{
			icon: "tag",
			name: ANSWER_RATE,
			text: `for 1,000 AI answers on ${GROWTH}${LOWEST_RATE ? ", the lowest of the tools we compared" : ""}.`,
			href: "/ai-visibility-cost-calculator",
			link: "Work out your cost",
		},
	];
}

function tracker(tool: AiTool): ProductFeature {
	const label = TRACKER_PROSE_NAMES[tool.id] ?? tool.label;
	const facts = TRACKER_NOTES[tool.id] ?? {
		asks: `CiteRank.com asks ${label} your buyers' questions once a day.`,
		note: `${label} is tracked like every other AI tool, once a day.`,
	};
	return {
		slug: trackerSlug(tool.id),
		group: "trackers",
		name: `${tool.label} visibility tracker`,
		title: `Track your brand in ${label}`,
		mark: label,
		metaTitle: `${tool.label} Visibility Tracker · CiteRank.com`,
		metaDescription: `See whether ${label} names your brand, what it says about you and which pages it cites, for the questions your buyers ask, every day.`,
		lede: `See whether ${label} names your brand, which pages it cites and which competitors it names in your place. ${facts.asks}${facts.dated ? ` ${facts.dated}` : ""}`,
		summary: `Whether ${label} names your brand, what it says and which pages it cites.`,
		graphic: "tracker",
		tool: { id: tool.id, label: tool.label },
		hero: {
			kind: "tool",
			button: `Track my ${tool.label} visibility`,
			note: `${START_NOTE} ${trackerAvailability(tool, label)}`,
			promises: trackerPromises(`Every figure opens the full ${label} answer`),
		},
		sections: [
			{
				kind: "shots",
				title: `What can a ${label} tracker follow?`,
				intro: `A ${label} tracker follows how your brand appears in the answers to your questions. It tracks mentions, citations, competitors, the pages cited and your visibility over time.`,
				items: trackerShots(label),
			},
			{
				kind: "shots",
				title: `From ${label} tracking to action`,
				intro:
					"CiteRank.com asks your questions every day, finds where rivals are named instead of you, ranks the fixes and measures the result.",
				items: trackerPath(label),
				steps: true,
				links: [
					{ href: "/actionable-ai-visibility", label: "How actions work" },
					{ href: "/ai-visibility-methodology", label: "How answers are collected" },
					{ href: "/ai-visibility-results", label: "See measured results" },
				],
				note: facts.note,
			},
			...(facts.sections ?? []),
			{
				kind: "cost",
				title: trackerCostTitle(tool),
				intro: facts.costIntro,
				check: {
					title: `Start tracking your visibility in ${label}`,
					text: trackerCheckText(tool, label),
				},
			},
			{
				kind: "tools",
				title: `Compare ${label} visibility across the AI tools`,
				intro: `Start with the AI tools in your plan, and add any other one when you need it. Every AI tool is included on ${CUSTOM}.`,
				legend: true,
			},
			{ kind: "strip", title: "The AI tools tracked today" },
		],
		faqs: [...trackerFaqs(tool, label), ...(facts.faqs ?? [])],
	};
}

/** What a visitor can use today in place of a tool that is not running yet, and the question that raises. */
const TRACKED_TODAY: Record<string, FaqItem> = {
	copilot: {
		question: "Is the Copilot answer on Bing tracked today?",
		answer: `Yes, on the ${GROWTH} plan, where it is tracked as Bing AI Mode. CiteRank.com runs your questions on Bing once a day and reads the Copilot answer there. The Copilot app itself is a separate tool, and it is not tracked yet.`,
	},
};

function soonShots(label: string): FeatureShot[] {
	return [
		{
			screen: "prompts",
			name: `Track ${label} questions`,
			text: `The questions your buyers ask ${label} will be asked again every day.`,
		},
		{
			screen: "mentions",
			name: `See when ${label} names you`,
			text: "How often your brand will be named, for which questions and in what tone.",
		},
		{
			screen: "citations",
			name: `Follow ${label}'s sources`,
			text: "Every site and page it will cite: yours, your competitors' and other sites.",
		},
		{
			screen: "competitors",
			name: "Compare with competitors",
			text: `The brands ${label} will name for your questions, ranked beside you.`,
		},
		{
			screen: "overview",
			name: "See your visibility over time",
			text: `A daily ${label} score beside your other AI tools, with the full answer behind it.`,
		},
		{
			screen: "actions",
			name: "Signals when something moves",
			text: "A daily signal will show when mentions, citations or competitors change.",
		},
	];
}

function soonPath(label: string): FeatureShot[] {
	return [
		{
			screen: "prompts",
			name: "Track your questions",
			text: "Add your brand and your questions now, and track them on the AI tools that work today.",
		},
		{
			screen: "competitors",
			name: "Find the gaps",
			text: `When ${label} opens, see where it names competitors and not you.`,
		},
		{
			screen: "actions",
			name: "Rank the work",
			text: "Gaps become ranked tasks, and agents draft the work for your approval.",
		},
		{
			screen: "traffic",
			name: "Measure the result",
			text: `Follow ${label} beside the visits and sign-ups that AI sends you.`,
		},
	];
}

/* The page of an AI tool that is not running yet: the regular tracker's layout, saying first that it is coming soon. It names no price and sells only the tools that run today. */
function soonTracker(tool: AiTool): ProductFeature {
	const { label } = tool;
	const today = TRACKED_TODAY[tool.id];
	const running = toolsOnSale().length;
	return {
		slug: trackerSlug(tool.id),
		group: "trackers",
		name: `${label} visibility tracker`,
		title: `Track your brand in ${label}`,
		mark: label,
		metaTitle: `${label} Visibility Tracker: Coming Soon · CiteRank.com`,
		metaDescription: `${label} tracking is coming to CiteRank.com and is not available today. See what it will show, and track the AI tools that work now.`,
		lede: `${label} tracking is coming soon, and it is not available today. When it opens, you will see whether ${label} names your brand, which pages it cites and which competitors it names, beside the AI tools you track now.`,
		summary: `Coming soon. ${label} tracking is not available today.`,
		graphic: "tracker",
		tool: { id: tool.id, label },
		soon: label,
		hero: {
			kind: "tool",
			button: "Start with today's AI tools",
			note: `${START_NOTE} ${label} tracking is coming soon.`,
			promises: trackerPromises(`Every figure will open the full ${label} answer`),
		},
		sections: [
			{
				kind: "shots",
				title: `What will a ${label} tracker follow?`,
				intro: `When it opens, ${label} tracking will follow mentions, citations, competitors and tone for each question, on the same screens as your other AI tools.`,
				items: soonShots(label),
			},
			{
				kind: "shots",
				title: `From ${label} tracking to action`,
				items: soonPath(label),
				steps: true,
				links: [
					{ href: "/actionable-ai-visibility", label: "How actions work" },
					{ href: "/ai-visibility-methodology", label: "How answers are collected" },
				],
			},
			{ kind: "cost", title: `${label} tracking is coming soon` },
			{
				kind: "early",
				title: `Be ready when ${label} opens`,
				text: `${label} tracking is coming soon. Start with a free first check on the AI tools that work today, such as ${STARTER_TOOLS}. Press “${NOTIFY_BUTTON}”, and we will write to you when ${label} works.`,
				counts: [
					{ value: String(running), label: "AI tools work today" },
					{ value: "Soon", label: `${label} tracking` },
					{ value: "Free", label: "first check on the others, no card" },
				],
			},
			{
				kind: "tools",
				title: `Compare ${label} visibility across the AI tools`,
				intro: `Start with the AI tools in your plan, and add any other one when you need it. ${label} is marked Soon until it works.`,
				legend: true,
			},
			{ kind: "strip", title: "The AI tools tracked today" },
		],
		faqs: [
			{
				question: `What is a ${label} visibility tracker?`,
				answer: `It is software that asks ${label} the questions your buyers ask and keeps every answer. It records whether your brand is named, which pages are cited and which competitors appear. CiteRank.com does not track ${label} yet.`,
			},
			{
				question: `Can I track ${label} today?`,
				answer: `No, ${label} tracking is not available today. It is coming soon, and until then no plan includes it and it is not sold as an add-on. Press “${NOTIFY_BUTTON}” on this page, and we will write to you when it works.`,
			},
			...(today ? [today] : []),
			{
				question: `How will ${label} tracking work?`,
				answer: `When it opens, each question you track will be asked in ${label} once a day. Every answer will be checked for your brand, your pages and the competitors it names. The results will sit beside your other AI tools.`,
			},
			{
				question: `Which questions should I track in ${label}?`,
				answer:
					"Start with the questions buyers ask before they choose a product like yours. Think of comparisons, lists of the best tools and how-to questions. The prompt generator suggests more from your own website and search data.",
			},
			{
				question: `How can I improve my visibility in ${label}?`,
				answer:
					"AI tools tend to cite pages that answer a question clearly and come from sites they trust. The Action Center turns the gaps in AI answers into ranked tasks. You can start on them today with the AI tools that work now.",
			},
			{
				question: "Which AI tools can I track today?",
				answer: `${LITE} tracks ${LITE_TOOLS} every 7 days, and ${STARTER} tracks ${STARTER_TOOLS} once a day. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}. On ${GROWTH} you can add ${ADD_ON_TOOL_COUNT} more AI tools as paid add-ons, in packs of ${SLOTS_PER_PACK} tracked questions each.`,
			},
			{
				question: `How will I know when ${label} tracking is ready?`,
				answer: `Press “${NOTIFY_BUTTON}” on this page and send the email it opens. It goes to team@citerank.com, and we write back when ${label} tracking works. Until then, the tool keeps its Soon tag on every page of this site.`,
			},
			{
				question: `What will ${label} tracking cost?`,
				answer: `There is nothing to buy for ${label} today, so you pay nothing for it. We will publish its price when tracking is ready. The plans and add-ons you can buy now are listed on the pricing page, with what each one tracks.`,
			},
		],
	};
}

function trackerPage(tool: AiTool): ProductFeature {
	return tool.soon ? soonTracker(tool) : tracker(tool);
}

export const productFeatures: ProductFeature[] = [...FEATURES, ...allTools().map(trackerPage)];

export function getProductFeature(slug: string): ProductFeature | undefined {
	return productFeatures.find((feature) => feature.slug === slug);
}

/** The features index, in the four groups of the menu. */
export const FEATURE_GROUPS: { key: FeatureGroup; heading: string; lede: string }[] = [
	{ key: "analytics", heading: "Analytics", lede: "See where you are named, by whom and why." },
	{
		key: "action",
		heading: "Built for action",
		lede: "Turn what changed into work, and check that it paid off.",
	},
	{
		key: "agents",
		heading: "Agentic AI",
		lede: "Ask your data a question, and hand the repeat work to agents.",
	},
	{
		key: "trackers",
		heading: "AI visibility trackers",
		lede: "One page for each AI tool. A tool marked Soon is not tracked yet.",
	},
];

/* The AI tools the platform page names, each with what its tracker follows and the plan that includes it. */
const PLATFORM_TOOL_NOTES: Record<string, string> = {
	chatgpt: "Mentions, citations and the web searches ChatGPT ran behind each answer.",
	gemini: "How Google's assistant describes your brand, and which sources it trusts.",
	"google-ai-overviews": "Where you are named and cited in the AI Overview at the top of Google.",
	"google-ai-mode": "Your place and your sources in Google's AI Mode, tracked apart from AI Overviews.",
	"bing-ai-mode": "How the Copilot answer on Bing names and cites you and your competitors.",
};

const PLATFORM_TOOLS: FeatureItem[] = [
	...planTools(TOP_PLAN).map((tool) => ({
		name: tool.label,
		logo: tool.icon,
		tag: inEveryPlan(tool) ? "All plans" : tool.tier === "starter" ? `${STARTER} and ${GROWTH}` : GROWTH,
		text: PLATFORM_TOOL_NOTES[tool.id] ?? `Whether ${tool.label} names you, what it says and which pages it cites.`,
		href: `/features/${trackerSlug(tool.id)}`,
		link: "See the tracker",
	})),
	{
		name: "Claude",
		logo: "claude",
		tag: "Add-on",
		text: PLATFORM_TOOL_NOTES.claude ?? "Whether Claude names you, what it says and which pages it cites.",
		href: `/features/${trackerSlug("claude")}`,
		link: "See the tracker",
	},
];

/** The overview of the whole product, at /platform. It is not one of the features, so it is kept out of their list. */
export const platformPage: ProductFeature = {
	slug: "platform",
	group: "analytics",
	name: "AI visibility platform",
	title: "One place for your brand in AI answers",
	metaTitle: "The AI Visibility Platform · CiteRank.com",
	metaDescription:
		"CiteRank.com asks AI tools your buyers’ questions, shows where you are named and cited, ranks what to do next, and our AI agents write and update your pages.",
	lede: "CiteRank.com asks the AI tools your buyers use the questions they ask. It shows where you are named and cited, turns each change into ranked work, and gives you AI agents that write and update pages for your site.",
	summary: "Tracking, analytics, ranked work and agents for your brand in AI answers.",
	graphic: "workspace",
	look: "platform",
	hero: { kind: "window" },
	sections: [
		{
			kind: "cards",
			title: "The four parts of the platform",
			quiet: true,
			numbered: true,
			columns: 4,
			items: [
				{
					name: "Chat",
					text: "Ask about your own data in plain words, and get answers with the figures behind them.",
					href: "#chat",
					link: "How chat works",
				},
				{
					name: "Analytics",
					text: "Questions, visibility, mentions, citations, products, visits and competitors.",
					href: "#analytics",
					link: "What you can measure",
				},
				{
					name: "Actions",
					text: "The Action Center ranks what to do next. Agents draft it. You approve it.",
					href: "#actions",
					link: "How actions work",
				},
				{
					name: "Agent skills",
					text: "Thirty-one built-in skills you can run, schedule or turn into an agent.",
					href: "/features/skills",
					link: "Explore skills",
				},
			],
		},
		{
			kind: "cards",
			id: "chat",
			title: "Ask your AI visibility data anything",
			intro:
				"Chat reads your tracked answers, citations, competitors and AI traffic. Ask why a figure moved or what to write next, and get an answer in plain words with the figures behind it.",
			more: { href: "/features/ai-agent-chat", label: "Explore chat" },
			columns: 4,
			items: [
				{
					name: "Beside any page",
					text: "Open Chat in a panel beside the page you are on. Its figures match the ones on that page.",
				},
				{
					name: "Built-in skills",
					text: "Thirty-one skills for common jobs, such as a weekly report or winning back lost citations.",
					href: "/features/skills",
					link: "Explore skills",
				},
				{
					name: "Agents at work",
					text: "A change is shown on a card before anything happens. Approve it, change it or stop the run.",
				},
				{
					name: "Scheduled reports",
					text: "Ask for a report every Monday and Chat shows a card. The job is made when you click.",
				},
			],
		},
		{
			kind: "cards",
			id: "analytics",
			title: "See where you appear in AI answers, and why",
			intro:
				"Track the questions your buyers ask, then measure visibility, mentions, citations, products and AI visits on every AI tool in your plan, beside your competitors.",
			items: [],
			groups: [
				{
					label: "Questions",
					items: [
						{
							name: "Tracked questions and volumes",
							text: "Visibility, mentions, citations and position for every question, with an estimate of how many people ask it.",
							href: "/features/prompt-monitoring-volumes",
						},
						{
							name: "Question suggestions",
							text: "New questions to follow, from your search data, your catalog and AI research on your brand.",
							href: "/features/prompt-generator",
						},
						{
							name: "Topics",
							text: "Related questions grouped into topics, with your score in each beside your competitors'.",
						},
						{
							name: "Query fan-outs",
							text: "The web searches ChatGPT ran behind your questions, so you can cover them too.",
							href: "/features/query-fan-out",
						},
					],
				},
				{
					label: "Visibility",
					items: [
						{
							name: "Visibility overview",
							text: "Your score, your place among competitors and what changed since the last period.",
							href: "/features/answer-engine-insights",
						},
						{
							name: "Mentions and sentiment",
							text: "Every answer that names you, with the sentence, its tone and the brands named beside you.",
							href: "/features/ai-brand-mentions-sentiment",
						},
						{
							name: "Citations",
							text: "The sites and pages AI cites, and the sources that cite a competitor and not you.",
							href: "/features/citations-monitoring",
						},
						{
							name: "Products",
							text: `Which of your products AI shopping answers show, and why the rest are missing. On ${GROWTH}.`,
							href: "/features/ai-shopping-analytics",
						},
					],
				},
				{
					label: "Visits and competitors",
					items: [
						{
							name: "AI traffic",
							text: "Visits from AI assistants, the pages they land on and what they convert to.",
							href: "/features/ai-traffic-analytics",
						},
						{
							name: "Competitors",
							text: "Head-to-head comparisons by AI tool and by question, with the widest gap first.",
							href: "/features/competitor-tracking-benchmarking",
						},
						{
							name: "Site audit",
							text: "Score any page with 49 checks and get written fixes you can copy.",
							href: "/features/site-audit",
						},
					],
				},
			],
		},
		{
			kind: "cards",
			id: "actions",
			tint: true,
			title: "Know what to do next, and get it done",
			intro:
				"The Action Center turns each day's changes into ranked actions with tasks. Agents draft the work, you approve what goes out, and History shows what each action moved.",
			more: { href: "/features/ai-search-actions-kpis-action-center", label: "Explore the Action Center" },
			items: [
				{ name: "Today", text: "What changed since your last visit, today's focus and what waits for you." },
				{ name: "Actions", text: "Every action ranked by a priority score from 0 to 100, with the tasks to do." },
				{
					name: "Signals",
					text: "What changed in your AI answers, your traffic and your site: the evidence behind each action.",
				},
				{
					name: "Agents",
					text: "Ready-to-use agents for the repeat work. Each one drafts the work and waits for your approval.",
					href: "/features/agent-center",
					link: "Explore agents",
				},
				{ name: "History and KPIs", text: "What was done and what it moved, beside the goals you set for the brand." },
				{ name: "Reports", text: "Weekly and monthly reports, ready to share." },
			],
			flow: ["Signal", "Action", "Agent draft", "Your approval", "Measured result"],
		},
		{
			kind: "cards",
			id: "content",
			title: "Create the pages AI cites",
			intro:
				"CiteRank.com turns the gaps it finds into a content plan, writes those pages with an agent and sends the ones you approve to your CMS as drafts.",
			columns: 4,
			items: [
				{
					name: "Content opportunities",
					text: "Pages worth writing, found from the questions where AI does not name you yet.",
					href: "/features/content-intelligence-optimization",
				},
				{
					name: "Content plan",
					text: "What to create, improve or protect next, with the reason behind each page.",
					href: "/features/content-plan-workflows",
				},
				{
					name: "Content editor",
					text: "An agent drafts from your brand facts and the sources AI cites, and you accept each change.",
					href: "/features/agentic-content-editor",
				},
				{
					name: "Library and CMS",
					text: "Every draft in one list. A finished page goes to WordPress, Webflow, Wix or Framer as a draft.",
				},
			],
		},
		{
			kind: "cards",
			center: true,
			title: "Track the AI tools your buyers use",
			intro:
				"Follow the same questions on every AI tool in your plan, and compare where you appear, who is cited and which tool moves first.",
			items: PLATFORM_TOOLS,
			note: `${LITE} tracks ${LITE_TOOLS}, ${STARTER} tracks ${planTools(STARTER_PLAN).length} AI tools and ${GROWTH} tracks ${GROWTH_TOOL_COUNT}. More can be added on ${GROWTH}, in packs of ${SLOTS_PER_PACK} tracked questions. [Compare plans](/pricing)`,
		},
		{
			kind: "cards",
			center: true,
			title: "Connect the data you already have",
			intro: "Bring in search, traffic, product and revenue data, then send finished pages to your CMS.",
			more: { href: "/integration", label: "See every integration" },
			items: [
				{
					name: "Search and analytics",
					text: "Google Search Console and Google Analytics: your Google clicks and your AI visitors, read beside your AI answers.",
				},
				{
					name: "Publishing",
					text: "WordPress, Webflow, Wix and Framer. Pages from the content editor arrive as drafts, and you publish them there.",
				},
				{
					name: "Products",
					text: "A product feed read every day, a file, or your store's catalog.",
				},
				{ name: "Alerts", text: "Slack, for the daily digest, drop alerts and agent approvals." },
				{ name: "CRM", text: `HubSpot, for the contacts and deals that began with an AI answer. On ${GROWTH}.` },
				{
					name: "AI apps and code",
					text: "An MCP server for Claude, ChatGPT and other AI apps, with API keys and webhooks for your own tools.",
				},
			],
		},
		{
			kind: "cta",
			as: "card",
			title: "Start with your own brand",
			text: "Add your website, and your first answers arrive the same day.",
		},
	],
	faqs: [
		{
			question: "What does an AI visibility platform do?",
			answer:
				"It is software that shows how AI assistants answer the questions your buyers ask. It records whether your brand is named, what is said and which pages are cited. A full platform also helps you fix what it finds.",
		},
		{
			question: "Which AI tools does CiteRank.com track?",
			answer: `${LITE} tracks ${LITE_TOOLS} every 7 days, and ${STARTER} tracks ${STARTER_TOOLS} once a day. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}. More AI tools can be added on ${GROWTH} as paid add-ons, in packs of ${SLOTS_PER_PACK} tracked questions each.`,
		},
		{
			question: "Does it track mentions and citations separately?",
			answer:
				"Yes, each has its own tab and its own figures. A mention is an answer that names your brand, and a citation is an answer that shows one of your pages as a source. You can have either without the other, so both are counted.",
		},
		{
			question: "How is it different from an SEO tool?",
			answer:
				"An SEO tool measures where your pages rank in a list of links. CiteRank.com measures what AI assistants say in their answers and which sources they use. It then turns the gaps it finds into pages, fixes and tasks.",
		},
		{
			question: "How does it help with AEO and GEO?",
			answer:
				"AEO and GEO are two names for one job: getting AI answers to name and cite your brand. CiteRank.com shows where that happens and where it does not. It then ranks the work, audits your pages and drafts the content.",
		},
		{
			question: "Can I compare my visibility with competitors?",
			answer:
				"Add your competitors, and every tracked answer is checked for their names as well as yours. A leaderboard ranks the brands by score and share of voice. A head-to-head view compares two brands for every question and AI tool.",
		},
		{
			question: "How long does set-up take?",
			answer:
				"Set-up takes a few minutes. You add your website, pick topics and questions from the suggestions, and choose competitors. The first check arrives the same day. With a plan, each question is asked again every day, or every 7 days on Lite.",
		},
		{
			question: "What does it cost?",
			answer: `${LITE} is ${LITE_PRICE} a month, ${STARTER} is ${STARTER_PRICE} and ${GROWTH} is ${GROWTH_PRICE}, or ${YEARLY_PERCENT_OFF}% less when you pay for a year. Your first check is free and needs no card. Custom plans start at ${usd(CUSTOM_PLAN.fromMonthlyUsd)} a month and are sold by contract.`,
		},
	],
};
