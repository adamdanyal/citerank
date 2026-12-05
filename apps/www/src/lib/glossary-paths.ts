/* The glossary's addresses, kept apart from its terms so that a page or a redirect can link to it without loading them. */

export const GLOSSARY_PATH = "/ai-visibility-glossary";

export function glossaryPath(slug: string): string {
	return `${GLOSSARY_PATH}/${slug}`;
}

/** The glossary's earlier term addresses whose last part changed. Every other earlier address kept its last part. */
const RENAMED: Record<string, string> = {
	"answer-engine-optimization": "aeo-answer-engine-optimization",
	"generative-engine-optimization": "geo-generative-engine-optimization",
	llmo: "llm-optimization",
	"answer-engine": "answer-engines",
	"ai-search-engine": "ai-search-platforms",
	"ai-citation": "ai-citations",
	"brand-mention": "brand-mentions",
	"prompt-volume": "prompt-volumes",
	"prompt-tracking": "prompt-monitoring",
	"visibility-score": "ai-visibility-score",
	"retrieval-augmented-generation": "rag-retrieval-augmented-generation",
	"ai-crawler": "ai-crawlers",
	embedding: "embeddings",
	"large-language-model": "large-language-models-llms",
};

const KEPT = [
	"ai-visibility",
	"google-ai-overviews",
	"google-ai-mode",
	"chatgpt-search",
	"share-of-voice",
	"ai-brand-sentiment",
	"entity",
	"structured-data",
	"llms-txt",
	"grounding",
	"hallucination",
	"zero-click-search",
	"knowledge-graph",
	"semantic-search",
];

/** Every address the glossary had under /glossary, with the page that took its place. */
export function olderGlossaryPaths(): Record<string, string> {
	return Object.fromEntries([
		["/glossary", GLOSSARY_PATH],
		...Object.entries(RENAMED).map(([older, slug]) => [`/glossary/${older}`, glossaryPath(slug)]),
		...KEPT.map((slug) => [`/glossary/${slug}`, glossaryPath(slug)]),
	]);
}
