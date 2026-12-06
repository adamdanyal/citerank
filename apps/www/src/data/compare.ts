import { PLANS_READ_ON, RIVAL_MORE, type RivalPlan, type WorkFeature } from "@/data/compare-plans";
import { MARKET_READ_IN, MARKET_TOOLS, marketAnswersPerMonth, marketUsdPerThousand } from "@/data/market-costs";
import {
	type AiTool,
	allTools,
	answersPerMonth,
	CUSTOM_PLAN,
	ENTRY_PLAN,
	FIRST_MONTH_OFFER,
	planTools,
	TOOL_COUNT,
	TOP_PLAN,
	TRIAL,
	toolsOnSale,
	usd,
	usdPerThousandAnswers,
} from "@/data/product";
import type { Point } from "@/data/solutions";
import type { FaqItem } from "@/lib/faqs";

/*
 * The comparison pages. Our side is read from data/product.ts. A rival's side
 * is what its own website showed on `checkedAt`: its entry price, its trial,
 * the AI tools it lists and the features it names. None of it was tested. A
 * feature missing from `lists` is one we found no mention of, which the pages
 * print as "Not seen".
 */

export type Capability =
	| "promptVolumes"
	| "sentiment"
	| "shopping"
	| "botAnalytics"
	| "siteAudit"
	| "content"
	| "mcp"
	| "api"
	| "whiteLabel"
	| "dataStudio";

export interface Rival {
	/** The page's address ends in "citerank-vs-" and this. */
	slug: string;
	/** Its entry in lib/competitors, which the older comparison address is built from. */
	directorySlug: string;
	name: string;
	/** The product compared, where it has a name of its own. */
	product?: string;
	url: string;
	domain: string;
	kind: string;
	/** One sentence on what it is. */
	about: string;
	price: { cell: string; sentence: string; byQuote?: true };
	trial: { cell: string; sentence: string };
	tools: { cell: string; sentence: string };
	/** Each feature its site names, with the plan it is on or the name it goes by where that matters. */
	lists: Partial<Record<Capability, string>>;
	/** Whole sentences, each a fact from its own site. */
	strengths: string[];
	checkedAt: string;
}

const CHECKED_AT = "2026-12-04";
const LATER_CHECKED_AT = "2026-12-05";

const TRACKING = "AI visibility tracking";
const SEO_SUITE = "Traditional SEO";

