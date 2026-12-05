import type { AppScreen } from "@/components/app-shot";
import { cents, LOWEST_RATE, OUR_RATE } from "@/components/cost-calculator-rates";
import { BRAND } from "@/components/features/sample";
import {
	type AiTool,
	addOnsOnSale,
	allTools,
	CUSTOM_PLAN,
	ENTRY_PLAN,
	PRODUCT_PLANS,
	planTools,
	SLOTS_PER_PACK,
	TOP_PLAN,
	TRIAL,
	toolNames,
	toolsOnSale,
	usd,
	YEARLY_PERCENT_OFF,
} from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import { glossaryPath } from "@/lib/glossary-paths";
import { NOTIFY_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";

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
	| "live-visits";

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

/** The family of pages a page follows: how its small labels, its section heads and its steps are set. */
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
	/** The few words over the heading. */
	label?: string;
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
				columns?: 2 | 3 | 4;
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
		  }
		| { kind: "table"; title: string; intro?: string; columns: string[]; rows: string[][]; note?: string }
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
		/** What the page's AI tool costs beside what other tools charge, then the trial on a card of its own. */
		| { kind: "cost"; title: string; check: { label: string; title: string; text: string } }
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
	icon?: FeatureIcon;
	/** One word on a small pill before the label over the title. */
	flag?: string;
	/** The AI tool a tracker page is about. */
	tool?: { id: string; label: string };
	/** What the page's AI tool cannot run yet, by name. The page then offers to say when it is ready, where the others offer the trial. */
	soon?: string;
	sections: FeatureSection[];
	faqs: FaqItem[];
}

const STARTER = ENTRY_PLAN.name;
const GROWTH = TOP_PLAN.name;
const STARTER_PRICE = usd(ENTRY_PLAN.monthlyUsd);
const GROWTH_PRICE = usd(TOP_PLAN.monthlyUsd);
const CUSTOM = CUSTOM_PLAN.name;
const CUSTOM_PRICE = usd(CUSTOM_PLAN.fromMonthlyUsd);
const STARTER_TOOLS = toolNames(planTools(ENTRY_PLAN));
const GROWTH_TOOL_COUNT = planTools(TOP_PLAN).length;
const GROWTH_ONLY_TOOLS = toolNames(planTools(TOP_PLAN).filter((tool) => tool.tier === "growth"));
const ADD_ON_TOOL_COUNT = toolsOnSale().length - GROWTH_TOOL_COUNT;
const ANSWER_RATE = cents(OUR_RATE.monthly);
const RATE_NOTE = LOWEST_RATE ? ", the lowest of the tools we compared" : ", from the public plan prices";
const RUNS = `${ENTRY_PLAN.onDemandRunsPerDay} times a day on ${STARTER} and ${TOP_PLAN.onDemandRunsPerDay} on ${GROWTH}`;

const term = (slug: string, title: string): FeatureLink => ({ kind: "Glossary", title, href: glossaryPath(slug) });

const WHO_WRITES: FeatureItem[] = [
	{ name: "You", text: "Write in the editor yourself, with the brief and the sources beside the page." },
	{ name: "The content agent", text: "It drafts the page from your data, and its changes wait for you." },
	{ name: "A colleague", text: "A teammate takes the page, and everyone sees who is on it." },
];

