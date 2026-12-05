import { Faq } from "@/components/citerank/v2/faq";
import { BODY, LEAD, LINK } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { CtaBand, PageIndex, PointCards, PricingLink, Section, SolutionHero } from "@/components/solutions/parts";
import {
	type ComparePageData,
	CRITERIA,
	EVERY_PLAN,
	EVERY_PLAN_LEDE,
	type IndexCard,
	OUR_FIGURES,
	WHY_US,
} from "@/data/compare";
import type { FaqItem } from "@/lib/faqs";
import { CompareHero, CompareTable, FigureTiles, TagCards, TickList } from "./parts";

const FROM = "marketing-page-cta";

/*
 * One rival's page, in order: the matchup, the answer in short with our own
 * figures, what CiteRank.com gives, what every plan includes, how the two
 * differ, the table, what the rival does well, what to check in any tool,
 * the FAQ, the sign-up and the other comparisons.
 */
export function ComparePage({ page }: { page: ComparePageData }) {
	const { rival } = page;
	return (
		<PageShell>
			<CompareHero rival={rival} lede={page.lede} checked={page.checked} from={FROM} />
			<Section title="In short">
				<p className={`${LEAD} max-w-[64ch] text-zinc-700`}>{page.shortAnswer}</p>
				<div className="mt-10">
					<FigureTiles figures={OUR_FIGURES} />
				</div>
			</Section>
			<Section title="What CiteRank.com gives you">
				<PointCards points={WHY_US} className="sm:grid-cols-2 xl:grid-cols-4" />
			</Section>
			<Section title="What every plan includes" lede={EVERY_PLAN_LEDE}>
				<TickList items={EVERY_PLAN} />
				<PricingLink label="Compare the plans" />
			</Section>
			<Section title={`How CiteRank.com and ${rival.name} differ`}>
				<PointCards points={page.differences} className="lg:grid-cols-2" />
			</Section>
			<Section
				title="Feature by feature"
				lede={`The ${rival.name} side is what its own site showed on ${page.checked}.`}
			>
				<CompareTable rival={rival} groups={page.groups} checked={page.checked} />
			</Section>
			<Section title={`What ${rival.name} does well`} lede="Each point is taken from its own site.">
				<TickList items={rival.strengths} />
			</Section>
			<Section title="What to check in any tool">
				<PointCards points={CRITERIA} />
			</Section>
			<Faq items={page.faqs} />
			<CtaBand
				title="See what AI says about your brand"
				text="Add your website and read your first answers the same day."
				from={FROM}
			/>
			<PageIndex label="More comparisons" items={page.others} />
		</PageShell>
	);
}

/*
 * The index, in order: the offer, a card for each rival, what to check in
 * any tool, the FAQ and the sign-up.
 */
export function CompareIndexPage({ cards, faqs }: { cards: IndexCard[]; faqs: FaqItem[] }) {
	return (
		<PageShell>
			<SolutionHero
				title="Compare CiteRank.com with other AI visibility tools"
				lede={`${cards.length} comparisons, each on a page of its own. A rival's price, trial and AI tools are given as its own site showed them, with the day we read it.`}
				from={FROM}
			/>
			<Section title="Pick a comparison" lede="Each card opens CiteRank.com beside one other product.">
				<TagCards cards={cards} />
				<p className={`${BODY} mt-8 text-zinc-600`}>
					Looking for another product?{" "}
					<a href="/ai-visibility-tools" className={`${LINK} text-ink`}>
						See the directory of AI visibility tools
					</a>
					.
				</p>
			</Section>
			<Section title="What to check in any tool" lede="Six things to look at, whichever product you choose.">
				<PointCards points={CRITERIA} />
			</Section>
			<Faq items={faqs} />
			<CtaBand
				title="See what AI says about your brand"
				text="Add your website and read your first answers the same day."
				from={FROM}
			/>
		</PageShell>
	);
}
