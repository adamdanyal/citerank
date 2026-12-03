import { createFileRoute, Link } from "@tanstack/react-router";
import { CLOUD_ENTRY_PRICE_USD } from "@workspace/config/plans";
import { Compare } from "@/components/citerank/pricing/compare";
import { Closing } from "@/components/citerank/v2/closing";
import { Faq } from "@/components/citerank/v2/faq";
import { INCLUDED } from "@/components/citerank/v2/included";
import { BODY, HEADING, LINK, LiftedRows, PanelHead } from "@/components/citerank/v2/kit";
import { PlanTable } from "@/components/citerank/v2/pricing";
import { PageHead, PageShell, PanelSection } from "@/components/citerank/v2/shell";
import { PRICING_FAQS } from "@/lib/faqs";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, ogMeta } from "@/lib/seo";

const title = "Pricing: AI Visibility Tracker Plans · CiteRank.com";
const description = `CiteRank.com is a self-serve AI visibility tracker from $${CLOUD_ENTRY_PRICE_USD}/mo, with off-site AEO and custom plans on request.`;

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

/* The plans first, then what every plan includes, the detail, the objections and the offer again. */
function PricingPage() {
	return (
		<PageShell>
			<PageHead title="AI visibility tracker pricing" lede="Start in minutes. Cancel any time." />

			<PanelSection>
				<h2 className="sr-only">Plans</h2>
				<PlanTable from="pricing" />
				<div className="mt-12">
					<LiftedRows
						ticked={false}
						items={[
							{
								title: "Off-site AEO",
								body: (
									<>
										We place guest articles every month on the sites AI already cites.{" "}
										<Link to="/off-site-aeo" className={`${LINK} whitespace-nowrap text-ink`}>
											See off-site AEO
										</Link>
									</>
								),
							},
							{
								title: "Custom",
								body: (
									<>
										More brands, custom prompt limits, higher sampling rates, and more models.{" "}
										<a
											href="mailto:team@citerank.com?subject=Custom%20plan"
											className={`${LINK} whitespace-nowrap text-ink`}
										>
											Email us
										</a>
									</>
								),
							},
						]}
					/>
				</div>
			</PanelSection>

			<PanelSection>
				<PanelHead title="What every plan includes" className="max-w-[46rem]" />
				<div className="mt-12">
					<LiftedRows items={INCLUDED} />
				</div>
				<p className={`${BODY} mt-10 text-zinc-600`}>
					Want it done for you?{" "}
					<Link to="/off-site-aeo" className={`${LINK} text-ink`}>
						Off-site AEO
					</Link>{" "}
					places guest articles on the sites AI cites, alongside any plan.
				</p>
			</PanelSection>

			<PanelSection>
				<h2 className={`${HEADING} sr-only`}>Compare every plan</h2>
				<Compare />
			</PanelSection>

			<Faq items={PRICING_FAQS} />
			<Closing from="marketing-pricing-closing" />
		</PageShell>
	);
}