const FEATURES: ProductFeature[] = [
	{
		slug: "answer-engine-insights",
		group: "analytics",
		name: "Answer engine insights",
		title: "See where AI names your brand, and why",
		mark: "names your brand",
		metaTitle: "Answer Engine Insights: AI Visibility Analytics · CiteRank.com",
		metaDescription:
			"One overview of how AI answers treat your brand: a visibility score, mentions, citations, tone and share of voice, with the reasons each one moved.",
		lede: "The Visibility overview reads every answer your tracked questions got. It shows your score, who is named beside you, which AI tool is weakest and what moved since the last period.",
		summary: "Your daily view of how AI answers treat your brand, with the reasons behind every change.",
		graphic: "workspace",
		icon: "chart",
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
				label: "After every run",
				title: "Know where you stand in one line",
				intro:
					"Every tracked question is asked once a day, and each answer is read for your brand. The top of the overview then says it in one line you can read in five seconds: your score, your place, the gap to the next brand and what moved most.",
				figure: "status-line",
			},
			{
				kind: "stats",
				label: "The figures",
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
				label: "Competitors",
				title: "See who is named ahead of you",
				intro:
					"Pin up to five competitors and follow their lines beside yours. The leaderboard gives each brand its score, change, coverage and share of voice, and names the AI tool where the brand above leads you most. For a question-by-question view, open [competitor tracking](/features/competitor-tracking-benchmarking).",
				figure: "rivals",
			},
			{
				kind: "figure",
				label: "AI tools",
				title: "Compare the AI tools side by side",
				intro: `ChatGPT, Gemini and Google's AI often disagree about who to recommend. One table gives each AI tool its own visibility, coverage, share of voice and position, so you know where to work first. ${STARTER} tracks ${STARTER_TOOLS}, and ${GROWTH} tracks ${GROWTH_TOOL_COUNT} AI tools.`,
				figure: "by-tool",
			},
			{
				kind: "figure",
				label: "What changed",
				title: "See why your score moved",
				intro:
					"A score that goes up or down says little alone. The overview splits every change into the AI tools, topics and questions behind it, each with its score before and after, so you can explain the number and act on it.",
				figure: "changes",
			},
			{
				kind: "figure",
				label: "Topics",
				title: "Find the topics where competitors lead",
				intro:
					"One table sets your score in each topic beside each competitor's and shows the gap to the leader. Keep the topics you lead, and take the widest gap as the next page to write.",
				figure: "topics",
			},
			{
				kind: "figure",
				label: "Opportunities",
				title: "Track the questions you are missing",
				intro:
					"Suggested topics and questions you do not follow yet, each with an estimated monthly volume and the brand that leads it today. Track them in one click, send them to the [Action Center](/features/ai-search-actions-kpis-action-center) or ask for a content suggestion.",
				figure: "missing",
			},
			{
				kind: "steps",
				rule: true,
				label: "How it is counted",
				title: "How CiteRank.com measures your visibility",
				items: [
					{ name: "Choose questions", text: "The questions your buyers ask, by topic and country." },
					{ name: "Ask", text: "Each one is asked once a day on every AI tool in your plan." },
					{ name: "Read", text: "Each answer is checked for brands, links and position." },
					{ name: "Score", text: "Figures add up by AI tool, topic and brand." },
					{ name: "Explain", text: "Every change is traced to what caused it." },
					{ name: "Act", text: "Track new questions, or send the work to your team." },
				],
				note: "The score is 60% mention rate, 25% citation rate and 15% position, and the Formulas panel shows how every figure is counted.",
			},
			{
				kind: "roles",
				label: "Who uses it",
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
				answer: `Every tracked question is asked once a day, and the figures follow that run. You can also start a run yourself, ${RUNS}. A rate built on fewer than 20 answers is marked as a low sample.`,
			},
		],
	},
	{
		slug: "prompt-generator",
		look: "product",
		group: "analytics",
		name: "Prompt generator",
		title: "Find the questions worth tracking next",
		metaTitle: "Prompt Generator: Find AI Search Questions to Track · CiteRank.com",
		metaDescription:
			"Suggested questions to track in AI search, from your Search Console and Analytics data, your product catalog and AI research on your brand.",
		lede: "The prompt generator suggests new questions to follow, from your own search data, your product catalog and AI research on your brand. Each one says why it is worth a place on your list.",
		summary: "Suggested questions to track, each with a topic, a reason and the evidence behind it.",
		graphic: "suggestions",
		sections: [
			{
				kind: "split",
				label: "Suggestions",
				title: "A list of ideas, each with a reason",
				text: "Suggestions wait on their own tab of the Prompts page. A refresh writes up to 100 ideas, or 50 on a plan that tracks 50 questions.",
				points: [
					"A topic label on every suggestion",
					"One line on why it matters for your brand",
					"An estimated AI search volume, or the real impressions behind it",
					"Add one, edit it first, or add them all at once",
				],
				graphic: "prompts",
			},
			{
				kind: "cards",
				label: "Sources",
				title: "Four places the ideas come from",
				columns: 2,
				items: [
					{
						name: "AI research on your brand",
						text: "Written from your brand, your topics and the answers already tracked. Each shows an estimated monthly AI volume as a range.",
					},
					{
						name: "Google Search Console",
						text: "Queries people already search, with their impressions over the last 28 days.",
					},
					{
						name: "Google Analytics",
						text: "Pages that earn revenue or conversions, or already get AI visits, with that evidence on the row.",
					},
					{
						name: "Your product catalog",
						text: "For an online shop, shopping questions built from the categories and products you sell.",
					},
				],
			},
			{
				kind: "steps",
				label: "What happens next",
				title: "After a question joins your list",
				items: [
					{
						name: "Choose",
						text: "Add a suggestion as it is, edit its wording first, or write your own question from scratch.",
					},
					{
						name: "Track",
						text: "The question is asked on each AI tool in your plan, and its first answers arrive the same day.",
					},
					{
						name: "Put it to work",
						text: "A question you lose can become a content suggestion or an action, without leaving the page.",
					},
				],
			},
			{
				kind: "links",
				label: "Works with",
				title: "Two features it works with",
				slugs: ["prompt-monitoring-volumes", "query-fan-out"],
			},
			{
				kind: "cta",
				title: "Start with your own questions",
				text: "Set up a brand and the first suggestions are written from your website during set-up.",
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
				question: "How many suggestions do I get?",
				answer:
					"Each refresh writes up to 100 ideas, or 50 on a plan that tracks 50 questions. The list is kept until you add or dismiss its entries. Questions you already track are left out, so nothing appears on the list twice.",
			},
			{
				question: "Do suggestions count toward my plan?",
				answer: `Only the questions you add to your list are counted, never the suggestions themselves. ${STARTER} tracks ${ENTRY_PLAN.prompts} questions and ${GROWTH} tracks ${TOP_PLAN.prompts}. When your plan is full, the page tells you so before anything is added.`,
			},
		],
	},
	{
		slug: "prompt-monitoring-volumes",
		look: "product",
		group: "analytics",
		name: "Prompt tracking and volumes",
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
				label: "Question tracking",
				title: "How visible are you for the questions buyers ask AI?",
				intro:
					"CiteRank.com asks each tracked question on every AI tool in your plan once a day and keeps the answer. For each question you see whether you were **named**, whether your pages were **cited**, where you appeared and how many people ask it.",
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
				label: "Question volumes",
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
				label: "Topics",
				title: "Which topics do you own, and which does a competitor take?",
				intro:
					"Group questions into topics and read your score in each one beside your competitors', with the gap to the leader. Topic suggestions name the themes you do not cover yet.",
				figure: "topics",
			},
			{
				kind: "links",
				label: "Question intelligence",
				title: "Where do your questions come from, and what do AI tools search for them?",
				intro:
					"Three views of the same questions: which ones to add, how you do on them, and what AI tools search while answering them.",
				current: {
					name: "Prompt tracking and volumes",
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
				answer: `${STARTER} tracks ${ENTRY_PLAN.prompts} questions once a day on ${STARTER_TOOLS}. ${GROWTH} tracks ${TOP_PLAN.prompts} questions on ${GROWTH_TOOL_COUNT} AI tools and can buy more tracking in packs of ${SLOTS_PER_PACK}. A question tracked in two countries counts as two toward your plan.`,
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
				answer: `Each tracked question is asked once a day on every AI tool in your plan, and every run is kept. You can also start a run yourself, ${RUNS}. Past answers stay, so you can compare any two periods.`,
			},
			{
				question: "Is the AI volume a measured count?",
				answer:
					"No. No AI tool publishes how often a question is asked, so every volume is an estimate. It is shown as a range with a confidence level and marked as an estimate, so use it to rank questions, not to forecast traffic.",
			},
		],
	},
	{
		slug: "query-fan-out",
		group: "analytics",
		name: "Query fan-out",
		title: "The web searches behind an AI answer",
		metaTitle: "Query Fan-Out: The Searches Behind AI Answers · CiteRank.com",
		metaDescription:
			"See the web searches ChatGPT ran behind your tracked questions, how often each ran and which questions it came from, and turn them into pages.",
		lede: "Behind one answer, an AI tool can run several web searches of its own. The Fan-outs tab lists the searches ChatGPT ran behind your tracked questions, so you can see what it went looking for.",
		summary: "The web searches ChatGPT ran behind your tracked questions, by frequency and by question.",
		graphic: "fan-out",
		sections: [
			{
				kind: "steps",
				label: "How AI answers",
				title: "What happens between a question and its answer",
				items: [
					{ name: "A buyer asks", text: "Someone types a question into an AI tool." },
					{ name: "The tool searches", text: "It breaks the question into narrower web searches of its own." },
					{ name: "It reads the results", text: "It opens the pages those searches return." },
					{ name: "It writes one answer", text: "The answer is put together from what it read." },
					{ name: "It cites its sources", text: "Some of those pages are shown as citations." },
				],
			},
			{
				kind: "cards",
				label: "Two views",
				title: "Two ways to read them",
				columns: 2,
				items: [
					{
						name: "High frequency",
						text: "Every search behind your questions, the most common first, with how often it ran, the questions it came from and its intent, such as how-to, comparison or best-of.",
					},
					{
						name: "By prompt",
						text: "One tracked question at a time, with the searches behind each of its answers.",
					},
				],
			},
			{
				kind: "cards",
				label: "Uses",
				title: "What to do with them",
				items: [
					{ name: "Find missing pages", text: "A search with no page of yours behind it is a page to write." },
					{
						name: "Improve the pages you have",
						text: "Add the exact sub-question to a page that already covers the topic.",
					},
					{ name: "Spot new demand", text: "Searches that start to repeat show where interest is moving." },
					{ name: "Track a search", text: "Any search can be added to your list as a question of its own." },
					{ name: "Brief a writer", text: "Hand over the real searches instead of a guess at keywords." },
					{
						name: "Hand it to an agent",
						text: "The Fan-out gaps skill drafts a section for each search where no answer named you.",
					},
				],
			},
			{
				kind: "steps",
				label: "From search to page",
				title: "Five steps from a search to a page",
				items: [
					{ name: "Read", text: "Read the searches behind your questions for the dates you pick." },
					{ name: "Rank", text: "Start with the searches that repeat and that no page of yours covers." },
					{ name: "Add", text: "Add the best ones as tracked questions." },
					{ name: "Write", text: "Create or improve the page that answers them." },
					{ name: "Check", text: "Watch the question's visibility in the days after." },
				],
			},
			{
				kind: "cta",
				title: "See the searches behind your answers",
				text: "The list fills in as your tracked questions are answered on ChatGPT.",
			},
		],
		faqs: [
			{
				question: "What does query fan-out mean?",
				answer:
					"Query fan-out is what an AI tool does before it answers. It turns one question into several narrower web searches and reads the pages they return. The answer and its citations are then built from those pages.",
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
				question: "Can I track a search as a question?",
				answer:
					"Any search on the list can be added to your tracked questions in one step. It then gets its own answers, figures and history on every AI tool in your plan. It counts toward your plan like any other question.",
			},
		],
	},
	{
		slug: "ai-brand-mentions-sentiment",
		group: "analytics",
		name: "Brand mentions and sentiment",
		title: "Read what AI says about you, word for word",
		metaTitle: "AI Brand Mentions and Sentiment Tracking · CiteRank.com",
		metaDescription:
			"Every AI answer that names your brand: the exact sentence, its tone, your position among competitors and the words AI uses beside your name.",
		lede: "The Mentions tab shows every answer that names your brand, the sentence that does it, its tone, and the competitors named beside you.",
		summary: "Every mention of your brand in AI answers, its tone and the words used beside your name.",
		graphic: "mentions",
		icon: "quote",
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
				label: "AI brand mention tracking",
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
				label: "Mentions, quote by quote",
				title: "Read the sentence behind each mention",
				intro:
					"Every mention opens on the words AI used, with the question, the AI tool, your place in the list and the brands named next to you. Correct a tone that was tagged wrongly, or export the answers as a CSV.",
				figure: "quotes",
			},
			{
				kind: "table",
				rule: true,
				label: "Mentions and citations",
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
				label: "Sentiment",
				title: "How tone is scored",
				intro:
					"Each answer that names you is tagged positive, neutral or negative toward your brand. Net sentiment is the positive share less the negative one, and a figure built on fewer than 20 answers is marked as a low sample.",
				figure: "sentiment",
			},
			{
				kind: "figure",
				label: "Perception",
				title: "The words AI puts beside your name",
				intro:
					"The terms used in the sentences that name you are counted by fixed rules, not by a model, and set beside each competitor's. The biggest gap is the quality a competitor is credited with and you are not.",
				figure: "perception",
			},
			{
				kind: "figure",
				label: "Named beside you",
				title: "Who AI names alongside you",
				intro:
					"See which brands appear in the same answers as you, how often, and what moved since the period before. For a full head-to-head, open [competitor tracking](/features/competitor-tracking-benchmarking).",
				figure: "beside",
			},
			{
				kind: "roles",
				label: "Who uses it",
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
				label: "How it works",
				title: "From question to action",
				items: [
					{ name: "Add questions", text: "Start with what your buyers type into AI." },
					{ name: "Ask", text: "Each one is asked once a day on every AI tool in your plan." },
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
				answer:
					"Add the questions your buyers ask and CiteRank.com asks ChatGPT each of them once a day. Every answer is checked for your brand name and your domain. The Mentions tab then lists each answer that names you.",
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
		],
	},
	{
		slug: "citations-monitoring",
		group: "analytics",
		name: "Citation monitoring",
		title: "Know which pages AI quotes, and whose",
		metaTitle: "AI Citation Monitoring and Competitor Gaps · CiteRank.com",
		metaDescription:
			"The sites and pages AI tools cite for your tracked questions, how often, by which tool, and the sources that cite a competitor and not you.",
		lede: "The Citations tab lists the sites and pages AI tools cited in their answers to your tracked questions, how often, and whether those sources name you or a competitor.",
		summary: "The domains and pages behind AI answers, with the gaps where a competitor is cited and you are not.",
		graphic: "citations",
		icon: "quote",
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
				label: "Citation discovery",
				title: "See where AI tools get their answers",
				intro:
					"Find out which news sites, forums, review sites, videos and competitor pages AI tools rely on in your market, and which kinds of content they quote most.",
				figure: "sources",
			},
			{
				kind: "showcase",
				rule: true,
				label: "Citation intelligence",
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
				label: "From monitoring to action",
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
				label: "AI citation tracking",
				title: "How do I find out which AI tools cite my website?",
				lead: "Track citations on every AI tool in your plan, and tie each one to the question, the answer and the page that earned it.",
				answer:
					"Track the questions your buyers ask on each AI tool, then read which pages every answer cites. CiteRank.com does this once a day and lists your own pages, your competitors' pages and the other sites that shape the answers.",
				items: [
					{
						name: "Citations on every AI tool",
						text: "See whether your site is cited by each AI tool in your plan, side by side.",
					},
					{ name: "The exact pages", text: "See which of your pages are cited, not only whether your domain appears." },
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
		],
	},
	{
		slug: "ai-traffic-analytics",
		group: "analytics",
		name: "AI traffic analytics",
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
				label: "Data sources",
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
				label: "AI visits",
				title: "AI visits by assistant",
				intro:
					"A visit counts when it comes from an AI assistant's site, or from a link tagged with its name. See which assistants send visitors, how that changes, and how many of those visitors stay and do something, beside your Google visitors.",
				figure: "referrals",
			},
			{
				kind: "cards",
				label: "Conversions",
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
				label: "Pages",
				title: "Find pages AI cites but nobody visits",
				intro:
					"Every page is sorted by status: AI visits, cited without visits, or neither. Each one carries a next step, such as adding questions for the page or fixing a broken link that AI sends people to.",
				figure: "page-status",
			},
			{
				kind: "cards",
				label: "Google Search",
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
				label: "AI bots",
				title: "See which AI bots read your site",
				intro: `A visit is a person clicking a link in an answer. A bot counts when its name and its operator's published addresses both match. Connect a log source, send logs from any server or upload a file, on ${GROWTH}.`,
				figure: "bots",
			},
			{
				kind: "table",
				label: "Compared",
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
				label: "Live",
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
		],
	},
	{
		slug: "ai-shopping-analytics",
		group: "analytics",
		name: "AI shopping analytics",
		title: "Which of your products make AI's shortlist",
		metaTitle: "AI Shopping Analytics: Product Visibility in AI Answers · CiteRank.com",
		metaDescription:
			"For online shops: see which of your products turn up when buyers ask AI what to buy, how much of the shelf you hold, and why the rest are missing.",
		lede: `For brands that sell online, the Products tab shows which of your products AI shopping answers put on their shelf, why some do not make it, and what AI visits sell. It is part of ${GROWTH}.`,
		summary:
			"See which of your products turn up when buyers ask AI what to buy, how much of the shelf is yours and why the rest are missing.",
		graphic: "shopping",
		sections: [
			{
				kind: "cards",
				label: "Products",
				title: "What the Products tab gives you",
				columns: 2,
				items: [
					{
						name: "Shopping questions",
						text: "The questions whose answers show product cards, each with its latest shelf.",
					},
					{
						name: "Your share of the shelf",
						text: "How many of the product slots are yours, and which rival holds the rest.",
					},
					{
						name: "Your products",
						text: "Each product in your catalog with the shelves it appears on and how ready it is.",
					},
					{
						name: "A readiness checklist",
						text: "What AI shopping needs from your catalog and feed, tool by tool.",
					},
				],
			},
			{
				kind: "split",
				label: "The shelf",
				title: "From the shelf to a sale",
				text: "The Shelf view puts your share of the product slots beside AI revenue and your strongest AI channel. It also shows where AI sends shoppers, and resellers that list your product for less.",
				points: [
					"A “Why not you?” link on every shelf where you are missing",
					"Each category with its shelf share and its rival",
					"Competitors' products on the same shelves",
				],
				graphic: "traffic",
			},
			{
				kind: "cards",
				label: "Set-up",
				title: "Start from your catalog",
				items: [
					{
						name: "Add a feed",
						text: "Give your feed's address and it is read daily, or upload the catalog as a file.",
					},
					{ name: "Or connect your store", text: "A store connection reads your products for you." },
					{
						name: "Before a catalog",
						text: "Until then, the tab lists the products AI already showed for your questions.",
					},
				],
			},
			{
				kind: "cta",
				title: "See which products AI puts forward",
				text: `The Products tab is part of ${GROWTH}.`,
			},
		],
		faqs: [
			{
				question: "What does AI shopping analytics show?",
				answer:
					"It tracks the product cards AI assistants show when a buyer asks what to buy. You see which of your products appear, how much of the shelf you hold and who has the rest. It is made for brands that sell online.",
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
		look: "product",
		group: "action",
		name: "Action Center and KPIs",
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
				label: "Actions",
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
				label: "KPIs and signals",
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
				label: "From signal to result",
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
				label: "Execution",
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
		group: "action",
		name: "Site audit",
		title: "Check how ready a page is to be cited",
		metaTitle: "Site Audit for AI Search: 49 Checks, One Score · CiteRank.com",
		metaDescription:
			"Audit any page for AI search: 49 checks in five categories, a score out of 100 and written fixes for everything that failed.",
		lede: "Site audit fetches a page, runs 49 checks in five categories, scores it out of 100 and writes the fixes for what failed.",
		summary: "A score out of 100 for any page, from 49 checks, with written fixes for what failed.",
		graphic: "audit",
		sections: [
			{
				kind: "steps",
				label: "How it works",
				title: "Four steps, one report",
				items: [
					{ name: "Fetch the page", text: "Enter an address and the page is fetched and read." },
					{
						name: "Run 49 checks",
						text: "Each check looks at one thing an AI tool needs from a page, in five categories.",
					},
					{
						name: "Score it out of 100",
						text: "Every category gets its own score and its own weight in the total.",
					},
					{
						name: "Write the fixes",
						text: "Failed checks come with recommendations, drafts and code you can copy.",
					},
				],
			},
			{
				kind: "cards",
				label: "The checks",
				title: "Five categories",
				items: [
					{
						name: "Structure, 25%",
						text: "Whether an AI tool can parse the page: headings, FAQ markup, lists, tables and text that is there without JavaScript.",
					},
					{ name: "Content, 25%", text: "Whether the page answers its question directly and completely." },
					{
						name: "Authority, 20%",
						text: "Whether it reads as expert and sourced: an author, citations, statistics and freshness.",
					},
					{
						name: "E-E-A-T, 20%",
						text: "Experience, expertise and trust, such as case studies and author credentials.",
					},
					{
						name: "Trust, 10%",
						text: "Crawl basics: AI bot access, HTTPS, a canonical address and a meta description.",
					},
				],
			},
			{
				kind: "cards",
				label: "Fixes",
				title: "Fixes written for you",
				items: [
					{
						name: "In plain words",
						text: "Each recommendation says what to change and why, in your brand's language.",
					},
					{ name: "Ready to paste", text: "Drafted sentences and code blocks can be copied as they are." },
					{
						name: "Your part marked",
						text: "Details only you know, such as a customer's name, stay in square brackets for you to fill.",
					},
				],
			},
			{
				kind: "cards",
				label: "Ways to run it",
				title: "Four ways to run it",
				columns: 4,
				items: [
					{ name: "One page", text: "Paste an address and open the report when it is done." },
					{ name: "Many pages", text: "Run a bulk audit over a list of pages." },
					{ name: "On its own", text: "Auto-audit works through your site's pages by itself." },
					{ name: "Again after a fix", text: "Audit the same page again to see the new score." },
				],
			},
			{
				kind: "steps",
				label: "The routine",
				title: "From a list of pages to a better score",
				items: [
					{ name: "Pick", text: "The Issues tab lists the pages most worth auditing or fixing." },
					{ name: "Audit", text: "Run the audit and open the report." },
					{ name: "Read", text: "Start with the AI recommendations, then the failing checks." },
					{ name: "Fix", text: "Change the page, or send it to the Action Center as work." },
					{ name: "Check", text: "Mark a check as fixed, or audit the page again." },
					{ name: "Follow", text: "Watch the score over time on the Overview tab." },
				],
			},
			{
				kind: "cards",
				label: "Overview",
				title: "Keep track of your audits",
				columns: 2,
				items: [
					{
						name: "An overview of every audit",
						text: "A status line, four cards, the score over time and a breakdown by category.",
					},
					{
						name: "A monthly allowance",
						text: `${STARTER} includes ${ENTRY_PLAN.siteAuditsPerMonth} audits a month and ${GROWTH} includes ${TOP_PLAN.siteAuditsPerMonth}.`,
					},
				],
			},
			{
				kind: "cta",
				title: "Audit your first page",
				text: "Paste a page's address and read its score and fixes.",
			},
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
				question: "How many audits are included?",
				answer: `${STARTER} includes ${ENTRY_PLAN.siteAuditsPerMonth} site audits a month and ${GROWTH} includes ${TOP_PLAN.siteAuditsPerMonth}. One audit is one page checked once. The count starts again at the start of each month, and the Overview tab shows how many audits you have left.`,
			},
			{
				question: "Does it tell me how to fix a page?",
				answer:
					"Every failed check comes with a written recommendation in plain words. Many include a drafted sentence or a code block you can copy as it is. Details only you know are left in square brackets for you to complete.",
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
		look: "product",
		group: "action",
		name: "Competitor tracking",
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
				label: "Competitor tracking",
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
				label: "Head to head",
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
				kind: "links",
				label: "Analytics",
				title: "Explore the other analytics",
				slugs: ["answer-engine-insights", "prompt-monitoring-volumes", "ai-traffic-analytics"],
			},
			{
				kind: "answer",
				label: "AI competitor benchmarking",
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
		],
	},
	{
		slug: "content-intelligence-optimization",
		look: "product",
		group: "action",
		name: "Content opportunities",
		title: "Know what to write so AI names you",
		metaTitle: "Content Opportunities for AI Search · CiteRank.com",
		metaDescription:
			"A list of pages to write or improve so AI answers name you, each built from related questions, with the demand behind it and a brief on request.",
		lede: "Content opportunities lists what to write or change so AI answers name you where they do not yet. Each one is built from a group of related questions that one page can answer.",
		summary: "A list of pages to write or improve, built from the questions where AI does not name you yet.",
		graphic: "opportunities",
		sections: [
			{
				kind: "steps",
				label: "How it works",
				title: "Three steps",
				items: [
					{ name: "Spot", text: "Opportunities appear on their own as tracking data comes in." },
					{
						name: "Weigh",
						text: "Each one shows the demand behind its questions and who leads them today.",
					},
					{ name: "Decide", text: "Write it, send it on, or dismiss it." },
				],
			},
			{
				kind: "cards",
				label: "Opportunities",
				title: "Inside an opportunity",
				items: [
					{
						name: "What it rests on",
						text: "The questions it would answer, their estimated volume and the brand that leads them now.",
					},
					{ name: "The sources AI uses", text: "The pages AI already cites for those questions." },
					{
						name: "Your next step",
						text: "Write this, ask for a brief, try another angle or dismiss it.",
					},
				],
			},
			{
				kind: "cards",
				label: "Grouping",
				title: "One page for several questions",
				columns: 2,
				items: [
					{
						name: "One page, several questions",
						text: "Related questions are answered by one page, so you plan pages, not keywords.",
					},
					{
						name: "No repeats",
						text: "A new suggestion that overlaps an open one is skipped, and all of them stay within what you track.",
					},
				],
			},
			{
				kind: "steps",
				label: "From gap to page",
				title: "From an opportunity to a page",
				items: [
					{
						name: "Get a brief",
						text: `AI writes a title, a content type, an outline and keywords from the opportunity's data. ${STARTER} includes ${ENTRY_PLAN.contentBriefsPerMonth} briefs a month and ${GROWTH} includes ${TOP_PLAN.contentBriefsPerMonth}.`,
					},
					{
						name: "Write the page",
						text: "Open it in the content editor, where an agent can draft it for you.",
					},
					{
						name: "Follow it",
						text: "The page moves through the content plan until it is published.",
					},
				],
			},
			{
				kind: "cards",
				label: "The agent",
				title: "An agent can draft it",
				items: [
					{
						name: "Written from your own data",
						text: "The agent writes from your brand facts, your tracked answers and the sources AI cites.",
					},
					{
						name: "Nothing changes without you",
						text: "Its suggestions wait for your click, and nothing is published for you.",
					},
					{ name: "You see what it did", text: "A published page is watched for citations and AI visits." },
				],
			},
			{
				kind: "cards",
				label: "Hand-off",
				title: "Other places to send it",
				items: [
					{ name: "The Action Center", text: "Send it as an action with tasks." },
					{ name: "Your workflow tool", text: "Send the brief to a webhook, for a tool such as n8n." },
					{ name: "Your CMS", text: "Send the finished page there as a draft." },
				],
			},
			{
				kind: "cards",
				label: "Page types",
				title: "Kinds of page it plans",
				items: [
					{ name: "Step-by-step guides", text: "For questions that ask how something is done." },
					{ name: "Side-by-side comparisons", text: "For questions that weigh you against an alternative." },
					{ name: "Plain definitions", text: "For questions that ask what something is." },
				],
			},
			{
				kind: "cta",
				title: "Find the pages AI is waiting for",
				text: "Opportunities start to appear once your tracked questions have answers.",
			},
		],
		faqs: [
			{
				question: "What is a content opportunity?",
				answer:
					"It is a page worth writing or improving, found from your tracking data. Each one groups related questions where AI does not name you yet. It shows the demand behind those questions and who leads them today.",
			},
			{
				question: "Where do opportunities come from?",
				answer:
					"They are suggested on their own as answers come in. You can also ask for new ones with a focus of your choice. Suggestions stay within the questions you track, and one that overlaps an open opportunity is skipped.",
			},
			{
				question: "What does a content brief contain?",
				answer:
					"A brief gives a writer the title, the type of content, the outline and the keywords. AI writes it from the opportunity's data, in your brand's language. You can write the page in the editor or send the brief on.",
			},
			{
				question: "How many briefs can I generate?",
				answer: `${STARTER} includes ${ENTRY_PLAN.contentBriefsPerMonth} content briefs a month and ${GROWTH} includes ${TOP_PLAN.contentBriefsPerMonth}. A brief is counted at the moment it is generated, not when you open it. Opening an opportunity, reading it or dismissing it does not use one of them.`,
			},
		],
	},
	{
		slug: "agentic-content-editor",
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
				kind: "cards",
				label: "Agentic content editor",
				title: "What is an agentic content editor?",
				intro:
					"It is an editor where an AI agent drafts from your own data and you make every decision. It plans the page, writes it with you and shows what it did once it is live.",
				numbered: true,
				items: [
					{
						name: "Plan",
						text: "A brief sets the outline and the questions the page must answer, from the sources AI already cites.",
					},
					{
						name: "Write",
						text: "The agent drafts, or you write with its help beside the page, and each change waits for you.",
					},
					{ name: "Prove", text: "Once the page is out, see when AI bots read it and what changed in AI answers." },
				],
			},
			{
				kind: "pair",
				label: "Content plan",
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
				label: "Sources and brief",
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
				label: "Human in the loop",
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
				label: "Rules",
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
				label: "Quality",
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
				label: "Impact",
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
				label: "Workflow",
				title: "Who does the work: you, the agent or your team?",
				items: WHO_WRITES,
			},
			{
				kind: "cards",
				label: "Page types",
				title: "Write every kind of page AI cites",
				intro: "The same editor, brief and checks work for any page your buyers' questions call for.",
				items: [
					{
						icon: "list",
						name: "How-to guides",
						text: "Step-by-step answers to the questions people ask before they buy.",
					},
					{ icon: "scale", name: "Comparison pages", text: "You beside a competitor, point by point, with sources." },
					{
						icon: "book",
						name: "Definition pages",
						text: "A plain answer to what a term means, in your market's words.",
					},
					{
						icon: "trophy",
						name: "Best-of lists",
						text: "Round-ups of the options in your category, with how each fits.",
					},
					{ icon: "chat", name: "FAQ pages", text: "Short, direct answers to the questions AI is asked most." },
					{ icon: "users", name: "Use case pages", text: "How your product fits one team, one industry or one job." },
				],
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
		],
	},
	{
		slug: "content-plan-workflows",
		look: "product",
		group: "action",
		name: "Content plan",
		title: "One plan for what to create, improve and protect",
		metaTitle: "Content Plan and Workflows for AI Search · CiteRank.com",
		metaDescription:
			"A ranked plan of the pages to create, optimise or protect for AI search, with who is on each one and where it stands, from draft to published.",
		lede: "The content plan ranks what to create, optimise or protect next, shows who is on each page and follows it from a draft to a published page.",
		summary: "A ranked list of pages to create, optimise or protect, with who is on each one and where it stands.",
		graphic: "plan",
		sections: [
			{
				kind: "cards",
				label: "The plan",
				title: "What the plan holds",
				items: [
					{ name: "Create", text: "New pages AI needs: open opportunities with no page on your site yet." },
					{
						name: "Optimise",
						text: "Pages losing ground, and opportunities to improve a page you already have.",
					},
					{ name: "Protect", text: "Your most cited pages, so you notice before they slip." },
				],
			},
			{
				kind: "cards",
				label: "Where pages come from",
				title: "Three ways a page gets on the plan",
				items: [
					{
						name: "Open opportunities",
						text: "Groups of questions where AI does not name you yet.",
					},
					{
						name: "Pages losing citations",
						text: "A page cited at least 20% less per tracked answer than in the period before.",
					},
					{ name: "Pages your team starts", text: "Any page someone starts themselves." },
				],
			},
			{
				kind: "steps",
				label: "Statuses",
				title: "Four statuses",
				items: [
					{ name: "In progress", text: "The page is being written, by a person or by the agent." },
					{ name: "In review", text: "A draft the agent wrote waits for a person." },
					{ name: "Ready", text: "The page is marked ready to go out." },
					{ name: "Published", text: "Marked published by you, or by your CMS." },
				],
			},
			{ kind: "cards", label: "Who writes", title: "Who is on each page", items: WHO_WRITES },
			{
				kind: "cards",
				label: "Library",
				title: "One library for every draft",
				columns: 2,
				items: [
					{
						name: "Everything in one list",
						text: "Every page you, your teammates and the agent wrote or changed, with filters and an export.",
					},
					{
						name: "How it was made",
						text: "An export can end with the opportunity, questions, brief and rules behind the page.",
					},
				],
			},
			{
				kind: "links",
				label: "Works with",
				title: "The two features beside it",
				slugs: ["content-intelligence-optimization", "agentic-content-editor"],
			},
			{
				kind: "cta",
				title: "Plan the pages AI should quote",
				text: "The plan fills in from your opportunities and from the pages AI already cites.",
			},
		],
		faqs: [
			{
				question: "What does the content plan do?",
				answer:
					"It is a ranked list of the pages to create, improve or protect so AI answers name you more often. Each row has a priority score and the reason it is listed. The plan covers the last 7, 30 or 90 days, as you choose.",
			},
			{
				question: "How are the rows ranked?",
				answer:
					"Each row has a priority score and says why it is listed: an opportunity, a drop in citations or a page worth protecting. The highest scores come first. The plan's score is separate from the Action Center's.",
			},
			{
				question: "When is a page losing ground?",
				answer:
					"A page is losing ground when it is cited at least 20% less per tracked answer than in the period before. It needs at least three citations to count. A week with fewer tracking runs does not move it, since it is counted per answer.",
			},
			{
				question: "Who can work on a page?",
				answer:
					"A page can go to you, a colleague or the content agent. The plan shows who is on each one, and the library lists every draft with its status. Drafts the agent wrote wait in review until a person looks at them.",
			},
		],
	},
	{
		slug: "ai-agent-chat",
		group: "agents",
		name: "Chat",
		title: "Ask questions about your brand in AI answers",
		metaTitle: "Chat: Ask Your AI Visibility Data · CiteRank.com",
		metaDescription:
			"Ask questions about your tracked answers, citations, competitors and AI traffic in plain words, and let Chat do the work step by step with your approval.",
		lede: "Chat answers questions about your brand from your own tracking data, and can do the work step by step when you ask it to.",
		summary: "Ask questions about your data in plain words, and let Chat do the work step by step.",
		graphic: "chat",
		sections: [
			{
				kind: "cards",
				label: "Your data",
				title: "What Chat can read",
				items: [
					{ name: "Tracked answers", text: "Every answer your questions got, on every AI tool in your plan." },
					{ name: "Mentions and tone", text: "Where you were named, and how." },
					{ name: "Citations", text: "The pages AI cited, yours and other people's." },
					{ name: "Competitors", text: "Who was named beside you, and how often." },
					{ name: "AI traffic", text: "Visits from AI assistants, once that is connected." },
					{ name: "Audits and content", text: "Your site audits, opportunities and drafts." },
				],
			},
			{
				kind: "cards",
				label: "What it does",
				title: "What you can do with it",
				columns: 2,
				items: [
					{
						name: "Ask about your data",
						text: "The figures in an answer match the figures on the page beside it.",
					},
					{
						name: "Let it do the work",
						text: "Choose how far it goes alone: ask first, ask before changes, or full auto.",
					},
					{
						name: "Schedule it",
						text: "Ask for a report every Monday and Chat shows a card. The job is made when you click.",
					},
					{
						name: "Teach it your preferences",
						text: "Short notes it remembers between chats, saved only with your click.",
					},
				],
			},
			{
				kind: "steps",
				label: "How it works",
				title: "How one request runs",
				items: [
					{ name: "You ask", text: "On the Chat page, or in the panel beside any other page." },
					{ name: "It reads", text: "Chat reads your data for the dates in question and checks its figures." },
					{ name: "It proposes", text: "A change is shown on a card before anything happens." },
					{ name: "You decide", text: "Approve it, change it or stop the run." },
				],
			},
			{
				kind: "code",
				label: "MCP and API",
				title: "Use the same data in Claude or ChatGPT",
				text: "An MCP server lets the AI apps you already use read your CiteRank.com data. You sign in from the app, so there is no key to paste. API keys are there for your own tools.",
				code: "MCP server address\nhttps://app.citerank.com/api/mcp",
				note: "Chat inside CiteRank.com needs no AI key of your own. It runs on a monthly AI allowance that is part of every plan.",
			},
			{
				kind: "split",
				label: "Agents",
				title: "Hand a job to an agent",
				text: "An agent is a saved skill that runs in Chat again and again: on a schedule, when a signal appears or when a KPI changes. It drafts the work and waits for you.",
				points: ["Ready-to-use agents for common jobs", "A page for each agent with its runs and its AI use"],
				graphic: "agents",
			},
			{
				kind: "cta",
				title: "Ask your own data",
				text: "Chat is ready as soon as your first answers are in.",
			},
		],
		faqs: [
			{
				question: "What can I ask Chat?",
				answer:
					"Anything about your tracked answers, mentions, citations, competitors and AI traffic. Chat reads your own data for the dates you name and shows what it read. Its figures match the ones on the page it sits beside.",
			},
			{
				question: "Do I need my own AI key?",
				answer: `Chat runs on a monthly AI allowance that is part of every plan, so there is no key to set up. ${GROWTH} includes ${TOP_PLAN.aiUsageMultiple} times the allowance of ${STARTER}. One-time top-ups are sold on ${GROWTH} if you need more in a busy month.`,
			},
			{
				question: "Can Chat change things by itself?",
				answer:
					"Only as far as you choose to let it. You pick a mode: ask first, ask before changes, or full auto, which needs the Growth plan. In your own chats nothing is published or sent anywhere without your click on a card.",
			},
			{
				question: "Can I use my data in Claude or ChatGPT?",
				answer:
					"An MCP server lets those apps read your CiteRank.com data once you sign in from the app. API keys are also available, for your own tools and scripts. Both the MCP server and the API are included in every plan.",
			},
		],
	},
	{
		slug: "agent-center",
		group: "agents",
		name: "Agents",
		title: "Put the repeat work on agents",
		metaTitle: "AI Agents for AI Visibility Work · CiteRank.com",
		metaDescription:
			"Saved agents that run on a schedule, on a signal or on a KPI change, draft the work for your brand and wait for your approval.",
		lede: "An agent is a saved skill that runs again and again: on a schedule, when the Action Center finds a signal, or when a KPI changes. It drafts the work and waits for your approval.",
		summary: "Saved agents that run on a schedule or a signal, draft the work and wait for your approval.",
		graphic: "agents",
		sections: [
			{
				kind: "cards",
				label: "The parts",
				title: "What an agent is made of",
				columns: 4,
				items: [
					{ name: "A skill", text: "What to read, the steps to take and what the result looks like." },
					{ name: "A mode", text: "Ask me first, ask before changes, or full auto." },
					{ name: "Connections", text: "The tools it may use, such as your CMS or Slack." },
					{ name: "A model", text: "The AI model that does the thinking." },
				],
			},
			{
				kind: "cards",
				label: "Ready to use",
				title: "Ready-made agents",
				intro:
					"Ready-to-use agents open with their skill, trigger and mode filled in. Nothing turns on until you turn it on.",
				items: [
					{
						name: "Fan-out Gap Filler",
						text: "Each Monday, finds the searches AI ran where no answer named you and drafts a section for each.",
					},
					{
						name: "Prompt Portfolio Manager",
						text: "Each Monday, proposes questions to track and questions to pause.",
					},
					{
						name: "Content Plan Builder",
						text: "Each Monday, reads your opportunities and the searches where you are missing, and builds the plan.",
					},
					{
						name: "Crawler & Technical Fixer",
						text: "Reads each page's latest site audit and lists what keeps AI crawlers out.",
					},
					{ name: "Onboarding & Help", text: "Gets a new brand or a new teammate going." },
					{
						name: "AEO Operator",
						text: `Each weekday morning, picks which of your agents to run and asks you once. On ${GROWTH}.`,
					},
				],
			},
			{
				kind: "cards",
				label: "Triggers",
				title: "Three kinds of trigger",
				items: [
					{ name: "A set time", text: "At a set time, in your own time zone." },
					{ name: "A new signal", text: "When the Action Center raises a signal that matches." },
					{
						name: "A change",
						text: "When a KPI moves, a page is published, a brand is added or your catalog syncs.",
					},
				],
			},
			{
				kind: "steps",
				label: "Approval",
				title: "You approve, the agent does the rest",
				items: [
					{ name: "It reads", text: "It reads your data and spots what needs doing." },
					{ name: "It prepares", text: "It prepares the change and shows it to you." },
					{ name: "You decide", text: "Nothing is changed until you say so." },
				],
			},
			{
				kind: "links",
				label: "Works with",
				title: "What agents work with",
				slugs: ["skills", "ai-agent-chat", "ai-search-actions-kpis-action-center"],
			},
		],
		faqs: [
			{
				question: "What is an agent?",
				answer:
					"An agent is a saved skill, mode, set of connections and model that runs in Chat again and again. It starts on a schedule, on a signal or when you click Run now. Each agent has a page with its runs and its AI use.",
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
				answer: `Agents use the same monthly AI allowance as Chat, which is part of every plan. Each agent's own page shows how much of the allowance that agent has used. On ${GROWTH}, a one-time top-up adds more for the rest of the month.`,
			},
		],
	},
	{
		slug: "skills",
		group: "agents",
		name: "Skills",
		title: "Skills that teach Chat how to do the job",
		metaTitle: "Skills for Chat and Agents · CiteRank.com",
		metaDescription:
			"Skills tell Chat what to read, which steps to take and what the result should look like. Thirty-one are built in, and you can add your own.",
		lede: "A skill tells Chat what to read, which steps to take and what the result should look like. Thirty-one come built in, and you can add your own.",
		summary: "Built-in skills for common AI visibility jobs, a library of shared ones, and your own.",
		graphic: "skills",
		sections: [
			{
				kind: "cards",
				label: "Built in",
				title: "Six of the built-in skills",
				items: [
					{
						name: "Fan-out gaps",
						text: "Finds the searches AI ran where no answer named you, and drafts a section for each.",
					},
					{ name: "Prompt portfolio", text: "Proposes questions to track, and questions to pause." },
					{
						name: "30-day plan",
						text: "Reads your visibility, competitors and open actions, and proposes 8 to 12 actions for four weeks.",
					},
					{ name: "Win back lost citations", text: "Works through the pages AI stopped citing." },
					{ name: "Weekly report", text: "Writes the week's report from your tracked answers." },
					{ name: "Setup guide", text: "Gets a new brand or a new teammate going." },
				],
			},
			{
				kind: "cards",
				label: "Library",
				title: "A library of shared skills",
				items: [
					{
						name: "A shared library",
						text: "Skills other people share openly, for SEO, content, brand, analytics, social, email, ads and growth work.",
					},
					{
						name: "Read before you add",
						text: "Open any skill to read exactly what it does before it joins your list.",
					},
					{
						name: "Your own",
						text: "Save the steps you repeat as a skill of your own, written with Chat.",
					},
				],
			},
			{
				kind: "steps",
				label: "How to run one",
				title: "Two ways to run a skill",
				items: [
					{ name: "From Chat", text: "Type / in Chat and pick a skill, such as /faq or /plan." },
					{ name: "From an agent", text: "The same skills can run on a schedule or on a signal." },
					{ name: "Then check", text: "The result comes back in Chat for you to accept." },
				],
			},
			{
				kind: "links",
				label: "Works with",
				title: "Where skills are used",
				slugs: ["ai-agent-chat", "agent-center"],
			},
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
		],
	},
];

