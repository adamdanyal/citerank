import { createFileRoute } from "@tanstack/react-router";
import { CompareIndexPage } from "@/components/compare/pages";
import { COMPARE_INDEX_FAQS, type RivalCard, rivalCards } from "@/data/compare";
import type { FaqItem } from "@/lib/faqs";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, itemListJsonLd, ogMeta } from "@/lib/seo";

const title = "CiteRank.com vs Other AI Visibility Tools: Side-by-Side Comparisons · CiteRank.com";
const description =
	"CiteRank.com beside other AI visibility tools, one page each: entry price, how to start, AI tools tracked and features, with the day each rival's site was read.";

export const Route = createFileRoute("/compare/")({
	/* The head reads this so the comparison data stays out of the client entry bundle. */
	loader: () => ({ cards: rivalCards(), faqs: COMPARE_INDEX_FAQS }),
	head: ({ loaderData }) => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: "/compare" }),
		],
		links: [{ rel: "canonical", href: canonicalUrl("/compare") }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "Compare", path: "/compare" },
			]),
			itemListJsonLd(
				(loaderData?.cards ?? []).map((card) => ({ name: card.title, path: card.href, description: card.body })),
			),
			faqJsonLd(loaderData?.faqs ?? []),
		],
	}),
	component: CompareIndexRoute,
});

function CompareIndexRoute() {
	const { cards, faqs } = Route.useLoaderData() as { cards: RivalCard[]; faqs: FaqItem[] };
	return <CompareIndexPage cards={cards} faqs={faqs} />;
}
