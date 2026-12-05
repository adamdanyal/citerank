import { accessTerms } from "@/data/glossary-terms/access";
import { authorityTerms } from "@/data/glossary-terms/authority";
import { basicsTerms } from "@/data/glossary-terms/basics";
import { citationTerms } from "@/data/glossary-terms/citations";
import { measurementTerms } from "@/data/glossary-terms/measurement";
import { optimizationTerms } from "@/data/glossary-terms/optimization";
import { platformTerms } from "@/data/glossary-terms/platforms";
import { promptTerms } from "@/data/glossary-terms/prompts";
import { systemTerms } from "@/data/glossary-terms/systems";
import { toolTerms } from "@/data/glossary-terms/tools";
import { ENTRY_PLAN, planTools, TOP_PLAN, toolNames } from "@/data/product";
import type { FaqItem } from "@/lib/faqs";

export type GlossaryGroup =
	| "basics"
	| "platforms"
	| "prompts"
	| "citations"
	| "measurement"
	| "optimization"
	| "authority"
	| "systems"
	| "access"
	| "tools";

/** Where the product shows a term: one sentence that is true of the product, and the page that shows it. */
export interface ProductPointer {
	/** Replaces the section's usual heading, for a term the product has no screen for. */
	title?: string;
	text: string;
	href: string;
	label: string;
}

const ENTRY_TOOLS = planTools(ENTRY_PLAN);
const TOP_PLAN_ADDS = planTools(TOP_PLAN).filter((tool) => !ENTRY_TOOLS.includes(tool));
const PLAN_TOOLS = `CiteRank.com tracks ${toolNames(ENTRY_TOOLS)} on the ${ENTRY_PLAN.name} plan, and adds ${toolNames(TOP_PLAN_ADDS)} on ${TOP_PLAN.name}.`;

export const PRODUCT_POINTERS = {
	overview: {
		text: "The overview shows a visibility score for your brand each day, how often AI answers name it, and where it stands among the competitors you track.",
		href: "/features/answer-engine-insights",
		label: "Answer engine insights",
	},
	score: {
		text: "The visibility score blends three things: how many answers name your brand, how many cite your pages, and how early in the answer you are named.",
		href: "/ai-visibility-methodology",
		label: "How we collect AI answers",
	},
	method: {
		text: "CiteRank.com asks each question in the AI tools' own interfaces once a day, and keeps every answer with the sources it cites.",
		href: "/ai-visibility-methodology",
		label: "How we collect AI answers",
	},
	mentions: {
		text: "Mentions lists each answer that names your brand, with its tone and the words AI puts beside your name.",
		href: "/features/ai-brand-mentions-sentiment",
		label: "Brand mentions and sentiment",
	},
	citations: {
		text: "Citations lists the domains and pages AI answers cite for your questions, and the questions where a competitor is cited and you are not.",
		href: "/features/citations-monitoring",
		label: "Citation monitoring",
	},
	prompts: {
		text: "Tracked prompts shows each question you follow, its answers on every AI tool in your plan, and an estimated monthly volume.",
		href: "/features/prompt-monitoring-volumes",
		label: "Prompt tracking and volumes",
	},
	suggestions: {
		text: "The prompt generator suggests questions to track for your brand, each with a topic and the reason it was picked.",
		href: "/features/prompt-generator",
		label: "Prompt generator",
	},
	fanout: {
		text: "Query fan-out lists the web searches ChatGPT ran behind your questions, by how often each one came up.",
		href: "/features/query-fan-out",
		label: "Query fan-out",
	},
	competitors: {
		text: "Competitor tracking sets your results beside each competitor's, for the whole brand and for a single question.",
		href: "/features/competitor-tracking-benchmarking",
		label: "Competitor tracking",
	},
	traffic: {
		text: "AI traffic analytics counts the visits that reach your site from AI assistants and the pages they land on. On the Growth plan it also reports reads by AI bots.",
		href: "/features/ai-traffic-analytics",
		label: "AI traffic analytics",
	},
	audit: {
		text: "Site audit fetches a page, runs 49 checks on it, scores it out of 100 and writes the fixes for what failed.",
		href: "/features/site-audit",
		label: "Site audit",
	},
	auditAccess: {
		text: "Site audit reads a site's robots.txt and reports the AI crawlers it keeps out, as part of its 49 checks on a page.",
		href: "/features/site-audit",
		label: "Site audit",
	},
	auditStructure: {
		text: "Site audit checks whether an AI tool can parse a page: its headings, FAQ markup, lists, tables and text that is there without JavaScript.",
		href: "/features/site-audit",
		label: "Site audit",
	},
	auditAuthority: {
		text: "Site audit checks whether a page reads as expert and sourced: an author, citations, statistics and freshness.",
		href: "/features/site-audit",
		label: "Site audit",
	},
	auditEeat: {
		text: "Site audit scores E-E-A-T as one of its five categories, looking for signs such as case studies and author credentials.",
		href: "/features/site-audit",
		label: "Site audit",
	},
	auditCrawl: {
		text: "Site audit checks a page's crawl basics: AI bot access, HTTPS, a canonical address and a meta description.",
		href: "/features/site-audit",
		label: "Site audit",
	},
	auditLlms: {
		text: "Site audit notes whether a site has an llms.txt file. It is shown for information and does not count toward the score.",
		href: "/features/site-audit",
		label: "Site audit",
	},
	content: {
		text: "Content opportunities lists pages worth writing, taken from the questions where AI answers do not name your brand.",
		href: "/features/content-intelligence-optimization",
		label: "Content opportunities",
	},
	editor: {
		text: "The content editor drafts a page with an AI agent, lets you accept each change, and scores the page before it goes to your CMS as a draft.",
		href: "/features/agentic-content-editor",
		label: "Content editor",
	},
	plan: {
		text: "The content plan puts the pages to create, improve or protect in one ranked list.",
		href: "/features/content-plan-workflows",
		label: "Content plan",
	},
	actions: {
		text: "The Action Center turns changes in your AI answers into a ranked list of tasks, with the signal behind each one.",
		href: "/features/ai-search-actions-kpis-action-center",
		label: "Action Center and KPIs",
	},
	chat: {
		text: "Chat answers questions about your own tracking data in plain words, and shows the figures it read.",
		href: "/features/ai-agent-chat",
		label: "Chat",
	},
	agents: {
		text: "Agents are saved jobs that run on a schedule or a signal, and wait for your approval before anything changes.",
		href: "/features/agent-center",
		label: "Agents",
	},
	shopping: {
		text: "On the Growth plan, shopping analytics shows which of your products AI shopping answers display, and why others are missing.",
		href: "/features/ai-shopping-analytics",
		label: "AI shopping analytics",
	},
	effects: {
		text: "CiteRank.com does not look inside a model. It shows the result: what each AI tool answers to your questions every day, with the sources it cites.",
		title: "What CiteRank.com shows",
		href: "/ai-visibility-methodology",
		label: "How we collect AI answers",
	},
	platform: {
		text: PLAN_TOOLS,
		href: "/platform",
		label: "Platform overview",
	},
	tracked: {
		text: PLAN_TOOLS,
		title: "What CiteRank.com tracks",
		href: "/platform",
		label: "Platform overview",
	},
} as const satisfies Record<string, ProductPointer>;

