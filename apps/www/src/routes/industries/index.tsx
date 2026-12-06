import { createFileRoute } from "@tanstack/react-router";
import { ACTION_QUIET, HEADING, LEAD, LINK, PANEL, PANEL_PAD, Page, SMALL } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { ClosingBand } from "@/components/site-page-kit";
import {
	type HubCard,
	HubHero,
	type HubLink,
	HubSection,
	inSentence,
	LinkRow,
	NumberedGrid,
	PlanBand,
	TagCards,
} from "@/components/solutions/hub";
import { industries } from "@/data/industries";
import type { Point } from "@/data/solutions";
import { breadcrumbJsonLd, canonicalUrl, itemListJsonLd, ogMeta } from "@/lib/seo";

const title = "AI Search Visibility by Industry · CiteRank.com";
const description =
	"How AI answers shape decisions in your industry, and how to measure them: software, retail, consumer brands, healthcare, finance, legal, education and more.";

/* The few words over each industry's card. */
const TAGS: Record<string, string> = {
	"saas-technology": "Software",
	"ai-startups-companies": "AI products",
	"ecommerce-retail": "Shops",
	"consumer-brands-cpg": "Everyday brands",
	healthcare: "Health",
	"financial-services-banking": "Money",
	"legal-services": "Law",
	"education-edtech": "Learning",
	"manufacturing-industrial": "Making things",
	"automotive-mobility": "Getting around",
	"real-estate": "Homes",
	"travel-hospitality": "Trips",
};

export const Route = createFileRoute("/industries/")({
	loader: () => ({
		pages: industries.map(
			(industry): HubCard => ({
				href: `/industries/${industry.slug}`,
				tag: TAGS[industry.slug] ?? industry.name,
				title: industry.name,
				body: industry.summary,
				more: `Explore ${inSentence(industry.name)}`,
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

const READINGS: Point[] = [
	{ title: "The questions people ask", text: "Suggestions drawn from your own website and market." },
	{ title: "How often you are named", text: "One score for each AI tool, by topic and by question." },
	{ title: "What is recommended", text: "The brands, products or places an answer names, and how early." },
	{ title: "Who else is named", text: "Each competitor's share of the answers." },
	{ title: "Which sources are quoted", text: "The pages and sites each answer drew on." },
	{ title: "Where to grow", text: "The topics where a page of yours could be quoted and is not yet." },
];

const ONWARD: HubLink[] = [
	{
		href: "/platform",
		title: "Platform",
		text: "Every part of the product: answers, questions, sources, rivals and the work to do.",
	},
	{
		href: "/solutions",
		title: "Solutions",
		text: "How SEO, content, brand, growth and agency teams use CiteRank.com.",
	},
	{
		href: "/integration",
		title: "Integrations",
		text: "Connect Search Console, Google Analytics, your website and your AI apps.",
	},
];

/* In order: the offer, what can be learned in any field, a page for each industry, the rest of the site, the prices, and the sign-up. */
function IndustriesIndex() {
	const { pages } = Route.useLoaderData() as { pages: HubCard[] };
	return (
		<PageShell>
			<HubHero
				label="Industries"
				title="AI search visibility for every industry"
				lede={`CiteRank.com tracks how AI tools answer buyers' questions in ${pages.length} industries, from healthcare and software to shops and travel. Pick yours.`}
			/>
			<HubSection
				label="In any industry"
				title="See how AI shapes choices in your market"
				lede="People now ask AI what to buy and who to trust. These six readings show what it tells them about you."
				ruled
			>
				<NumberedGrid points={READINGS} />
			</HubSection>
			<HubSection
				label="By industry"
				title="See how AI answers work in your field"
				lede="Each page starts from the questions people ask there, and the sources AI quotes for them."
			>
				<TagCards cards={pages} />
			</HubSection>
			<HubSection
				label="Explore CiteRank.com"
				title="From what you learn to what you do"
				lede="See the whole product, find the page for your team, or connect the data you already have."
			>
				<LinkRow links={ONWARD} />
			</HubSection>
			<PlanBand
				title="Track AI answers in your industry"
				text="Measure how your brand, your rivals and your market appear in AI answers, and turn what changes into work."
			/>
			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<h2 className={`${HEADING} max-w-[16ch] text-ink`}>Scores you can check, not a black box</h2>
					<p className={`${LEAD} mt-5 max-w-[36rem] text-zinc-600`}>
						Every score opens the answers and the working behind it. See how CiteRank.com compares with other tools.
					</p>
					<a href="/compare" className={`${ACTION_QUIET} mt-8`}>
						Compare
					</a>
					<p className={`${SMALL} mt-10 text-zinc-600`}>
						Further reading:{" "}
						<a href="https://arxiv.org/abs/2311.09735" className={LINK}>
							Aggarwal and others, “GEO: Generative Engine Optimization”
						</a>
					</p>
				</Page>
			</section>
			<ClosingBand />
		</PageShell>
	);
}
