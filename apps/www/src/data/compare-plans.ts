/*
 * More of each rival's own website, read on `PLANS_READ_ON`: the middle one of
 * the plans it prices (the higher of two, or its only one), the team seats on
 * that plan, the content it includes each month, and the work features its
 * site names. A figure its pages did not state is left out, and the comparison
 * then prints "Not stated" or "Not seen". None of these tools was tested.
 *
 * Searchable, OtterlyAI, Scrunch, Peec AI and Profound have their plan in
 * data/market-costs.ts, which the cost table reads too, so it is not repeated.
 */

export interface RivalPlan {
	name: string;
	monthly: number;
	/** The currency its pricing page showed. */
	currency: "$" | "£" | "€";
	/** Questions tracked, as its page counts them. */
	prompts?: string;
	/** Answers a month, where its page gives the figure. */
	answers?: number;
	/** What its page calls them, where it is not answers. */
	unit?: string;
	/** What the price depends on. */
	terms?: string;
}

export type WorkFeature = "actions" | "suggestions" | "publishing" | "agents" | "integrations";

export interface RivalMore {
	plan?: RivalPlan;
	/** Why there is no plan to compare. */
	noPlan?: string;
	seats?: string;
	/** Content included a month on that plan. */
	pages?: string;
	/** Each work feature its site names, by the name it goes by there. */
	names: Partial<Record<WorkFeature, string>>;
}

export const PLANS_READ_ON = "2026-12-06";

