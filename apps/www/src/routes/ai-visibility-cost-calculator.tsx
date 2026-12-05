import { createFileRoute } from "@tanstack/react-router";
import { CostCalculator } from "@/components/cost-calculator";
import { SitePageView } from "@/components/site-page";
import { costPage } from "@/data/site-pages";
import { loadSitePage, sitePageHead } from "@/lib/site-page";

export const Route = createFileRoute("/ai-visibility-cost-calculator")({
	loader: () => loadSitePage(costPage),
	head: ({ loaderData }) => sitePageHead(loaderData),
	component: CostCalculatorPage,
});

function CostCalculatorPage() {
	const { page } = Route.useLoaderData();
	return <SitePageView page={page} hero={<CostCalculator />} />;
}
