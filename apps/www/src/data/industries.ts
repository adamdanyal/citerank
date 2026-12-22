import type { AppScreen } from "@/components/app-shot";
import {
	type AiTool,
	ENTRY_PLAN,
	inEveryPlan,
	planTools,
	STARTER_PLAN,
	TOP_PLAN,
	toolNames,
	toolsOnSale,
	usd,
} from "@/data/product";
import type { Point } from "@/data/solutions";
import type { FaqItem } from "@/lib/faqs";

/*
 * The industry pages. Each says how the same product is used in one field: the
 * questions people ask there, what can be measured, and who it is for. No page
 * quotes a market figure or makes a compliance claim, and every price and limit
 * is read from data/product.ts.
 */

/** A kind of organisation in the field: who it is, on the pill, over what the product does for it. */
export interface Segment extends Point {
	tag: string;
}

export interface BlockCard extends Point {
	tag?: string;
	points?: string[];
	href?: string;
}

/** A section of a long industry page. A fan-out holds one question, and its cards are the searches behind it. */
export interface IndustryBlock {
	kind: "numbered" | "steps" | "grid" | "checks" | "fanout" | "shot" | "answer";
	title: string;
	lede?: string;
	text?: string;
	cards: BlockCard[];
	figureTitle?: string;
	figureTag?: string;
	question?: string;
	screen?: AppScreen;
}

interface IndustryBase {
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
	/** Example questions people in this field ask AI. */
	prompts: string[];
	promptsLabel: string;
	/** The three kinds of source AI answers quote in this field, for the picture beside the head. */
	sources: string[];
	closing: { title: string; text: string };
	faqs: FaqItem[];
}

/** Most industries share one outline of sections. */
export interface StandardIndustry extends IndustryBase {
	why: { title: string; lede: string; cards: Point[] };
	measure: { title: string; lede: string; cards: Point[] };
	segments: { title: string; lede: string; cards: Segment[] };
	workflow: { title: string; steps: Point[] };
	/** Sections a field adds straight under the head, and after the routine. */
	opening?: IndustryBlock[];
	more?: IndustryBlock[];
}

/** A field with more to say gets its own run of sections, and the kinds of business it covers under the head. */
interface LongIndustry extends IndustryBase {
	audiences: string[];
	blocks: IndustryBlock[];
}

export type Industry = StandardIndustry | LongIndustry;

/* Where each AI tool can be followed, read from the plans. */
function toolPlan(tool: AiTool): string {
	if (inEveryPlan(tool)) return "Every plan";
	if (tool.tier === "starter") return `${STARTER_PLAN.name} and ${TOP_PLAN.name}`;
	if (tool.tier === "growth") return TOP_PLAN.name;
	return `${TOP_PLAN.name} add-on`;
}

/** One card for each AI tool named, with what people in the field ask it, and one for the visits AI sends. */
function toolCards(texts: Record<string, string>, visits: string): BlockCard[] {
	const cards = toolsOnSale()
		.filter((tool) => tool.id in texts)
		.map((tool) => ({ title: tool.label, tag: toolPlan(tool), text: texts[tool.id] ?? "" }));
	return [...cards, { title: "Visits from AI", tag: `${STARTER_PLAN.name} and ${TOP_PLAN.name}`, text: visits }];
}

const LITE_TOOLS = toolNames(planTools(ENTRY_PLAN));
const STARTER_TOOLS = toolNames(planTools(STARTER_PLAN));
const GROWTH_TOOL_COUNT = planTools(TOP_PLAN).length;
const MORE_TOOLS = GROWTH_TOOL_COUNT - planTools(STARTER_PLAN).length;

/** What can be measured, the same five readings in each field's own words. */
function measureCards(opts: { askers: string; sources: string; topics: string; fifth: Point }): Point[] {
	return [
		{
			title: "Follow the questions",
			text: `Follow what ${opts.askers} ask on ${STARTER_TOOLS}, and on ${GROWTH_TOOL_COUNT} AI tools with ${TOP_PLAN.name}, once a day, or on ${LITE_TOOLS} every 7 days with ${ENTRY_PLAN.name}.`,
		},
		{
			title: "See the searches behind an answer",
			text: "Fan-outs show what an AI tool searched for before it answered, which tells you the phrases to cover.",
		},
		{
			title: "Read the sources",
			text: `Citations list the pages each answer quoted, so you can see which ${opts.sources} come up.`,
		},
		{
			title: "Find the content gaps",
			text: `Opportunities list the ${opts.topics} where a competitor is quoted and you are not.`,
		},
		opts.fifth,
	];
}

const VISITS: Point = {
	title: "Count the visits from AI",
	text: "One line on your site counts visitors who came from an AI tool and the pages they landed on.",
};

const BENCHMARK: Point = {
	title: "Compare with competitors",
	text: "Share of voice ranks you against each competitor, by topic and by AI tool.",
};

/** The four steps of the routine, with the field's own asker, subject and kind of page. */
function workflowSteps(askers: string, subject: string, page: string): Point[] {
	return [
		{
			title: "Find the real questions",
			text: `Start from the questions ${askers} ask AI about ${subject}, suggested from your own website.`,
		},
		{
			title: "Track the answers",
			text: "Each question is asked once a day, or every 7 days on Lite, and every answer is kept with the names and pages in it.",
		},
		{
			title: "Close the gaps",
			text: `Turn a missing mention into ${page}, a fix or a source to earn, with a brief or a draft to start from.`,
		},
		{
			title: "Watch what changes",
			text: "After each daily run, signals say what moved, so the next round of work starts from evidence.",
		},
	];
}

function sourcesFaq(field: string, kinds: string, own: string): FaqItem {
	return {
		question: `Can I see which sources AI quotes for ${field} questions?`,
		answer: `Yes. Every answer lists the pages it cited, and the citations screen ranks the sites that come up most. You can see which ${kinds} are quoted. You can also see where your own ${own} appear.`,
	};
}

function agencyFaq(field: string): FaqItem {
	return {
		question: `Can an agency use CiteRank.com for ${field} clients?`,
		answer: `Yes. Each ${field} client is its own brand with separate questions, competitors and reports. ${TOP_PLAN.name} includes ${TOP_PLAN.brands} brands and reports under the agency's logo. Extra brands can be added one by one as the client list grows.`,
	};
}

function planFaq(who: string): FaqItem {
	return {
		question: `Which plan fits ${who}?`,
		answer: `${ENTRY_PLAN.name}, at ${usd(ENTRY_PLAN.monthlyUsd)} a month, covers ${ENTRY_PLAN.prompts} questions on ${LITE_TOOLS} every 7 days, and ${STARTER_PLAN.name}, at ${usd(STARTER_PLAN.monthlyUsd)}, ${STARTER_PLAN.prompts} on ${STARTER_TOOLS} every day. ${TOP_PLAN.name} adds ${MORE_TOOLS} more AI tools, ${TOP_PLAN.brands} brands and tracking in more than one country. The first check is free, with no card.`,
	};
}

function fanOutFaq(field: string, searches: string): FaqItem {
	return {
		question: `What is a fan-out in a ${field} search?`,
		answer: `A fan-out is a search an AI tool runs before it answers. For one ${field} question it may look up ${searches}. Seeing those searches tells you which facts your own pages should cover well.`,
	};
}

function severalFaq(question: string, each: string): FaqItem {
	return {
		question,
		answer: `Yes. ${TOP_PLAN.name} includes ${TOP_PLAN.brands} brands, so each ${each} can have its own questions, rivals and reports. Extra brands can be added one by one as you grow. Each one is asked about every day on each of the AI tools in your plan.`,
	};
}

function toolChoiceFaq(who: string): FaqItem {
	return {
		question: `What should ${who} look for in an AI visibility tool?`,
		answer:
			"Look for daily answers from the AI tools people use, the pages each answer quotes and a way to compare yourself with rivals. CiteRank.com does all three. It also turns each gap into a task, so the team knows what to do next.",
	};
}

