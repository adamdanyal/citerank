import { createFileRoute } from "@tanstack/react-router";
import { SitePageView } from "@/components/site-page";
import { actionablePage } from "@/data/site-pages";
import { loadSitePage, sitePageHead } from "@/lib/site-page";

export const Route = createFileRoute("/actionable-ai-visibility")({
	loader: () => loadSitePage(actionablePage),
	head: ({ loaderData }) => sitePageHead(loaderData),
	component: ActionablePage,
});

function ActionablePage() {
	const { page } = Route.useLoaderData();
	return <SitePageView page={page} />;
}