export type ProductKey = keyof typeof PRODUCT_POINTERS;

export interface GlossaryTerm {
	slug: string;
	term: string;
	aka?: string[];
	/** The name is a plural, so the page's title asks what they are. */
	plural?: boolean;
	/** The article the name takes in the page's title, for a name that is one countable thing. */
	article?: "a" | "an";
	group: GlossaryGroup;
	/** One-sentence definition. Used on the index, in meta, and in JSON-LD. */
	short: string;
	/** What it means, one entry per paragraph. */
	body: string[];
	/** Why it matters for a brand. */
	why?: string;
	/** How to measure or improve it, one step each. */
	how?: string[];
	/** Slugs of related terms in this glossary. */
	related: string[];
	/** Where the product shows it. A term the product has no screen for carries none. */
	product?: ProductKey | ProductPointer;
	faqs: FaqItem[];
	/** On-site guides to read next. */
	seeAlso?: { label: string; href: string }[];
}

export const GLOSSARY_GROUPS: { key: GlossaryGroup; heading: string; lede: string }[] = [
	{ key: "basics", heading: "AI search basics", lede: "The names for the field, and the ideas the rest builds on." },
	{
		key: "platforms",
		heading: "Where AI answers appear",
		lede: "The AI tools and search features that write answers.",
	},
	{
		key: "prompts",
		heading: "Questions and prompts",
		lede: "What people ask AI, and how those questions are followed.",
	},
	{ key: "citations", heading: "Citations and sources", lede: "The pages AI answers lean on, and how to judge them." },
	{ key: "measurement", heading: "Measuring visibility", lede: "The numbers that show where a brand stands." },
	{ key: "optimization", heading: "Improving visibility", lede: "The work that changes what AI says about you." },
	{ key: "authority", heading: "Authority and trust", lede: "Why AI treats some names and sources as reliable." },
	{ key: "systems", heading: "How AI systems work", lede: "The parts inside a model and the search around it." },
	{ key: "access", heading: "Crawlers and site access", lede: "How AI tools reach a website and read it." },
	{ key: "tools", heading: "Tools and companies", lede: "Products and organizations that come up in this work." },
];

export const glossaryTerms: GlossaryTerm[] = [
	...basicsTerms,
	...platformTerms,
	...promptTerms,
	...citationTerms,
	...measurementTerms,
	...optimizationTerms,
	...authorityTerms,
	...systemTerms,
	...accessTerms,
	...toolTerms,
];

export function getGlossaryTerm(slug: string): GlossaryTerm | undefined {
	return glossaryTerms.find((t) => t.slug === slug);
}

export function productPointer(term: GlossaryTerm): ProductPointer | undefined {
	return typeof term.product === "string" ? PRODUCT_POINTERS[term.product] : term.product;
}