export const industries: Industry[] = [
	{
		slug: "saas-technology",
		name: "SaaS and technology",
		title: "AI search visibility for SaaS and technology",
		metaTitle: "AI Search Visibility for SaaS and Technology Companies · CiteRank.com",
		metaDescription:
			"Buyers ask AI which software to shortlist. See whether your product is on the list, how it is described and which sources put it there.",
		lede: "Buyers ask AI which software to shortlist. See whether your product is on the list, how it is described and which sources put it there.",
		summary: "See whether AI puts your product on the shortlist, and why.",
		prompts: [
			"What is the best project management software?",
			"Notion or Asana: which is better for a small team?",
			"What are the best alternatives to Asana?",
			"Does Asana work with Slack?",
		],
		promptsLabel: "Questions a software company might track",
		sources: ["Review sites", "Comparisons", "Docs"],
		why: {
			title: "AI answers shape the software shortlist",
			lede: "A buyer can reach a decision before visiting a single vendor's site.",
			cards: [
				{
					title: "Questions are long and specific",
					text: "Buyers ask for a tool that fits their team size, their stack and their budget, all in one question.",
				},
				{
					title: "Other sites vouch for you",
					text: "Review sites, comparisons and community threads are among the pages an answer can quote.",
				},
				{
					title: "A rival can define the category",
					text: "If answers describe your category in a competitor's words, you are compared on their terms.",
				},
			],
		},
		measure: {
			title: "Turn software visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "software buyers",
				sources: "review sites, comparisons and docs",
				topics: "features and comparisons",
				fifth: BENCHMARK,
			}),
		},
		segments: {
			title: "One platform for different software companies",
			lede: "The screens are the same, and the questions are yours.",
			cards: [
				{
					tag: "B2B software",
					title: "Be named in 'best for' answers",
					text: "Follow category and 'best for' questions and see who is named.",
				},
				{
					tag: "Developer tools",
					title: "Get your docs quoted",
					text: "Follow the how-to and comparison questions developers ask, and the docs AI quotes.",
				},
				{
					tag: "New categories",
					title: "Shape how a young category is described",
					text: "See how AI defines a young category and whether it names you in it.",
				},
				{
					tag: "Self-serve products",
					title: "Follow a visit to a sign-up",
					text: "Follow a visitor from an AI tool to a sign-up, once conversions are switched on.",
				},
			],
		},
		workflow: {
			title: "A routine for software teams",
			steps: workflowSteps("buyers", "software in your category", "a comparison page or a docs page"),
		},
		closing: {
			title: "See where your product is recommended",
			text: "Add your website and read the shortlists AI gives your buyers.",
		},
		faqs: [
			{
				question: "What is AI visibility for SaaS and technology companies?",
				answer:
					"It is how often AI tools name your product when buyers ask which software to use. CiteRank.com asks those questions every day on each AI tool, or every 7 days on Lite. You see where you are named, how you are described and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter for software companies?",
				answer:
					"Buyers ask an AI tool for a shortlist before they visit vendor sites, and the answer names only a few products. A product left off it is not considered at that step. Tracking the answers shows who is named, and why.",
			},
			{
				question: "Which questions should a software company track?",
				answer:
					"Track category questions, 'best for' questions, comparisons with named rivals and questions about integrations. CiteRank.com suggests them from your website and market. You choose which to follow and can add your own.",
			},
			sourcesFaq("software", "review sites, comparisons and docs", "docs and product pages"),
			{
				question: "How does CiteRank.com help a software company improve?",
				answer:
					"It turns each gap into work you can approve. Ready-made agents draft comparison pages and answers to integration questions for your docs. A site audit lists what stops AI tools from reading your docs and product pages.",
			},
			{
				question: "What is a query fan-out, and why does it matter for software?",
				answer:
					"It is the set of searches an AI tool runs before it answers a question. Those searches show the features and comparisons it went looking for. Seeing them tells you which phrases your pages have to cover to be found.",
			},
			agencyFaq("software"),
			planFaq("a software company"),
		],
	},
	{
		slug: "ai-startups-companies",
		name: "AI companies",
		title: "AI search visibility for AI companies",
		metaTitle: "AI Search Visibility for AI Startups and Companies · CiteRank.com",
		metaDescription:
			"Your buyers already use AI tools. See what those tools say when someone asks which model, agent or AI product to choose.",
		lede: "Your buyers already use AI tools. See what those tools say about you when someone asks which model, agent or AI product to choose.",
		summary: "See what AI tools say about your AI product.",
		prompts: [
			"What are the best AI meeting note tools?",
			"Which AI coding assistant is best for a small team?",
			"What is the cheapest way to add speech-to-text to an app?",
			"Which new startups make AI meeting notes?",
		],
		promptsLabel: "Questions an AI company might track",
		sources: ["Docs", "Benchmarks", "Community threads"],
		why: {
			title: "Your market asks AI about AI",
			lede: "The people who buy AI products are quick to ask an AI tool what to buy.",
			cards: [
				{
					title: "Early adopters ask first",
					text: "Your buyers already have an AI tool open, and they ask it for a recommendation.",
				},
				{
					title: "The field moves fast",
					text: "New names can appear in the answers quickly, and others drop out.",
				},
				{
					title: "Descriptions go stale",
					text: "An answer can describe a product as it was several releases ago.",
				},
			],
		},
		measure: {
			title: "Turn AI visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "developers and buyers",
				sources: "docs, benchmarks and community threads",
				topics: "use cases and comparisons",
				fifth: BENCHMARK,
			}),
		},
		segments: {
			title: "One platform for different AI companies",
			lede: "From a model provider to a single app.",
			cards: [
				{
					tag: "Model and API providers",
					title: "Be the model developers pick",
					text: "Follow the questions developers ask when they choose a model or an API.",
				},
				{
					tag: "AI applications",
					title: "Win the 'best AI tool for' questions",
					text: "Follow the 'best AI tool for' questions in your use case.",
				},
				{
					tag: "Agents and automation",
					title: "Be recommended for the task",
					text: "See whether answers recommend you for a task, and which docs they quote.",
				},
				{
					tag: "Open-source projects",
					title: "Stand beside the paid tools",
					text: "See how answers describe your project beside commercial tools.",
				},
			],
		},
		workflow: {
			title: "A routine for AI companies",
			steps: workflowSteps("developers and buyers", "tools like yours", "a docs page or a comparison page"),
		},
		closing: {
			title: "See what AI tools say about yours",
			text: "Add your website and read how each AI tool describes your product.",
		},
		faqs: [
			{
				question: "What is AI visibility for AI companies?",
				answer:
					"It is how often AI tools name your product when people ask which model, agent or AI app to choose. CiteRank.com asks those questions every day, or every 7 days on Lite. You see where you are named, how you are described and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter for AI companies?",
				answer:
					"Your buyers use AI tools every day and ask them for recommendations early. The field moves fast, so the answers change often. Keeping each day's answer shows when you enter a shortlist and when you drop off it.",
			},
			{
				question: "Which questions should an AI company track?",
				answer:
					"Track the 'best AI tool for' questions in your use case, comparisons with named rivals and the questions developers ask before they choose. CiteRank.com suggests them from your website. You can add your own at any time.",
			},
			sourcesFaq("AI product", "docs, benchmarks and community threads", "docs"),
			{
				question: "How does CiteRank.com help an AI company improve?",
				answer:
					"It turns each gap into work you can approve. A brief sets out the page a missing answer needs, and brand facts keep model names and limits correct. Fan-outs show the phrases your docs have to cover to be found.",
			},
			{
				question: "Can I use the data inside my own tools?",
				answer:
					"Yes. Starter and Growth include an API and an MCP server. You can read your numbers from code, or connect Claude or ChatGPT and ask in plain words. A webhook can send finished drafts on to your own systems as soon as they are ready.",
			},
			fanOutFaq("AI product", "benchmarks, prices, docs and model limits"),
			{
				question: "Can I see how AI tools describe my AI company?",
				answer: `Yes. Mentions quote the sentences written about you, and each one is marked positive, neutral or negative. Brand perception groups the themes that come up. You can see whether answers get your product and its limits right.`,
			},
			{
				question: "Can an open-source AI project use CiteRank.com?",
				answer: `Yes. An open-source project is set up like any other brand, with its own questions and rivals. You see whether answers name it and quote its docs. You also see when they send people to a paid tool in its place.`,
			},
			agencyFaq("AI company"),
			planFaq("an AI company"),
		],
	},
	{
		slug: "ecommerce-retail",
		name: "E-commerce and retail",
		title: "AI search visibility for e-commerce and retail",
		metaTitle: "AI Search Visibility for E-Commerce and Retail · CiteRank.com",
		metaDescription:
			"Shoppers ask AI what to buy. See which products and shops the answers recommend, and fix the product pages behind them.",
		lede: "Shoppers ask AI what to buy. See which products and shops the answers recommend, and fix the pages behind them.",
		summary: "See which products and shops AI recommends to shoppers.",
		prompts: [
			"What are the best running shoes for flat feet?",
			"What are good running shoes under $100?",
			"Which running shoe brand lasts the longest?",
			"Where can I buy trail running shoes online?",
		],
		promptsLabel: "Questions a shop might track",
		sources: ["Review sites", "Guides", "Shops"],
		why: {
			title: "AI answers now stand between the shopper and the shop",
			lede: "The first list of products a shopper sees may be written by an AI tool.",
			cards: [
				{
					title: "Shopping starts with a question",
					text: "A shopper describes what they need and gets a short list of products.",
				},
				{
					title: "Product details decide",
					text: "Answers draw on the names, prices, reviews and specifications they can read.",
				},
				{
					title: "The seller can change too",
					text: "The same product may be shown from another shop.",
				},
			],
		},
		measure: {
			title: "Turn retail visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "shoppers",
				sources: "review sites, guides and shops",
				topics: "categories and product types",
				fifth: {
					title: "See your products",
					text: `On ${TOP_PLAN.name}, product visibility shows which of your products appear in ChatGPT's shopping answers.`,
				},
			}),
		},
		segments: {
			title: "One platform for different kinds of shop",
			lede: "From one brand's own shop to a large catalog.",
			cards: [
				{
					tag: "Online shops",
					title: "Follow every category you sell in",
					text: "Connect your catalog and follow the questions shoppers ask in each category.",
				},
				{
					tag: "Multi-brand retailers",
					title: "See which brands are named",
					text: "Follow each category and see which brands the answers name.",
				},
				{
					tag: "Brands that sell direct",
					title: "Be the product, not the look-alike",
					text: "See whether answers recommend your product or a look-alike.",
				},
				{
					tag: "Shops with stores",
					title: "Track the answers place by place",
					text: "Follow a question by country, US state or city.",
				},
			],
		},
		workflow: {
			title: "A routine for shop teams",
			steps: workflowSteps("shoppers", "the products you sell", "a product page or a buying guide"),
		},
		opening: [
			{
				kind: "shot",
				title: "Track the products AI shows your shoppers",
				lede: `For each shopping question, see which products AI lists, in what order, and which of yours it leaves out, on ${TOP_PLAN.name}.`,
				cards: [],
				screen: "shopping",
			},
		],
		more: [
			{
				kind: "grid",
				title: "Everything from the question to the sale",
				lede: "The tools a shop team needs to be found in AI answers, in one place.",
				cards: [
					{
						title: "Question ideas",
						text: "Get shopping questions suggested from your website and your product feed.",
					},
					{
						title: "Daily tracking",
						text: "Each question is asked every day, or every 7 days on Lite, and every answer is kept.",
					},
					{ title: "Content plan", text: "Line up the product pages and buying guides worth writing next." },
					{ title: "Content editor", text: "Write and improve pages with an AI helper beside you." },
					{ title: "Site audit", text: "Find what stops AI tools from reading your product pages." },
					{ title: "Visits from AI", text: "Count shoppers who came from an AI tool and where they landed." },
					{ title: "Competitors", text: "See how often each rival shop is named next to you." },
					{ title: "Action list", text: "Each gap becomes a task, ranked by how much it matters." },
					{ title: "Chat", text: "Ask questions about your own numbers in plain words." },
				],
			},
			{
				kind: "grid",
				title: "Works with your shop and your data",
				lede: "Bring in your products, your search data and your visits.",
				cards: [
					{
						title: "Shopify",
						text: "Bring products in from your Shopify feed or a CSV file, and count orders with the Shopify pixel.",
					},
					{
						title: "Google Search Console",
						text: "Use the searches that already bring people to your shop to suggest questions.",
					},
					{ title: "Google Analytics", text: "See what visitors from AI do once they reach your shop." },
					{
						title: "Product feed",
						text: "Read your products from a feed, a CSV file, BigCommerce or WooCommerce.",
					},
				],
			},
		],
		closing: {
			title: "See which products AI recommends",
			text: "Add your shop's website and read the answers shoppers get.",
		},
		faqs: [
			{
				question: "What is AI visibility for e-commerce and retail?",
				answer:
					"It is how often AI tools recommend your products or your shop when shoppers ask what to buy. CiteRank.com asks those questions every day, or every 7 days on Lite. You see which products are named, which shops are shown and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter for shops?",
				answer:
					"Shoppers describe what they need and get a short list of products, sometimes with a shop named for each. A product missing from that list is not considered. Tracking the answers shows what is recommended in your categories.",
			},
			{
				question: "Which questions should a shop track?",
				answer:
					"Track the questions shoppers ask in each category you sell, such as the best product for a need or a budget. CiteRank.com suggests them from your website and your catalog. You choose which to follow and can add your own.",
			},
			sourcesFaq("shopping", "review sites, guides and shops", "product pages"),
			{
				question: "How does CiteRank.com help a shop improve?",
				answer:
					"It turns each gap into work you can approve. Ready-made agents check your catalog for what shopping answers need and draft product copy. A site audit scores a product page and lists the fixes in order of importance.",
			},
			{
				question: "Can I see my products in ChatGPT's shopping answers?",
				answer: `Yes, on ${TOP_PLAN.name}. Product visibility shows which of your products appear, how often and for which shoppers' questions. You connect a product feed or your shop once, and the catalog is read again every day after that.`,
			},
			fanOutFaq("shopping", "prices, sizes, reviews and which shops have stock"),
			{
				question: "How can I compare my shop with rival shops?",
				answer: `Share of voice ranks you against each rival shop or brand, by topic and by AI tool. Citations show the pages behind each rival's mentions. Opportunities list the categories where a rival is quoted and you are not.`,
			},
			{
				question: "Can I see which shops AI recommends?",
				answer: `Yes. Each answer is kept with the shops and products it names, in the order they come. On ${TOP_PLAN.name}, product visibility also shows the shops each product was offered from. Resellers that sell your goods for less are shown too.`,
			},
			toolChoiceFaq("a shop"),
			agencyFaq("e-commerce"),
			planFaq("a shop"),
		],
	},
	{
		slug: "consumer-brands-cpg",
		name: "Consumer brands and CPG",
		title: "AI search visibility for consumer brands",
		metaTitle: "AI Search Visibility for Consumer Brands and CPG · CiteRank.com",
		metaDescription:
			"People ask AI which brand to pick. See whether yours is named, how it is described and which sources the answers draw on.",
		lede: "People ask AI which brand to pick. See whether yours is named, how it is described and what the answers base that on.",
		summary: "See whether AI names your brand when people ask what to pick.",
		prompts: [
			"Which oat milk tastes most like dairy?",
			"What is the best laundry detergent for sensitive skin?",
			"Which sunscreen is best for everyday use?",
			"What is a good healthy snack for kids?",
			"Which dog food is gentle on the stomach?",
		],
		promptsLabel: "Questions a consumer brand might track",
		sources: ["Retailers", "Reviewers", "Publishers"],
		audiences: [],
		blocks: [
			{
				kind: "answer",
				title: "How can a consumer brand get named more often by AI?",
				lede: "Learn what shoppers ask, see where you and your rivals are named, read the pages the answers quote, and improve the pages behind them.",
				text: "Rankings are only part of it. What is in a product, what it is for, how it compares, what reviewers say and what shops show all shape the answer. Tracking these questions every day shows the gaps and what to fix first.",
				cards: [
					{
						title: "Track shopper questions",
						text: "Follow the questions people ask before they buy.",
						href: "/features/prompt-monitoring-volumes",
					},
					{
						title: "Read the sources",
						text: "See which pages shape the products AI picks.",
						href: "/features/citations-monitoring",
					},
					{
						title: "Compare with rival brands",
						text: "See where another brand is named more than you.",
						href: "/features/competitor-tracking-benchmarking",
					},
					{
						title: "Find what to write",
						text: "Turn each gap into a product or category page.",
						href: "/features/content-intelligence-optimization",
					},
				],
			},
			{
				kind: "checks",
				title: "See where your products win and where they drop out",
				lede: "Follow how shoppers find, compare and choose products in AI answers.",
				cards: [
					{
						tag: "Finding products",
						title: "See which products AI picks for a need",
						text: "Follow questions by kind of product, who it is for, ingredients, use, price and values.",
						points: [
							"Which of your products are named",
							"Which questions name each one",
							"Topics where you are missing",
						],
					},
					{
						tag: "Rival brands",
						title: "Learn why another brand is named more",
						text: "Compare how often each brand is named, the sources behind it and how it is described.",
						points: ["Share of voice by topic", "The sources behind each rival", "Topics where only a rival is named"],
					},
					{
						tag: "Content",
						title: "Write for the questions shoppers ask",
						text: "Use questions, fan-outs and quoted pages to improve product pages, guides and comparisons.",
						points: [
							"Questions your pages do not answer",
							"Briefs and drafts to start from",
							"Tasks ranked by what matters",
						],
					},
					{
						tag: "New markets",
						title: "Compare countries before you launch",
						text: `On ${TOP_PLAN.name}, ask the same questions in more than one country and compare the answers.`,
						points: ["Results country by country", "Rivals in each market", "Sources quoted in each market"],
					},
				],
			},
			{
				kind: "steps",
				title: "Go from shopper questions to results you can measure",
				lede: "One routine, from what people ask to what changes on your site.",
				cards: [
					{
						title: "Follow what shoppers ask",
						text: "Track the questions people use to find and compare products.",
						points: ["Shopping questions", "Category questions", "Ingredients", "Needs", "Ready to buy"],
					},
					{
						title: "Count where you are named",
						text: "See where your brand and products come up in answers.",
						points: ["Mentions", "Products named", "Share of voice", "Position", "Tone"],
					},
					{
						title: "Read sources and searches",
						text: "See the pages and hidden searches behind each answer.",
						points: ["Shops quoted", "Publishers", "Reviews", "Fan-outs", "What is compared"],
					},
					{
						title: "Find the gaps",
						text: "Spot what is missing before AI will name you.",
						points: ["Product facts", "Thin categories", "Outside sources", "Comparisons", "Briefs"],
					},
					{
						title: "Improve and check",
						text: "Fix your pages, then watch mentions and visits move.",
						points: ["Page fixes", "Trends", "More mentions", "Visits from AI", "Landing pages"],
					},
				],
			},
			{
				kind: "grid",
				title: "One view of AI answers for every team",
				lede: "Brand, shop, content, research, press and data teams work from the same answers.",
				cards: [
					{
						title: "Brand and marketing",
						text: "See whether AI describes your brand, its benefits and who it is for the right way.",
					},
					{
						title: "Shop and retail teams",
						text: "See which products are named, which shops are quoted and where AI visits land.",
					},
					{
						title: "Search and content",
						text: "Turn questions, sources and fan-outs into better product pages, guides and comparisons.",
					},
					{
						title: "Shopper research",
						text: "Learn what shoppers care about, how they compare brands and how that differs by place.",
					},
					{ title: "PR and press", text: "See which publishers, reviewers and forums shape what AI says about you." },
					{
						title: "Data and digital",
						text: "Pull the numbers into your own tools with the API, MCP, webhooks and exports.",
					},
				],
			},
			{
				kind: "numbered",
				title: "Build a stronger place wherever AI helps people choose",
				lede: "Use what the answers show to decide what to do next.",
				cards: [
					{
						title: "More product mentions",
						text: "Add the facts and sources AI tools need before they name your products.",
					},
					{
						title: "Right facts about your brand",
						text: "Read what answers say about your products, and fix the pages behind any mistake.",
					},
					{
						title: "Work on what matters first",
						text: "Put the questions, needs and comparisons that move mentions at the top of the list.",
					},
					{
						title: "Stronger outside sources",
						text: "See which shops, publishers, reviewers and forums are worth earning a place on.",
					},
					{ title: "Open ground", text: "Spot the needs, shoppers and places where no rival is named yet." },
					{ title: "Visits you can count", text: "See which product and guide pages bring visitors from AI." },
				],
			},
			{
				kind: "grid",
				title: "Follow shopper questions across the AI tools people use",
				lede: "See how your brand and products come up in each one.",
				cards: toolCards(
					{
						chatgpt: "Brand picks, comparisons and the pages quoted.",
						"google-ai-overviews": "The summary at the top of Google results, and its sources.",
						"google-ai-mode": "Longer product research with follow-up questions.",
						gemini: "Product picks, comparisons and the sources used.",
						perplexity: "Answers that lead with the sources they quote.",
						claude: "Careful product comparisons and longer answers.",
						copilot: "Search answers in Bing and Windows.",
						grok: "Brand talk and product chat.",
					},
					"Shoppers who came to your site from an AI answer.",
				),
			},
		],
		closing: {
			title: "See whether AI recommends your brand",
			text: "Add your website and read what shoppers are told.",
		},
		faqs: [
			{
				question: "What is AI visibility for consumer brands?",
				answer:
					"It is how often AI tools name your brand when people ask which product to pick. CiteRank.com asks those questions every day on each AI tool in your plan, or every 7 days on Lite. You see where you are named, how you are described and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter for consumer brands?",
				answer:
					"People ask an AI tool which brand is better before they shop, and the answer gives a verdict. That verdict draws on what others have written about you. Tracking it shows what shoppers are told and where it came from.",
			},
			{
				question: "Which questions should a consumer brand track?",
				answer:
					"Track the 'which is best' questions in your category, comparisons with rival brands and questions about ingredients or use. CiteRank.com suggests them from your website. You choose which to follow and can add your own.",
			},
			sourcesFaq("consumer product", "retailers, reviewers and publishers", "pages"),
			{
				question: "How does CiteRank.com help a consumer brand improve?",
				answer:
					"It turns each gap into work you can approve. A brief sets out the page a missing answer needs, and brand facts keep product claims consistent. A site audit lists what stops AI tools from reading your pages.",
			},
			{
				question: "Can I see how AI describes my products?",
				answer:
					"Yes. Mentions quote the sentences written about you, and each one is marked positive, neutral or negative. Brand perception groups the themes that come up. You can send any mention to the Action Center as a task.",
			},
			{
				question: "Can I see my products in ChatGPT Shopping?",
				answer: `Yes, on ${TOP_PLAN.name}. Turn on shopping mode and ChatGPT Shopping is added to your questions. Product visibility then shows which of your products make the shelf, which rival products do, and where yours are missing.`,
			},
			{
				question: "Can CiteRank.com follow Google AI Overviews for product searches?",
				answer: `Yes, on ${STARTER_PLAN.name} and ${TOP_PLAN.name}. It records the brands and products that the summary at the top of Google results names. Each answer is kept with the pages it quotes, so you can see which sites shape what shoppers are told.`,
			},
			{
				question: "How does CiteRank.com compare my brand with rivals?",
				answer: `Share of voice ranks you against each rival brand, by topic and by AI tool. Citations show the sources behind each rival's mentions. Opportunities list the topics where a rival is quoted and your brand is not.`,
			},
			fanOutFaq("product", "ingredients, prices, reviews and where to buy"),
			severalFaq("Can I track several brands and product lines?", "brand or product line"),
			{
				question: "Can I count the visits that come from AI?",
				answer: `Yes. One line added to your own site counts all the visitors who came from an AI tool. You see which tool sent each visit and the page it landed on. That shows which product and guide pages AI tools send shoppers to.`,
			},
			{
				question: "Which teams use CiteRank.com at a consumer brand?",
				answer: `Brand, shop, content, research, press and data teams all work from the same answers. Starter and Growth include unlimited users, so nobody waits for a copy. Each team reads the same questions, sources and open tasks.`,
			},
			{
				question: "Which kinds of consumer brand can CiteRank.com track?",
				answer: `Any brand that people ask AI about, such as food, drink, beauty, baby care, pet care and household goods. You track the questions asked in your own category. Your rivals and the sources quoted are tracked beside you.`,
			},
			{
				question: "How do AI tools decide which product to recommend?",
				answer: `They read pages about the product, such as your own site, shops, reviews and news. Clear facts on ingredients, uses, prices and comparisons help. Fan-outs and citations show which of those pages each answer used.`,
			},
			toolChoiceFaq("a consumer brand"),
			{
				question: "Can CiteRank.com help with product data for AI shopping?",
				answer: `Yes, on ${TOP_PLAN.name}. Connect a product feed and the readiness view checks your catalog against what AI shopping needs. It shows which products are ready, and it lists what to fix for each of the ones that are not.`,
			},
			agencyFaq("consumer brand"),
			planFaq("a consumer brand"),
		],
	},
	{
		slug: "healthcare",
		name: "Healthcare",
		title: "AI search visibility for healthcare",
		metaTitle: "AI Search Visibility for Healthcare Organisations · CiteRank.com",
		metaDescription:
			"People ask AI about symptoms, treatments and where to go. See whether your organisation is named, and check that what is said is right.",
		lede: "People ask AI about symptoms, treatments and where to go. See whether your organisation is named, and check that what is said is right.",
		summary: "See whether AI names your organisation, and check what it says.",
		prompts: [
			"Is laser eye surgery safe?",
			"Who is the best dermatologist near me?",
			"What does a physiotherapy clinic treat?",
			"Which hospitals near me have an emergency department?",
		],
		promptsLabel: "Questions a healthcare organisation might track",
		sources: ["Health publishers", "Directories", "Review sites"],
		why: {
			title: "AI answers can shape trust before a visit",
			lede: "Someone may read about you in an answer before they see your website.",
			cards: [
				{
					title: "Questions are specific",
					text: "People put a condition, a place and a need into one question.",
				},
				{
					title: "Sources carry weight",
					text: "Each answer shows the pages it drew on, so you can see which ones it relied on.",
				},
				{
					title: "Named is not the same as right",
					text: "An answer can mention you and still describe a service wrongly.",
				},
			],
		},
		measure: {
			title: "Turn healthcare visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "patients and families",
				sources: "health publishers, directories and review sites",
				topics: "conditions and services",
				fifth: VISITS,
			}),
		},
		segments: {
			title: "One platform for different healthcare organisations",
			lede: "From one clinic to a group with many sites.",
			cards: [
				{
					tag: "Hospitals and health systems",
					title: "See each service, place by place",
					text: "Follow questions about services and locations, place by place.",
				},
				{
					tag: "Clinics and practices",
					title: "Be named in your area",
					text: "See whether answers in your area name you.",
				},
				{
					tag: "Health software and devices",
					title: "Win the 'best platform for' questions",
					text: "Follow the 'best platform for' questions buyers ask.",
				},
				{
					tag: "Health publishers",
					title: "See which pages are quoted",
					text: "See which of your pages are quoted, and for which questions.",
				},
			],
		},
		workflow: {
			title: "A routine for healthcare teams",
			steps: workflowSteps("patients", "care like yours", "a service page or a clear explainer"),
		},
		closing: {
			title: "See where your organisation appears",
			text: "Add your website and read what AI tells the people looking for care.",
		},
		faqs: [
			{
				question: "What is AI visibility for healthcare?",
				answer:
					"It is how often AI tools name your organisation when people ask about conditions, treatments or where to get care. CiteRank.com asks those questions every day, or every 7 days on Lite. You see where you are named, what is said and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter for healthcare organisations?",
				answer:
					"People now ask an AI tool before they book or call, and the answer names only a few providers. A wrong description can travel with it. Seeing the answers daily lets you correct the pages they are built from.",
			},
			{
				question: "Which questions should a healthcare organisation track?",
				answer:
					"Track the questions people ask about your services, your specialties and your area, in their own words. CiteRank.com suggests them from your website. You choose which to follow, and you can add your own at any time.",
			},
			sourcesFaq("health", "publishers, directories and review sites", "pages"),
			{
				question: "How does CiteRank.com help a healthcare organisation improve?",
				answer:
					"It turns each gap into work you can approve. Content opportunities show the topics where others are quoted, and a brief sets out the page. A site audit lists what stops AI tools from reading your existing pages.",
			},
			{
				question: "Does CiteRank.com give medical advice or check clinical accuracy?",
				answer:
					"No. It reports what AI tools say about you and which pages they quote, and nothing more. Your own clinical and compliance teams decide what is correct. Brand facts let you record the wording those teams have approved.",
			},
			{
				question: "How do health systems track many places and specialties?",
				answer: `Add questions for each specialty, and on ${TOP_PLAN.name} track them in each country, US state or city. Every place gets its own figures. You can then see where your clinics are named and where a rival is named instead.`,
			},
			{
				question: "How do I get my healthcare organisation named by AI?",
				answer: `Keep services, doctors, places and opening hours clear on your own pages. Answer the questions patients ask in plain words. Earn mentions on the directories, review sites and publishers that AI tools quote.`,
			},
			toolChoiceFaq("a hospital"),
			agencyFaq("healthcare"),
			planFaq("a healthcare organisation"),
		],
	},
	{
		slug: "financial-services-banking",
		name: "Financial services",
		title: "AI search visibility for financial services",
		metaTitle: "AI Search Visibility for Financial Services and Banking · CiteRank.com",
		metaDescription:
			"People ask AI which account, card, lender or adviser to choose. See whether you are named, and whether rates, fees and terms are described correctly.",
		lede: "People ask AI which account, card, lender or adviser to choose. See whether you are named, and whether rates, fees and terms are described correctly.",
		summary: "See whether AI names you, and whether your terms are described correctly.",
		prompts: [
			"What is the best savings account for a first home?",
			"Are online-only banks safe?",
			"Which online bank has the lowest fees?",
			"What is the best car insurance for new drivers?",
		],
		promptsLabel: "Questions a financial company might track",
		sources: ["Comparison sites", "Publishers", "Review sites"],
		why: {
			title: "AI answers compare providers for the customer",
			lede: "The comparison is made before anyone opens your website.",
			cards: [
				{
					title: "Comparisons come ready-made",
					text: "One answer sets several providers side by side.",
				},
				{
					title: "Details go out of date",
					text: "Rates and fees change, and an answer may repeat old ones.",
				},
				{
					title: "Sources carry weight",
					text: "Each answer shows the pages it drew on, so you can see which ones it relied on.",
				},
			],
		},
		measure: {
			title: "Turn financial visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "customers",
				sources: "comparison sites, publishers and review sites",
				topics: "products and needs",
				fifth: BENCHMARK,
			}),
		},
		segments: {
			title: "One platform for different financial companies",
			lede: "The same readings for a bank and for a new app.",
			cards: [
				{
					tag: "Banks and credit unions",
					title: "Be named for accounts, cards and loans",
					text: "Follow the questions people ask about accounts, cards and loans.",
				},
				{
					tag: "Fintech and payments",
					title: "Win the 'best app for' questions",
					text: "Follow 'best app for' questions and comparisons with named rivals.",
				},
				{
					tag: "Insurance",
					title: "Track cover and price by place",
					text: "Follow questions about cover, claims and price, place by place.",
				},
				{
					tag: "Wealth and advice",
					title: "Be the firm people are told to trust",
					text: "See whether answers name your firm when people ask who to trust.",
				},
			],
		},
		workflow: {
			title: "A routine for financial teams",
			steps: workflowSteps("customers", "products like yours", "a product page with current terms"),
		},
		closing: {
			title: "See how AI describes your products",
			text: "Add your website and read what customers are told about your rates and terms.",
		},
		faqs: [
			{
				question: "What is AI visibility for financial services?",
				answer:
					"It is how often AI tools name your company when people ask which account, card, loan or adviser to choose. CiteRank.com asks those questions every day, or every 7 days on Lite. You see where you are named, what is said and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter for financial companies?",
				answer:
					"People compare providers inside one AI answer before they visit any website. The answer may repeat rates or fees that have since changed. Reading the answers daily shows you what customers are told and where it came from.",
			},
			{
				question: "Which questions should a financial company track?",
				answer:
					"Track the comparison and 'best for' questions for each product you sell, and the questions about your own name. CiteRank.com suggests them from your website. You choose which to follow and can add your own at any time.",
			},
			sourcesFaq("financial", "comparison sites and publishers", "product pages"),
			{
				question: "How does CiteRank.com help a financial company improve?",
				answer:
					"It turns each gap into work you can approve. A brief sets out the page a missing answer needs, and brand facts keep rates and terms consistent. A site audit lists what stops AI tools from reading your existing pages.",
			},
			{
				question: "Does CiteRank.com give financial advice or check compliance?",
				answer:
					"No. It reports what AI tools say about you and which pages they quote. Your own compliance team decides what may be published. Every draft waits for approval first, so nothing reaches your site without that review.",
			},
			fanOutFaq("money", "rates, fees, reviews and the rules that apply"),
			agencyFaq("financial services"),
			planFaq("a financial company"),
		],
	},
	{
		slug: "legal-services",
		name: "Legal services",
		title: "AI search visibility for legal services",
		metaTitle: "AI Search Visibility for Law Firms and Legal Services · CiteRank.com",
		metaDescription:
			"People ask AI whether they have a case and who to call. See whether your firm is named in each place you practise, and what is said about it.",
		lede: "People ask AI whether they have a case and who to call. See whether your firm is named in each place you practise, and what is said about it.",
		summary: "See whether AI names your firm, place by place.",
		prompts: [
			"Who is the best personal injury lawyer in Chicago?",
			"Do I have a case if I slipped in a shop?",
			"How much does a divorce lawyer cost?",
			"Which law firms near me have the best reviews?",
		],
		promptsLabel: "Questions a law firm might track",
		sources: ["Directories", "Review sites", "Articles"],
		why: {
			title: "AI answers name the firms people call",
			lede: "A client may have a shortlist before they search for you.",
			cards: [
				{
					title: "Questions start with a problem",
					text: "People describe what happened and ask what to do next.",
				},
				{
					title: "Place decides the answer",
					text: "The firms an answer names change from one city to the next.",
				},
				{
					title: "Reputation is quoted",
					text: "Answers draw on directories, reviews and published articles.",
				},
			],
		},
		measure: {
			title: "Turn legal visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "clients",
				sources: "directories, review sites and articles",
				topics: "practice areas and questions",
				fifth: VISITS,
			}),
		},
		segments: {
			title: "One platform for different legal businesses",
			lede: "From one office to a firm in many cities.",
			cards: [
				{
					tag: "Law firms",
					title: "Compare each city and practice area",
					text: "Follow each practice area in each city, and compare the places.",
				},
				{
					tag: "Solo and small practices",
					title: "Be the practice named nearby",
					text: "See whether answers in your area name you.",
				},
				{
					tag: "Legal technology",
					title: "Win the 'best tool for' questions",
					text: "Follow the 'best tool for' questions legal teams ask.",
				},
				{
					tag: "Legal publishers and directories",
					title: "See which of your pages are quoted",
					text: "See which of your pages are quoted, and for which questions.",
				},
			],
		},
		workflow: {
			title: "A routine for legal marketing",
			steps: workflowSteps("clients", "a legal problem you handle", "a practice-area page"),
		},
		closing: {
			title: "See where your firm is recommended",
			text: "Add your website and compare the answers in each place you practise.",
		},
		faqs: [
			{
				question: "What is AI visibility for legal services?",
				answer:
					"It is how often AI tools name your firm when people describe a legal problem and ask who can help. CiteRank.com asks those questions every day, in the places you practise, or every 7 days on Lite. You see where you are named and what is said.",
			},
			{
				question: "Why does AI visibility matter for law firms?",
				answer:
					"Someone with a legal problem may ask an AI tool first and contact one of the firms it names. The names change from city to city. Tracking the answers shows where you are recommended and where you are missing.",
			},
			{
				question: "Which questions should a law firm track?",
				answer:
					"Track the questions clients ask about each practice area, in each place you work, and the questions about your firm by name. CiteRank.com suggests them from your website. You choose which to follow and can add your own.",
			},
			sourcesFaq("legal", "directories, review sites and articles", "pages"),
			{
				question: "How does CiteRank.com help a law firm improve?",
				answer:
					"It turns each gap into work you can approve. A brief sets out the practice-area page a missing answer needs. A site audit lists what stops AI tools from reading your pages, and each fix can become a task for the team.",
			},
			{
				question: "Can I track answers in each city where we practise?",
				answer:
					"Yes. A question can be followed in several countries, US states or cities. Each place has its own numbers, and one view compares them and marks the weakest. That shows which office or practice area needs the work.",
			},
			fanOutFaq("legal", "fees, reviews, local rules and nearby firms"),
			agencyFaq("legal"),
			planFaq("a law firm"),
		],
	},
	{
		slug: "education-edtech",
		name: "Education and edtech",
		title: "AI search visibility for education and edtech",
		metaTitle: "AI Search Visibility for Education and Edtech · CiteRank.com",
		metaDescription:
			"Students and parents ask AI where to study and which tool to use. See whether you are named and what the answers say about you.",
		lede: "Students and parents ask AI where to study and which tool to use. See whether you are named and what the answers say about you.",
		summary: "See whether AI names you when people ask where to study.",
		prompts: [
			"What are the best data science programs?",
			"Is an MBA worth it?",
			"State school or private college for nursing?",
			"What is the best app for learning Spanish?",
		],
		promptsLabel: "Questions an education provider might track",
		sources: ["Rankings", "Guides", "Forums"],
		why: {
			title: "AI answers guide a big decision",
			lede: "A choice of course or school can begin with one question.",
			cards: [
				{
					title: "Options are compared at once",
					text: "One answer sets several programs or tools side by side.",
				},
				{
					title: "Details matter",
					text: "Costs, entry requirements and outcomes are repeated from whatever the answer has read.",
				},
				{
					title: "Other voices are quoted",
					text: "Guides, rankings and forums are among the pages an answer can quote.",
				},
			],
		},
		measure: {
			title: "Turn education visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "students and parents",
				sources: "rankings, guides and forums",
				topics: "programs and subjects",
				fifth: VISITS,
			}),
		},
		segments: {
			title: "One platform for different education providers",
			lede: "From a university to a learning app.",
			cards: [
				{
					tag: "Universities and colleges",
					title: "Be named for each program",
					text: "Follow the questions people ask about each program and subject.",
				},
				{
					tag: "Online course providers",
					title: "Win the 'best course for' questions",
					text: "Follow 'best course for' questions and comparisons with others.",
				},
				{
					tag: "Edtech products",
					title: "Be the product schools hear about",
					text: "Follow the questions teachers and schools ask before they buy.",
				},
				{
					tag: "Schools and tutoring",
					title: "Be the school named nearby",
					text: "See whether answers in your area name you.",
				},
			],
		},
		workflow: {
			title: "A routine for education teams",
			steps: workflowSteps("students and parents", "courses like yours", "a program page"),
		},
		closing: {
			title: "See whether AI recommends you",
			text: "Add your website and read what students and parents are told.",
		},
		faqs: [
			{
				question: "What is AI visibility for education?",
				answer:
					"It is how often AI tools name your institution or product when people ask where to study or which tool to use. CiteRank.com asks those questions every day, or every 7 days on Lite. You see where you are named, what is said and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter for education providers?",
				answer:
					"Students and parents ask an AI tool to compare options before they visit a website. The answer names a few and describes each one. Tracking it shows whether you are among them and whether the details are right.",
			},
			{
				question: "Which questions should an education provider track?",
				answer:
					"Track the questions people ask about your programs, your subject areas and your location, and comparisons with others. CiteRank.com suggests them from your website. You choose which to follow and can add your own.",
			},
			sourcesFaq("education", "rankings, guides and forums", "program pages"),
			{
				question: "How does CiteRank.com help an education provider improve?",
				answer:
					"It turns each gap into work you can approve. A brief sets out the program page a missing answer needs. A site audit lists what stops AI tools from reading your pages, and each fix can become a task for the team.",
			},
			{
				question: "Can I track answers in different countries?",
				answer: `Yes. A question can be followed in several countries, US states or cities, each with its own numbers. ${TOP_PLAN.name} covers more than one country. That suits an institution that recruits students from abroad as well as at home.`,
			},
			fanOutFaq("course", "fees, rankings, entry rules and jobs after"),
			severalFaq("Can a university track several campuses or brands?", "campus or school"),
			agencyFaq("education"),
			planFaq("an education provider"),
		],
	},
	{
		slug: "manufacturing-industrial",
		name: "Manufacturing and industrial",
		title: "AI search visibility for manufacturing and industrial companies",
		metaTitle: "AI Search Visibility for Manufacturing and Industrial Companies · CiteRank.com",
		metaDescription:
			"Engineers and buyers ask AI who makes a part and which supplier fits a specification. See whether your company is named.",
		lede: "Engineers and buyers ask AI who makes a part and which supplier fits a specification. See whether your company is named.",
		summary: "See whether AI names you when buyers ask who makes it.",
		prompts: [
			"Who makes stainless steel valves for high pressure?",
			"Who supplies aluminum sheet for aircraft parts?",
			"What can replace a discontinued bearing?",
			"Which suppliers make food-grade conveyor belts?",
		],
		promptsLabel: "Questions a manufacturer might track",
		sources: ["Directories", "Distributors", "Trade publishers"],
		why: {
			title: "AI answers have joined supplier search",
			lede: "A buyer can ask for suppliers by specification and get names back.",
			cards: [
				{
					title: "The specification is the question",
					text: "Buyers ask by material, tolerance, standard or use.",
				},
				{
					title: "Catalogs can be hard to read",
					text: "The site audit checks whether a page's main text can be read without JavaScript.",
				},
				{
					title: "A reseller can stand in for you",
					text: "An answer may name a distributor instead of the maker.",
				},
			],
		},
		measure: {
			title: "Turn industrial visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "engineers and buyers",
				sources: "directories, distributors and trade publishers",
				topics: "products and applications",
				fifth: BENCHMARK,
			}),
		},
		segments: {
			title: "One platform for different industrial companies",
			lede: "From one product line to a full catalog.",
			cards: [
				{
					tag: "Component makers",
					title: "Be found by part and standard",
					text: "Follow the questions buyers ask by part, material and standard.",
				},
				{
					tag: "Industrial equipment",
					title: "Win the machine comparisons",
					text: "Follow comparisons between machines and between makers.",
				},
				{
					tag: "Distributors",
					title: "See which suppliers are named",
					text: "See which brands and suppliers the answers name in each category.",
				},
				{
					tag: "Contract manufacturers",
					title: "Answer the 'who can make' questions",
					text: "Follow the 'who can make' questions for your processes.",
				},
			],
		},
		workflow: {
			title: "A routine for industrial marketing",
			steps: workflowSteps("engineers and buyers", "products like yours", "a product or specification page"),
		},
		closing: {
			title: "See whether AI names you as a supplier",
			text: "Add your website and read who AI recommends for your products.",
		},
		faqs: [
			{
				question: "What is AI visibility for manufacturers?",
				answer:
					"It is how often AI tools name your company when engineers and buyers ask who makes a part or which supplier fits a need. CiteRank.com asks those questions every day, or every 7 days on Lite. You see where you are named and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter for industrial companies?",
				answer:
					"Engineers can ask an AI tool to find suppliers by material, standard or use, and the answer names a few. A company missing from it is not on that list. Tracking the answers shows who is named for your products.",
			},
			{
				question: "Which questions should a manufacturer track?",
				answer:
					"Track the questions buyers ask by product type, material, standard and application, and the questions about your company by name. CiteRank.com suggests them from your website. You choose which to follow and can add your own.",
			},
			sourcesFaq("industrial", "directories, distributors and trade publishers", "pages"),
			{
				question: "How does CiteRank.com help a manufacturer improve?",
				answer:
					"It turns each gap into work you can approve. A brief sets out the specification page a missing answer needs. A site audit lists what stops AI tools from reading your pages, such as text that needs JavaScript to appear.",
			},
			{
				question: "Can I track answers in the countries we export to?",
				answer: `Yes. A question can be followed in several countries, US states or cities, each with its own numbers. ${TOP_PLAN.name} covers more than one country. One view compares the places side by side and marks the weakest market.`,
			},
			fanOutFaq("industrial", "specs, standards, suppliers and prices"),
			severalFaq("Can I track several brands and product lines?", "brand or product line"),
			agencyFaq("manufacturing"),
			planFaq("a manufacturer"),
		],
	},
	{
		slug: "automotive-mobility",
		name: "Automotive and mobility",
		title: "AI search visibility for automotive and mobility",
		metaTitle: "AI Search Visibility for Automotive and Mobility Brands · CiteRank.com",
		metaDescription:
			"Drivers ask AI which car to buy, what it costs to own and where to get it serviced. See whether your brand or dealership is named.",
		lede: "Drivers ask AI which car to buy, what it costs to own and where to get it serviced. See whether your brand or dealership is named.",
		summary: "See whether AI names your brand, model or dealership.",
		prompts: [
			"What is the best SUV for a family of five?",
			"Which hybrid SUV is better for long drives?",
			"Are electric cars reliable?",
			"Where can I service a hybrid near me?",
		],
		promptsLabel: "Questions a car brand or dealer might track",
		sources: ["Review sites", "Guides", "Forums"],
		audiences: [
			"Car makers",
			"Electric cars",
			"Dealers",
			"Charging networks",
			"Mobility services",
			"Car marketplaces",
			"Fleets",
		],
		blocks: [
			{
				kind: "numbered",
				title: "Car shopping now starts with a question",
				lede: "People tell an AI tool their budget, their family and where they drive, and ask which car fits.",
				cards: [
					{
						title: "Questions are getting more exact",
						text: "Buyers ask about range, safety, running costs, charging, space and how a car copes day to day.",
					},
					{
						title: "AI picks a few before any visit",
						text: "An answer can name three models and two dealers before a buyer opens a single website.",
					},
					{
						title: "Old facts cost trust",
						text: "A price, offer or range figure that is out of date can push an answer towards someone else.",
					},
				],
			},
			{
				kind: "steps",
				title: "Follow each step from first idea to the keys",
				lede: "Buyers start wide, then compare, check and choose. Track the questions at every step.",
				cards: [
					{
						title: "Look around",
						text: "People explore kinds of car, brands, electric options and new ways to get about.",
					},
					{ title: "Compare", text: "They weigh models, features, prices, offers and what a car costs to own." },
					{ title: "Check", text: "They read reviews, safety results, reliability and what owners say." },
					{ title: "Choose", text: "They pick a car, a dealer, a charger, a loan or a service to use." },
				],
			},
			{
				kind: "grid",
				title: "Turn car answers into numbers you can use",
				lede: "Questions, answers, sources, rivals, searches and visits, all in one place.",
				cards: [
					{
						title: "Track car questions",
						text: "Follow the questions people ask about cars, dealers, charging, loans, servicing and getting around.",
					},
					{
						title: "See which models are named",
						text: "See which brands and models come up for each budget, family size, place and need.",
					},
					{
						title: "Compare with rival brands",
						text: "Share of voice ranks you against each competitor, by topic and by AI tool.",
					},
					{
						title: "Follow dealers and marketplaces",
						text: "Track the questions where buyers ask where to buy, and see which dealers and listing sites are named.",
					},
					{
						title: "Read the sources",
						text: "Citations list the pages each answer quoted: reviews, makers, dealers, forums and more.",
					},
					{
						title: "See the searches behind an answer",
						text: "Fan-outs show what an AI tool searched for, such as range, price or safety, before it answered.",
					},
					{
						title: "Find the content gaps",
						text: "Opportunities list the models and comparisons where a competitor is quoted and you are not.",
					},
					{
						title: "Read how your cars are described",
						text: "Every answer is kept, and sentiment shows whether each mention of your brand is good or bad.",
					},
					{
						title: "Follow Google AI Overviews",
						text: `See which brands, dealers and sources the Google AI summary names, on ${STARTER_PLAN.name} and ${TOP_PLAN.name}.`,
					},
					{
						title: "Follow Google AI Mode",
						text: `Track the longer back-and-forth car research people do in Google AI Mode, on ${TOP_PLAN.name}.`,
					},
					{
						title: "Count the visits from AI",
						text: "One line on your site counts visitors who came from an AI tool and the pages they landed on.",
					},
					{
						title: "Compare countries",
						text: `Ask the same questions in more than one country and language, on ${TOP_PLAN.name}.`,
					},
				],
			},
			{
				kind: "checks",
				title: "See where your brand wins and where it drops out",
				lede: "Use the answers to sharpen your models, your place against rivals and your dealers.",
				cards: [
					{
						title: "See which cars make the shortlist",
						text: "Follow questions by price, range, safety, family size, fuel and place.",
						points: ["How often each model is named", "Which questions name it", "Topics where it is missing"],
					},
					{
						title: "Learn why a rival is named more",
						text: "Compare how often each brand is named, the sources behind it and the words used.",
						points: ["Share of voice by topic", "The sources behind each rival", "Topics where only a rival is quoted"],
					},
					{
						title: "Follow ready-to-buy questions",
						text: "Track the questions people ask when they are close to buying, near home.",
						points: ["Dealers named in local answers", "Stock and offer pages that are quoted", "Results by country"],
					},
					{
						title: "Write for real buyer questions",
						text: "Turn questions, sources and searches into model pages, comparisons, guides and answers.",
						points: [
							"Gaps in your model pages",
							"Briefs and drafts to start from",
							"Tasks ranked by how much they matter",
						],
					},
				],
			},
			{
				kind: "fanout",
				title: "See the hidden searches behind a car answer",
				lede: "Before it answers, an AI tool may look up price, safety, charging and running costs.",
				figureTitle: "One buyer question",
				figureTag: "Ready to buy",
				question: "Which electric SUV suits a family in a cold place?",
				cards: [
					{ title: "Best electric SUVs for families", tag: "Kind of car" },
					{ title: "Electric SUV range in winter", tag: "Range" },
					{ title: "Electric SUV safety results", tag: "Safety" },
					{ title: "Charging speed in the cold", tag: "Charging" },
					{ title: "Boot and back seat space", tag: "Space" },
					{ title: "Five-year cost of an electric car", tag: "Cost" },
					{ title: "Local grants and stock", tag: "Place" },
				].map((search) => ({ ...search, text: "" })),
			},
			{
				kind: "grid",
				title: "Know who shapes the car answers",
				lede: "AI tools lean on a few kinds of site when they compare cars, dealers and services.",
				cards: [
					{
						tag: "Makers",
						title: "Car maker websites",
						text: "Specs, trims, prices, features and safety from the maker itself.",
					},
					{ tag: "Reviews", title: "Car reviews", text: "Road tests, comparisons and long-term reports by experts." },
					{ tag: "Dealers", title: "Dealers", text: "Local stock, prices, offers and test drive details." },
					{
						tag: "Listings",
						title: "Car marketplaces",
						text: "New and used listings, price guides and side-by-side views.",
					},
					{
						tag: "Official",
						title: "Government sites",
						text: "Safety ratings, grants, rules, fuel use and emissions.",
					},
					{
						tag: "Owners",
						title: "Owner forums",
						text: "Real stories about reliability, charging, repairs and daily use.",
					},
				],
			},
			{
				kind: "grid",
				title: "Show up better at every step of the buying journey",
				lede: "Turn the answers into clear jobs for marketing, content, sales and product.",
				cards: [
					{
						title: "Be named more often",
						text: "Give AI tools the facts and trusted sources they need to put your models on a list.",
					},
					{
						title: "Keep prices and facts right",
						text: "Read what answers say about your prices, offers and range, and fix the pages behind old facts.",
					},
					{
						title: "Help buyers find your dealers",
						text: "See where your dealers and stock pages come up in local, ready-to-buy questions.",
					},
					{
						title: "Work on what matters first",
						text: "Start with the questions, comparisons and topics that shape the most answers.",
					},
					{ title: "Find open ground", text: "Spot the kinds of car, buyers and places where no rival is named yet." },
					{
						title: "Link answers to visits",
						text: "See which model, dealer and comparison pages bring visitors from AI.",
					},
				],
			},
			{
				kind: "steps",
				title: "A routine that turns buyer questions into results",
				cards: [
					{ tag: "Find", title: "Follow the questions", text: "Track how people research cars and services." },
					{ tag: "Track", title: "Count the mentions", text: "See where brands, models and dealers are named." },
					{ tag: "Read", title: "Read sources and searches", text: "See the pages and searches behind each answer." },
					{ tag: "Close", title: "Find the gaps", text: "Spot missing model facts and thin topics." },
					{ tag: "Watch", title: "Improve and check", text: "Fix your pages and watch mentions and visits move." },
				],
			},
			{
				kind: "grid",
				title: "Give each team the same view of AI answers",
				lede: "Brand, sales, content, research and data teams work from the same answers.",
				cards: [
					{
						title: "Brand and marketing",
						text: "See how AI tools describe your brand, your cars and what you stand for.",
					},
					{ title: "Dealer and sales teams", text: "Follow local questions and which stock pages are quoted." },
					{
						title: "Search and content",
						text: "Turn questions and sources into stronger model pages, guides and comparisons.",
					},
					{ title: "Customer research", text: "Learn what buyers care about and how their questions change." },
					{ title: "PR and press", text: "See which magazines and sites shape what AI says about cars." },
					{
						title: "Data and digital",
						text: "Pull the numbers into your own tools with the API, MCP, webhooks and exports.",
					},
				],
			},
			{
				kind: "checks",
				title: "For car makers, dealers and mobility brands",
				lede: "Set up tracking for a maker, a dealer group, a charging network or a service.",
				cards: [
					{
						tag: "Car makers",
						title: "Track models in ready-to-buy questions",
						text: "Follow each model by kind of car, price, fuel and use.",
						points: ["Mentions for each model", "Rival brands side by side", "How answers describe you"],
					},
					{
						tag: "Dealers",
						title: "Be found when buyers look nearby",
						text: "Follow local questions about where to buy, test drive or service a car.",
						points: ["Dealers named in local answers", "Stock pages that are quoted", "Rivals in the same area"],
					},
					{
						tag: "Electric and charging",
						title: "Follow electric car questions",
						text: "Track questions about range, charging speed, chargers nearby, grants and cost.",
						points: ["Charging networks that are named", "Electric car comparisons", "Results by country"],
					},
					{
						tag: "Mobility services",
						title: "Be named for services as well as cars",
						text: "Follow questions about used cars, leasing, hire, fleets, subscriptions and car sharing.",
						points: ["Marketplaces that are named", "Services compared side by side", "Questions fleets ask"],
					},
				],
			},
			{
				kind: "grid",
				title: "Follow car questions across the AI tools people use",
				lede: "See how your cars, dealers and services come up in each one.",
				cards: toolCards(
					{
						chatgpt: "Car comparisons, picks and the pages quoted.",
						"google-ai-overviews": "The summary at the top of Google results, and its sources.",
						"google-ai-mode": "Longer research with follow-up questions.",
						gemini: "Car research, comparisons and picks.",
						perplexity: "Answers that lead with the sources they quote.",
						claude: "Careful comparisons and running-cost questions.",
						copilot: "Search answers in Bing and Windows.",
						grok: "Brand talk and car chat.",
					},
					"Visitors who came to your site from an AI answer.",
				),
			},
			{
				kind: "grid",
				title: "Build a stronger place in car answers",
				lede: "Use what the answers show to decide what to do next.",
				cards: [
					{ title: "More mentions", text: "Add the facts and sources AI tools rely on." },
					{ title: "Right facts about your cars", text: "Catch old prices, offers and range figures in answers." },
					{ title: "Dealers that get found", text: "Do better in local and ready-to-buy questions." },
					{ title: "Pages worth writing", text: "Put model, comparison, charging and ownership pages first." },
					{ title: "New buyers and places", text: "Find the people, places and kinds of car rivals miss." },
					{ title: "Visits you can count", text: "See which car pages bring visitors from AI." },
				],
			},
		],
		closing: {
			title: "See whether AI recommends your models",
			text: "Add your website and read what drivers are told before they visit.",
		},
		faqs: [
			{
				question: "What is AI visibility for car brands?",
				answer:
					"It is how often AI tools name your brand, your models or your dealers when people ask which car to buy. CiteRank.com asks those questions every day, or every 7 days on Lite. You see where you are named, what is said and which pages are quoted.",
			},
			{
				question: "How can a car brand see which models AI recommends?",
				answer:
					"Track the questions buyers ask, such as the best family SUV at a set price. Each answer is kept with the models it names and the order they come in. You can then compare your models with rival ones by topic.",
			},
			{
				question: "Can CiteRank.com follow Google AI Overviews for car searches?",
				answer: `Yes, on ${STARTER_PLAN.name} and ${TOP_PLAN.name}. It records the brands, models, dealers and sites that the summary at the top of Google results names. Each one is kept with the pages it quotes, so you can see who shapes the answer you get.`,
			},
			{
				question: "What is a fan-out in a car search?",
				answer:
					"A fan-out is a search an AI tool runs before it answers. For one car question it may look up range, price, safety, charging and resale value. Seeing those searches tells you which facts your pages should cover well.",
			},
			{
				question: "Can CiteRank.com follow dealers and local car questions?",
				answer:
					"Yes. Add questions about where to buy, test drive or service a car near a place. You see which dealers each answer names and which stock pages it quotes. That shows you where your own dealers are being left out.",
			},
			{
				question: "How can a car brand be named more often by AI?",
				answer:
					"Keep model facts, prices and offers clear and current on your own pages. Write comparisons and answers to the questions buyers ask. Earn mentions on the review sites, forums and dealer pages that AI tools quote.",
			},
			{
				question: "How does CiteRank.com help a car brand improve?",
				answer:
					"It shows where your cars are named, which sources are quoted and where a rival wins instead. The action list turns each gap into a task. A brief or a draft gives the team a page to start from for each one.",
			},
			{
				question: "Can dealer groups and agencies track several brands?",
				answer: `Yes. ${TOP_PLAN.name} includes ${TOP_PLAN.brands} brands and tracking in more than one country. Extra brands can be added to the plan one by one. Agencies can send reports under their own name, so each client sees only its own brand's numbers.`,
			},
			{
				question: "What should a car dealer look for in AI tracking?",
				answer: `A dealer needs local questions, such as the best SUV dealer in a town, asked every day. ${TOP_PLAN.name} tracks them in more than one country. It also shows which dealers and car listing sites each answer names and quotes.`,
			},
			{
				question: "How do I see how AI compares car models?",
				answer:
					"Track comparison questions, such as the best electric SUV under a set price. Each answer is kept with the models it picks and the pages it quotes. Over time you see which models gain ground and which ones fall away.",
			},
			{
				question: "Can I compare dealer results across countries?",
				answer: `Yes, on ${TOP_PLAN.name}. The same questions can be asked in more than one country, each with its own numbers. A car maker can then compare how its dealers are named market by market and spot the weakest ones quickly.`,
			},
		],
	},
	{
		slug: "real-estate",
		name: "Real estate",
		title: "AI search visibility for real estate",
		metaTitle: "AI Search Visibility for Real Estate · CiteRank.com",
		metaDescription:
			"Buyers, sellers and renters ask AI about areas, prices and who to work with. See whether you are named, place by place.",
		lede: "Buyers, sellers and renters ask AI about areas, prices and who to work with. See whether you are named, place by place.",
		summary: "See whether AI names you, area by area.",
		prompts: [
			"Who is the best real estate agent in Austin?",
			"Is now a good time to buy in East Austin?",
			"How much do realtors charge in Texas?",
			"What are homes selling for in Austin?",
		],
		promptsLabel: "Questions an agent or brokerage might track",
		sources: ["Portals", "Directories", "Local guides"],
		why: {
			title: "AI answers recommend agents and areas",
			lede: "A move can begin with a question about a neighbourhood.",
			cards: [
				{
					title: "Every question has a place in it",
					text: "People ask about a city, a district or a street.",
				},
				{
					title: "Agents are named",
					text: "A question about who to work with gets names back.",
				},
				{
					title: "Market facts are repeated",
					text: "Answers pass on prices and trends from whatever they have read.",
				},
			],
		},
		measure: {
			title: "Turn property visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "buyers, sellers and renters",
				sources: "portals, directories and local guides",
				topics: "areas and questions",
				fifth: VISITS,
			}),
		},
		segments: {
			title: "One platform for different property businesses",
			lede: "From one agent to a national portal.",
			cards: [
				{
					tag: "Agents and brokerages",
					title: "Be the agent named in each area",
					text: "Follow the 'best agent in' questions for each area you cover.",
				},
				{
					tag: "Developers and builders",
					title: "Be named for new homes",
					text: "Follow the questions people ask about new homes in each place.",
				},
				{
					tag: "Property portals",
					title: "See which pages are quoted, by area",
					text: "See which of your pages are quoted, and for which areas.",
				},
				{
					tag: "Property management",
					title: "Be named in your cities",
					text: "Follow the questions landlords and tenants ask in your cities.",
				},
			],
		},
		workflow: {
			title: "A routine for property marketing",
			steps: workflowSteps("buyers and sellers", "the areas you cover", "an area guide"),
		},
		closing: {
			title: "See where AI recommends you",
			text: "Add your website and compare the answers area by area.",
		},
		faqs: [
			{
				question: "What is AI visibility for real estate?",
				answer:
					"It is how often AI tools name you when people ask about an area, a price or who to work with. CiteRank.com asks those questions every day, in the places you work, or every 7 days on Lite. You see where you are named and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter in real estate?",
				answer:
					"Buyers and sellers ask an AI tool about an area and about agents before they call anyone. The names change from place to place. Tracking the answers shows where you are recommended and where you are missing.",
			},
			{
				question: "Which questions should an agent or brokerage track?",
				answer:
					"Track the questions people ask about each area you cover, about prices and about choosing an agent or builder. CiteRank.com suggests them from your website. You choose which to follow and can add your own at any time.",
			},
			sourcesFaq("property", "portals, directories and local guides", "listings and guides"),
			{
				question: "How does CiteRank.com help a property business improve?",
				answer:
					"It turns each gap into work you can approve. A brief sets out the area guide a missing answer needs. A site audit lists what stops AI tools from reading your pages, and each fix can become a task for the team.",
			},
			{
				question: "Can I track answers area by area?",
				answer:
					"Yes. A question can be followed in several countries, US states or cities. Each place has its own numbers, and one view compares them and marks the weakest. That shows which area needs a new page or a listing first.",
			},
			fanOutFaq("property", "prices, schools, transport and local agents"),
			severalFaq("Can I track several projects or brands?", "project or brand"),
			agencyFaq("real estate"),
			planFaq("an agent or brokerage"),
		],
	},
	{
		slug: "travel-hospitality",
		name: "Travel and hospitality",
		title: "AI search visibility for travel and hospitality",
		metaTitle: "AI Search Visibility for Travel and Hospitality · CiteRank.com",
		metaDescription:
			"Travellers ask AI where to stay and what to do. See whether your hotel, tour or destination is in the plan it writes.",
		lede: "Travellers ask AI where to stay and what to do. See whether your hotel, tour or destination is in the plan it writes.",
		summary: "See whether AI puts you in the trip it plans.",
		prompts: [
			"What are the best hotels in Lisbon for families?",
			"Can you plan a five-day trip to Japan?",
			"Where should I stay in Rome?",
			"Is a boutique hotel worth the price?",
		],
		promptsLabel: "Questions a hotel or tour company might track",
		sources: ["Review sites", "Guides", "Booking sites"],
		why: {
			title: "AI answers plan the trip",
			lede: "A traveller can get a whole itinerary from one conversation.",
			cards: [
				{
					title: "The plan names places",
					text: "An itinerary lists where to stay and what to do, by name.",
				},
				{
					title: "Options are compared",
					text: "A traveller asks which is better for a family or a budget and gets a verdict.",
				},
				{
					title: "Reviews are quoted",
					text: "Answers draw on review sites, guides and booking pages.",
				},
			],
		},
		measure: {
			title: "Turn travel visibility into numbers",
			lede: "Five readings, taken daily or weekly.",
			cards: measureCards({
				askers: "travellers",
				sources: "review sites, guides and booking sites",
				topics: "destinations and kinds of stay",
				fifth: VISITS,
			}),
		},
		segments: {
			title: "One platform for different travel businesses",
			lede: "From one property to a whole destination.",
			cards: [
				{
					tag: "Hotels and resorts",
					title: "Be in the 'where to stay' answers",
					text: "Follow the 'where to stay in' questions for your destination.",
				},
				{
					tag: "Tours and activities",
					title: "Be in the 'what to do' answers",
					text: "Follow the 'what to do in' questions and see who is named.",
				},
				{
					tag: "Destinations and tourism boards",
					title: "See how your region is described",
					text: "See how answers describe your region, country by country.",
				},
				{
					tag: "Travel companies",
					title: "Win the booking comparisons",
					text: "Follow comparisons between ways to book and between providers.",
				},
			],
		},
		workflow: {
			title: "A routine for travel marketing",
			steps: workflowSteps("travellers", "trips like the ones you offer", "a destination or property page"),
		},
		closing: {
			title: "See whether AI puts you in the plan",
			text: "Add your website and read the trips AI writes for your destination.",
		},
		faqs: [
			{
				question: "What is AI visibility for travel and hospitality?",
				answer:
					"It is how often AI tools name your hotel, tour or destination when travellers ask where to go and where to stay. CiteRank.com asks those questions every day, or every 7 days on Lite. You see where you are named, what is said and which pages are quoted.",
			},
			{
				question: "Why does AI visibility matter in travel?",
				answer:
					"Travellers ask an AI tool to plan a trip, and the plan names a few places to stay and things to do. A place left out is not considered at that step. Tracking the answers shows what is recommended for your destination.",
			},
			{
				question: "Which questions should a hotel or tour company track?",
				answer:
					"Track the questions travellers ask about your destination, your kind of stay and the season, and the questions about you by name. CiteRank.com suggests them from your website. You choose which to follow and can add your own.",
			},
			sourcesFaq("travel", "review sites, guides and booking sites", "pages"),
			{
				question: "How does CiteRank.com help a travel business improve?",
				answer:
					"It turns each gap into work you can approve. A brief sets out the destination page a missing answer needs. A site audit lists what stops AI tools from reading your pages, and each fix can become a task for the team.",
			},
			{
				question: "Can I track answers for travellers in different countries?",
				answer: `Yes. A question can be followed in several countries, US states or cities, each with its own numbers. ${TOP_PLAN.name} covers more than one country. That shows how the trip plan AI writes differs by where the traveller is.`,
			},
			fanOutFaq("travel", "prices, reviews, weather and things to do"),
			severalFaq("Can hotel groups track several properties?", "property"),
			{
				question: "How is a hotel's AI visibility measured?",
				answer: `Each tracked question is asked every day, or every 7 days on Lite, and every answer is kept. You see how often your hotel is named, where it comes in the list and how it is described. The pages each answer quotes are kept as well.`,
			},
			{
				question: "How is share of voice measured for travel brands?",
				answer: `Share of voice is your share of the brand mentions in the answers you track. It is ranked against each rival, by topic and by AI tool. You can watch it move day by day as your own pages and outside sources change.`,
			},
			{
				question: "Does press coverage help a travel brand in AI answers?",
				answer: `It can, because AI tools quote travel guides, magazines and news sites. Citations show which of those sites come up for your questions. That tells you which writers and publishers are worth reaching first.`,
			},
			agencyFaq("travel"),
			planFaq("a hotel or tour company"),
		],
	},
];

/** The routine a page sets out, for the how-to markup: a long page's last run of steps. */
export function industryRoutine(industry: Industry): { title: string; steps: Point[] } {
	if ("workflow" in industry) return industry.workflow;
	const block = industry.blocks.filter((entry) => entry.kind === "steps").at(-1);
	return { title: block?.title ?? industry.title, steps: block?.cards ?? [] };
}

export function getIndustry(slug: string): Industry | undefined {
	return industries.find((industry) => industry.slug === slug);
}
