import { createFileRoute } from "@tanstack/react-router";
import { MethodologyView } from "@/components/why/methodology-page";
import { methodologyPage } from "@/data/site-pages";
import { loadSitePage, sitePageHead } from "@/lib/site-page";

export const Route = createFileRoute("/ai-visibility-methodology")({
	loader: () => loadSitePage(methodologyPage),
	head: ({ loaderData }) => sitePageHead(loaderData),
	component: MethodologyRoute,
});

function MethodologyRoute() {
	const { page } = Route.useLoaderData();
	return <MethodologyView title={page.title} lede={page.lede} faqs={page.faqs} />;
}
