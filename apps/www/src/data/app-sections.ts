import type { AppScreen } from "@/components/app-shot";

/*
 * Every section of the app and every tab inside it, under the name the app's
 * own menu gives it, with one plain sentence on what it is for. The home page
 * and the features page are both drawn from this list, so the site names a
 * part of the product exactly as a customer will find it after signing in.
 */

export interface AppPart {
	/** The tab's name, as the app shows it. */
	name: string;
	what: string;
	/** A photo of this tab. */
	screen: AppScreen;
	/** The feature page that goes into this tab. */
	href?: string;
}

export interface AppSection {
	id: string;
	/** The section's name in the app's menu. */
	name: string;
	/** A few words for a small card. */
	short: string;
	what: string;
	screen: AppScreen;
	/** The feature page that goes into this section. */
	href?: string;
	/** The section's page in the docs. */
	docs: string;
	parts: AppPart[];
}

export interface AppGroup {
	id: string;
	/** The heading the app's menu puts over these sections. */
	name: string;
	/** What the group answers, in a few words. */
	promise: string;
	sections: AppSection[];
}

export const APP_GROUPS: AppGroup[] = [
	{
		id: "analytics",
		name: "Analytics",
		promise: "See what AI says about you",
		sections: [
			{
				id: "prompts",
				name: "Prompts",
				short: "The questions your buyers ask AI, tracked every day",
				what: "The questions your buyers ask AI tools. Each one is asked for your brand every day, on every AI tool in your plan.",
				screen: "prompts",
				href: "/features/prompt-monitoring-volumes",
				docs: "/docs/prompts/tracked-prompts",
				parts: [
					{
						name: "Tracked",
						what: "Every question you track, with how often AI named you and cited your site.",
						screen: "prompts",
					},
					{
						name: "Suggestions",
						what: "New questions worth tracking, found for you. Add one, or add them all.",
						screen: "suggestions",
						href: "/features/prompt-generator",
					},
					{
						name: "Topics",
						what: "Your questions grouped by theme, so you can compare themes and see who leads each one.",
						screen: "topics",
					},
					{
						name: "Fan-outs",
						what: "The searches an AI tool runs behind an answer, and which AI tools share them.",
						screen: "fanout",
						href: "/features/query-fan-out",
					},
					{
						name: "Volumes",
						what: "An estimate of how many people ask each question in AI tools, by intent and demand.",
						screen: "volumes",
					},
				],
			},
			{
				id: "visibility",
				name: "Visibility",
				short: "How often AI names you, where, and beside whom",
				what: "Your daily view of how AI answers treat your brand: how often you are named, where, and beside whom.",
				screen: "overview",
				href: "/features/answer-engine-insights",
				docs: "/docs/user-guide/first-results",
				parts: [
					{
						name: "Overview",
						what: "One score out of 100, your next goal, and where you stand beside each competitor.",
						screen: "overview",
					},
					{
						name: "Mentions",
						what: "Where AI answers name your brand, in what tone, and beside which competitors.",
						screen: "mentions",
						href: "/features/ai-brand-mentions-sentiment",
					},
					{
						name: "Citations",
						what: "The websites and pages AI tools give as their sources: yours, your competitors’ and others.",
						screen: "citations",
						href: "/features/citations-monitoring",
					},
					{
						name: "Products",
						what: "For online shops: which of your products AI recommends, and where they show.",
						screen: "shopping",
						href: "/features/ai-shopping-analytics",
					},
				],
			},
			{
				id: "competitors",
				name: "Competitors",
				short: "You beside your competitors, question by question",
				what: "Your visibility beside your competitors’, by question, topic and AI tool. Add competitors by hand or take the ones suggested.",
				screen: "competitors",
				href: "/features/competitor-tracking-benchmarking",
				docs: "/docs/competitors/compare-competitors",
				parts: [],
			},
			{
				id: "ai-referral-traffic",
				name: "AI Referral Traffic",
				short: "The visits AI tools send to your site",
				what: "The visits AI tools send to your site, and what those visits lead to.",
				screen: "traffic",
				href: "/features/ai-traffic-analytics",
				docs: "/docs/ai-traffic/ai-referral-traffic",
				parts: [
					{ name: "Overview", what: "Visits, engagement, conversions and revenue from AI tools.", screen: "traffic" },
					{
						name: "Pages",
						what: "Which pages get AI visits, which do not, and the Google searches behind them.",
						screen: "traffic-pages",
					},
					{
						name: "Conversions",
						what: "Sign-ups, leads and orders that came from an AI visit.",
						screen: "traffic-conversions",
					},
					{
						name: "Google Search",
						what: "Your Google clicks beside your AI visits, so you see if AI is changing them.",
						screen: "traffic-google",
					},
					{
						name: "AI bots",
						what: "The AI bots that read your pages, from your own server or CDN logs.",
						screen: "traffic-bots",
					},
					{ name: "Visits", what: "Each visit from an AI tool, one by one.", screen: "traffic-visits" },
				],
			},
		],
	},
	{
		id: "execution",
		name: "Execution",
		promise: "Know what to do, and get it done",
		sections: [
			{
				id: "action-center",
				name: "Action Center",
				short: "A ranked list of what to do next",
				what: "Turns what changed in AI answers into a ranked list of work, with tasks and measured results.",
				screen: "actions",
				href: "/features/ai-search-actions-kpis-action-center",
				docs: "/docs/action-center/action-center-overview",
				parts: [
					{
						name: "Today",
						what: "What changed, today’s focus, what waits for you and what agents did.",
						screen: "today",
					},
					{
						name: "Actions",
						what: "What to do now, ranked by a priority score from 0 to 100. Each action comes with its tasks.",
						screen: "actions",
					},
					{ name: "Signals", what: "The list of what changed for your brand in AI answers.", screen: "signals" },
					{
						name: "Agents",
						what: "Ready-to-use agents and your own, doing recurring work for you. You approve what they change.",
						screen: "agents",
						href: "/features/agent-center",
					},
					{
						name: "History",
						what: "What was done and what it moved, with your KPIs against their targets.",
						screen: "history",
					},
				],
			},
			{
				id: "content",
				name: "Content",
				short: "Pages planned, written with an AI agent and sent to your site",
				what: "Plan pages, write them in the editor with an AI agent, and send them to your site.",
				screen: "content",
				href: "/features/content-intelligence-optimization",
				docs: "/docs/user-guide/content",
				parts: [
					{
						name: "Opportunities",
						what: "What to write or change, ranked, each with the evidence behind it.",
						screen: "content",
					},
					{
						name: "Plan",
						what: "The ranked plan of what to create, optimize or protect next, and who is on it.",
						screen: "plan",
						href: "/features/content-plan-workflows",
					},
					{
						name: "Editor",
						what: "Write a page yourself, with a teammate or with the Content Agent. A Quality score says when it is ready, and one button sends it to your CMS.",
						screen: "editor",
						href: "/features/agentic-content-editor",
					},
					{ name: "Library", what: "Every draft and published page, by status.", screen: "library" },
				],
			},
			{
				id: "audit",
				name: "Audit",
				short: "A score for any page, with the fixes written",
				what: "Scores any page out of 100 against a 49-check list for AI search, and writes the fixes for what failed.",
				screen: "audit",
				href: "/features/site-audit",
				docs: "/docs/site-audit/site-audit-overview",
				parts: [
					{ name: "Overview", what: "A summary of your audits and the opportunities they found.", screen: "audit" },
					{ name: "Pages", what: "Every page you have audited, with its score.", screen: "audit-pages" },
					{ name: "Issues", what: "What failed, with the fix written for you to copy.", screen: "audit-issues" },
				],
			},
			{
				id: "reports",
				name: "Reports",
				short: "Reports to share, every week or month",
				what: "Snapshots of your AI visibility to share with your team or your clients.",
				screen: "reports",
				docs: "/docs/reports/visibility-reports",
				parts: [
					{
						name: "Generated",
						what: "Create a report from a template and download it as a PDF.",
						screen: "reports",
					},
					{
						name: "Scheduled",
						what: "Send a report every week or every month without asking for it.",
						screen: "reports-scheduled",
					},
				],
			},
		],
	},
	{
		id: "chat",
		name: "Chat",
		promise: "Ask, or hand over the work",
		sections: [
			{
				id: "chat",
				name: "Chat",
				short: "Ask about your data, or hand over the work",
				what: "Ask about your brand’s data in plain words, or let Chat do the work step by step while you approve what it changes.",
				screen: "chatting",
				href: "/features/ai-agent-chat",
				docs: "/docs/chat/chat",
				parts: [
					{ name: "Inbox", what: "One suggested action a day, waiting for you.", screen: "chat-inbox" },
					{
						name: "Skills",
						what: "Step-by-step instructions Chat can run. Use the built-in ones or add your own.",
						screen: "skills",
						href: "/features/skills",
					},
					{ name: "Scheduled", what: "Run a piece of work later, or on repeat.", screen: "chat-scheduled" },
					{ name: "Memory", what: "What Chat remembers between chats. You can turn it off.", screen: "chat-memory" },
					{
						name: "Connections",
						what: "The tools your brand has connected, and what each allows.",
						screen: "chat-connections",
					},
					{ name: "Files", what: "Saved pages and answers, ready to download.", screen: "chat-files" },
				],
			},
		],
	},
	{
		id: "connect",
		name: "Connect",
		promise: "Use it with the tools you already have",
		sections: [
			{
				id: "mcp",
				name: "MCP",
				short: "Your data inside Claude, ChatGPT and code editors",
				what: "Connect AI apps. Use your CiteRank.com data inside Claude, ChatGPT, Cursor, VS Code and other AI apps, by signing in or with an API key.",
				screen: "connect",
				docs: "/docs/api/mcp",
				parts: [],
			},
			{
				id: "settings",
				name: "Settings",
				short: "Your team, integrations and white label",
				what: "Your team, your connections and your plan, in one place.",
				screen: "settings",
				docs: "/docs/integrations",
				parts: [
					{
						name: "Integrations",
						what: "Google Search Console, Google Analytics, WordPress, Webflow, Framer, Wix, Slack and HubSpot.",
						screen: "settings",
					},
					{ name: "Team & access", what: "Invite people and choose what each role can do.", screen: "team" },
					{
						name: "Menu access",
						what: "Decide which sections of the menu each person or role sees.",
						screen: "menu",
					},
					{
						name: "White label",
						what: "Put your agency’s logo, colour and name on the reports you send clients.",
						screen: "whitelabel",
					},
					{
						name: "AI Providers",
						what: "Connect your own AI provider account for agents to use.",
						screen: "providers",
					},
					{ name: "Plans & billing", what: "Your plan, add-ons and invoices.", screen: "billing" },
					{
						name: "Language & time",
						what: "The language and time zone your account uses.",
						screen: "language",
					},
				],
			},
		],
	},
];

/** Every section in the menu's order. */
export const APP_SECTIONS: AppSection[] = APP_GROUPS.flatMap((group) => group.sections);

/** How many sections and tabs the list names, for a line that counts them. */
export const APP_PART_COUNT = APP_SECTIONS.reduce((sum, section) => sum + 1 + section.parts.length, 0);
