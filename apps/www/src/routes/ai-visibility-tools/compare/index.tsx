import { createFileRoute } from "@tanstack/react-router";
import { BODY, INDEX_CARD, LIST_CARD, PANEL, PANEL_PAD, Page, PanelHead, SUBHEAD } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import {
	CiteRankCta,
	DirectoryHero,
	DirectorySection,
	DirectoryUpdated,
	FOCUS,
	Matchup,
	ROW,
	ROW_LINK,
	SPLIT,
	SPLIT_BODY,
	SPLIT_HEAD,
} from "@/components/directory-shell";
import { Faq } from "@/components/faq";
import { CITERANK_COLUMN, FeatureTable, toolColumn } from "@/components/feature-mark";
import {
	type Competitor,
	comparePairSlug,
	comparePairs,
	compareSetSlug,
	compareSets,
	DIRECTORY_UPDATED,
	getCompetitorBySlug,
} from "@/lib/competitors";
import { COMPARE_FAQS } from "@/lib/faqs";
import {
	breadcrumbJsonLd,
	canonicalUrl,
	collectionPageJsonLd,
	faqJsonLd,
	itemListJsonLd,
	modifiedTimeMeta,
	ogMeta,
} from "@/lib/seo";

const title = "Compare AI Visibility Tools Head-to-Head · CiteRank.com";
const description =
	"Head-to-head comparisons of the leading AI visibility platforms and SEO suites (Profound, Peec AI, Ahrefs Brand Radar, HubSpot AEO, Semrush, Scrunch, and more), feature by feature, with CiteRank.com included for reference.";

/* Built on demand so the tool data stays out of the client entry bundle. */
function sets() {
	return compareSets.map((tools) => ({
		names: tools.map((t) => t.name),
		path: `/ai-visibility-tools/compare/${compareSetSlug(tools)}`,
	}));
}

function pairs() {
	return comparePairs.map(([a, b]) => ({
		names: [a.name, b.name],
		path: `/ai-visibility-tools/compare/${comparePairSlug(a, b)}`,
	}));
}

/* The five tools AI answers name most often for this market, in that order. */
const ENGINE_TABLE_SLUGS = ["semrush-ai-toolkit", "profound", "peec-ai", "ahrefs-brand-radar", "otterly-ai"];

function engineTools() {
	return ENGINE_TABLE_SLUGS.map((slug) => getCompetitorBySlug(slug)).filter((tool): tool is Competitor =>
		Boolean(tool),
	);
}

function listItems(entries: { names: string[]; path: string }[]) {
	return entries.map((entry) => ({ name: entry.names.join(" vs "), path: entry.path }));
}

export const Route = createFileRoute("/ai-visibility-tools/compare/")({
	loader: () => ({ items: [...listItems(sets()), ...listItems(pairs())] }),
	head: ({ loaderData }) => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: "/ai-visibility-tools/compare" }),
			...modifiedTimeMeta(DIRECTORY_UPDATED),
		],
		links: [{ rel: "canonical", href: canonicalUrl("/ai-visibility-tools/compare") }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "AI Visibility Tool Directory", path: "/ai-visibility-tools" },
				{ name: "Compare", path: "/ai-visibility-tools/compare" },
			]),
			itemListJsonLd(loaderData?.items ?? []),
			collectionPageJsonLd({
				title,
				description,
				path: "/ai-visibility-tools/compare",
				dateModified: DIRECTORY_UPDATED,
			}),
			faqJsonLd(COMPARE_FAQS),
		],
	}),
	component: CompareHub,
});

function CompareHub() {
	return (
		<PageShell>
			<DirectoryHero
				back
				title="AI visibility tools, head-to-head"
				lead="Weighing the AI visibility tools against each other? These side-by-side breakdowns compare tracking, analytics, and pricing across the funded AEO platforms and the SEO suites that added AI search monitoring, and show where CiteRank.com fits in."
			>
				<DirectoryUpdated />
			</DirectoryHero>
			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page className={SPLIT}>
					<div className={SPLIT_HEAD}>
						<PanelHead title="Compare several at once" />
					</div>
					<ul className={`${SPLIT_BODY} ${LIST_CARD}`}>
						{sets().map((set) => (
							<li key={set.path} className={ROW}>
								<a href={set.path} className={`${SUBHEAD} group block rounded-sm py-6 text-ink lg:py-8 ${FOCUS}`}>
									<Matchup names={set.names} />
								</a>
							</li>
						))}
					</ul>
				</Page>
			</section>
			<DirectorySection title="Pick a matchup" pad="wide">
				<ul className={`${INDEX_CARD} grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3`}>
					{pairs().map((pair) => (
						<li key={pair.path} className={ROW}>
							<a href={pair.path} className={ROW_LINK}>
								<Matchup names={pair.names} />
							</a>
						</li>
					))}
				</ul>
			</DirectorySection>
			<DirectorySection
				title="Which AI engines each tool tracks"
				lede={
					<p className={`${BODY} text-zinc-600`}>
						ChatGPT, Gemini, Perplexity and seven more AI engines, and which of them the five most-named tools and
						CiteRank.com track.
					</p>
				}
				pad="wide"
			>
				<FeatureTable columns={[...engineTools().map(toolColumn), CITERANK_COLUMN]} groups={["engines"]} />
			</DirectorySection>
			<Faq items={COMPARE_FAQS} />
			<CiteRankCta />
		</PageShell>
	);
}
