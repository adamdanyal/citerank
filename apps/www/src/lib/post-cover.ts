import type { PostCoverOptions } from "@workspace/og/cover";
import { readMinutes } from "@/lib/resource-pages";

export const COVER_WIDTHS = [800, 1200, 1600, 2400] as const;
export type CoverWidth = (typeof COVER_WIDTHS)[number];

/** The post as the cover reads it. */
export interface CoveredPost {
	slugs: string[];
	data: {
		title: string;
		description?: string;
		date: string;
		updated?: string;
		mark?: string;
		itemList?: { name: string }[];
		getText: (type: "processed") => Promise<string>;
	};
}

const SMALL_WORDS = new Set(["a", "an", "and", "the", "of", "in", "for", "to", "on", "with", "your", "is", "are"]);
const MARK_WORDS = { least: 2, most: 5 };
const LIST_HEADINGS = { least: 3 };

const bare = (word: string) => word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
const stem = (word: string) => bare(word).replace(/s$/, "");

/* Where a run of the address's words ends: small words between two of them stay in, those at its end do not. */
function runEnd(words: string[], start: number, keyed: (word: string) => boolean): number {
	let end = start + 1;
	while (end < words.length && end - start < MARK_WORDS.most) {
		const bridge = SMALL_WORDS.has(bare(words[end])) && keyed(words[end + 1] ?? "");
		if (!keyed(words[end]) && !bridge) break;
		end++;
	}
	while (end > start && SMALL_WORDS.has(bare(words[end - 1]))) end--;
	return end;
}

/**
 * The words of a title to set on the band of tint when the post names none:
 * its longest run of words that also make up its address, small words between
 * them included.
 */
export function defaultMark(title: string, slug: string): string | undefined {
	const keys = new Set(slug.split(/[-/]/).filter(Boolean).map(stem));
	const keyed = (word: string) => keys.has(stem(word));
	const words = title.trim().split(/\s+/);
	let best: string[] = [];
	words.forEach((word, start) => {
		if (!keyed(word)) return;
		const run = words.slice(start, runEnd(words, start, keyed));
		if (run.length > best.length) best = run;
	});
	if (best.length < MARK_WORDS.least) return undefined;
	return best.join(" ").replace(/[,:;.!?]+$/, "");
}

function firstSentence(text: string): string {
	const end = text.search(/[.!?](\s|$)/);
	return end === -1 ? text : text.slice(0, end + 1);
}

/** A post's section heads, as its cover lists them. */
export function coverHeadings(markdown: string): string[] {
	return [...markdown.matchAll(/^## +(.+)$/gm)]
		.map(([, heading]) =>
			heading
				.replace(/\s*\[#[^\]]+\]\s*$/, "")
				.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
				.replace(/[*_`]/g, "")
				.trim(),
		)
		.filter((heading) => heading && !/^frequently asked/i.test(heading));
}

function monthOf(date: string): string {
	return new Date(`${date.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", {
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
}

/** What a post's cover shows: its title, the words to mark, its first sentence, and the tools or sections it holds. */
export async function postCoverData(post: CoveredPost): Promise<PostCoverOptions> {
	const text = await post.data.getText("processed");
	const tools = post.data.itemList?.map((item) => item.name) ?? [];
	const headings = coverHeadings(text);
	const note = `Updated ${monthOf(post.data.updated ?? post.data.date)}. ${readMinutes(text)} min read.`;
	const list =
		tools.length > 0
			? { title: "On this list", items: tools, note }
			: headings.length >= LIST_HEADINGS.least
				? { title: "In this guide", items: headings, note }
				: undefined;
	return {
		title: post.data.title,
		mark: post.data.mark ?? defaultMark(post.data.title, post.slugs.join("/")),
		dek: post.data.description ? firstSentence(post.data.description) : undefined,
		list,
	};
}

/** A few letters that change whenever the cover would, so a cached picture is never an old one. */
export function coverVersion(cover: PostCoverOptions): string {
	let hash = 2166136261;
	for (const letter of JSON.stringify(cover)) {
		hash ^= letter.codePointAt(0) ?? 0;
		hash = Math.imul(hash, 16777619);
	}
	return (hash >>> 0).toString(36);
}

export function postCoverPath(slug: string, width: CoverWidth, version: string): string {
	return `/og/blog/${slug}/cover-${width}.png?v=${version}`;
}
