import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/booking-page";
import { canonicalUrl } from "@/lib/seo";

const title = "Book an off-site AEO call · CiteRank.com";
const description = "Book a call to map your AEO gaps and plan placements on the sites AI answer engines cite.";

export const Route = createFileRoute("/off-site-aeo_/book")({
	validateSearch: (search: Record<string, unknown>): { plan?: string } =>
		typeof search.plan === "string" && search.plan ? { plan: search.plan } : {},
	head: () => ({
		meta: [{ title }, { name: "description", content: description }, { name: "robots", content: "noindex, follow" }],
		links: [{ rel: "canonical", href: canonicalUrl("/off-site-aeo/book") }],
	}),
	component: OffSiteAeoBookPage,
});

function OffSiteAeoBookPage() {
	const { plan } = Route.useSearch();
	return (
		<BookingPage
			// A display-size line break at the hyphen ("off-" / "site") reads as a typo.
			heading={
				<>
					Book an <span className="whitespace-nowrap">off-site</span> AEO call
				</>
			}
			intro="We'll map where you're invisible in AI answers today and plan the placements that fix it."
			calLink="citerank/30mins"
			// The plan reaches the booking as a note and as metadata, which Cal.com keeps whether or not the event shows its notes field.
			params={plan ? { notes: `Off-site AEO plan: ${plan}`, "metadata[plan]": plan } : undefined}
		/>
	);
}
