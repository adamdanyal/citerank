import type { AppScreen } from "@/components/app-shot";

export interface TourStop {
	screen: AppScreen;
	tab: string;
	path: string;
	says: string;
}

/* The screens the tour on the Chat page steps through, in order. */
export const CHAT_TOUR: TourStop[] = [
	{
		screen: "chat",
		tab: "Home",
		path: "chat",
		says: "Chat opens on what changed since you left, and the jobs worth starting today.",
	},
	{
		screen: "chatting",
		tab: "Working",
		path: "chat",
		says: "Chat reads your data, drafts the fix and waits for your OK before it changes anything.",
	},
	{
		screen: "agents",
		tab: "Agents",
		path: "action-center/agents",
		says: "Saved agents run on a schedule or a signal, and each one shows what it waits on.",
	},
	{
		screen: "skills",
		tab: "Skills",
		path: "chat/skills",
		says: "Type a slash to pick a skill, such as the weekly report or fan-out gaps.",
	},
	{
		screen: "actions",
		tab: "Actions",
		path: "action-center",
		says: "Send a finding to the Action Center, where it is ranked with the rest of the work.",
	},
	{
		screen: "reports",
		tab: "Reports",
		path: "reports",
		says: "A report Chat writes is saved with the others, ready to share.",
	},
	{
		screen: "connect",
		tab: "Other AI apps",
		path: "settings/mcp",
		says: "Connect Claude, ChatGPT or another AI app to the same data.",
	},
];

/* The parts of the tracking data Chat reads, as they stand around it on the Chat page. */
export const CHAT_SOURCES = [
	{ name: "Visibility", text: "Your score, share of voice and each AI tool" },
	{ name: "Citations", text: "Cited sites and pages, yours and others'" },
	{ name: "Mentions", text: "Where you are named, and in what tone" },
	{ name: "Competitors", text: "Who is named beside you, and how often" },
	{ name: "Questions", text: "Tracked questions, topics and volumes" },
	{ name: "Content", text: "Opportunities, drafts and site audits" },
];

export const CHAT_QUESTIONS = [
	{
		ask: "Which competitor gained the most this month?",
		answer: "Queueloft, up 6.1 points, mostly from Gemini and Google AI Mode.",
	},
	{
		ask: "Which questions bring us the most citations?",
		answer: "Comparison questions bring 41% of the pages cited for you.",
	},
	{
		ask: "Where are we weakest?",
		answer: "Google AI Mode, on questions from buyers comparing tools.",
	},
];

export const CHAT_ACTIONS = [
	{ name: "Win back lost citations", why: "Three busy questions lost a cited page.", tag: "Citations" },
	{ name: "Write a comparison page", why: "Queueloft leads on comparison questions.", tag: "Content" },
	{ name: "Rewrite two pages answer first", why: "Cited often, but rarely named.", tag: "Content" },
	{ name: "Fix what blocks AI bots", why: "The site audit found a blocked bot.", tag: "Technical" },
];

export const CHAT_DRAFT_STEPS = [
	"Reads the busiest questions you track",
	"Reads the pages AI cites for your rivals",
	"Finds what is missing on your site",
	"Drafts the page, and waits for your OK",
];

export type AgentGoal = "Visibility" | "Content" | "Shopping" | "Traffic" | "Reports" | "Technical";

export interface ReadyAgent {
	goal: AgentGoal;
	name: string;
	text: string;
	commands: string[];
	mode: string;
	runs: string;
}

const ASK_FIRST = "Ask me first";
const ASK_CHANGES = "Auto, ask before changes";
const MONDAY = "Every Monday at 09:00";
const MONTHLY = "The 1st of each month at 09:00";

/* The ready-to-use agents the docs describe, each with its skill, mode and trigger. */
export const READY_AGENTS: ReadyAgent[] = [
	{
		goal: "Visibility",
		name: "Prompt Portfolio Manager",
		text: "Proposes questions to start tracking, and questions to pause that never named or cited you.",
		commands: ["/prompts"],
		mode: ASK_FIRST,
		runs: MONDAY,
	},
	{
		goal: "Content",
		name: "Fan-out Gap Filler",
		text: "Finds the searches AI ran where no answer named you, and drafts an answer-first section for each.",
		commands: ["/fanout"],
		mode: ASK_CHANGES,
		runs: MONDAY,
	},
	{
		goal: "Content",
		name: "Content Plan Builder",
		text: "Plans three to five pages for the week, in order, each with the questions it serves and a brief.",
		commands: ["/content-plan"],
		mode: ASK_CHANGES,
		runs: MONDAY,
	},
	{
		goal: "Content",
		name: "Localization",
		text: "Drafts a page in the languages of your other markets once it goes live. Only the language changes.",
		commands: ["/translate"],
		mode: ASK_CHANGES,
		runs: "When a page is published",
	},
	{
		goal: "Visibility",
		name: "Seasonal Prompt Planner",
		text: "For online shops: proposes questions to track and pages to prepare before the coming seasons.",
		commands: ["/seasonal"],
		mode: ASK_FIRST,
		runs: MONTHLY,
	},
	{
		goal: "Shopping",
		name: "Shopping Readiness",
		text: "Checks how your products show in AI shopping answers, and what their pages and feed need.",
		commands: ["/shopping"],
		mode: ASK_CHANGES,
		runs: "When the catalog syncs",
	},
	{
		goal: "Shopping",
		name: "Shopping Feed Advisor",
		text: "Checks every live product for what AI shopping needs, and lists the gaps with a fix for each.",
		commands: ["/feed-advisor"],
		mode: ASK_CHANGES,
		runs: MONDAY,
	},
	{
		goal: "Traffic",
		name: "AI Traffic → Signups",
		text: "Reports last week's AI visits by assistant and landing page, with sign-ups from Google Analytics.",
		commands: ["/traffic"],
		mode: ASK_CHANGES,
		runs: MONDAY,
	},
	{
		goal: "Technical",
		name: "Crawler & Technical Fixer",
		text: "Reads each page's site audit, lists what keeps AI crawlers out and writes the fix for your developer.",
		commands: ["/tech-fix"],
		mode: ASK_FIRST,
		runs: "When you click Run now",
	},
	{
		goal: "Reports",
		name: "Agency Client Reporter",
		text: "Writes one report per client brand: last month against the month before, with the next actions.",
		commands: ["/report"],
		mode: ASK_CHANGES,
		runs: MONTHLY,
	},
	{
		goal: "Reports",
		name: "Onboarding & Help",
		text: "Walks a new brand through its set-up steps, then suggests three to five agents that fit it.",
		commands: ["/setup"],
		mode: ASK_FIRST,
		runs: "When a brand is added",
	},
];

