import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/footer";
import { Faq } from "@/components/home/faq";
import { HOME_FONT_CLASS, HomeStyles } from "@/components/home/styles";
import { Navbar } from "@/components/navbar";
import { OffSiteCTA, OffSiteHero, OffSitePricing, OffSiteProcess, OffSiteValue } from "@/components/off-site-aeo";
import { OFFSITE_FAQS } from "@/lib/faqs";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, offSiteServiceJsonLd, ogMeta } from "@/lib/seo";

const title = "Off-Site AEO: Get Cited by AI on High-Authority Sites · CiteRank.com";
const description =
	"Managed off-site AEO: we place guest articles on high-authority (DR20 to DR60+) sites so AI answer engines cite your brand. Placements target your gaps, refresh monthly and come with a report.";

export const Route = createFileRoute("/off-site-aeo")({
	head: () => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({ title, description, path: "/off-site-aeo" }),
		],
		links: [{ rel: "canonical", href: canonicalUrl("/off-site-aeo") }],
		scripts: [
			breadcrumbJsonLd([
				{ name: "Home", path: "/" },
				{ name: "Off-Site AEO", path: "/off-site-aeo" },
			]),
			faqJsonLd(OFFSITE_FAQS),
			offSiteServiceJsonLd(),
		],
	}),
	component: OffSiteAeoPage,
});

function OffSiteAeoPage() {
	return (
		<div className={`${HOME_FONT_CLASS} min-h-screen bg-white antialiased`}>
			<HomeStyles />
			<Navbar />
			<main>
				<OffSiteHero />
				<OffSiteValue />
				<OffSiteProcess />
				<OffSitePricing />
				<Faq items={OFFSITE_FAQS} />
				<OffSiteCTA />
			</main>
			<Footer />
		</div>
	);
}
