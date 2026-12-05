import { toolsOnSale } from "@/data/product";

export type FeatureKey =
	| "multiLlmTracking"
	| "chatgpt"
	| "googleAiOverviews"
	| "googleAiMode"
	| "gemini"
	| "perplexity"
	| "copilot"
	| "claude"
	| "grok"
	| "deepseek"
	| "metaAi"
	| "anyModel"
	| "uiCapture"
	| "byoKeys"
	| "visibilityScore"
	| "citationAnalytics"
	| "competitorBenchmarking"
	| "brandMentionTracking"
	| "promptVolumeEstimates"
	| "sentimentAnalysis"
	| "queryFanOut"
	| "crawlerAnalytics"
	| "geographicTracking"
	| "socialMediaTracking"
	| "shoppingTracking"
	| "multiLanguage"
	| "actionRecommendations"
	| "contentGapAnalysis"
	| "siteAudits"
	| "keywordResearch"
	| "emailAlerts"
	| "dataExportApi"
	| "typescriptSdk"
	| "pythonSdk"
	| "mcpServer"
	| "biConnectors"
	| "whiteLabelAgency"
	| "openSource"
	| "contentGeneration";

export type CompetitorCategory =
	| "tracking"
	| "content"
	| "api-developer"
	| "ecommerce"
	| "seo-traditional"
	| "open-source"
	| "other";

interface FeatureDefinition {
	label: string;
	description: string;
	searchTerm?: string;
	/** Mid-sentence phrasing, for labels whose proper nouns must keep their case. */
	phrase?: string;
}

export interface FeatureCategory {
	label: string;
	features: Record<string, FeatureDefinition>;
}

export interface Competitor {
	slug: string;
	name: string;
	domain: string;
	url: string;
	tagline: string;
	description: string;
	category: CompetitorCategory;
	ahrefsDR: number;
	ahrefsTraffic?: number;
	status: "active" | "beta" | "acquired" | "shutting-down" | "defunct" | "pivoted";
	/** What happened to a tool that shut down, pivoted, or was acquired. Shown in the AEO Graveyard. */
	fate?: { date: string; summary: string; source?: string };
	/** Set when the screenshot is mostly dark, so the graveyard inverts it to read as engraved. */
	darkScreenshot?: true;
	/** Set when no usable capture of the tool's site exists, so pages skip the screenshot. */
	noScreenshot?: true;
	/** SPDX identifier of the open-source license, for tools whose code is public. */
	license?: string;
	/**
	 * The one-line reason to pick Elmo over this tool, shown up top on the
	 * comparison page. Hand-written for tools where the generated one would miss
	 * the real difference; keep it fair and checkable.
	 */
	soundbite?: string;
	features: Partial<Record<FeatureKey, boolean>>;
	pricing?: {
		hasFree: boolean;
		startingPrice?: string;
		hasEnterprise: boolean;
	};
	highlights?: string[];
	notes?: string;
	/**
	 * Why people tell us they leave this tool, and what Elmo does about it.
	 * Hand-written and set only for the handful of tools with real "alternatives"
	 * search demand — everything else falls back to the generated copy. Frame
	 * `reasons` as reported user sentiment, not as claims of fact about a rival.
	 */
	switching?: {
		reasons: { headline: string; detail: string; citeRank: string }[];
	};
}

