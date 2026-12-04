import { createFileRoute, notFound } from "@tanstack/react-router";
import { SolutionPage } from "@/components/solutions/pages";
import { getSolution, type Solution, solutions } from "@/data/solutions";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

interface PageLink {
	href: string;
	title: string;
}

export const Route = createFileRoute("/solutions/$slug")({
	loader: ({ params }) => {
		const solution = getSolution(params.slug);
		if (!solution) throw notFound();
		/* The head reads this so the solution data stays out of the client entry bundle. */
		return {
			solution,
			others: solutions
				.filter((entry) => entry.slug !== solution.slug)
				.map((entry): PageLink => ({ href: `/solutions/${entry.slug}`, title: entry.name })),
		};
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
				...(solution.kind === "use-case" ? [faqJsonLd(solution.faqs)] : []),
			],
		};
	},
	component: SolutionRoute,
});

function SolutionRoute() {
	const { solution, others } = Route.useLoaderData() as { solution: Solution; others: PageLink[] };
	return <SolutionPage solution={solution} others={others} />;
}