export const RIVAL_MORE: Record<string, RivalMore> = {
	ahrefs: {
		plan: {
			name: "Growth prompt package",
			monthly: 80,
			currency: "£",
			prompts: "100 a day on 2 AI tools, as its own example",
			answers: 7000,
			unit: "prompt checks",
			terms: "on top of an Ahrefs plan",
		},
		seats: "1 user on an Ahrefs plan; more users cost extra",
		names: { suggestions: "prompt ideas from its own data" },
	},
	semrush: {
		plan: { name: "Pro+", monthly: 242, currency: "£", prompts: "100 a day" },
		seats: "Extra users from £36 a month",
		names: { suggestions: "Prompt Research", integrations: "Google Analytics and Search Console" },
	},
	profound: {
		seats: "Unlimited",
		names: {
			actions: "AI Marketer",
			publishing: "to your CMS; WordPress is named",
			agents: "AI Marketer and ready-made agents",
			integrations: "Google Analytics, WordPress, Cloudflare, Vercel and AWS",
		},
	},
	airops: {
		noPlan: "No prices shown",
		seats: "Unlimited on Pro and Enterprise",
		names: { publishing: "CMS connections, none named", agents: "custom agents on Enterprise" },
	},
	searchable: {
		seats: "Unlimited",
		pages: "80 articles",
		names: {
			actions: "Fix Issues with AI",
			suggestions: "Prompt Universe",
			agents: "Searchable Agent",
			integrations: "Looker Studio, Notion and GitHub",
		},
	},
	"peec-ai": {
		seats: "Unlimited",
		names: {
			actions: "Actions",
			suggestions: "suggested topics and prompts",
			publishing: "Webflow and Contentful connectors",
			agents: "Peec Agent",
			integrations: "Google Analytics, Looker Studio, Slack, HubSpot, Jira and Notion",
		},
	},
	promptwatch: {
		plan: { name: "Professional", monthly: 245, currency: "$", prompts: "150", answers: 18000, unit: "responses" },
		seats: "Unlimited",
		names: {
			suggestions: "from Search Console and Bing data",
			publishing: "WordPress, Webflow and Framer",
			agents: "Agent Chat and content agents",
			integrations: "Search Console, Bing Webmaster Tools, Slack and Cloudflare",
		},
	},
	"otterly-ai": {
		seats: "Unlimited",
		names: { actions: "Recommendations", suggestions: "AI Prompt Research Tool" },
	},
	athenahq: {
		plan: {
			name: "Starter",
			monthly: 295,
			currency: "$",
			prompts: "Unlimited",
			answers: 3600,
			unit: "credits, one for each AI answer",
		},
		seats: "Unlimited",
		names: {
			actions: "content recommendations and actions",
			publishing: "Shopify, WordPress, Webflow, Wix, Framer and more",
			agents: "Ask Athena and a content agent",
			integrations: "Google Analytics, Search Console, Looker Studio, Slack and Google Ads",
		},
	},
	scrunch: {
		seats: "5",
		pages: "10 new pages and 10 optimized",
		names: { actions: "Insights", suggestions: "topic discovery", agents: "Scrunchie, an assistant" },
	},
	getcito: {
		plan: { name: "Growth", monthly: 599, currency: "$", prompts: "50" },
		pages: "5 written pieces",
		names: { actions: "playbooks and recommendations, on Scale", suggestions: "Prompt Finder" },
	},
	cognizo: {
		plan: { name: "Pro", monthly: 999, currency: "$", prompts: "350", answers: 52500, unit: "responses" },
		seats: "Unlimited",
		pages: "20 articles",
		names: {
			actions: "on-page and off-page actions",
			suggestions: "prompt suggestions",
			publishing: "to your CMS, none named",
			agents: "a content agent",
		},
	},
	gauge: {
		plan: { name: "Growth", monthly: 599, currency: "$", prompts: "600", answers: 54000 },
		seats: "3",
		pages: "18 articles",
		names: {
			actions: "Action Center",
			suggestions: "from your keyword research",
			publishing: "Webflow, Framer, Sanity and GitHub",
			agents: "Ask Gauge",
			integrations: "Google Analytics, Search Console, Slack, PostHog and Cloudflare",
		},
	},
	"llm-pulse": {
		noPlan: "Eight plans are priced, with weekly, monthly or daily runs",
		seats: "Unlimited",
		names: {
			actions: "recommendations",
			agents: "LLM Pulse Agent",
			integrations: "Google Analytics, Search Console, Slack, Zapier, Data Studio and Power BI",
		},
	},
	brantial: {
		plan: {
			name: "Growth",
			monthly: 529,
			currency: "$",
			prompts: "150",
			answers: 14000,
			unit: "AI responses, at most",
		},
		seats: "10 editors, and unlimited viewers",
		pages: "45 page rewrites",
		names: {
			actions: "Action Center",
			publishing: "WordPress, as drafts",
			integrations: "Search Console, Google Analytics, Looker Studio, Slack and Shopify",
		},
	},
	opttab: {
		plan: { name: "Starter", monthly: 139, currency: "€", prompts: "180", answers: 24000, unit: "responses" },
		seats: "Unlimited",
		pages: "10 new pieces and 10 optimized",
		names: {
			actions: "technical fixes ranked by impact",
			suggestions: "Prompt Generator",
			agents: "Opttab Agent",
			integrations: "Shopify, Merchant Center, Zendesk and GitHub",
		},
	},
	geogenie: {
		plan: { name: "Lite", monthly: 200, currency: "$", prompts: "200" },
		seats: "Unlimited",
		pages: "40 briefs or pieces",
		names: {
			actions: "ActionsGenie",
			suggestions: "PromptsGenie",
			agents: "agents inside ActionsGenie",
			integrations: "Google Analytics; Looker Studio on Standard",
		},
	},
	ranketta: {
		plan: {
			name: "Growth",
			monthly: 199,
			currency: "€",
			prompts: "100 for each of 4 AI tools",
			answers: 15000,
			unit: "credits",
		},
		seats: "Unlimited",
		names: {
			actions: "Opportunities",
			suggestions: "prompt research",
			publishing: "Shopify",
			agents: "Agent Mode",
			integrations: "Google Analytics, Search Console, Looker Studio, Shopify and Cloudflare",
		},
	},
	similarweb: {
		plan: { name: "AEO & SEO & Competitive Intel", monthly: 399, currency: "$", prompts: "150" },
		seats: "1",
		names: { agents: "AI agents" },
	},
	surfer: {
		plan: { name: "Pro", monthly: 219, currency: "$", prompts: "50, refreshed daily" },
		seats: "5",
		names: {
			actions: "recommendations",
			suggestions: "suggested topics and prompts",
			publishing: "WordPress, Google Docs and Contentful",
			agents: "Surfy, a writing assistant",
			integrations: "Zapier and Looker Studio, on its top plan",
		},
	},
	"visby-ai": {
		plan: { name: "Growth", monthly: 199, currency: "$", prompts: "90", answers: 270 },
		seats: "3",
		pages: "15 articles",
		names: {
			actions: "a task list, 2 new tasks a week",
			integrations: "Google Analytics, Search Console, Bing Webmaster Tools and Shopify",
		},
	},
};
