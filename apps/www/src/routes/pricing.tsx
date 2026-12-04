import { createFileRoute } from "@tanstack/react-router";
import { AddOns } from "@/components/citerank/pricing/add-ons";
import { Compare } from "@/components/citerank/pricing/compare";
import { Closing } from "@/components/citerank/v2/closing";
import { Faq } from "@/components/citerank/v2/faq";
import { INCLUDED } from "@/components/citerank/v2/included";
import { LEAD, LiftedRows, PanelHead } from "@/components/citerank/v2/kit";
import { PlanTable } from "@/components/citerank/v2/pricing";
import { PageHead, PageShell, PanelSection } from "@/components/citerank/v2/shell";
import { CUSTOM_PLAN, ENTRY_PLAN, FIRST_MONTH_OFFER, TOP_PLAN, TRIAL, usd, YEARLY_PERCENT_OFF } from "@/data/product";
import { PRICING_FAQS } from "@/lib/faqs";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

const title = "Pricing: AI Visibility Platform Plans · CiteRank.com";
const description = `CiteRank.com plans: ${ENTRY_PLAN.name} at ${usd(ENTRY_PLAN.monthlyUsd)} a month, ${TOP_PLAN.name} at ${usd(TOP_PLAN.monthlyUsd)}, and custom plans from ${usd(CUSTOM_PLAN.fromMonthlyUsd)}. Every plan starts with a ${TRIAL.days}-day free trial.`;

const WAYS_TO_START = [
	{
		title: `${TRIAL.days}-day free trial`,
		body: `Every plan starts with one. A card is required, and your plan begins when the ${TRIAL.days} days end.`,
	},
	{
		title: `Buy now, ${FIRST_MONTH_OFFER.percentOff}% off`,
		body: `Skip the trial, and your first month on a monthly plan costs ${FIRST_MONTH_OFFER.percentOff}% less.`,
	},
	{
		title: `Pay yearly, ${YEARLY_PERCENT_OFF}% off`,
		body: `One payment for the year: ${usd(ENTRY_PLAN.yearlyUsd)} for ${ENTRY_PLAN.name}, or ${usd(TOP_PLAN.yearlyUsd)} for ${TOP_PLAN.name}.`,
	},
];

export const Route = createFileRoute("/pricing")({
	head: () => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: "/pricing" }),
		],
		links: [{ rel: "canonical", href: canonicalUrl("/pricing") }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "Pricing", path: "/pricing" },
			]),
			faqJsonLd(PRICING_FAQS),
		],
	}),
	component: PricingPage,
});

/* The plans first, then the ways to start, the limits side by side, the add-ons, what both plans share, the objections and the offer again. */
function PricingPage() {
	return (
		<PageShell>
			<PageHead
				title="AI visibility platform pricing"
				lede={`Two plans and a custom one. Start with a ${TRIAL.days}-day free trial.`}
			/>

			<PanelSection>
				<h2 className="sr-only">Plans</h2>
				<PlanTable from="pricing" />
			</PanelSection>

			<PanelSection>
				<PanelHead title="Three ways to start" className="max-w-[46rem]" />
				<div className="mt-12">
					<LiftedRows ticked={false} items={WAYS_TO_START} />
				</div>
			</PanelSection>

			<PanelSection>
				<PanelHead title="Compare the two plans" className="max-w-[46rem]" />
				<div className="mt-12">
					<Compare />
				</div>
			</PanelSection>

			<PanelSection id="add-ons">
				<PanelHead title="Add-ons" className="max-w-[46rem]">
					<p className={`${LEAD} text-zinc-600`}>
						For {TOP_PLAN.name} and custom plans, bought from your billing settings.
					</p>
				</PanelHead>
				<div className="mt-12">
					<AddOns />
				</div>
			</PanelSection>

			<PanelSection>
				<PanelHead title="What every plan includes" className="max-w-[46rem]" />
				<div className="mt-12">
					<LiftedRows items={INCLUDED} />
				</div>
			</PanelSection>

			<Faq items={PRICING_FAQS} />
			<Closing from="marketing-pricing-closing" />
		</PageShell>
	);
}
