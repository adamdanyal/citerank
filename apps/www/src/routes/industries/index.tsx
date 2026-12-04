import { createFileRoute } from "@tanstack/react-router";
import { LinkCards } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { CtaBand, Explainer, PointCards, Section, SolutionHero } from "@/components/solutions/parts";
import { industries } from "@/data/industries";
import type { Point } from "@/data/solutions";
import { breadcrumbJsonLd, canonicalUrl, itemListJsonLd, ogMeta } from "@/lib/seo";

const title = "AI Search Visibility by Industry · CiteRank.com";
const description =
	"How AI answers shape decisions in your industry, and how to measure them: software, retail, consumer brands, healthcare, finance, legal, education and more.";

interface PageCard {
	href: string;
	title: string;
	body: string;
}

export const Route = createFileRoute("/industries/")({
	loader: () => ({
		pages: industries.map(
			(industry): PageCard => ({
				href: `/industries/${industry.slug}`,
				title: industry.name,
				body: industry.summary,
			}),
		),
	}),
	head: ({ loaderData }) => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: "/industries" }),
		],
		links: [{ rel: "canonical", href: canonicalUrl("/industries") }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "Industries", path: "/industries" },
			]),
			itemListJsonLd(
				(loaderData?.pages ?? []).map((page) => ({ name: page.title, path: page.href, description: page.body })),
			),
		],
	}),
	component: IndustriesIndex,
});

const FROM = "marketing-page-cta";

const READINGS: Point[] = [
	{ title: "The questions people ask", text: "Suggestions drawn from your own website and market." },
	{ title: "How often you are named", text: "One score for each AI tool, by topic and by question." },
	{ title: "What is recommended", text: "The brands, products or places an answer names, and how early." },
	{ title: "Who else is named", text: "Each competitor's share of the answers." },
	{ title: "Which sources are quoted", text: "The pages and sites each answer drew on." },
	{ title: "Where to grow", text: "The topics where a page of yours could be quoted and is not yet." },
];

const ACTION = [
	"Every industry page ends in the same routine: find the real questions, track the answers, close the gaps and watch what changes.",
	"The Action Center turns each change into a task, and agents draft the pages and fixes for you to approve.",
];

/* In order: the offer, what can be learned in any field, a page for each industry, the routine, and the sign-up. */
function IndustriesIndex() {
	const { pages } = Route.useLoaderData() as { pages: PageCard[] };
	return (
		<PageShell>
			<SolutionHero
				title="AI search visibility for your industry"
				lede="The questions differ from one field to the next. The way to measure the answers does not. Pick your industry."
				from={FROM}
			/>
			<Section title="What you can learn in any industry" lede="Six readings, taken every day.">
				<PointCards points={READINGS} />
			</Section>
			<Section
				title="See how AI answers work in your field"
				lede="Each page starts from the questions people ask there."
			>
				<LinkCards className="lg:grid-cols-3" items={pages} />
			</Section>
			<Explainer title="From insight to action" paragraphs={ACTION} />
			<CtaBand
				title="See what AI says in your industry"
				text="Add your website and read your first answers the same day."
				from={FROM}
			/>
		</PageShell>
	);
}
