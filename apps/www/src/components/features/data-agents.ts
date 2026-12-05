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

export type AgentGoal = "Visibility" | "Citations" | "Content" | "Competitors" | "Tasks" | "Reporting";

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

/* Ready-to-use agents from the app's own list, each with its skills, mode and what starts it. A trigger on a figure is left out: those do not start runs yet. */
export const READY_AGENTS: ReadyAgent[] = [
	{
		goal: "Visibility",
		name: "Visibility Watch",
		text: "Tells you what moved in your AI visibility since yesterday and why, with what to do next.",
		commands: ["/report"],
		mode: ASK_CHANGES,
		runs: "Every day at 08:00",
	},
	{
		goal: "Visibility",
		name: "Brand Facts Guardian",
		text: "Finds AI answers that get a fact about your brand wrong, and drafts the fix from your approved facts.",
		commands: ["/wrongclaim", "/facts"],
		mode: ASK_FIRST,
		runs: "Every Wednesday at 09:00",
	},
	{
		goal: "Visibility",
		name: "Prompt Portfolio Manager",
		text: "Proposes questions to start tracking, and questions to pause that never named or cited you.",
		commands: ["/prompts"],
		mode: ASK_FIRST,
		runs: MONDAY,
	},
	{
		goal: "Citations",
		name: "Citation Win-back",
		text: "When a page loses citations, finds what AI cites in its place and drafts a refresh and an FAQ block.",
		commands: ["/winback", "/faq"],
		mode: ASK_CHANGES,
		runs: "On a new Recover signal in the Action Center",
	},
	{
		goal: "Citations",
		name: "Source Outreach List",
		text: "Lists the publications and directories AI cites for your topics, and whether each lists you. It sends nothing.",
		commands: ["/listings"],
		mode: ASK_FIRST,
		runs: MONTHLY,
	},
	{
		goal: "Content",
		name: "Product Answer Pages",
		text: "Finds the “best X for Y” questions buyers ask AI, and drafts answer-first product copy and comparison tables.",
		commands: ["/questions", "/answerfirst", "/compare"],
		mode: ASK_CHANGES,
		runs: "Every Tuesday at 09:00",
	},
	{
		goal: "Content",
		name: "Content Freshness",
		text: "Finds cited pages with old dates, numbers or examples, and drafts the update for each.",
		commands: ["/refresh"],
		mode: ASK_CHANGES,
		runs: "The 1st of each month, or on a new Protect signal",
	},
	{
		goal: "Content",
		name: "Fan-out Gap Filler",
		text: "Finds the searches AI ran where no answer named you, and drafts an answer-first section for each.",
		commands: ["/fanout", "/answerfirst"],
		mode: ASK_CHANGES,
		runs: MONDAY,
	},
	{
		goal: "Competitors",
		name: "Competitor Watch",
		text: "Finds where a competitor took your place in AI answers, and drafts the changes and a comparison page.",
		commands: ["/beat", "/compare"],
		mode: ASK_CHANGES,
		runs: "On a new Compete signal, and every Monday at 09:00",
	},
	{
		goal: "Competitors",
		name: "Alternatives & Comparison Pages",
		text: "Drafts “X vs Y” and alternatives pages, then checks each against how AI compares you, feature by feature.",
		commands: ["/compare", "/features"],
		mode: ASK_CHANGES,
		runs: MONTHLY,
	},
	{
		goal: "Tasks",
		name: "Task Finisher",
		text: "Works through this week's Action Center tasks in order of priority, two a run. You close the tasks.",
		commands: ["/tasks"],
		mode: ASK_CHANGES,
		runs: MONDAY,
	},
	{
		goal: "Reporting",
		name: "Weekly Report",
		text: "Your week in AI answers on one page: citations, mentions and share of voice, with what changed and why.",
		commands: ["/report"],
		mode: "Full auto",
		runs: "Every Friday at 16:00",
	},
	{
		goal: "Reporting",
		name: "CEO Brief",
		text: "One page for leaders each Monday: whether AI recommends you more, what moved and where to win next.",
		commands: ["/report", "/gaps"],
		mode: ASK_CHANGES,
		runs: "Every Monday at 08:00",
	},
];

export const AGENT_GOALS: AgentGoal[] = ["Visibility", "Citations", "Content", "Competitors", "Tasks", "Reporting"];

export interface SkillCard {
	area: string;
	command: string;
	text: string;
}

