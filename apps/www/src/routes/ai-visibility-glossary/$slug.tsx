import { createFileRoute } from "@tanstack/react-router";
import { GlossaryTermPage } from "@/components/glossary/pages";
import { type GlossaryTermData, loadGlossaryTerm } from "@/lib/glossary-pages";
import { GLOSSARY_PATH, glossaryPath } from "@/lib/glossary-paths";
import { breadcrumbJsonLd, canonicalUrl, definedTermSetJsonLd, faqJsonLd, ogMeta } from "@/lib/seo";

const GLOSSARY_NAME = "AI Visibility Glossary";

export const Route = createFileRoute("/ai-visibility-glossary/$slug")({
	loader: ({ params }) => loadGlossaryTerm({ data: params.slug }),
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { term, title } = loaderData;
		const path = glossaryPath(term.slug);
		return {
			meta: [
				{ title },
				{ name: "description", content: term.short },
				...ogMeta({ title, description: term.short, path, label: "Glossary" }),
			],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: GLOSSARY_NAME, path: GLOSSARY_PATH },
					{ name: term.term, path },
				]),
				definedTermSetJsonLd({
					name: GLOSSARY_NAME,
					path: GLOSSARY_PATH,
					terms: [{ term: term.term, definition: term.short, url: path }],
				}),
				faqJsonLd(term.faqs),
			],
		};
	},
	component: GlossaryTermRoute,
});

function GlossaryTermRoute() {
	const { term, title, pointer, related, topic } = Route.useLoaderData() as GlossaryTermData;
	return <GlossaryTermPage term={term} title={title} pointer={pointer} related={related} topic={topic} />;
}
