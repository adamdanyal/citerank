import { createFileRoute } from "@tanstack/react-router";
import { SitePageView } from "@/components/site-page";
import { whyPage } from "@/data/site-pages";
import { loadSitePage, sitePageHead } from "@/lib/site-page";

export const Route = createFileRoute("/why-citerank")({
	loader: () => loadSitePage(whyPage),
	head: ({ loaderData }) => sitePageHead(loaderData),
	component: WhyPage,
});

function WhyPage() {
	const { page } = Route.useLoaderData();
	return <SitePageView page={page} />;
}
