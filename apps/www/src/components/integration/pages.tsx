import { Faq } from "@/components/citerank/v2/faq";
import { BODY, LINK, StepCards } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { TagCards } from "@/components/compare/parts";
import { CtaBand, PageIndex, PointCards, Section, SolutionHero } from "@/components/solutions/parts";
import type { IndexCard, PageLink } from "@/data/compare";
import { type Integration, NOT_CONNECTED } from "@/data/integrations";
import { GlanceTable } from "./parts";

const FROM = "marketing-page-cta";

/*
 * One integration's page, in order: what it is, what it does, the steps from
 * connecting to using it, its facts at a glance, the FAQ, the sign-up and the
 * other integrations.
 */
export function IntegrationPage({ integration, others }: { integration: Integration; others: PageLink[] }) {
	const { flow } = integration;
	return (
		<PageShell>
			<SolutionHero title={integration.title} lede={integration.lede} from={FROM} />
			<Section title={integration.does.title}>
				<PointCards points={integration.does.cards} className="sm:grid-cols-2" />
			</Section>
			<Section title={flow.title} lede={flow.lede}>
				<StepCards
					steps={flow.steps.map((step) => ({ title: step.title, body: step.text }))}
					className={flow.steps.length === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3"}
				/>
			</Section>
			<Section title="At a glance" lede={integration.summary}>
				<GlanceTable rows={integration.glance} />
			</Section>
			<Faq items={integration.faqs} />
			<CtaBand title={integration.closing.title} text={integration.closing.text} from={FROM} />
			<PageIndex label="More integrations" items={others} />
		</PageShell>
	);
}

/*
 * The index, in order: the offer, a card for each integration, what is not
 * connected yet and how to ask for it, and the sign-up.
 */
export function IntegrationIndexPage({ cards }: { cards: IndexCard[] }) {
	return (
		<PageShell>
			<SolutionHero
				title="Connect CiteRank.com to the tools you use"
				lede={`${cards.length} connections, each described as it works today: what it reads, what it writes and which plan includes it.`}
				from={FROM}
			/>
			<Section title="Every integration" lede="Each card opens a page with the set-up steps and the limits.">
				<TagCards cards={cards} />
			</Section>
			<Section title="What is not connected yet" lede="Better to read it here than to find out after you sign up.">
				<PointCards points={NOT_CONNECTED} />
				<p className={`${BODY} mt-8 text-zinc-600`}>
					Need one of these, or a tool that is not listed? Email{" "}
					<a href="mailto:team@citerank.com" className={`${LINK} text-ink`}>
						team@citerank.com
					</a>{" "}
					and tell us which.
				</p>
			</Section>
			<CtaBand
				title="See what AI says about your brand"
				text="Add your website and read your first answers the same day."
				from={FROM}
			/>
		</PageShell>
	);
}
