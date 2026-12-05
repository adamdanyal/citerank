import { createFileRoute } from "@tanstack/react-router";
import { ActionableView } from "@/components/why/actionable-page";
import { actionablePage } from "@/data/site-pages";
import { loadSitePage, sitePageHead } from "@/lib/site-page";

export const Route = createFileRoute("/actionable-ai-visibility")({
	loader: () => loadSitePage(actionablePage),
	head: ({ loaderData }) => sitePageHead(loaderData),
	component: ActionableRoute,
});

function ActionableRoute() {
	const { page } = Route.useLoaderData();
	return <ActionableView title={page.title} lede={page.lede} faqs={page.faqs} />;
}
