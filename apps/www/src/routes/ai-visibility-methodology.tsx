import { createFileRoute } from "@tanstack/react-router";
import { SitePageView } from "@/components/site-page";
import { methodologyPage } from "@/data/site-pages";
import { loadSitePage, sitePageHead } from "@/lib/site-page";

export const Route = createFileRoute("/ai-visibility-methodology")({
	loader: () => loadSitePage(methodologyPage),
	head: ({ loaderData }) => sitePageHead(loaderData),
	component: MethodologyPage,
});

function MethodologyPage() {
	const { page } = Route.useLoaderData();
	return <SitePageView page={page} />;
}