export const FEATURE_CATEGORIES: Record<string, FeatureCategory> = {
	core: {
		label: "Core tracking",
		features: {
			multiLlmTracking: {
				label: "Multi-LLM tracking",
				description: "Track across ChatGPT, Claude, Gemini, Perplexity, and more",
				searchTerm: "LLM Trackers",
			},
			visibilityScore: {
				label: "AI visibility score",
				description: "Aggregate score showing brand presence across AI responses",
				searchTerm: "AI Visibility Score Tools",
			},
			citationAnalytics: {
				label: "Citation analytics",
				description: "Track which websites and sources are cited in AI responses",
				searchTerm: "AI Citation Tracking Tools",
			},
			competitorBenchmarking: {
				label: "Competitor benchmarking",
				description: "Compare visibility against competitors for each prompt",
				searchTerm: "AI Share of Voice Tools",
			},
			brandMentionTracking: {
				label: "Brand mention tracking",
				description: "Monitor when and how AI platforms mention your brand",
				searchTerm: "AI Search Monitoring Tools",
			},
		},
	},
	engines: {
		label: "AI engines",
		features: {
			chatgpt: {
				label: "ChatGPT",
				description: "Track answers from OpenAI's ChatGPT",
				searchTerm: "ChatGPT Rank Trackers",
				phrase: "ChatGPT tracking",
			},
			googleAiOverviews: {
				label: "Google AI Overviews",
				description: "Track the AI Overviews shown above Google search results",
				searchTerm: "AI Overview Trackers",
				phrase: "Google AI Overviews tracking",
			},
			googleAiMode: {
				label: "Google AI Mode",
				description: "Track answers from Google's conversational AI Mode",
				searchTerm: "Google AI Mode Trackers",
				phrase: "Google AI Mode tracking",
			},
			gemini: {
				label: "Gemini",
				description: "Track answers from Google's Gemini app",
				searchTerm: "Gemini Visibility Trackers",
				phrase: "Gemini tracking",
			},
			perplexity: {
				label: "Perplexity",
				description: "Track answers from Perplexity",
				searchTerm: "Perplexity Rank Trackers",
				phrase: "Perplexity tracking",
			},
			copilot: {
				label: "Microsoft Copilot",
				description: "Track answers from Microsoft Copilot",
				searchTerm: "Copilot Visibility Trackers",
				phrase: "Microsoft Copilot tracking",
			},
			claude: {
				label: "Claude",
				description: "Track answers from Anthropic's Claude",
				searchTerm: "Claude Visibility Trackers",
				phrase: "Claude tracking",
			},
			grok: {
				label: "Grok",
				description: "Track answers from xAI's Grok",
				searchTerm: "Grok Visibility Trackers",
				phrase: "Grok tracking",
			},
			deepseek: {
				label: "DeepSeek",
				description: "Track answers from DeepSeek",
				searchTerm: "DeepSeek Visibility Trackers",
				phrase: "DeepSeek tracking",
			},
			metaAi: {
				label: "Meta AI",
				description: "Track answers from Meta AI",
				searchTerm: "Meta AI Visibility Trackers",
				phrase: "Meta AI tracking",
			},
			anyModel: {
				label: "Any model",
				description: "Add models beyond a fixed list, such as any model available through OpenRouter",
				phrase: "tracking for any model",
			},
			uiCapture: {
				label: "Real UI answers",
				description: "Capture answers from the consumer apps people use, not only from model APIs",
				phrase: "answers captured from the real consumer apps",
			},
			byoKeys: {
				label: "Bring your own keys",
				description: "Plug in your own scraper and model API accounts and pay providers directly",
				phrase: "bring-your-own-key support",
			},
		},
	},
	platform: {
		label: "Platform",
		features: {
			whiteLabelAgency: {
				label: "White-label / agency",
				description: "Multi-client dashboards and custom branding",
				searchTerm: "White-Label AI Visibility Tools",
			},
			openSource: {
				label: "Open source",
				description: "Source code available for self-hosting",
				searchTerm: "Open Source AI Visibility Tools",
			},
			contentGeneration: {
				label: "Content generation",
				description: "AI-powered content creation and optimization",
			},
		},
	},
	advanced: {
		label: "Advanced analytics",
		features: {
			promptVolumeEstimates: {
				label: "Prompt volume estimates",
				description: "Estimated search volumes for tracked queries",
			},
			sentimentAnalysis: {
				label: "Sentiment analysis",
				description: "Track brand perception across AI platforms",
				searchTerm: "AI Brand Sentiment Tools",
			},
			queryFanOut: {
				label: "Query fan-out",
				description: "See the web searches AI engines run behind each answer",
				searchTerm: "Query Fan-Out Tools",
			},
			crawlerAnalytics: {
				label: "AI crawler analytics",
				description: "Track AI bot visits to your website",
				searchTerm: "AI Crawler Analytics Tools",
			},
			geographicTracking: {
				label: "Geographic tracking",
				description: "Track AI visibility by region or country",
			},
			socialMediaTracking: {
				label: "Social media tracking",
				description: "Monitor brand mentions on Reddit and social platforms",
			},
			shoppingTracking: {
				label: "Shopping tracking",
				description: "Monitor product visibility in AI shopping features",
			},
			multiLanguage: {
				label: "Multi-language",
				description: "Track visibility across multiple languages",
			},
		},
	},
	insights: {
		label: "Actionable insights",
		features: {
			actionRecommendations: {
				label: "Action recommendations",
				description: "Prioritized action items based on visibility gaps",
			},
			contentGapAnalysis: {
				label: "Content gap analysis",
				description: "Detect content gaps where competitors are cited but you aren't",
			},
			siteAudits: {
				label: "AI site audits",
				description: "Assess how AI-friendly your site content is",
			},
			keywordResearch: {
				label: "AI keyword research",
				description: "Discover conversational prompts users ask on AI platforms",
				searchTerm: "AI Keyword Research Tools",
			},
		},
	},
	reporting: {
		label: "Reporting & integration",
		features: {
			emailAlerts: {
				label: "Email alerts",
				description: "Automated alerts and summary emails",
			},
			dataExportApi: {
				label: "API access",
				description: "Export data to CSV or access via API",
				searchTerm: "AI Visibility APIs",
			},
			typescriptSdk: {
				label: "TypeScript SDK",
				description: "Official TypeScript/JavaScript client for the API",
			},
			pythonSdk: {
				label: "Python SDK",
				description: "Official Python client for the API",
			},
			mcpServer: {
				label: "MCP access",
				description: "Query visibility data from AI assistants like Claude, ChatGPT, and Cursor",
				searchTerm: "AI Visibility MCP Servers",
			},
			biConnectors: {
				label: "BI connectors",
				description: "Native connectors to Looker Studio, NinjaCat, and other BI tools",
			},
		},
	},
};

