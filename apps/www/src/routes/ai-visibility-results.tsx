import { createFileRoute } from "@tanstack/react-router";
import { ResultsView } from "@/components/why/results-page";
import { resultsPage } from "@/data/site-pages";
import { loadSitePage, sitePageHead } from "@/lib/site-page";

export const Route = createFileRoute("/ai-visibility-results")({
	loader: () => loadSitePage(resultsPage),
	head: ({ loaderData }) => sitePageHead(loaderData),
	component: ResultsRoute,
});

function ResultsRoute() {
	const { page } = Route.useLoaderData();
	return <ResultsView title={page.title} lede={page.lede} faqs={page.faqs} />;
}
