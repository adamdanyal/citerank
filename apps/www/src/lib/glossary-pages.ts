import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { GlossaryGroup, GlossaryTerm, ProductPointer } from "@/data/glossary";
import { SITE_NAME } from "@/lib/seo";

/** A term as the index and the related-terms cards show it. */
export interface GlossaryCard {
	slug: string;
	term: string;
	group: GlossaryGroup;
	short: string;
}

export interface GlossaryTopic {
	key: GlossaryGroup;
	heading: string;
	lede: string;
	count: number;
}

export interface GlossaryIndexData {
	/** Every term, in alphabetical order. */
	cards: GlossaryCard[];
	topics: GlossaryTopic[];
}

export interface GlossaryTermData {
	term: GlossaryTerm;
	/** The page's title, in title case. */
	title: string;
	pointer?: ProductPointer;
	related: GlossaryCard[];
	/** The heading of the topic the term sits under. */
	topic: string;
}

const MINOR_WORDS = new Set([
	"a",
	"an",
	"and",
	"as",
	"at",
	"but",
	"by",
	"for",
	"in",
	"nor",
	"of",
	"on",
	"or",
	"per",
	"the",
	"to",
	"up",
	"via",
	"vs",
]);

/* A word that carries a capital or a dot past its first letter is a name written its own way: GPTBot, llms.txt, arXiv. */
function titleCase(text: string): string {
	return text
		.split(" ")
		.map((word, index) => {
			if (/[A-Z.]/.test(word.slice(1))) return word;
			if (index > 0 && MINOR_WORDS.has(word)) return word;
			return word
				.split("-")
				.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
				.join("-");
		})
		.join(" ");
}

function pageTitle(term: GlossaryTerm): string {
	const acronym = term.aka?.find((name) => /^[A-Z0-9]{2,5}$/.test(name));
	const name = `${titleCase(term.term)}${acronym ? ` (${acronym})` : ""}`;
	const subject = term.article ? `${term.article} ${name}` : name;
	return `What ${term.plural ? "Are" : "Is"} ${subject}? · ${SITE_NAME}`;
}

function card(term: GlossaryTerm): GlossaryCard {
	return { slug: term.slug, term: term.term, group: term.group, short: term.short };
}

/*
 * The terms are a few hundred kilobytes of text. They are read on the server,
 * and a page is sent only what it shows.
 */
export const loadGlossaryIndex = createServerFn({ method: "GET" }).handler(async (): Promise<GlossaryIndexData> => {
	const { GLOSSARY_GROUPS, glossaryTerms } = await import("@/data/glossary");
	return {
		cards: glossaryTerms.map(card).sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" })),
		topics: GLOSSARY_GROUPS.map((group) => ({
			key: group.key,
			heading: group.heading,
			lede: group.lede,
			count: glossaryTerms.filter((term) => term.group === group.key).length,
		})),
	};
});

export const loadGlossaryTerm = createServerFn({ method: "GET" })
	.validator((slug: string) => slug)
	.handler(async ({ data: slug }): Promise<GlossaryTermData> => {
		const { GLOSSARY_GROUPS, getGlossaryTerm, productPointer } = await import("@/data/glossary");
		const term = getGlossaryTerm(slug);
		if (!term) throw notFound();
		return {
			term,
			title: pageTitle(term),
			pointer: productPointer(term),
			topic: GLOSSARY_GROUPS.find((group) => group.key === term.group)?.heading ?? "",
			related: term.related.flatMap((related) => {
				const found = getGlossaryTerm(related);
				return found ? [card(found)] : [];
			}),
		};
	});
