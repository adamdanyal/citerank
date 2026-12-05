import { createFileRoute } from "@tanstack/react-router";
import { CostCalculatorPage } from "@/components/cost-calculator-page";
import { costPage } from "@/data/site-pages";
import { loadSitePage, sitePageHead } from "@/lib/site-page";

export const Route = createFileRoute("/ai-visibility-cost-calculator")({
	loader: () => loadSitePage(costPage),
	head: ({ loaderData }) => sitePageHead(loaderData),
	component: CostCalculatorRoute,
});

function CostCalculatorRoute() {
	const { page } = Route.useLoaderData();
	return <CostCalculatorPage title={page.title} lede={page.lede} faqs={page.faqs} />;
}
