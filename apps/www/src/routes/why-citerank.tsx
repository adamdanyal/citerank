import { createFileRoute } from "@tanstack/react-router";
import { WhyPage } from "@/components/why/why-page";
import { whyPage } from "@/data/site-pages";
import { loadSitePage, sitePageHead } from "@/lib/site-page";

export const Route = createFileRoute("/why-citerank")({
	loader: () => loadSitePage(whyPage),
	head: ({ loaderData }) => sitePageHead(loaderData),
	component: WhyRoute,
});

function WhyRoute() {
	const { page } = Route.useLoaderData();
	return <WhyPage title={page.title} lede={page.lede} faqs={page.faqs} />;
}
