import { createFileRoute, notFound } from "@tanstack/react-router";
import { SolutionPage } from "@/components/solutions/pages";
import { getSolution, type Solution } from "@/data/solutions";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

export const Route = createFileRoute("/solutions/$slug")({
	loader: ({ params }) => {
		const solution = getSolution(params.slug);
		if (!solution) throw notFound();
		/* The head reads this so the solution data stays out of the client entry bundle. */
		return { solution };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { solution } = loaderData;
		const path = `/solutions/${solution.slug}`;
		return {
			meta: [
				{ title: solution.metaTitle },
				{ name: "description", content: solution.metaDescription },
				...ogMeta({ title: solution.metaTitle, description: solution.metaDescription, path }),
			],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Solutions", path: "/solutions" },
					{ name: solution.name, path },
				]),
				faqJsonLd(solution.kind === "team" ? solution.faq.items : solution.faqs),
			],
		};
	},
	component: SolutionRoute,
});

function SolutionRoute() {
	const { solution } = Route.useLoaderData() as { solution: Solution };
	return <SolutionPage solution={solution} />;
}
