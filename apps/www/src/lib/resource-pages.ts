import { createServerFn } from "@tanstack/react-start";
import type { AppScreen } from "@/components/app-shot";

/** A blog post as the index, the related posts and the cards show it. */
export interface PostCard {
	url: string;
	title: string;
	description: string;
	date: string;
	author: string;
	category: string;
	readMinutes: number;
	cover: AppScreen;
}

export interface CompareCard {
	href: string;
	name: string;
	title: string;
	body: string;
}

export interface CompareBandData {
	count: number;
	cards: CompareCard[];
	lists: { href: string; title: string }[];
}

/* A post sits under one topic: the first of these its tags reach. */
const CATEGORY_BY_TAG: [tags: string[], category: string][] = [
	[["tools"], "Tool lists"],
	[["technical-seo", "ai-crawlers", "technical", "schema", "llms-txt"], "Technical"],
	[["ai-citations"], "Citations"],
	[["prompt-tracking", "prompts", "share-of-voice", "sentiment", "competitor-analysis"], "Measurement"],
	[["ai-search", "chatgpt"], "AI search"],
];

export function postCategory(tags: string[]): string {
	return CATEGORY_BY_TAG.find(([names]) => names.some((name) => tags.includes(name)))?.[1] ?? "AI visibility";
}

/* Each post is shown with the screen of the app its subject lives on. */
const COVER_BY_WORD: [words: string[], screen: AppScreen][] = [
	[["shopping"], "shopping"],
	[["traffic", "click", "conversion", "clarity"], "traffic"],
	[["crawler", "robots", "javascript", "agents-read", "llms-txt", "structured-data", "opt-out"], "audit"],
	[["sentiment", "fact-checking"], "mentions"],
	[["competitor", "share-of-voice", "favor-big-brands"], "competitors"],
	[["prompt", "multi-turn"], "prompts"],
	[["reporting", "metrics", "scores-differ", "search-console"], "reports"],
	[["content", "written", "press-releases", "listicles", "page-date", "wikipedia"], "content"],
	[["citation", "cite", "reddit", "linkedin", "youtube", "sources"], "citations"],
	[["skill"], "skills"],
	[["tools", "apis", "vs-"], "competitors"],
];

export function postCover(slug: string): AppScreen {
	return COVER_BY_WORD.find(([words]) => words.some((word) => slug.includes(word)))?.[1] ?? "overview";
}

export function readMinutes(text: string): number {
	const words = text.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 230));
}

const COMPARE_CARDS = 8;

/* The comparisons are read on the server, and a page is sent only the cards it shows. */
export const loadCompareBand = createServerFn({ method: "GET" }).handler(async (): Promise<CompareBandData> => {
	const { rivalCards, TOOL_LISTS } = await import("@/data/compare");
	const cards = rivalCards();
	return {
		count: cards.length,
		cards: cards
			.slice(0, COMPARE_CARDS)
			.map((card) => ({ href: card.href, name: card.name, title: card.title, body: card.body })),
		lists: TOOL_LISTS.map((link) => ({ href: link.href, title: link.title })),
	};
});