/** What is particular to each AI tool: how it is asked, and one thing worth knowing about it. */
const TRACKER_NOTES: Record<string, { asks: string; note: string }> = {
	chatgpt: {
		asks: "CiteRank.com asks ChatGPT, with web search on, your buyers' questions once a day.",
		note: "ChatGPT also shares a sample of the web searches it ran, so you can see what was behind an answer.",
	},
	gemini: {
		asks: "CiteRank.com asks Gemini, Google's assistant, your buyers' questions once a day.",
		note: "Gemini is in every plan, so it is tracked from your first day.",
	},
	"google-ai-overviews": {
		asks: "CiteRank.com runs your buyers' questions as Google searches once a day and reads the AI Overview at the top.",
		note: "Google does not show an AI Overview for every search. A day without one is recorded as no answer.",
	},
	"google-ai-mode": {
		asks: "CiteRank.com asks Google's AI Mode your buyers' questions once a day.",
		note: "AI Mode is tracked apart from AI Overviews, because the two give different answers.",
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
	if (tool.tier === "starter") {
		return `${tool.label} is included in every plan, starting with ${STARTER} at ${STARTER_PRICE} a month. ${STARTER} tracks ${ENTRY_PLAN.prompts} questions on it, each asked once a day. ${GROWTH}, at ${GROWTH_PRICE} a month, tracks ${TOP_PLAN.prompts} questions and adds ${GROWTH_TOOL_COUNT - planTools(ENTRY_PLAN).length} more AI tools to it.`;
	}
	if (tool.tier === "growth") {
		return `${tool.label} is part of the ${GROWTH} plan, which costs ${GROWTH_PRICE} a month. ${GROWTH} tracks ${TOP_PLAN.prompts} questions on ${GROWTH_TOOL_COUNT} AI tools, each asked once a day. ${STARTER}, at ${STARTER_PRICE} a month, is limited to ${STARTER_TOOLS}, so it does not include this one.`;
	}
	const addOn = addOnsOnSale("slots").find((entry) => entry.toolId === tool.id);
	const price = addOn?.monthlyUsd ? usd(addOn.monthlyUsd) : "a set price";
	return `${tool.label} is sold as a paid add-on for workspaces on the ${GROWTH} plan. It costs ${price} a month for each pack of ${SLOTS_PER_PACK} tracked questions, each asked once a day. Paying for a whole year at once costs the same as ten months.`;
}

function learned(label: string): FeatureItem[] {
	return [
		{ name: `Whether ${label} names you`, text: "For every question you track, each day." },
		{ name: "What it says", text: "The sentence about you, its tone and how early you appear." },
		{
			name: "Which pages it cites",
			text: "Your pages, your competitors' and the third-party sites it relies on.",
		},
	];
}

const OTHER_TOOLS: FeatureSection = {
	kind: "tools",
	label: "AI tools",
	title: "The other AI tools",
	intro: "Each AI tool has a page of its own. A tool marked Soon is not tracked yet.",
};

/* What a tool is called inside a sentence, where its short name on a list would read oddly. */
const TRACKER_PROSE_NAMES: Record<string, string> = { "chatgpt-ads": "ChatGPT with ads" };

/* Where a tool's tracking is sold, in the words of the line under a tracker's buttons. */
function trackerAvailability(tool: AiTool, label: string): string {
	if (tool.tier === "starter") return `${label} is in every plan.`;
	if (tool.tier === "growth") return `${label} is in ${GROWTH} and ${CUSTOM}.`;
	return `${label} is a ${GROWTH} add-on.`;
}

function trackerPackPrice(tool: AiTool): string {
	const addOn = addOnsOnSale("slots").find((entry) => entry.toolId === tool.id);
	return addOn?.monthlyUsd ? usd(addOn.monthlyUsd) : "a set price";
}

function trackerCostAnswer(tool: AiTool, label: string): string {
	if (tool.tier === "starter") {
		return `${label} is in every plan: ${STARTER} at ${STARTER_PRICE} a month, ${GROWTH} at ${GROWTH_PRICE} a month and ${CUSTOM}. On ${GROWTH}, 1,000 AI answers cost ${ANSWER_RATE}${RATE_NOTE}. Extra ${label} questions cost ${trackerPackPrice(tool)} a month for every ${SLOTS_PER_PACK}.`;
	}
	if (tool.tier === "growth") {
		return `${label} is in ${GROWTH}, at ${GROWTH_PRICE} a month, and in every ${CUSTOM} plan. On ${GROWTH}, 1,000 AI answers cost ${ANSWER_RATE}${RATE_NOTE}. ${STARTER}, at ${STARTER_PRICE} a month, covers ${STARTER_TOOLS} and not this AI tool.`;
	}
	return `${label} is a ${GROWTH} add-on at ${trackerPackPrice(tool)} a month for each ${SLOTS_PER_PACK} tracked questions, each asked once a day. ${GROWTH} itself costs ${GROWTH_PRICE} a month and includes ${GROWTH_TOOL_COUNT} AI tools. ${CUSTOM} plans include every AI tool we track, by contract.`;
}

function trackerCostTitle(tool: AiTool): string {
	if (tool.tier === "starter") return "In every plan, at a low cost per answer";
	if (tool.tier === "growth") return `In ${GROWTH}, at a low cost per answer`;
	return `A ${GROWTH} add-on, at a low cost per answer`;
}

function trackerCheckText(tool: AiTool, label: string): string {
	const start = `Try CiteRank.com free for ${TRIAL.days} days. Add your brand and the questions your buyers ask, and read the answers before you decide.`;
	if (tool.tier === "extra") {
		return `${start} ${label} is then added on ${GROWTH}, in packs of ${SLOTS_PER_PACK} tracked questions.`;
	}
	return `${start} A card is needed to start, and you can cancel any time.`;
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
			answer:
				"Pick the questions your buyers ask, and each one is asked once a day. Every answer is checked for your brand, your website and the competitors it names. The results add up to a visibility score you can follow.",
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
				"Start with the questions where a competitor is named and you are not, and the pages cited there. The Action Center turns those gaps into ranked tasks. Agents can draft the pages and fixes for you to approve.",
		},
		{ question: `Which plans include ${label}?`, answer: trackerPlanAnswer(tool) },
		{
			question: `How do I see when ${label} names my brand?`,
			answer:
				"Add your brand and the questions your buyers ask. Each day's answers are read, and every one that names you is listed with its date, its tone and the pages it cites. Each drop or gain since the day before becomes a signal.",
		},
		{
			question: `Is there a free ${label} visibility check?`,
			answer: `Yes, with a ${TRIAL.days}-day free trial. Add your brand and the questions your buyers ask, and read the first answers on the same day. A card is needed to start the trial, and you can cancel it at any time before the trial ends.`,
		},
		{ question: `How much does ${label} tracking cost?`, answer: trackerCostAnswer(tool, label) },
		{
			question: `What is the best ${label} visibility tracker?`,
			answer: `Look for daily answers, the full answer behind every figure, citation and competitor data, and a clear list of what to fix next. CiteRank.com gives you all four in one place. On ${GROWTH}, 1,000 AI answers cost ${ANSWER_RATE}.`,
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
		lede: `See whether ${label} names your brand, which pages it cites and which competitors it names in your place. ${facts.asks}`,
		summary: `Whether ${label} names your brand, what it says and which pages it cites.`,
		graphic: "tracker",
		tool: { id: tool.id, label: tool.label },
		hero: {
			kind: "tool",
			button: `Track my ${tool.label} visibility`,
			note: `${TRIAL_NOTE} ${trackerAvailability(tool, label)}`,
			promises: [
				{
					icon: "eye",
					name: "Real answers",
					text: `Every figure opens the full ${label} answer, with its date and the pages it cites.`,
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
			],
		},
		sections: [
			{
				kind: "shots",
				label: `${tool.label} visibility tracking`,
				title: `What can a ${label} tracker follow?`,
				intro: `A ${label} tracker follows how your brand appears in the answers to the questions you track: mentions, citations, competitors, the pages cited and your visibility over time.`,
				items: trackerShots(label),
			},
			{
				kind: "shots",
				label: `How to track your visibility in ${label}`,
				title: `From ${label} tracking to action`,
				items: trackerPath(label),
				steps: true,
				links: [
					{ href: "/actionable-ai-visibility", label: "How actions work" },
					{ href: "/ai-visibility-methodology", label: "How answers are collected" },
				],
				note: facts.note,
			},
			{
				kind: "cost",
				label: `${tool.label} tracking cost`,
				title: trackerCostTitle(tool),
				check: {
					label: `${tool.label} visibility check`,
					title: `Start tracking your visibility in ${label}`,
					text: trackerCheckText(tool, label),
				},
			},
			{
				kind: "tools",
				label: `${toolsOnSale().length} AI tools`,
				title: `Compare ${label} visibility across the AI tools`,
				intro: `Start with the AI tools in your plan, and add any other one when you need it. Every AI tool is included on ${CUSTOM}.`,
				legend: true,
			},
			{ kind: "strip", title: "The AI tools tracked today" },
		],
		faqs: trackerFaqs(tool, label),
	};
}

const HOW_YOU_HEAR: FeatureItem = {
	name: "How you will hear",
	text: `Press “${NOTIFY_BUTTON}” and send the email it opens. We write back when it works.`,
};

/** What a visitor can use today in place of a tool that is not running yet, and the question that raises. */
const TRACKED_TODAY: Record<string, { row: FeatureItem; faq: FaqItem }> = {
	copilot: {
		row: {
			name: "On Bing today",
			text: `The ${GROWTH} plan reads the Copilot answer on Bing once a day, tracked as Bing AI Mode.`,
		},
		faq: {
			question: "Is the Copilot answer on Bing tracked today?",
			answer: `Yes, on the ${GROWTH} plan, where it is tracked as Bing AI Mode. CiteRank.com runs your questions on Bing once a day and reads the Copilot answer there. The Copilot app itself is a separate tool, and it is not tracked yet.`,
		},
	},
};

/* The page of an AI tool that is not running yet. It says so first, sells nothing and names no price. */
function soonTracker(tool: AiTool): ProductFeature {
	const { label } = tool;
	const today = TRACKED_TODAY[tool.id];
	return {
		slug: trackerSlug(tool.id),
		group: "trackers",
		name: `${label} tracker`,
		title: `${label} tracking is coming soon`,
		metaTitle: `${label} Visibility Tracker: Coming Soon · CiteRank.com`,
		metaDescription: `${label} tracking is coming to CiteRank.com and is not available today. Ask us to tell you when it is ready, and see the AI tools you can track now.`,
		lede: `CiteRank.com does not track ${label} yet. Tracking is coming, and it is not available today. Ask us to tell you when it is ready.`,
		summary: `Coming soon. ${label} tracking is not available today.`,
		graphic: "tracker",
		tool: { id: tool.id, label },
		soon: label,
		sections: [
			{
				kind: "metrics",
				label: "Status",
				title: "What you need to know",
				items: [
					{
						name: "Not available today",
						text: `You cannot track ${label} yet. No plan includes it, and it is not sold as an add-on.`,
					},
					{
						name: "Coming soon",
						text: `${label} tracking is on the way. It keeps its Soon tag on this site until it works.`,
					},
					...(today ? [today.row] : []),
					HOW_YOU_HEAR,
				],
			},
			{
				kind: "cards",
				label: "When it is ready",
				title: `What ${label} tracking will show`,
				intro: "When it is ready, it will work like our other trackers.",
				items: learned(label),
			},
			OTHER_TOOLS,
		],
		faqs: [
			{
				question: `Can I track ${label} today?`,
				answer: `No, ${label} tracking is not available today. It is coming soon, and until then no plan includes it and it is not sold as an add-on. Press “${NOTIFY_BUTTON}” on this page, and we will write to you when it works.`,
			},
			...(today ? [today.faq] : []),
			{
				question: "Which AI tools can I track today?",
				answer: `${STARTER} tracks ${STARTER_TOOLS}, each asked once a day. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}. On ${GROWTH} you can add ${ADD_ON_TOOL_COUNT} more AI tools as paid add-ons, in packs of ${SLOTS_PER_PACK} tracked questions each.`,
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
		tag: tool.tier === "starter" ? "All plans" : GROWTH,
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
		"CiteRank.com asks the AI tools your buyers use the questions they ask, shows where you are named and cited, ranks what to do next and drafts the pages.",
	lede: "CiteRank.com asks the AI tools your buyers use the questions they ask. It shows where you are named and cited, turns each change into ranked work, and gives you agents that draft the pages.",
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
			label: "01 · Chat",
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
			label: "02 · Analytics",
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
			label: "03 · Actions · Action Center",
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
			label: "04 · Content",
			title: "Create the pages AI cites",
			intro:
				"CiteRank.com turns the gaps it finds into a content plan, drafts the pages with an agent and sends the ones you approve to your CMS as drafts.",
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
			label: "AI tools",
			title: "Track the AI tools your buyers use",
			intro:
				"Follow the same questions on every AI tool in your plan, and compare where you appear, who is cited and which tool moves first.",
			items: PLATFORM_TOOLS,
			note: `${STARTER} tracks ${planTools(ENTRY_PLAN).length} AI tools and ${GROWTH} tracks ${GROWTH_TOOL_COUNT}. More can be added on ${GROWTH}, in packs of ${SLOTS_PER_PACK} tracked questions. [Compare plans](/pricing)`,
		},
		{
			kind: "cards",
			center: true,
			label: "Integrations",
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
			answer: `${STARTER} tracks ${STARTER_TOOLS}, each asked once a day. ${GROWTH} adds ${GROWTH_ONLY_TOOLS}. More AI tools can be added on ${GROWTH} as paid add-ons, in packs of ${SLOTS_PER_PACK} tracked questions each.`,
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
				"Set-up takes a few minutes. You add your website, pick topics and questions from the suggestions, and choose competitors. The first answers arrive the same day, and each question is asked again every day after that.",
		},
		{
			question: "What does it cost?",
			answer: `${STARTER} is ${STARTER_PRICE} a month and ${GROWTH} is ${GROWTH_PRICE} a month, or ${YEARLY_PERCENT_OFF}% less when you pay for a year. Both plans start with a ${TRIAL.days}-day free trial, and a card is required to begin it. Custom plans start at ${usd(CUSTOM_PLAN.fromMonthlyUsd)} a month and are sold by contract.`,
		},
	],
};