export const AGENT_GOALS: AgentGoal[] = ["Visibility", "Content", "Shopping", "Traffic", "Reports", "Technical"];

export interface SkillCard {
	area: string;
	command: string;
	text: string;
}

/* The built-in skills the docs give a command for. */
export const BUILT_IN_SKILLS: SkillCard[] = [
	{ area: "Reports", command: "/report", text: "Writes the week's report from your tracked answers." },
	{ area: "Content", command: "/fanout", text: "Drafts a section for each search AI ran where you were not named." },
	{ area: "Content", command: "/faq", text: "Turns the searches AI runs into a set of short questions and answers." },
	{ area: "Visibility", command: "/prompts", text: "Proposes questions to track, and questions to pause." },
	{ area: "Actions", command: "/plan", text: "Proposes 8 to 12 actions for the next four weeks, with why for each." },
	{ area: "Content", command: "/content-plan", text: "Plans three to five pages to write or update this week." },
	{
		area: "Visibility",
		command: "/wrongclaim",
		text: "Checks what AI answers say about you against your approved facts.",
	},
	{ area: "Content", command: "/facts", text: "Checks your drafts against your brand's approved facts." },
	{ area: "Actions", command: "/tasks", text: "Works through this week's Action Center tasks, two at a time." },
	{
		area: "Visibility",
		command: "/seasonal",
		text: "For online shops: questions and pages to prepare before each season.",
	},
	{ area: "Traffic", command: "/traffic", text: "Reports the visits AI assistants sent, by assistant and by page." },
	{
		area: "Traffic",
		command: "/ai-revenue",
		text: "Shows which pages and assistants bring sign-ups, orders and revenue.",
	},
	{ area: "Shopping", command: "/shopping", text: "Checks how your products show in AI shopping answers." },
	{ area: "Technical", command: "/tech-fix", text: "Lists what keeps AI crawlers out, with the fix for each." },
	{ area: "Content", command: "/translate", text: "Drafts a page in another language, with the facts unchanged." },
	{ area: "Set-up", command: "/setup", text: "Walks you through the open set-up steps, then suggests agents." },
];

/* The kinds of work the library's shared skills cover, as the docs name them. */
export const SKILL_AREAS = [
	{ name: "SEO", text: "Technical, on-page and programmatic search work." },
	{ name: "Content", text: "Planning, writing and editing pages people and AI read." },
	{ name: "Brand", text: "Voice, naming and messaging that stays the same everywhere." },
	{ name: "Analytics", text: "Tracking plans, dashboards and reading the numbers." },
	{ name: "Social", text: "Posts, communities and work with creators." },
	{ name: "CRO", text: "Landing pages, sign-up flows and tests that turn visits into sign-ups." },
	{ name: "Email", text: "Newsletters, outreach and the emails a customer gets over time." },
	{ name: "Paid ads", text: "Plans, audits and copy for search, social and other ads." },
	{ name: "Growth", text: "Loops, referrals and launch plans that build on each other." },
	{ name: "Go-to-market", text: "Positioning, pricing, launches and research into buyers." },
];

/* Built-in skills worth a closer look, each with what it reads and what it hands back. */
export const SKILL_PICKS = [
	{
		area: "Content",
		name: "Fan-out gaps",
		text: "Shows which AI tools ran each search and who was named instead, and saves the sections as a draft.",
	},
	{
		area: "Visibility",
		name: "Prompt portfolio",
		text: "Each question it proposes or pauses comes with its evidence, as a card you approve.",
	},
	{
		area: "Actions",
		name: "30-day plan",
		text: "Each action has its effort and the pages it covers, and joins the Action Center once you agree.",
	},
	{
		area: "Content",
		name: "Weekly content plan",
		text: "Leaves out pages that an open action or a draft already covers, and gives a brief for the rest.",
	},
	{
		area: "Visibility",
		name: "Seasonal prompts",
		text: "Dates only fixed days, such as Christmas Day, and asks you for the dates of events that move.",
	},
	{
		area: "Traffic",
		name: "Customers and revenue from AI",
		text: "Starts with what is not set up yet, and says Not measured where nothing measures it.",
	},
];
