import { createFileRoute, notFound } from "@tanstack/react-router";
import { IndustryPage } from "@/components/industries/pages";
import { getIndustry, type Industry, industries } from "@/data/industries";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, howToJsonLd, ogMeta } from "@/lib/seo";

interface PageLink {
	href: string;
	title: string;
}

export const Route = createFileRoute("/industries/$slug")({
	loader: ({ params }) => {
		const industry = getIndustry(params.slug);
		if (!industry) throw notFound();
		/* The head reads this so the industry data stays out of the client entry bundle. */
		return {
			industry,
			others: industries
				.filter((entry) => entry.slug !== industry.slug)
				.map((entry): PageLink => ({ href: `/industries/${entry.slug}`, title: entry.name })),
		};
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { industry } = loaderData;
		const path = `/industries/${industry.slug}`;
		return {
			meta: [
				{ title: industry.metaTitle },
				{ name: "description", content: industry.metaDescription },
				...ogMeta({ title: industry.metaTitle, description: industry.metaDescription, path }),
			],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Industries", path: "/industries" },
					{ name: industry.name, path },
				]),
				faqJsonLd(industry.faqs),
				howToJsonLd({
					name: industry.workflow.title,
					description: industry.summary,
					steps: industry.workflow.steps.map((step) => ({ name: step.title, text: step.text })),
				}),
			],
		};
	},
	component: IndustryRoute,
});

function IndustryRoute() {
	const { industry, others } = Route.useLoaderData() as { industry: Industry; others: PageLink[] };
	return <IndustryPage industry={industry} others={others} />;
}
