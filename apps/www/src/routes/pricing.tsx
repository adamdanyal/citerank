import { createFileRoute } from "@tanstack/react-router";
import { AddOns } from "@/components/citerank/pricing/add-ons";
import { Compare } from "@/components/citerank/pricing/compare";
import { PlanExtras } from "@/components/citerank/pricing/extras";
import { GrowthPanel } from "@/components/citerank/pricing/growth-panel";
import { PricingPlans } from "@/components/citerank/pricing/plans";
import { FitOrNot, StartSteps } from "@/components/citerank/pricing/start-and-fit";
import { ProductSteps } from "@/components/citerank/pricing/steps";
import { Faq } from "@/components/citerank/v2/faq";
import { DISPLAY, LEAD, PANEL, Page } from "@/components/citerank/v2/kit";
import { PageShell, PanelSection } from "@/components/citerank/v2/shell";
import { CUSTOM_PLAN, ENTRY_PLAN, STARTER_PLAN, TOP_PLAN, usd, YEARLY_PERCENT_OFF } from "@/data/product";
import { PRICING_FAQS } from "@/lib/faqs";
import { HOME_REPORT_ID } from "@/lib/report";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

const title = "Pricing: AI Visibility Platform Plans · CiteRank.com";
const description = `CiteRank.com plans: ${ENTRY_PLAN.name} at ${usd(ENTRY_PLAN.monthlyUsd)} a month, ${STARTER_PLAN.name} at ${usd(STARTER_PLAN.monthlyUsd)}, ${TOP_PLAN.name} at ${usd(TOP_PLAN.monthlyUsd)}, and custom plans from ${usd(CUSTOM_PLAN.fromMonthlyUsd)}. Your first check is free, with no card.`;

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

/* The plans first, then every limit side by side, the cost beside other tools, the add-ons, what the product does and holds, the objections and the growth panel as the last word. */
function PricingPage() {
	return (
		<PageShell>
			<section className={`${PANEL} pt-12 pb-9 text-center sm:pt-16 sm:pb-12 lg:pt-24 lg:pb-18`}>
				<Page>
					<h1 className={`${DISPLAY} mx-auto max-w-[18ch] text-ink`}>Pricing for brands and agencies</h1>
					<p data-speakable className={`${LEAD} mx-auto mt-6 max-w-[58ch] text-zinc-600`}>
						{ENTRY_PLAN.name} is {usd(ENTRY_PLAN.monthlyUsd)} a month, {STARTER_PLAN.name}{" "}
						{usd(STARTER_PLAN.monthlyUsd)} and {TOP_PLAN.name} {usd(TOP_PLAN.monthlyUsd)}. Your first check is free with
						no card, and paying yearly saves {YEARLY_PERCENT_OFF}%.
					</p>
					<div className="mt-9">
						<PricingPlans />
					</div>
				</Page>
			</section>

			<PanelSection>
				<StartSteps />
			</PanelSection>

			<PanelSection>
				<Compare />
			</PanelSection>

			<PanelSection id="add-ons">
				<AddOns />
			</PanelSection>

			<PanelSection>
				<ProductSteps />
			</PanelSection>

			<PanelSection>
				<PlanExtras />
			</PanelSection>

			<PanelSection>
				<FitOrNot />
			</PanelSection>

			<Faq items={PRICING_FAQS} />
			<PanelSection id={HOME_REPORT_ID}>
				<GrowthPanel />
			</PanelSection>
		</PageShell>
	);
}
