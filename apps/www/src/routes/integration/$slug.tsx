import { createFileRoute, notFound } from "@tanstack/react-router";
import { IntegrationPage } from "@/components/integration/pages";
import type { PageLink } from "@/data/compare";
import { type Integration, integrationPage } from "@/data/integrations";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

export const Route = createFileRoute("/integration/$slug")({
	loader: ({ params }) => {
		const page = integrationPage(params.slug);
		if (!page) throw notFound();
		/* The head reads this so the integration data stays out of the client entry bundle. */
		return page;
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { integration, path } = loaderData;
		return {
			meta: [
				{ title: integration.metaTitle },
				{ name: "description", content: integration.metaDescription },
				...ogMeta({ title: integration.metaTitle, description: integration.metaDescription, path }),
			],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Integrations", path: "/integration" },
					{ name: integration.name, path },
				]),
				faqJsonLd(integration.faqs),
			],
		};
	},
	component: IntegrationRoute,
});

function IntegrationRoute() {
	const { integration, others } = Route.useLoaderData() as { integration: Integration; others: PageLink[] };
	return <IntegrationPage integration={integration} others={others} />;
}