/* Built-in skills by their command, each with what it does in the app. */
export const BUILT_IN_SKILLS: SkillCard[] = [
	{ area: "Reporting", command: "/report", text: "Writes what moved in your AI answers and why, ready to share." },
	{
		area: "Citations",
		command: "/winback",
		text: "Finds pages that lost citations and drafts a refresh against what AI cites now.",
	},
	{
		area: "Content",
		command: "/faq",
		text: "Builds short questions and answers from the searches AI runs and your brand facts.",
	},
	{
		area: "Competitors",
		command: "/compare",
		text: "Drafts a balanced comparison page with dated facts, from the pages AI cites.",
	},
	{
		area: "Competitors",
		command: "/beat",
		text: "Compares the pages AI cites for you and for a rival, and drafts the changes.",
	},
	{
		area: "Content",
		command: "/refresh",
		text: "Updates old dates, numbers and examples, and flags what only you can confirm.",
	},
	{
		area: "Content",
		command: "/answerfirst",
		text: "Puts a direct answer under each heading and a short summary on top.",
	},
	{ area: "Content", command: "/fanout", text: "Drafts a section for each search AI ran where you were not named." },
	{
		area: "Visibility",
		command: "/questions",
		text: "Groups the new questions buyers ask by topic, with volume and who AI recommends.",
	},
	{
		area: "Visibility",
		command: "/wrongclaim",
		text: "Finds AI answers that state a wrong fact about you, and drafts the fixes.",
	},
	{ area: "Visibility", command: "/facts", text: "Checks every draft against your brand's approved facts." },
	{
		area: "Visibility",
		command: "/gaps",
		text: "Finds questions and audiences where no brand leads yet, and suggests what to do.",
	},
	{
		area: "Citations",
		command: "/listings",
		text: "Lists the sources AI cites in your market, and whether each one lists you.",
	},
	{
		area: "Content",
		command: "/quality",
		text: "Checks a draft for trust and readability, and flags what only you can add.",
	},
	{
		area: "Content",
		command: "/publish",
		text: "Fills the page fields and sends a draft to your CMS. It goes live only if an admin allows it.",
	},
	{ area: "Tasks", command: "/tasks", text: "Works through Action Center tasks by priority. You close the tasks." },
];

export interface SkillArea {
	name: string;
	/** How many of the library's skills carry this group. A skill can carry more than one. */
	count: number;
	text: string;
	/** Three skills of the group, by the names the library lists them under. */
	examples: string[];
}

/* The library's ten groups, largest first, with the app's own count for each. */
export const SKILL_AREAS: SkillArea[] = [
	{
		name: "Go-to-market",
		count: 231,
		text: "Positioning, pricing, launches and research into buyers.",
		examples: ["Competitor profiling", "Customer research", "Churn prevention"],
	},
	{
		name: "SEO",
		count: 94,
		text: "Technical, on-page and programmatic search work, AI search included.",
		examples: ["Programmatic SEO", "Schema", "Site architecture"],
	},
	{
		name: "Social",
		count: 94,
		text: "Posts, communities and work with creators.",
		examples: ["Community marketing", "LinkedIn post formatter", "Influencer & creator marketing"],
	},
	{
		name: "Growth",
		count: 85,
		text: "Loops, referrals and launch plans that build on each other.",
		examples: ["Growth loops", "Referrals", "GTM product led growth"],
	},
	{
		name: "Content",
		count: 83,
		text: "Planning, writing and editing pages people and AI read.",
		examples: ["Content strategy", "Copy editing", "Copywriting"],
	},
	{
		name: "Brand",
		count: 73,
		text: "Voice, naming and messaging that stays the same everywhere.",
		examples: ["Brand voice", "Brand discovery", "Positioning ideas"],
	},
	{
		name: "CRO",
		count: 65,
		text: "Landing pages, sign-up flows and tests that turn visits into sign-ups.",
		examples: ["Ad to landing page auditor", "Onboarding optimization", "Conversion rate optimization"],
	},
	{
		name: "Email",
		count: 53,
		text: "Newsletters, outreach and the emails a customer gets over time.",
		examples: ["Cold email writing", "Newsletter generation", "Email drafter"],
	},
	{
		name: "Paid ads",
		count: 44,
		text: "Plans, audits and copy for search, social and other ads.",
		examples: ["Competitor ad intelligence", "Paid advertising", "Full multi-platform ads audit"],
	},
	{
		name: "Analytics",
		count: 32,
		text: "Tracking plans, dashboards and reading the numbers.",
		examples: [
			"Analytics tracking & measurement strategy",
			"Competitor signal tracker",
			"Executive dashboard generator",
		],
	},
];

/* Library skills worth a closer look, each under the name the library lists it by. */
export const SKILL_PICKS = [
	{ area: "SEO", name: "Programmatic SEO", text: "Plans pages built from one template and a set of data, at scale." },
	{ area: "SEO", name: "Schema", text: "Adds, fixes or improves the structured data on your pages." },
	{
		area: "Go-to-market",
		name: "Competitor profiling",
		text: "Researches and profiles your competitors, starting from their web addresses.",
	},
	{
		area: "Go-to-market",
		name: "Customer research",
		text: "Helps you run customer research, then analyse it and sum it up.",
	},
	{
		area: "Brand",
		name: "Brand voice",
		text: "Sets down your brand's tone, writing style, vocabulary and messaging rules.",
	},
	{
		area: "Content",
		name: "Copy editing",
		text: "Edits and improves marketing copy you already have, and refreshes old content.",
	},
	{
		area: "CRO",
		name: "Ad to landing page auditor",
		text: "Checks that a landing page delivers what the ad that leads to it promised.",
	},
	{ area: "Email", name: "Cold email writing", text: "Writes B2B cold emails and follow-ups that get replies." },
	{ area: "Growth", name: "Growth loops", text: "Finds and designs the loops that bring your next users in." },
];
