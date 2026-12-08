import { shortTitle, type TitleCardOptions } from "@workspace/og/cover";
import type { CoverGraphic } from "@workspace/og/cover-names";

export const COVER_WIDTHS = [400, 800, 1200, 1600, 2400] as const;
export type CoverWidth = (typeof COVER_WIDTHS)[number];

/** The post as its cover reads it. */
export interface CoveredPost {
	slugs: string[];
	data: { title: string; cover?: string; mark?: string; graphic?: CoverGraphic };
}

/** A post's cover as a card or a page points at it. */
export interface PostCoverRef {
	slug: string;
	/** Changes whenever the cover would, so its address is never a stale picture's. */
	version: string;
}

// Raised whenever the cover is drawn differently, so no cached picture outlives its drawing.
const DRAWING = 3;

const SMALL_WORDS = new Set(["a", "an", "and", "the", "of", "in", "for", "to", "on", "with", "your", "is", "are"]);
const MARK_WORDS = { least: 1, most: 2 };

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
 * its longest run of words that also make up its address, two at most.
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

/** What a post's cover shows: a short title, the words of it to mark, and its graphic. */
export function postCover(post: CoveredPost): TitleCardOptions {
	const title = post.data.cover ?? shortTitle(post.data.title);
	return { title, mark: post.data.mark ?? defaultMark(title, post.slugs.join("/")), graphic: post.data.graphic };
}

export function postCoverRef(post: CoveredPost): PostCoverRef {
	let hash = 2166136261;
	for (const letter of `${DRAWING}${JSON.stringify(postCover(post))}`) {
		hash ^= letter.codePointAt(0) ?? 0;
		hash = Math.imul(hash, 16777619);
	}
	return { slug: post.slugs.join("/"), version: (hash >>> 0).toString(36) };
}

export function postCoverPath(cover: PostCoverRef, width: CoverWidth): string {
	return `/og/blog/${cover.slug}/cover-${width}.png?v=${cover.version}`;
}
