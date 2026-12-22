import { createFileRoute, notFound } from "@tanstack/react-router";
import { ComparePage } from "@/components/compare/pages";
import { type ComparePageData, comparePage } from "@/data/compare";
import {
	breadcrumbJsonLd,
	canonicalUrl,
	comparisonJsonLd,
	ELMO_LISTING,
	faqJsonLd,
	ogMeta,
	softwareApplicationJsonLd,
} from "@/lib/seo";

export const Route = createFileRoute("/compare/$slug")({
	loader: ({ params }) => {
		const page = comparePage(params.slug);
		if (!page) throw notFound();
		/* The head reads this so the comparison data stays out of the client entry bundle. */
		return page;
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { rival, path, checked, faqs } = loaderData;
		const matchup = `CiteRank.com vs ${rival.name}`;
		const title = `${matchup}: Prices, AI Tools and Features · CiteRank.com`;
		const description = `CiteRank.com and ${rival.product ?? rival.name} side by side: price, how to start, AI tools and features. Facts about ${rival.name} were read on its own site on ${checked}.`;
		return {
			meta: [{ title }, { name: "description", content: description }, ...ogMeta({ title, description, path })],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Compare", path: "/compare" },
					{ name: matchup, path },
				]),
				faqJsonLd(faqs),
				comparisonJsonLd([ELMO_LISTING, { name: rival.product ?? rival.name, url: rival.url }]),
				softwareApplicationJsonLd(),
			],
		};
	},
	component: CompareRoute,
});

function CompareRoute() {
	const page = Route.useLoaderData() as ComparePageData;
	return <ComparePage page={page} />;
}