export const rivals: Rival[] = [
	{
		slug: "ahrefs",
		directorySlug: "ahrefs-brand-radar",
		name: "Ahrefs",
		product: "Ahrefs Brand Radar",
		url: "https://ahrefs.com/brand-radar",
		domain: "ahrefs.com",
		kind: SEO_SUITE,
		about: "Brand Radar is the AI visibility product of Ahrefs, an SEO toolset.",
		price: {
			cell: "From $50 a month for custom prompts, on top of an Ahrefs plan",
			sentence: "Ahrefs shows Brand Radar from $50 a month for custom prompts, on top of an Ahrefs plan.",
		},
		trial: {
			cell: "No trial seen; a free AI visibility checker",
			sentence: "We saw no free trial of Brand Radar, though Ahrefs has a free AI visibility checker.",
		},
		tools: {
			cell: "Google AI Overviews, Google AI Mode, ChatGPT, Gemini, Perplexity and Claude",
			sentence: "Brand Radar lists Google AI Overviews, Google AI Mode, ChatGPT, Gemini, Perplexity and Claude.",
		},
		lists: {
			promptVolumes: "as estimated impressions",
			sentiment: "",
			botAnalytics: "in beta",
			siteAudit: "",
			content: "AI Content Helper",
			mcp: "",
			api: "",
			dataStudio: "as “Data Studio”",
		},
		strengths: [
			"Brand Radar sits inside Ahrefs, so AI visibility and SEO data share one account.",
			"It lists Perplexity and Claude, which our Starter and Growth plans do not track.",
			"Ahrefs has a free AI visibility checker to try first.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "semrush",
		directorySlug: "semrush-ai-toolkit",
		name: "Semrush",
		product: "Semrush AI Visibility",
		url: "https://www.semrush.com/ai-seo/brand-performance/",
		domain: "semrush.com",
		kind: SEO_SUITE,
		about: "Semrush is an SEO suite that sells AI visibility tracking under the name AI Visibility.",
		price: {
			cell: "£113 a month for its SEO plan, as shown to us in pounds",
			sentence: "Semrush showed us £113 a month for its SEO plan, which includes AI search tracking.",
		},
		trial: {
			cell: "A free plan with no card; a 7-day free trial on paid plans",
			sentence: "Semrush has a free plan that needs no card, and a 7-day free trial on paid plans.",
		},
		tools: {
			cell: "Google Search, ChatGPT, Perplexity and Gemini, “and more”",
			sentence: "Semrush names Google Search, ChatGPT, Perplexity and Gemini, and says there are more.",
		},
		lists: {
			sentiment: "",
			siteAudit: "",
			content: "content optimization",
			mcp: "",
			api: "",
			whiteLabel: "Pro Report add-on",
		},
		strengths: [
			"It has a free plan with some AI Visibility features, and it needs no card.",
			"AI visibility sits inside a full SEO suite, on one account.",
			"It names Perplexity, which CiteRank.com does not track.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "profound",
		directorySlug: "profound",
		name: "Profound",
		url: "https://www.tryprofound.com/",
		domain: "tryprofound.com",
		kind: TRACKING,
		about: "Profound is an AI visibility platform that now sells by quote only.",
		price: {
			cell: "By quote only",
			sentence:
				"Profound shows no price: its pricing page says its Starter and Growth plans were retired in September 2026.",
			byQuote: true,
		},
		trial: {
			cell: "None seen",
			sentence: "We saw no free plan and no free trial on the Profound site.",
		},
		tools: {
			cell: "Up to ten engines, among them ChatGPT, Perplexity, Google AI Mode, Gemini, DeepSeek, Claude and Google AI Overviews",
			sentence: "Profound lists up to ten engines, among them ChatGPT, Perplexity, Gemini, DeepSeek and Claude.",
		},
		lists: {
			promptVolumes: "",
			sentiment: "",
			shopping: "ChatGPT Shopping",
			botAnalytics: "Agent Analytics",
			content: "",
			mcp: "",
			api: "",
		},
		strengths: [
			"It lists up to ten AI engines, among them Perplexity, Claude and DeepSeek.",
			"Its site names Agent Analytics for AI bot traffic, and tracking for ChatGPT Shopping.",
			"It sells by quote, so the terms are set for each buyer.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "airops",
		directorySlug: "airops",
		name: "AirOps",
		url: "https://www.airops.com/",
		domain: "airops.com",
		kind: "Content generation",
		about: "AirOps is a content platform that also measures how AI answers treat a brand.",
		price: {
			cell: "No price shown; charged by task volume",
			sentence: "AirOps shows no price: it charges by task volume, and its Enterprise plan is by quote.",
			byQuote: true,
		},
		trial: {
			cell: "“Start for free” on its Pro plan",
			sentence: "AirOps has a Start for free button on its Pro plan.",
		},
		tools: {
			cell: "“10+ answer engines”, not named in text",
			sentence: "AirOps says it covers more than ten answer engines and does not name them in text.",
		},
		lists: {
			promptVolumes: "",
			sentiment: "",
			botAnalytics: "named “Agent Analytics”",
			content: "content production",
			mcp: "",
			api: "",
		},
		strengths: [
			"It is built around producing content, and charges by task volume.",
			"It says it covers more than ten answer engines.",
			"Its Pro plan can be started for free.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "searchable",
		directorySlug: "searchable",
		name: "Searchable",
		url: "https://www.searchable.com/",
		domain: "searchable.com",
		kind: TRACKING,
		about: "Searchable is an AI visibility tracker with site audits and a content studio.",
		price: {
			cell: "$125 a month (Pro)",
			sentence: "The Searchable Pro plan is shown at $125 a month, or $100 a month paid yearly.",
		},
		trial: {
			cell: "14-day free trial",
			sentence: "Searchable has a 14-day free trial, and its site does not say if a card is needed.",
		},
		tools: {
			cell: "ChatGPT, Google AI Overviews and Perplexity; eight more as paid add-ons",
			sentence:
				"Searchable includes ChatGPT, Google AI Overviews and Perplexity, and sells eight more AI tools as add-ons.",
		},
		lists: {
			sentiment: "",
			shopping: "shopping data",
			botAnalytics: "named “Agent Analytics”",
			siteAudit: "",
			content: "Content Studio",
			mcp: "",
			api: "Pro plan and up",
			whiteLabel: "Scale plan and up",
			dataStudio: "Looker Studio, Scale plan and up",
		},
		strengths: [
			"Its free trial runs 14 days, twice the length of ours.",
			"Perplexity is in its plans, and Claude, Copilot and Grok are sold as add-ons.",
			"It has a Looker Studio connector on its Scale plan and up.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "peec-ai",
		directorySlug: "peec-ai",
		name: "Peec AI",
		url: "https://peec.ai/",
		domain: "peec.ai",
		kind: TRACKING,
		about: "Peec AI is an AI visibility tracker whose plans each pick their own AI tools.",
		price: {
			cell: "$95 a month (Starter)",
			sentence: "The Peec AI Starter plan is shown at $95 a month, with 15% off when paid yearly.",
		},
		trial: {
			cell: "A free trial, length not stated",
			sentence: "Peec AI has a free trial, and its site does not state how long it runs.",
		},
		tools: {
			cell: "Three chosen from nine, among them ChatGPT, Perplexity, Gemini, Google AI Overviews and Google AI Mode",
			sentence: "Each Peec AI plan picks three AI tools from a list of nine that has ChatGPT, Perplexity and Gemini.",
		},
		lists: {
			promptVolumes: "",
			sentiment: "",
			shopping: "AI Shopping",
			botAnalytics: "crawl analytics",
			siteAudit: "crawlability audit",
			content: "content briefs",
			mcp: "",
			api: "Pro plan and up",
			dataStudio: "Looker Studio, Advanced and Enterprise plans",
		},
		strengths: [
			"Perplexity can be one of the three AI tools a plan picks.",
			"Its Enterprise plan adds Claude, DeepSeek, Grok and Mistral.",
			"It has a Looker Studio connector on its Advanced and Enterprise plans.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "promptwatch",
		directorySlug: "promptwatch",
		name: "Promptwatch",
		url: "https://promptwatch.com/",
		domain: "promptwatch.com",
		kind: TRACKING,
		about: "Promptwatch is an AI visibility tracker that lists a wide set of AI models.",
		price: {
			cell: "$95 a month (Essential)",
			sentence: "The Promptwatch Essential plan is shown at $95 a month.",
		},
		trial: {
			cell: "A free trial, length not stated",
			sentence: "Promptwatch has a free trial, and its site does not state how long it runs.",
		},
		tools: {
			cell: "ChatGPT, Google AI Overviews, Google AI Mode, Microsoft Copilot, Perplexity, Claude, Gemini, Meta AI, DeepSeek, Mistral and others",
			sentence:
				"Promptwatch lists ChatGPT, Google AI Overviews, Google AI Mode, Microsoft Copilot, Perplexity, Claude and more.",
		},
		lists: {
			sentiment: "",
			shopping: "Business plan and up",
			botAnalytics: "crawler logs",
			siteAudit: "named “agent health check”",
			content: "Professional plan and up",
			mcp: "",
			api: "",
			whiteLabel: "Enterprise plan",
			dataStudio: "as “Data Studio”",
		},
		strengths: [
			"It lists Perplexity, Claude and Microsoft Copilot, which our Starter and Growth plans do not track.",
			"Its list of AI models also has DeepSeek and Mistral.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "otterly-ai",
		directorySlug: "otterly-ai",
		name: "OtterlyAI",
		url: "https://otterly.ai/",
		domain: "otterly.ai",
		kind: TRACKING,
		about: "OtterlyAI is an AI visibility tracker with a Lite plan and a trial that needs no card.",
		price: {
			cell: "€29 a month (Lite)",
			sentence: "The OtterlyAI Lite plan is shown at €29 a month on its pricing page, and at $29 on its home page.",
		},
		trial: {
			cell: "7-day free trial, no credit card",
			sentence: "OtterlyAI has a 7-day free trial that needs no credit card.",
		},
		tools: {
			cell: "“4 of 7 AI engines” on Lite; its site lists ChatGPT, Google AI Overviews, Perplexity, Bing AI Mode, Google AI Mode, Gemini, Claude, Grok, Meta AI, Naver and DeepSeek",
			sentence:
				"The OtterlyAI Lite plan covers four AI engines, and its site lists eleven, with Perplexity, Claude and Grok.",
		},
		lists: {
			sentiment: "",
			botAnalytics: "Standard plan and up",
			siteAudit: "GEO audit",
			mcp: "Standard plan and up",
			api: "Standard plan and up",
			whiteLabel: "branded reports",
			dataStudio: "Looker Studio, Standard and Premium plans",
		},
		strengths: [
			"Its 7-day free trial needs no credit card, where ours asks for one.",
			"Its Lite plan is shown at €29 a month.",
			"It has a Looker Studio connector on its Standard and Premium plans.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "athenahq",
		directorySlug: "athenahq",
		name: "AthenaHQ",
		url: "https://www.athenahq.ai/",
		domain: "athenahq.ai",
		kind: TRACKING,
		about: "AthenaHQ is an AI visibility platform, and its site says it is now part of Bloomreach.",
		price: {
			cell: "$295 a month (Starter); its Essential plan is free",
			sentence: "The AthenaHQ Starter plan is shown at $295 a month, and its Essential plan is free.",
		},
		trial: {
			cell: "A free Essential plan with 300 credits",
			sentence: "AthenaHQ has a free Essential plan with 300 credits.",
		},
		tools: {
			cell: "ChatGPT, Perplexity, AI Overviews, Gemini and Copilot on Essential; eleven models on Starter",
			sentence:
				"The free AthenaHQ plan lists ChatGPT, Perplexity, AI Overviews, Gemini and Copilot, and Starter lists eleven models.",
		},
		lists: {
			promptVolumes: "",
			sentiment: "",
			siteAudit: "a free audit",
			content: "content optimization agent",
			api: "paid add-on on Starter",
		},
		strengths: [
			"It has a free Essential plan with 300 credits.",
			"Its Starter plan lists eleven models, among them Perplexity, Claude, Copilot and Grok.",
			"Its Enterprise plan lists Tableau, Power BI and Looker.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "scrunch",
		directorySlug: "scrunch",
		name: "Scrunch",
		url: "https://scrunch.com/",
		domain: "scrunch.com",
		kind: TRACKING,
		about: "Scrunch is an AI visibility platform, and its site says Sitecore acquired it in 2026.",
		price: {
			cell: "$250 a month (Core)",
			sentence: "The Scrunch Core plan is shown at $250 a month.",
		},
		trial: {
			cell: "7-day free trial",
			sentence: "Scrunch has a 7-day free trial, and its site does not say if a card is needed.",
		},
		tools: {
			cell: "ChatGPT, Perplexity, Gemini, Google AI Overviews, Google AI Mode, Microsoft Copilot, Grok and Meta AI on Core",
			sentence:
				"The Scrunch Core plan lists eight AI tools, among them ChatGPT, Perplexity, Gemini, Microsoft Copilot and Grok.",
		},
		lists: {
			promptVolumes: "",
			sentiment: "",
			shopping: "",
			botAnalytics: "AI agent traffic",
			siteAudit: "AI site audit",
			content: "10 generated pages a month on Core",
			mcp: "",
			api: "",
			dataStudio: "as “Data Studio”, Enterprise plan",
		},
		strengths: [
			"Its Core plan lists eight AI tools, among them Perplexity, Microsoft Copilot and Grok.",
			"Claude is an add-on on its Enterprise plan.",
			"Its site says it is part of Sitecore and still runs as its own platform.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "getcito",
		directorySlug: "getcito",
		name: "GetCito",
		url: "https://getcito.com/",
		domain: "getcito.com",
		kind: "Open source",
		about: "GetCito is an open-source AI visibility tool with a paid cloud and a free self-hosted plan.",
		price: {
			cell: "$599 a month (Growth); hosting it yourself is free",
			sentence: "The GetCito Growth plan is shown at $599 a month, and hosting it yourself is free.",
		},
		trial: {
			cell: "A free self-hosted plan",
			sentence: "GetCito has a free plan for those who host it themselves.",
		},
		tools: {
			cell: "ChatGPT, Perplexity, Gemini and Google AI Overviews on Growth; five more on Enterprise",
			sentence:
				"The GetCito Growth plan lists ChatGPT, Perplexity, Gemini and Google AI Overviews, and Enterprise adds five more.",
		},
		lists: {
			promptVolumes: "AI search volume data",
			sentiment: "",
			botAnalytics: "AI crawler monitoring",
			siteAudit: "technical GEO audit",
			content: "content pieces written by people",
		},
		strengths: [
			"It is open source under the MIT licence, with a free plan you host yourself.",
			"Its site offers content pieces written by people.",
			"Perplexity is on its Growth plan.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "cognizo",
		directorySlug: "cognizo",
		name: "Cognizo",
		url: "https://www.cognizo.ai/",
		domain: "cognizo.ai",
		kind: TRACKING,
		about: "Cognizo is an AI visibility platform with content generation and technical site audits.",
		price: {
			cell: "$499 a month (Growth)",
			sentence: "The Cognizo Growth plan is shown at $499 a month.",
		},
		trial: {
			cell: "No trial seen; a free audit report",
			sentence: "We saw no free plan or trial on the Cognizo site, which offers a free audit report.",
		},
		tools: {
			cell: "ChatGPT, Gemini, Google AI Overviews, Google AI Mode and Perplexity on Growth; Claude, Copilot, Meta AI, Grok and DeepSeek on Managed",
			sentence: "The Cognizo Growth plan lists ChatGPT, Gemini, Google AI Overviews, Google AI Mode and Perplexity.",
		},
		lists: {
			promptVolumes: "",
			sentiment: "",
			shopping: "ChatGPT Shopping",
			botAnalytics: "crawler analytics",
			siteAudit: "technical site audits",
			content: "content generation",
			mcp: "",
			api: "",
			whiteLabel: "",
		},
		strengths: [
			"Perplexity is on its Growth plan.",
			"Its Managed plan also lists Claude, Copilot, Meta AI, Grok and DeepSeek.",
			"It offers a free audit report before you buy.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "gauge",
		directorySlug: "gauge",
		name: "Gauge",
		url: "https://www.withgauge.com/",
		domain: "withgauge.com",
		kind: TRACKING,
		about: "Gauge is an AI visibility platform with a content engine.",
		price: {
			cell: "$599 a month (Growth)",
			sentence: "The Gauge Growth plan is shown at $599 a month.",
		},
		trial: {
			cell: "None seen",
			sentence: "We saw no free plan and no free trial on the Gauge site.",
		},
		tools: {
			cell: "ChatGPT, Google AI Mode and Bing Search on Growth; Google AI Overviews, Gemini and Perplexity on Enterprise",
			sentence: "The Gauge Growth plan lists ChatGPT, Google AI Mode and Bing Search, and Enterprise adds three more.",
		},
		lists: {
			sentiment: "Enterprise plan",
			botAnalytics: "AI crawler monitoring",
			content: "content engine",
			mcp: "",
		},
		strengths: [
			"A content engine that writes articles is part of the product.",
			"Claude and Grok can be tracked with your own API key.",
			"Its site names an agency mode.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "llm-pulse",
		directorySlug: "llm-pulse",
		name: "LLM Pulse",
		url: "https://llmpulse.ai/",
		domain: "llmpulse.ai",
		kind: TRACKING,
		about: "LLM Pulse is an AI visibility tracker priced in euros.",
		price: {
			cell: "€49 a month before VAT (Starter)",
			sentence: "The LLM Pulse Starter plan is shown at €49 a month before VAT, or €40.83 a month paid yearly.",
		},
		trial: {
			cell: "14-day free trial, payment method needed",
			sentence: "LLM Pulse has a 14-day free trial that needs a payment method.",
		},
		tools: {
			cell: "ChatGPT, Gemini, Google AI Mode, Google AI Overviews and Perplexity on every plan; more as paid add-ons",
			sentence: "Every LLM Pulse plan lists ChatGPT, Gemini, Google AI Mode, Google AI Overviews and Perplexity.",
		},
		lists: {
			sentiment: "Growth plan and up",
			shopping: "ChatGPT Shopping, Scale plan and up",
			botAnalytics: "AI traffic analytics",
			content: "GEO Writer",
			mcp: "",
			api: "Scale plan and up",
			whiteLabel: "white-label portals",
			dataStudio: "as “Data Studio”, Scale plan and up",
		},
		strengths: [
			"Its free trial runs 14 days, twice the length of ours.",
			"Every plan lists five AI tools, Perplexity among them.",
			"Claude, Copilot and Grok are sold as add-ons.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "brantial",
		directorySlug: "brantial",
		name: "Brantial",
		url: "https://brantial.ai/",
		domain: "brantial.ai",
		kind: TRACKING,
		about: "Brantial is an AI visibility tracker that lists eight AI models, measured daily.",
		price: {
			cell: "$139 a month (Starter)",
			sentence: "The Brantial Starter plan is shown at $139 a month, or $119 a month paid yearly.",
		},
		trial: {
			cell: "7-day free trial",
			sentence: "Brantial has a 7-day free trial, and its site does not say if a card is needed.",
		},
		tools: {
			cell: "Eight models listed: ChatGPT, Gemini, Claude, Perplexity, Grok, Mistral, Meta AI and DeepSeek; Starter picks two of three",
			sentence:
				"Brantial lists eight AI models, among them Claude, Perplexity and Grok, and Starter picks two of three.",
		},
		lists: {
			sentiment: "",
			shopping: "AI Shopping",
			siteAudit: "site health and URL audit",
			content: "AI page optimizer",
			mcp: "",
			api: "Growth plan and up",
			whiteLabel: "Growth plan and up",
			dataStudio: "Looker Studio, Growth plan and up",
		},
		strengths: [
			"Its list of eight models has Claude, Perplexity, Grok, Mistral and DeepSeek.",
			"It has a Looker Studio connector on its Growth plan and up.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "opttab",
		directorySlug: "opttab",
		name: "Opttab",
		url: "https://opttab.com/",
		domain: "opttab.com",
		kind: TRACKING,
		about: "Opttab is an AI visibility tracker priced in euros, with a content studio.",
		price: {
			cell: "€49 a month before VAT (Lite)",
			sentence: "The Opttab Lite plan is shown at €49 a month before VAT, or €33 a month paid yearly.",
		},
		trial: {
			cell: "7-day free trial on Lite and Starter, card needed",
			sentence: "Opttab has a 7-day free trial on its Lite and Starter plans, and it needs a card.",
		},
		tools: {
			cell: "Google AI Mode and Google AI Overviews on Lite; ChatGPT and Gemini from Starter; Perplexity and Bing AI Mode from Growth",
			sentence:
				"The Opttab Lite plan lists Google AI Mode and Google AI Overviews, and Starter adds ChatGPT and Gemini.",
		},
		lists: {
			promptVolumes: "prompt volume checks",
			sentiment: "",
			shopping: "Shopping Insights",
			botAnalytics: "visitor and crawl analytics",
			siteAudit: "agent readiness checklist",
			content: "Content Studio",
			mcp: "",
			api: "from the Starter plan",
		},
		strengths: [
			"Perplexity is on its Growth plan, and Enterprise adds Grok, Claude, Mistral and DeepSeek.",
			"Its Lite plan works out at €33 a month when paid yearly.",
		],
		checkedAt: CHECKED_AT,
	},
	{
		slug: "geogenie",
		directorySlug: "geogenie",
		name: "GeoGenie",
		url: "https://geogenie.ai/",
		domain: "geogenie.ai",
		kind: TRACKING,
		about: "GeoGenie is an AI visibility platform that maps the sources behind AI answers and suggests actions.",
		price: {
			cell: "$100 a month (Mini)",
			sentence: "The GeoGenie Mini plan is shown at $100 a month, with 100 prompts and two AI tools.",
		},
		trial: {
			cell: "5-day free trial",
			sentence: "GeoGenie has a 5-day free trial, and its site does not say if a card is needed.",
		},
		tools: {
			cell: "Two on Mini, three on Lite and Standard, chosen from ChatGPT, Gemini, Google AI Overviews, Microsoft Copilot and Perplexity; Claude as an add-on",
			sentence:
				"Each GeoGenie plan picks its AI tools from ChatGPT, Gemini, Google AI Overviews, Microsoft Copilot and Perplexity, and Claude is an add-on.",
		},
		lists: {
			botAnalytics: "named “BotsGenie”",
			siteAudit: "SiteGenie, Standard plan and up",
			content: "action briefs and article drafts",
			mcp: "",
			api: "Enterprise plan",
			whiteLabel: "for agencies",
			dataStudio: "Looker, Standard plan and up",
		},
		strengths: [
			"Its plans let you pick which AI tools to track, from two on Mini to five on Enterprise.",
			"Its BotsGenie feature shows AI bot visits to a site on every plan.",
			"It offers a free AI visibility report that needs no card.",
		],
		checkedAt: LATER_CHECKED_AT,
	},
	{
		slug: "ranketta",
		directorySlug: "ranketta",
		name: "Ranketta",
		url: "https://ranketta.com/",
		domain: "ranketta.com",
		kind: "E-commerce",
		about: "Ranketta is an AI visibility tool for online shops that tracks which products AI assistants recommend.",
		price: {
			cell: "€79 a month (Starter)",
			sentence: "The Ranketta Starter plan is shown at €79 a month, with three AI tools and 50 prompts for each.",
		},
		trial: {
			cell: "7-day free trial",
			sentence:
				"Ranketta has a 7-day free trial on its Starter, Growth and Scale plans, and its site does not say if a card is needed.",
		},
		tools: {
			cell: "Three on Starter, from a list of twelve that has ChatGPT, Gemini, Perplexity, Google AI Overviews, Google AI Mode, Claude, Microsoft Copilot and Grok",
			sentence:
				"Ranketta lists twelve AI tools, among them ChatGPT, Gemini, Perplexity and Claude, and Starter covers three.",
		},
		lists: {
			sentiment: "",
			shopping: "product merchandising for AI shopping",
			botAnalytics: "named “Agent analytics”",
			siteAudit: "a continuous site crawl",
			content: "content studio",
			mcp: "every plan",
			api: "",
			whiteLabel: "for agencies",
			dataStudio: "Looker Studio",
		},
		strengths: [
			"It tracks AI shopping assistants such as Amazon Alexa, Walmart Sparky and Instacart Clementine.",
			"It connects to Shopify, Google Merchant Center and Amazon to work on product data.",
			"Its plans include unlimited seats.",
		],
		checkedAt: LATER_CHECKED_AT,
	},
	{
		slug: "similarweb",
		directorySlug: "similarweb",
		name: "Similarweb",
		product: "Similarweb AI Search Intelligence",
		url: "https://aisearch.similarweb.com/",
		domain: "similarweb.com",
		kind: "Web analytics",
		about: "Similarweb is a web traffic data company that sells AI visibility tracking as AI Search Intelligence.",
		price: {
			cell: "$129 a month (AEO Intelligence), or $99 a month paid yearly",
			sentence:
				"The Similarweb AEO Intelligence plan is shown at $129 a month, or $99 a month paid yearly, for one user and 150 prompts.",
		},
		trial: {
			cell: "A free trial, length not stated",
			sentence: "Similarweb has a free trial, and its site does not state how long it runs or if a card is needed.",
		},
		tools: {
			cell: "ChatGPT, Google AI Mode, Google AI Overviews, Gemini and Perplexity",
			sentence: "Similarweb names ChatGPT, Google AI Mode, Google AI Overviews, Gemini and Perplexity.",
		},
		lists: {
			sentiment: "",
			siteAudit: "on its plans with SEO data",
			mcp: "",
			api: "",
		},
		strengths: [
			"Its AI plans include AI Traffic, which counts the visits a site gets from AI tools.",
			"Its higher plans add Similarweb's SEO and competitor traffic data on the same account.",
			"Its site names an MCP server and an API.",
		],
		checkedAt: LATER_CHECKED_AT,
	},
	{
		slug: "surfer",
		directorySlug: "surfer-ai-tracker",
		name: "Surfer",
		product: "Surfer AI Tracker",
		url: "https://surfer.ai/",
		domain: "surfer.ai",
		kind: "Content optimization",
		about: "Surfer is a content optimization tool whose AI Tracker follows how AI answers mention a brand.",
		price: {
			cell: "$95 a month (AI Search Analytics)",
			sentence:
				"The Surfer AI Search Analytics plan is shown at $95 a month for 50 prompts asked daily, or $82 a month paid yearly.",
		},
		trial: {
			cell: "“Start for free” buttons; no trial length stated",
			sentence: "Surfer has Start for free buttons, and its site does not state a trial length or if a card is needed.",
		},
		tools: {
			cell: "ChatGPT, Gemini, Perplexity, Google AI Overviews and Google AI Mode",
			sentence: "Surfer lists five AI tools: ChatGPT, Gemini, Perplexity, Google AI Overviews and Google AI Mode.",
		},
		lists: {
			sentiment: "brand sentiment",
			siteAudit: "SEO and content audits",
			content: "Content Editor",
			mcp: "AI Search Analytics, Pro and Peace of Mind plans",
			api: "Peace of Mind plan",
			whiteLabel: "Enterprise plan",
		},
		strengths: [
			"Its AI Tracker sits next to a content editor that scores pages for SEO and AI search.",
			"AI tracking is also included in its Standard, Pro and Peace of Mind content plans.",
			"Its AI Search Analytics plan asks 50 prompts every day.",
		],
		checkedAt: LATER_CHECKED_AT,
	},
	{
		slug: "visby-ai",
		directorySlug: "visby-ai",
		name: "Visby AI",
		url: "https://visby.ai/",
		domain: "visby.ai",
		kind: TRACKING,
		about: "Visby AI is an AI visibility tracker that turns gaps in AI answers into new tasks each week.",
		price: {
			cell: "$79 a month (Starter)",
			sentence: "The Visby AI Starter plan is shown at $79 a month, with 15 prompts and three AI tools.",
		},
		trial: {
			cell: "A free trial on Starter, length not stated",
			sentence:
				"Visby AI has a free trial of its Starter plan, and its site does not state how long it runs or if a card is needed.",
		},
		tools: {
			cell: "Three chosen from ChatGPT, Claude, Gemini and Google AI Overviews",
			sentence: "Each Visby AI plan picks three AI tools from ChatGPT, Claude, Gemini and Google AI Overviews.",
		},
		lists: {
			sentiment: "",
			shopping: "Shopify and Google Merchant Center",
			siteAudit: "expert audit, Enterprise plan",
			content: "5 articles a month on Starter",
			mcp: "every plan",
		},
		strengths: [
			"Claude is one of the four AI tools its plans can pick from.",
			"It tracks what Reddit, G2 and Trustpilot say about a brand.",
			"Every plan includes an MCP server.",
		],
		checkedAt: LATER_CHECKED_AT,
	},
];

const PAGE_PREFIX = "citerank-vs-";

export function comparePath(rival: Rival): string {
	return `/compare/${PAGE_PREFIX}${rival.slug}`;
}

/** Each comparison's older address, under the tool directory, with the page that replaces it. */
export function olderComparePaths(): Record<string, string> {
	return Object.fromEntries(
		rivals.map((rival) => [`/ai-visibility-tools/${PAGE_PREFIX}${rival.directorySlug}`, comparePath(rival)]),
	);
}

const LONG_DATE = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** The day a rival's site was read, as "4 December 2026". */
export function checkedOn(rival: Rival): string {
	return LONG_DATE.format(new Date(`${rival.checkedAt}T00:00:00Z`));
}

/** The day the plan, team and work rows were read. */
export const PLANS_CHECKED_ON = LONG_DATE.format(new Date(`${PLANS_READ_ON}T00:00:00Z`));

/* British lists, with no comma before "and", to match the sentences written by hand here. */
const LIST = new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" });
const EITHER = new Intl.ListFormat("en-GB", { style: "long", type: "disjunction" });
const named = (tools: AiTool[]) => LIST.format(tools.map((tool) => tool.label));

const AUDIT_CHECKS = 49;
const APP_LANGUAGES = 13;
const STARTER_TOOLS = named(planTools(ENTRY_PLAN));
const GROWTH_ONLY_TOOLS = named(planTools(TOP_PLAN).filter((tool) => tool.tier === "growth"));
const GROWTH_TOOL_COUNT = planTools(TOP_PLAN).length;
const ADD_ON_TOOLS = named(toolsOnSale().filter((tool) => tool.tier === "extra"));
const ENTRY_PRICE = `${usd(ENTRY_PLAN.monthlyUsd)} a month`;

export interface CompareRow {
	label: string;
	ours: string;
	theirs: string;
}

export interface CompareGroup {
	label: string;
	rows: CompareRow[];
}

const CAPABILITIES: Record<Capability, { label: string; ours: string; phrase: string }> = {
	promptVolumes: { label: "Question volume estimates", ours: "Yes", phrase: "question volumes" },
	sentiment: { label: "Sentiment", ours: "Yes", phrase: "sentiment" },
	shopping: { label: "Shopping tracking", ours: `Yes, on ${TOP_PLAN.name}`, phrase: "shopping tracking" },
	botAnalytics: { label: "AI bot analytics", ours: `Yes, on ${TOP_PLAN.name}`, phrase: "AI bot analytics" },
	siteAudit: { label: "Site audit", ours: `Yes, ${AUDIT_CHECKS} checks a page`, phrase: "a site audit" },
	content: { label: "Content writing", ours: "Yes, an editor with an agent that drafts", phrase: "content writing" },
	mcp: { label: "MCP server", ours: "Yes, on every plan", phrase: "an MCP server" },
	api: { label: "API", ours: "Yes, on every plan", phrase: "an API" },
	whiteLabel: { label: "White-label reports", ours: `Yes, on ${TOP_PLAN.name}`, phrase: "white-label reports" },
	dataStudio: { label: "Looker Studio or Data Studio connector", ours: "No", phrase: "a Looker Studio connector" },
};

const NOT_SEEN = "Not seen";
const NOT_STATED = "Not stated";
const count = (value: number) => value.toLocaleString("en-US");

function capabilityRow(rival: Rival, key: Capability): CompareRow {
	const note = rival.lists[key];
	const theirs = note === undefined ? NOT_SEEN : note ? `Listed: ${note}` : "Listed";
	return { label: CAPABILITIES[key].label, ours: CAPABILITIES[key].ours, theirs };
}

const WORK_FEATURES: Record<WorkFeature, { label: string; ours: string }> = {
	actions: { label: "Actions from what changed", ours: "Yes, a ranked list each day" },
	suggestions: { label: "Question suggestions", ours: "Yes" },
	publishing: { label: "Publishing to your CMS", ours: "Yes, to WordPress, Webflow, Framer and Wix" },
	agents: { label: "Chat and AI agents", ours: "Yes, on every plan" },
	integrations: {
		label: "Integrations",
		ours: "Google Analytics, Search Console, Slack, HubSpot and four CMSs",
	},
};

function workRow(rival: Rival, key: WorkFeature): CompareRow {
	const name = RIVAL_MORE[rival.slug]?.names[key];
	return { ...WORK_FEATURES[key], theirs: name ? `Listed: ${name}` : NOT_SEEN };
}

/** The plan a rival is compared on: the cost table's where it has one, so the two never disagree. */
function rivalPlan(rival: Rival): RivalPlan | undefined {
	const market = MARKET_TOOLS.find((entry) => entry.tool === rival.name)?.plan;
	if (!market) return RIVAL_MORE[rival.slug]?.plan;
	return {
		name: market.name,
		monthly: market.monthlyUsd,
		currency: "$",
		prompts: market.prompts ? count(market.prompts) : "Sold by answers, with no count of questions",
		answers: marketAnswersPerMonth(market),
	};
}

function planRows(rival: Rival): { middle: CompareRow; tracking: CompareRow[] } {
	const plan = rivalPlan(rival);
	const none = RIVAL_MORE[rival.slug]?.noPlan ?? (rival.price.byQuote ? "By quote only" : NOT_STATED);
	const terms = plan?.terms ? `, ${plan.terms}` : "";
	return {
		middle: {
			label: "Middle plan",
			ours: `${usd(TOP_PLAN.monthlyUsd)} a month (${TOP_PLAN.name})`,
			theirs: plan ? `${plan.currency}${count(plan.monthly)} a month (${plan.name})${terms}` : none,
		},
		tracking: [
			{
				label: "Questions on the middle plan",
				ours: count(TOP_PLAN.prompts),
				theirs: plan ? (plan.prompts ?? NOT_STATED) : none,
			},
			{
				label: "AI answers a month on the middle plan",
				ours: count(answersPerMonth(TOP_PLAN)),
				theirs: plan?.answers ? `${count(plan.answers)}${plan.unit ? ` ${plan.unit}` : ""}` : plan ? NOT_STATED : none,
			},
			{
				label: "Cost of 1,000 AI answers",
				ours: `$${usdPerThousandAnswers(TOP_PLAN).toFixed(2)}`,
				theirs: plan?.answers
					? `${plan.currency}${((plan.monthly / plan.answers) * 1000).toFixed(2)}${terms}`
					: plan
						? "Cannot be worked out from its page"
						: none,
			},
		],
	};
}

/* The rows run as a buyer weighs a tool: what it tracks, what it finds, the work it does, what it plugs into, and the price. */
function compareGroups(rival: Rival): CompareGroup[] {
	const rows = (...keys: Capability[]) => keys.map((key) => capabilityRow(rival, key));
	const more = RIVAL_MORE[rival.slug];
	const plan = planRows(rival);
	return [
		{
			label: "Tracking",
			rows: [
				{
					label: "AI tools tracked",
					ours: `${STARTER_TOOLS} on ${ENTRY_PLAN.name}; ${GROWTH_ONLY_TOOLS} added on ${TOP_PLAN.name}; ${ADD_ON_TOOLS} as add-ons on ${TOP_PLAN.name}`,
					theirs: rival.tools.cell,
				},
				...plan.tracking,
				workRow(rival, "actions"),
				...rows("sentiment", "shopping", "botAnalytics"),
			],
		},
		{ label: "Discovery", rows: [workRow(rival, "suggestions"), ...rows("promptVolumes")] },
		{
			label: "Work",
			rows: [
				...rows("siteAudit", "content"),
				{
					label: "Content included a month",
					ours: `${ENTRY_PLAN.contentBriefsPerMonth} to ${TOP_PLAN.contentBriefsPerMonth} content briefs`,
					theirs: more?.pages ?? NOT_STATED,
				},
				workRow(rival, "publishing"),
				workRow(rival, "agents"),
			],
		},
		{
			label: "Platform",
			rows: [
				{ label: "Languages of the app", ours: String(APP_LANGUAGES), theirs: NOT_STATED },
				workRow(rival, "integrations"),
				...rows("mcp", "api", "whiteLabel", "dataStudio"),
				{ label: "Team members", ours: "Unlimited on every plan", theirs: more?.seats ?? NOT_STATED },
			],
		},
		{
			label: "Price",
			rows: [
				{ label: "Entry plan", ours: `${ENTRY_PRICE} (${ENTRY_PLAN.name})`, theirs: rival.price.cell },
				plan.middle,
				{
					label: "Free plan or trial",
					ours: `${TRIAL.days}-day free trial, card required`,
					theirs: rival.trial.cell,
				},
			],
		},
	];
}

const BUILT_IN: Capability[] = ["siteAudit", "content", "mcp", "api"];

function builtIn(rival: Rival): string {
	const listed = BUILT_IN.filter((key) => rival.lists[key] !== undefined).map((key) => CAPABILITIES[key].phrase);
	const missing = BUILT_IN.filter((key) => rival.lists[key] === undefined).map((key) => CAPABILITIES[key].phrase);
	const seen = listed.length > 0 ? `The ${rival.name} site lists ${LIST.format(listed)}.` : "";
	const unseen = missing.length > 0 ? `We saw no mention of ${EITHER.format(missing)} there.` : "";
	return [seen, unseen].filter(Boolean).join(" ");
}

function differences(rival: Rival): Point[] {
	return [
		{ title: "Entry price", text: `CiteRank.com starts at ${ENTRY_PRICE}. ${rival.price.sentence}` },
		{
			title: "AI tools",
			text: `${ENTRY_PLAN.name} follows ${STARTER_TOOLS}, and ${TOP_PLAN.name} follows ${GROWTH_TOOL_COUNT} AI tools. ${rival.tools.sentence}`,
		},
		{
			title: "Trial",
			text: `CiteRank.com has a ${TRIAL.days}-day free trial that needs a card. ${rival.trial.sentence}`,
		},
		{
			title: "What is built in",
			text: `Every CiteRank.com plan has a site audit, a content editor, Chat and AI agents. ${builtIn(rival)}`,
		},
	];
}

/*
 * Every FAQ answer on the site is three sentences of 205 to 232 characters
 * (lib/faqs.ts). A rival's facts differ in length, so each answer is written
 * with several last sentences, and the one that lands nearest the middle of
 * that range is kept.
 */
const ANSWER_MIDDLE = (205 + 232) / 2;

function fit(candidates: string[]): string {
	return candidates.reduce((best, candidate) =>
		Math.abs(candidate.length - ANSWER_MIDDLE) < Math.abs(best.length - ANSWER_MIDDLE) ? candidate : best,
	);
}

function closedWith(opening: string, endings: string[]): string {
	return fit(endings.map((ending) => `${opening} ${ending}`));
}

function compareFaqs(rival: Rival): FaqItem[] {
	const { name } = rival;
	const date = checkedOn(rival);
	const offer = `${FIRST_MONTH_OFFER.percentOff}% off`;
	return [
		{
			question: `What is the main difference between CiteRank.com and ${name}?`,
			answer: closedWith(
				`${rival.about} CiteRank.com asks your questions once a day and adds a site audit, a content editor and AI agents on every plan.`,
				[
					"The table shows both.",
					"The table sets them side by side.",
					"The table on this page sets them side by side.",
					"The table on this page sets the two side by side, row by row.",
					"The table on this page sets the two side by side, one row for each feature.",
				],
			),
		},
		{
			question: `How do the prices of CiteRank.com and ${name} compare?`,
			answer: closedWith(
				`CiteRank.com starts at ${ENTRY_PRICE} for ${ENTRY_PLAN.name}, and ${TOP_PLAN.name} is ${usd(TOP_PLAN.monthlyUsd)}. ${rival.price.sentence}`,
				rival.price.byQuote
					? [
							`That was so on ${date}.`,
							`That was the case on ${date}.`,
							`That was the case when we read its site on ${date}.`,
							`That was the case when we read its pricing page on ${date}.`,
						]
					: [
							`Both were read on ${date}.`,
							`Both are list prices, read on ${date}.`,
							`Both are monthly list prices, read on ${date}.`,
							`Both are monthly list prices before any discount, read on ${date}.`,
							`Both are monthly list prices before any discount or add-on, read on ${date}.`,
							`Both are monthly list prices before any yearly discount or add-on, as read on ${date}.`,
							`Both are monthly list prices before any yearly discount or paid add-on, as we read them on ${date}.`,
							`Both are monthly list prices before any yearly discount or paid add-on, exactly as we read them on ${date}.`,
						],
			),
		},
		{
			question: `Which AI tools do CiteRank.com and ${name} track?`,
			answer: closedWith(
				`CiteRank.com follows ${STARTER_TOOLS} on ${ENTRY_PLAN.name}, and ${GROWTH_TOOL_COUNT} AI tools on ${TOP_PLAN.name}. ${rival.tools.sentence}`,
				[
					"Lists change often.",
					"Both lists change often.",
					"Check each site before you buy.",
					"Both lists change, so check each site.",
					"Both lists change often, so check each site before you buy.",
					"Both lists come from each product's own site and change often, so check them.",
				],
			),
		},
		{
			question: `Do CiteRank.com and ${name} have a free trial?`,
			answer: closedWith(
				`CiteRank.com has a ${TRIAL.days}-day free trial, and a card is needed to start it. ${rival.trial.sentence}`,
				[
					`Or buy now and take ${offer} your first month.`,
					`You can also skip our trial and take ${offer} your first month.`,
					`You can also skip our trial, buy now and take ${offer} your first month.`,
					`You can also skip our trial and buy now, which takes ${offer} your first month.`,
					`You can also skip our trial and buy now, which takes ${offer} the price of your first month.`,
					`You can also skip our trial and buy now, which takes ${offer} the price of your first month with us.`,
				],
			),
		},
		{
			question: `When does ${name} fit better than CiteRank.com?`,
			answer: fit(
				[
					"It depends on what you need.",
					`${name} can be the better fit for some teams.`,
					`${name} can fit better where it has something we do not.`,
					`${name} can be the better fit when one of these two things matters most to you.`,
					`${name} can be the better fit when one of the things it does matters more to you than what our plans include.`,
				].map((opening) => `${opening} ${rival.strengths[0]} ${rival.strengths[1]}`),
			),
		},
		{
			question: "Is CiteRank.com only for small teams?",
			answer: `No. Every CiteRank.com plan has unlimited team members, so a large team pays no more than a small one. ${TOP_PLAN.name} covers ${TOP_PLAN.brands} brands and ${TOP_PLAN.prompts} questions. A ${CUSTOM_PLAN.name} plan is sold by contract, from ${CUSTOM_PLAN.prompts.toLocaleString("en-US")} questions and ${usd(CUSTOM_PLAN.fromMonthlyUsd)} a month.`,
		},
		{
			question: `Can I use CiteRank.com and ${name} at the same time?`,
			answer: fit([
				`Yes. CiteRank.com reads AI answers and your own website, so it needs nothing from ${name}. You can run both on the same brand and compare what each one reports. Our ${TRIAL.days}-day trial covers a first week of daily answers.`,
				`Yes. CiteRank.com reads AI answers and your own website, so it needs nothing from ${name}. You can run both on the same brand and compare the reports. Our ${TRIAL.days}-day trial covers a first week of answers.`,
			]),
		},
		{
			question: "Do I need a developer to set up CiteRank.com?",
			answer:
				"No. You sign up, add your website and pick the questions to track, all in your browser. The first answers arrive the same day. A developer is only needed if you choose to use the API or add the tracking snippet.",
		},
		{
			question: `What should I check before choosing between CiteRank.com and ${name}?`,
			answer:
				"Check which AI tools are in the plan you would buy, and how often each question is asked. Then look at what the product helps you fix, not only what it measures. Last, add up the whole price with seats, brands and add-ons.",
		},
		{
			question: `How current are the facts about ${name} on this page?`,
			answer: fit([
				`We read the ${name} website on ${date} and noted its prices, trial and AI tools as shown. Where we found no mention of a feature, the table says not seen. We did not test ${name}, so check its site before you decide.`,
				`We read the ${name} website on ${date} and noted its prices, trial and AI tools. Where we found no mention of a feature, the table says not seen. We did not test ${name}, so check its site first.`,
			]),
		},
	];
}

export interface PageLink {
	href: string;
	title: string;
}

/** Another comparison, as a card names it: the matchup and what kind of product the rival is. */
export interface MatchupLink extends PageLink {
	kind: string;
}

export interface ComparePageData {
	rival: Rival;
	path: string;
	checked: string;
	/** The day the plan, team and work rows were read. */
	plansChecked: string;
	lede: string;
	shortAnswer: string;
	differences: Point[];
	groups: CompareGroup[];
	faqs: FaqItem[];
	others: MatchupLink[];
}

function pageTitle(rival: Rival): string {
	return `CiteRank.com vs ${rival.name}`;
}

/** Everything a rival's page shows, or nothing when the address names no rival. */
export function comparePage(pageSlug: string): ComparePageData | undefined {
	const rival = rivals.find((entry) => `${PAGE_PREFIX}${entry.slug}` === pageSlug);
	if (!rival) return undefined;
	return {
		rival,
		path: comparePath(rival),
		checked: checkedOn(rival),
		plansChecked: PLANS_CHECKED_ON,
		lede: `${rival.about} Here is how it sits beside CiteRank.com on price, trial, AI tools and features.`,
		shortAnswer: `CiteRank.com asks your questions on each AI tool once a day, keeps every answer, and adds a site audit, a content editor and AI agents on every plan. ${rival.price.sentence} ${rival.trial.sentence}`,
		differences: differences(rival),
		groups: compareGroups(rival),
		faqs: compareFaqs(rival),
		others: rivals
			.filter((entry) => entry.slug !== rival.slug)
			.map((entry) => ({ href: comparePath(entry), title: pageTitle(entry), kind: entry.kind })),
	};
}

/** A page on an index: what kind of thing it is, its name, one sentence, and a last line. */
export interface IndexCard {
	href: string;
	tag: string;
	title: string;
	body: string;
	note?: string;
}

/** A rival on the comparison index. `name` gives its card a letter mark and the search box something to match. */
export interface RivalCard extends IndexCard {
	name: string;
}

export function rivalCards(): RivalCard[] {
	return rivals.map((rival) => ({
		href: comparePath(rival),
		name: rival.name,
		tag: rival.kind,
		title: pageTitle(rival),
		body: rival.about,
		note: rival.price.cell,
	}));
}

const COST_PER_THOUSAND = `$${usdPerThousandAnswers(TOP_PLAN).toFixed(2)}`;

/** Our own figures, shown as tiles under the answer in short. */
export const OUR_FIGURES: { value: string; label: string }[] = [
	{ value: String(TOOL_COUNT), label: "AI tools you can track" },
	{ value: "API + MCP", label: "on every plan" },
	{ value: String(AUDIT_CHECKS), label: "checks in the site audit" },
	{ value: COST_PER_THOUSAND, label: `for 1,000 AI answers on ${TOP_PLAN.name}` },
];

export const WHY_US: Point[] = [
	{
		title: "Every answer kept",
		text: "Each question is asked once a day on every AI tool in your plan, and the full answer is stored.",
	},
	{
		title: `A site audit with ${AUDIT_CHECKS} checks`,
		text: "Any page is scored for AI search, and each failed check comes with its fix.",
	},
	{
		title: "Work, not only numbers",
		text: "A ranked list of actions each day, and AI agents that write and update pages for your site, for you to approve.",
	},
	{
		title: "No seat limits",
		text: "Every plan has unlimited team members, an API and an MCP server.",
	},
];

/** The same promise on the index, three cards wide. Each opens on a sign that stands for it. */
export const WHY_SWITCH: (Point & { sign: string })[] = [
	{
		sign: "◎",
		title: "Every answer kept",
		text: "Each question is asked once a day, and the full answer is stored.",
	},
	{
		sign: "∞",
		title: "Unlimited team members",
		text: "Add your whole team on any plan, with no price for a seat.",
	},
	{
		sign: "$",
		title: `From ${ENTRY_PRICE}`,
		text: `Start with a ${TRIAL.days}-day free trial, card required, and move up when you need more.`,
	},
];

/** What every plan has, each as a few words and the sentence behind them. */
export const EVERY_PLAN: Point[] = [
	{
		title: "Answers checked every day",
		text: `Each question is asked once a day on every AI tool in your plan, with ${ENTRY_PLAN.onDemandRunsPerDay} extra runs a day when you ask.`,
	},
	{
		title: `A site audit with ${AUDIT_CHECKS} checks`,
		text: `From ${ENTRY_PLAN.siteAuditsPerMonth} site audits a month, each with a fix for every failed check.`,
	},
	{
		title: "Content, from brief to draft",
		text: `From ${ENTRY_PLAN.contentBriefsPerMonth} content briefs a month, and an editor with an agent that drafts.`,
	},
	{
		title: "Chat, AI agents and ranked actions",
		text: "Ask about your own data, and work through a short list of what to do next.",
	},
	{
		title: "Your whole team, and your own tools",
		text: "Unlimited team members, an API and an MCP server.",
	},
];

export const EVERY_PLAN_LEDE = `${ENTRY_PLAN.name} is ${ENTRY_PRICE} for ${ENTRY_PLAN.brands} brand and ${ENTRY_PLAN.prompts} questions. ${TOP_PLAN.name} is ${usd(TOP_PLAN.monthlyUsd)} for ${TOP_PLAN.brands} brands, ${TOP_PLAN.prompts} questions and ${GROWTH_TOOL_COUNT} AI tools.`;

/** The AI tools the site lists and cannot track yet, as one phrase. */
export const SOON_TOOLS = named(allTools().filter((tool) => tool.soon));

export const CRITERIA: Point[] = [
	{
		title: "The AI tools it tracks",
		text: "Check which AI tools are in the plan you would buy, and which cost extra.",
	},
	{
		title: "How often it asks",
		text: "Daily answers show a change the week it happens. Ask how often each question is run.",
	},
	{
		title: "What you can read",
		text: "A score is not enough. Look for the full answer and the pages it cited.",
	},
	{
		title: "What it helps you fix",
		text: "A site audit, a list of work and a way to draft pages turn numbers into changes.",
	},
	{
		title: "What it connects to",
		text: "Your CMS, Google Search Console, Slack and the AI assistants your team already uses.",
	},
	{
		title: "The whole price",
		text: "Add up seats, brands, extra AI tools and the trial terms, not only the entry price.",
	},
];

/*
 * What 1,000 AI answers cost on each tool's middle plan, ours first. The other
 * tools' figures are data/market-costs.ts, read on their own pricing pages.
 */
export interface CostRow {
	tool: string;
	/** Left out for a tool that shows no price. */
	cost?: number;
	ours?: true;
}

const OUR_COST_ROW: CostRow = { tool: "CiteRank.com", cost: usdPerThousandAnswers(TOP_PLAN), ours: true };

export const COST_ROWS: CostRow[] = [
	OUR_COST_ROW,
	...MARKET_TOOLS.map(({ tool, plan }): CostRow => (plan ? { tool, cost: marketUsdPerThousand(plan) } : { tool })).sort(
		(a, b) => (a.cost ?? Number.POSITIVE_INFINITY) - (b.cost ?? Number.POSITIVE_INFINITY),
	),
];

export const COST_READ_IN = MARKET_READ_IN;

/** The same tools as columns, ours last, and each line of the sum as a row. */
export interface CostMatrix {
	tools: { name: string; ours?: true }[];
	rows: { label: string; cells: string[] }[];
}

const NOT_SHOWN = "Not shown";
const dollars = (value: number) => `$${value.toFixed(2)}`;

const marketRival = (tool: string) => rivals.find((rival) => rival.name === tool);

function matrixRow(label: string, ours: string, cell: (rival: Rival) => string): CostMatrix["rows"][number] {
	return {
		label,
		cells: [
			...MARKET_TOOLS.map(({ tool }) => {
				const rival = marketRival(tool);
				return rival ? cell(rival) : NOT_SHOWN;
			}),
			ours,
		],
	};
}

const featureRow = (key: WorkFeature) =>
	matrixRow(WORK_FEATURES[key].label, "Yes", (rival) => (RIVAL_MORE[rival.slug]?.names[key] ? "Listed" : NOT_SEEN));

const capabilityCells = (key: Capability) =>
	matrixRow(CAPABILITIES[key].label, "Yes", (rival) => (rival.lists[key] === undefined ? NOT_SEEN : "Listed"));

export const COST_MATRIX: CostMatrix = {
	tools: [...MARKET_TOOLS.map(({ tool }) => ({ name: tool })), { name: "CiteRank.com", ours: true as const }],
	rows: [
		{
			label: "Plan compared",
			cells: [...MARKET_TOOLS.map(({ plan }) => plan?.name ?? "By quote only"), TOP_PLAN.name],
		},
		{
			label: "Price a month",
			cells: [...MARKET_TOOLS.map(({ plan }) => (plan ? usd(plan.monthlyUsd) : NOT_SHOWN)), usd(TOP_PLAN.monthlyUsd)],
		},
		{
			label: "Questions tracked",
			cells: [
				...MARKET_TOOLS.map(({ plan }) => (plan?.prompts ? count(plan.prompts) : plan ? "Sold by answers" : NOT_SHOWN)),
				count(TOP_PLAN.prompts),
			],
		},
		{
			label: "AI tools on the plan",
			cells: [
				...MARKET_TOOLS.map(({ plan }) => (plan ? String(plan.platforms) : NOT_SHOWN)),
				String(GROWTH_TOOL_COUNT),
			],
		},
		{
			label: "AI answers a month",
			cells: [
				...MARKET_TOOLS.map(({ plan }) => (plan ? count(marketAnswersPerMonth(plan)) : NOT_SHOWN)),
				count(answersPerMonth(TOP_PLAN)),
			],
		},
		{
			label: "For 1,000 AI answers",
			cells: [
				...MARKET_TOOLS.map(({ plan }) => (plan ? dollars(marketUsdPerThousand(plan)) : NOT_SHOWN)),
				COST_PER_THOUSAND,
			],
		},
		matrixRow("Entry plan", `${ENTRY_PRICE} (${ENTRY_PLAN.name})`, (rival) => rival.price.cell),
		matrixRow("Free plan or trial", `${TRIAL.days}-day free trial`, (rival) => rival.trial.cell),
		matrixRow("Team members", "Unlimited", (rival) => RIVAL_MORE[rival.slug]?.seats ?? NOT_STATED),
		featureRow("actions"),
		featureRow("suggestions"),
		capabilityCells("siteAudit"),
		capabilityCells("content"),
		featureRow("publishing"),
		featureRow("agents"),
		capabilityCells("botAnalytics"),
		capabilityCells("mcp"),
		capabilityCells("api"),
	],
};

/** Our own pages that set several tools side by side. */
export const TOOL_LISTS: PageLink[] = [
	{ href: "/blog/best-ai-visibility-tools", title: "The 14 best AI visibility tools" },
	{ href: "/blog/best-aeo-tools", title: "The 12 best AEO tools and trackers" },
	{ href: "/blog/best-geo-tools", title: "The 9 best GEO platforms" },
	{ href: "/blog/free-ai-visibility-tools", title: "Free AI visibility tools" },
	{ href: "/blog/best-ai-content-writers", title: "The best AI content writers for AEO" },
	{ href: "/ai-visibility-tools", title: "Directory of AI visibility tools" },
];

const LATEST_CHECK = LONG_DATE.format(
	new Date(
		`${
			rivals
				.map((rival) => rival.checkedAt)
				.sort()
				.at(-1) ?? CHECKED_AT
		}T00:00:00Z`,
	),
);

export const COMPARE_INDEX_FAQS: FaqItem[] = [
	{
		question: "How do I choose an AI visibility tool?",
		answer:
			"Start with the AI tools your buyers use and check they are in the plan you would buy. Then look at what the product helps you change, not only what it measures. Last, add up the whole price with seats and add-ons.",
	},
	{
		question: "What is the difference between AI visibility and AEO?",
		answer:
			"AI visibility is the measure: how often AI answers name and cite your brand. Answer engine optimization is the work that moves it, on your pages and on the sources AI reads. A useful tool covers both sides.",
	},
	{
		question: "What should an AI visibility tool do?",
		answer:
			"It should ask your buyers' questions often, keep the full answers and show which pages were cited. It should also help you act, with an audit and a ranked list of work. Numbers alone leave the hard part to you.",
	},
	{
		question: "Is one AI visibility tool right for every team?",
		answer:
			"No single tool suits every team. A company that lives in an SEO suite may want tracking inside it, and a small team may want one product that also drafts pages. These pages set out the facts so you can judge.",
	},
	{
		question: "Which AI tools does CiteRank.com track?",
		answer: `${ENTRY_PLAN.name} tracks ${STARTER_TOOLS}, and ${TOP_PLAN.name} adds ${GROWTH_ONLY_TOOLS}. ${ADD_ON_TOOLS} are sold as add-ons on ${TOP_PLAN.name}. Each question is asked once a day on each of them.`,
	},
	{
		question: "What does CiteRank.com cost?",
		answer: `${ENTRY_PLAN.name} is ${ENTRY_PRICE} for ${ENTRY_PLAN.brands} brand and ${ENTRY_PLAN.prompts} questions, and ${TOP_PLAN.name} is ${usd(TOP_PLAN.monthlyUsd)} a month. Every plan starts with a ${TRIAL.days}-day free trial, and a card is needed to start it. You can also buy now and take ${FIRST_MONTH_OFFER.percentOff}% off your first month instead.`,
	},
	{
		question: "Can I try CiteRank.com before I decide?",
		answer: `Yes. Every plan starts with a ${TRIAL.days}-day free trial, and a card is needed to start it. Add your website, pick your questions and read the first answers the same day. You can cancel at any time before the trial ends.`,
	},
	{
		question: "How current are these comparisons?",
		answer: `Each page shows the day we read the other product's own website, most recently ${LATEST_CHECK}. We noted its entry price, its trial and the AI tools it lists. We did not test the other products, so check each site before you buy.`,
	},
];
