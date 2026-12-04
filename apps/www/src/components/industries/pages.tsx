import { Faq } from "@/components/citerank/v2/faq";
import { StepCards } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { CtaBand, PageIndex, PointCards, PromptCard, Section, SolutionHero } from "@/components/solutions/parts";
import type { Industry } from "@/data/industries";

const FROM = "marketing-page-cta";

/*
 * An industry's page, in order: the offer, why AI answers matter there, what
 * can be measured, who it is for, the routine, the sign-up and the FAQ.
 */
export function IndustryPage({ industry, others }: { industry: Industry; others: { href: string; title: string }[] }) {
	return (
		<PageShell>
			<SolutionHero title={industry.title} lede={industry.lede} from={FROM} />
			<Section title={industry.why.title} lede={industry.why.lede}>
				<PointCards points={industry.why.cards} />
			</Section>
			<Section title={industry.measure.title} lede={industry.measure.lede}>
				{/* Five readings and the example questions make six cells, so the grid closes on a full row. */}
				<PointCards points={industry.measure.cards}>
					<PromptCard label={industry.promptsLabel} prompts={industry.prompts} className="w-full" />
				</PointCards>
			</Section>
			<Section title={industry.segments.title} lede={industry.segments.lede}>
				<PointCards points={industry.segments.cards} className="lg:grid-cols-2" />
			</Section>
			<Section title={industry.workflow.title}>
				<StepCards
					className="lg:grid-cols-2"
					steps={industry.workflow.steps.map((step) => ({ title: step.title, body: step.text }))}
				/>
			</Section>
			<CtaBand title={industry.closing.title} text={industry.closing.text} from={FROM} />
			<Faq items={industry.faqs} />
			<PageIndex label="Other industries" items={others} />
		</PageShell>
	);
}
