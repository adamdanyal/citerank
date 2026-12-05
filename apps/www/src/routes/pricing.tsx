import { createFileRoute } from "@tanstack/react-router";
import { AddOns } from "@/components/citerank/pricing/add-ons";
import { Compare } from "@/components/citerank/pricing/compare";
import { PricingPlans } from "@/components/citerank/pricing/plans";
import { Closing } from "@/components/citerank/v2/closing";
import { Faq } from "@/components/citerank/v2/faq";
import { DISPLAY, LEAD, PANEL, Page, PanelHead } from "@/components/citerank/v2/kit";
import { PageShell, PanelSection } from "@/components/citerank/v2/shell";
import { CUSTOM_PLAN, ENTRY_PLAN, TOP_PLAN, TRIAL, usd, YEARLY_PERCENT_OFF } from "@/data/product";
import { PRICING_FAQS } from "@/lib/faqs";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

const title = "Pricing: AI Visibility Platform Plans · CiteRank.com";
const description = `CiteRank.com plans: ${ENTRY_PLAN.name} at ${usd(ENTRY_PLAN.monthlyUsd)} a month, ${TOP_PLAN.name} at ${usd(TOP_PLAN.monthlyUsd)}, and custom plans from ${usd(CUSTOM_PLAN.fromMonthlyUsd)}. Every plan starts with a ${TRIAL.days}-day free trial.`;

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

/* The plans first, then every limit side by side, the add-ons, the objections and the offer again. */
function PricingPage() {
	return (
		<PageShell>
			<section className={`${PANEL} pt-12 pb-9 text-center sm:pt-16 sm:pb-12 lg:pt-24 lg:pb-18`}>
				<Page>
					<h1 className={`${DISPLAY} mx-auto max-w-[18ch] text-ink`}>Pricing for brands and agencies</h1>
					<p data-speakable className={`${LEAD} mx-auto mt-6 max-w-[58ch] text-zinc-600`}>
						{ENTRY_PLAN.name} is {usd(ENTRY_PLAN.monthlyUsd)} a month and {TOP_PLAN.name} is {usd(TOP_PLAN.monthlyUsd)}{" "}
						a month, with {CUSTOM_PLAN.name} billed yearly. Every plan starts with a {TRIAL.days}-day free trial, and
						paying yearly saves {YEARLY_PERCENT_OFF}%.
					</p>
					<div className="mt-9">
						<PricingPlans />
					</div>
				</Page>
			</section>

			<PanelSection>
				<Compare />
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

			<Faq items={PRICING_FAQS} />
			<Closing from="marketing-pricing-closing" />
		</PageShell>
	);
}
