import { createFileRoute } from "@tanstack/react-router";
import { GlossaryIndexPage } from "@/components/glossary/pages";
import { type GlossaryIndexData, loadGlossaryIndex } from "@/lib/glossary-pages";
import { GLOSSARY_PATH, glossaryPath } from "@/lib/glossary-paths";
import { type CompareBandData, loadCompareBand } from "@/lib/resource-pages";
import { breadcrumbJsonLd, canonicalUrl, definedTermSetJsonLd, ogMeta, SITE_NAME } from "@/lib/seo";

const NAME = "AI Visibility Glossary";
const description =
	"Plain-English definitions of the terms used in AI search and answer engine optimization: AEO, GEO, citations, share of voice, AI crawlers, RAG and more.";

export const Route = createFileRoute("/ai-visibility-glossary/")({
	loader: async () => {
		const [index, compare] = await Promise.all([loadGlossaryIndex(), loadCompareBand()]);
		return { ...index, compare };
	},
	head: ({ loaderData }) => {
		const cards = loaderData?.cards ?? [];
		const title =
			cards.length > 0 ? `${NAME}: ${cards.length} AI Search Terms Explained · ${SITE_NAME}` : `${NAME} · ${SITE_NAME}`;
		return {
			meta: [
				{ title },
				{ name: "description", content: description },
				...ogMeta({ title, description, path: GLOSSARY_PATH }),
			],
			links: [{ rel: "canonical", href: canonicalUrl(GLOSSARY_PATH) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: NAME, path: GLOSSARY_PATH },
				]),
			],
		};
	},
	component: GlossaryIndexRoute,
});

function GlossaryIndexRoute() {
	const { cards, topics, compare } = Route.useLoaderData() as GlossaryIndexData & { compare: CompareBandData };
	const termSet = definedTermSetJsonLd({
		name: NAME,
		description,
		path: GLOSSARY_PATH,
		terms: cards.map((card) => ({ term: card.term, definition: card.short, url: glossaryPath(card.slug) })),
	});
	return (
		<>
			<GlossaryIndexPage cards={cards} topics={topics} compare={compare} />
			{/* Every term's definition makes this block large. Under the page it does not hold up the first paint, as it would in the head. */}
			<script type={termSet.type} dangerouslySetInnerHTML={{ __html: termSet.children.replaceAll("<", "\\u003c") }} />
		</>
	);
}