export function getFeatureLabel(key: FeatureKey): string {
	for (const cat of Object.values(FEATURE_CATEGORIES)) {
		if (key in cat.features) return cat.features[key].label;
	}
	return key;
}

export function getFeatureSearchTerm(key: FeatureKey): string | undefined {
	for (const cat of Object.values(FEATURE_CATEGORIES)) {
		if (key in cat.features) return cat.features[key].searchTerm;
	}
	return undefined;
}

export function getFeaturePhrase(key: FeatureKey): string | undefined {
	for (const cat of Object.values(FEATURE_CATEGORIES)) {
		if (key in cat.features) return cat.features[key].phrase;
	}
	return undefined;
}

export function getFeatureDescription(key: FeatureKey): string {
	for (const cat of Object.values(FEATURE_CATEGORIES)) {
		if (key in cat.features) return cat.features[key].description;
	}
	return "";
}

/* The directory's name for an engine, with the product's own id for that AI tool. */
const ENGINE_TOOL_ID: Partial<Record<FeatureKey, string>> = {
	chatgpt: "chatgpt",
	googleAiOverviews: "google-ai-overviews",
	googleAiMode: "google-ai-mode",
	gemini: "gemini",
	perplexity: "perplexity",
	copilot: "copilot",
	claude: "claude",
	grok: "grok",
	deepseek: "deepseek",
	metaAi: "meta-ai",
};
const RUNNING_TOOL_IDS = new Set(toolsOnSale().map((tool) => tool.id));

/** Whether a plan or an add-on tracks this engine today. An AI tool the site marks soon is not ours to claim. */
export function runsEngine(key: FeatureKey): boolean {
	const toolId = ENGINE_TOOL_ID[key];
	return toolId !== undefined && RUNNING_TOOL_IDS.has(toolId);
}

export const ELMO_FEATURES: Record<FeatureKey, boolean> = {
	multiLlmTracking: true,
	chatgpt: runsEngine("chatgpt"),
	googleAiOverviews: runsEngine("googleAiOverviews"),
	googleAiMode: runsEngine("googleAiMode"),
	gemini: runsEngine("gemini"),
	perplexity: runsEngine("perplexity"),
	copilot: runsEngine("copilot"),
	// Ticked for the Custom plan, which tracks it through its maker's API. No listed plan or add-on runs it.
	claude: true,
	grok: runsEngine("grok"),
	deepseek: runsEngine("deepseek"),
	metaAi: runsEngine("metaAi"),
	anyModel: false,
	uiCapture: true,
	byoKeys: false,
	visibilityScore: true,
	citationAnalytics: true,
	competitorBenchmarking: true,
	brandMentionTracking: true,
	promptVolumeEstimates: false,
	sentimentAnalysis: true,
	queryFanOut: true,
	crawlerAnalytics: false,
	geographicTracking: false,
	socialMediaTracking: false,
	shoppingTracking: false,
	multiLanguage: false,
	actionRecommendations: true,
	contentGapAnalysis: true,
	siteAudits: false,
	keywordResearch: true,
	emailAlerts: false,
	dataExportApi: true,
	typescriptSdk: false,
	pythonSdk: false,
	mcpServer: true,
	biConnectors: false,
	whiteLabelAgency: false,
	openSource: false,
	contentGeneration: false,
};

export const CATEGORY_LABELS: Record<CompetitorCategory, string> = {
	tracking: "AI visibility tracking",
	content: "Content generation",
	"api-developer": "API",
	ecommerce: "E-commerce",
	"seo-traditional": "Traditional SEO",
	"open-source": "Open source",
	other: "Other",
};

const LOW_DR_THRESHOLD = 25;

/** Tools that no longer exist as AI visibility products. */
export function isRetired(competitor: Competitor): boolean {
	return competitor.status === "shutting-down" || competitor.status === "defunct" || competitor.status === "pivoted";
}

export function isLowDR(competitor: Competitor): boolean {
	return competitor.ahrefsDR < LOW_DR_THRESHOLD;
}

/** Tools whose screenshot we serve from public/tool-screenshots, because we can't write to the shared storage. */
const LOCAL_SCREENSHOTS = new Set([
	"canonry",
	"frase",
	"hubspot-aeo-grader",
	"meikai",
	"minddex",
	"palmata",
	"se-ranking",
	"semantica",
	"siteline",
	"sitesignal",
	"tesseract",
	"vercite",
]);

export function getScreenshotUrl(slug: string): string {
	if (LOCAL_SCREENSHOTS.has(slug)) return `/tool-screenshots/${slug}.jpg`;
	return `https://nynjceth7hnajxhe.public.blob.vercel-storage.com/screenshots/${slug}.jpg`;
}
