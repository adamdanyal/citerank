import { createFileRoute } from "@tanstack/react-router";
import { LinkCards } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { CtaBand, Explainer, PageIndex, PointCards, Section, SolutionHero } from "@/components/solutions/parts";
import { type Point, teamPages, useCasePages } from "@/data/solutions";
import { breadcrumbJsonLd, canonicalUrl, itemListJsonLd, ogMeta } from "@/lib/seo";

const title = "AI Visibility Solutions for Every Team · CiteRank.com";
const description =
	"How each team uses CiteRank.com: SEO, content, brand, growth, product, sales, e-commerce, developers and agencies, and one page for each job to be done.";

interface PageCard {
	href: string;
	title: string;
	body: string;
}

export const Route = createFileRoute("/solutions/")({
	loader: () => ({
		teams: teamPages.map(
			(page): PageCard => ({ href: `/solutions/${page.slug}`, title: page.name, body: page.summary }),
		),
		jobs: useCasePages.map(
			(page): PageCard => ({
				href: `/solutions/${page.slug}`,
				title: page.name,
				body: page.summary,
			}),
		),
	}),
	head: ({ loaderData }) => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: "/solutions" }),
		],
		links: [{ rel: "canonical", href: canonicalUrl("/solutions") }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "Solutions", path: "/solutions" },
			]),
			itemListJsonLd(
				[...(loaderData?.teams ?? []), ...(loaderData?.jobs ?? [])].map((page) => ({
					name: page.title,
					path: page.href,
					description: page.body,
				})),
			),
		],
	}),
	component: SolutionsIndex,
});

const FROM = "marketing-page-cta";

const CAPABILITIES: Point[] = [
	{ title: "Visibility tracking", text: "How often each AI tool names you, by topic and by question." },
	{
		title: "Questions and demand",
		text: "Suggested questions, the searches behind an answer, and an estimate of how often each is asked.",
	},
	{ title: "Citations", text: "The pages and sites each answer quoted, yours and other people's." },
	{ title: "Competitors", text: "Who is named beside you, and their share of the answers." },
	{ title: "Site audit", text: "Any page scored against 49 checks for AI search, with the fixes written out." },
	{ title: "Visits from AI", text: "Visitors who came from an AI tool, and the pages they landed on." },
];

const JOURNEY = [
	"A buyer used to type a few words and choose from a list of links. Many now ask a full question and read one answer.",
	"That answer names a few brands and quotes a few pages. The work is to be one of those brands, on the strength of pages an AI tool can read and trust.",
	"CiteRank.com asks your buyers' questions every day, keeps each answer, and turns what changed into a short list of work.",
];

/*
 * In order: the offer, what the product measures, a page for each team, how
 * buyers find things now, a page for each job, and the sign-up.
 */
function SolutionsIndex() {
	const { teams, jobs } = Route.useLoaderData() as { teams: PageCard[]; jobs: PageCard[] };
	return (
		<PageShell>
			<SolutionHero
				title="AI visibility solutions for every team"
				lede="One set of answers, read differently by each team. Pick your team, or the job you need done."
				from={FROM}
			/>
			<Section title="From what AI says to what you do" lede="Six readings, taken every day, behind every page below.">
				<PointCards points={CAPABILITIES} />
			</Section>
			<Section title="Built for how your team works" lede="The same numbers, with a different question for each team.">
				<LinkCards className="lg:grid-cols-2" items={teams} />
			</Section>
			<Explainer title="How buyers find things now" paragraphs={JOURNEY} />
			<PageIndex label="By the job to be done" items={jobs.map((job) => ({ href: job.href, title: job.title }))} />
			<CtaBand
				title="See what AI says about your brand"
				text="Add your website and read your first answers the same day."
				from={FROM}
			/>
		</PageShell>
	);
}
