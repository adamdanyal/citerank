import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/citerank/v2/shell";
import { ClosingBand } from "@/components/site-page-kit";
import {
	CompareBand,
	type HubCard,
	HubHero,
	type HubLink,
	HubSection,
	inSentence,
	JourneySplit,
	LinkRow,
	NumberedGrid,
	PlanBand,
	TagCards,
} from "@/components/solutions/hub";
import { type Point, teamPages } from "@/data/solutions";
import { breadcrumbJsonLd, canonicalUrl, itemListJsonLd, ogMeta } from "@/lib/seo";

const title = "AI Visibility Solutions for Every Team · CiteRank.com";
const description =
	"How each team uses CiteRank.com: SEO, content, brand, growth, product, sales, e-commerce, developers and agencies, each with its own page.";

/* The few words over each team's card. */
const TAGS: Record<string, string> = {
	"seo-aeo-teams": "Search and answers",
	"content-teams": "Pages worth writing",
	"pr-brand-teams": "How you are described",
	founders: "The whole picture",
	"growth-teams": "Visits and sign-ups",
	"product-development": "Your product in answers",
	"business-development": "New markets",
	"ecommerce-teams": "Products in answers",
	developers: "API and MCP",
	agencies: "Many brands at once",
};

export const Route = createFileRoute("/solutions/")({
	loader: () => ({
		teams: teamPages.map(
			(page): HubCard => ({
				href: `/solutions/${page.slug}`,
				tag: TAGS[page.slug] ?? page.name,
				title: page.name,
				body: page.summary,
				more: `See the page for ${inSentence(page.name)}`,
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
				(loaderData?.teams ?? []).map((page) => ({ name: page.title, path: page.href, description: page.body })),
			),
		],
	}),
	component: SolutionsIndex,
});

const CAPABILITIES: (Point & { href: string })[] = [
	{
		href: "/features/answer-engine-insights",
		title: "Visibility tracking",
		text: "How often each AI tool names you, by topic and by question.",
	},
	{
		href: "/features/prompt-monitoring-volumes",
		title: "Questions and demand",
		text: "Suggested questions, the searches behind an answer, and an estimate of how often each is asked.",
	},
	{
		href: "/features/citations-monitoring",
		title: "Citations",
		text: "The pages and sites each answer quoted, yours and other people's.",
	},
	{
		href: "/features/competitor-tracking-benchmarking",
		title: "Competitors",
		text: "Who is named beside you, and their share of the answers.",
	},
	{
		href: "/features/site-audit",
		title: "Site audit",
		text: "Any page scored against 49 checks for AI search, with the fixes written out.",
	},
	{
		href: "/features/ai-traffic-analytics",
		title: "Visits from AI",
		text: "Visitors who came from an AI tool, and the pages they landed on.",
	},
];

const ONWARD: HubLink[] = [
	{
		href: "/platform",
		title: "Platform",
		text: "Every part of the product: answers, questions, sources, rivals and the work to do.",
	},
	{
		href: "/integration",
		title: "Integrations",
		text: "Connect Search Console, Google Analytics, your website and your AI apps.",
	},
	{
		href: "/industries",
		title: "Industries",
		text: "How the questions and answers differ in your field, from software to travel.",
	},
];

/*
 * In order: the offer, what the product measures, a page for each team, how
 * buyers find things now, the rest of the site, the prices, how to compare,
 * and the sign-up.
 */
function SolutionsIndex() {
	const { teams } = Route.useLoaderData() as { teams: HubCard[] };
	return (
		<PageShell>
			<HubHero
				label="Solutions"
				title="AI visibility solutions for every team"
				lede="CiteRank.com tracks how AI tools answer your buyers' questions and what to change. Here is how each team uses it, day to day."
			/>
			<HubSection
				label="What it measures"
				title="From what AI says to what you do"
				lede="Six readings, taken every day, behind every page below. Each one shows where you stand and what to do next."
				ruled
			>
				<NumberedGrid points={CAPABILITIES} />
			</HubSection>
			<HubSection
				label="By team"
				title="Built for how your team works"
				lede="The same answers, with a different question for each team. Pick yours."
			>
				<TagCards cards={teams} />
			</HubSection>
			<JourneySplit label="Answer and generative engine optimization" title="How buyers find things now">
				<p>
					A buyer used to type a few words and choose from a list of links. Many now ask a full question and read{" "}
					<strong>one answer</strong>.
				</p>
				<p>
					That answer names a few brands and quotes a few pages. <strong>Answer engine optimization</strong> and{" "}
					<strong>generative engine optimization</strong> are the work of being one of those brands, on the strength of
					pages an AI tool can read and trust.
				</p>
				<p>
					CiteRank.com asks your buyers' questions every day, keeps each answer, and turns what changed into{" "}
					<strong>a short list of work</strong>.
				</p>
			</JourneySplit>
			<HubSection
				label="Explore CiteRank.com"
				title="Everything that sits behind these pages"
				lede="See the whole product, connect your own data, or start from your industry."
			>
				<LinkRow links={ONWARD} />
			</HubSection>
			<PlanBand
				title="Start tracking what AI says about you"
				text="Pick the plan that fits your team and read your first answers the same day."
			/>
			<CompareBand />
			<ClosingBand />
		</PageShell>
	);
}
