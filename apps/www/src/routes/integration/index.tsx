import { createFileRoute } from "@tanstack/react-router";
import { IntegrationIndexPage } from "@/components/integration/pages";
import type { IndexCard } from "@/data/compare";
import { integrationCards } from "@/data/integrations";
import { breadcrumbJsonLd, canonicalUrl, itemListJsonLd, ogMeta } from "@/lib/seo";

const title = "Integrations: CMS, Google, Stores, Slack, HubSpot and MCP · CiteRank.com";
const description =
	"What CiteRank.com connects to today: WordPress, Webflow, Framer and Wix, Google Search Console and Analytics, store catalogs, Slack, HubSpot, webhooks and an MCP server.";

export const Route = createFileRoute("/integration/")({
	/* The head reads this so the integration data stays out of the client entry bundle. */
	loader: () => ({ cards: integrationCards() }),
	head: ({ loaderData }) => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: "/integration" }),
		],
		links: [{ rel: "canonical", href: canonicalUrl("/integration") }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "Integrations", path: "/integration" },
			]),
			itemListJsonLd(
				(loaderData?.cards ?? []).map((card) => ({ name: card.title, path: card.href, description: card.body })),
			),
		],
	}),
	component: IntegrationIndexRoute,
});

function IntegrationIndexRoute() {
	const { cards } = Route.useLoaderData() as { cards: IndexCard[] };
	return <IntegrationIndexPage cards={cards} />;
}
