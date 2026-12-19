import { createFileRoute } from "@tanstack/react-router";
import type { ComponentProps } from "react";
import { Faq } from "@/components/citerank/v2/faq";
import { SKIP_LINK } from "@/components/citerank/v2/shell";
import { Footer } from "@/components/footer";
import { AgentsWrite, Connect } from "@/components/home/agents-write";
import { Announcement } from "@/components/home/announcement";
import { AppMap } from "@/components/home/app-map";
import { ClosingPanel } from "@/components/home/closing-panel";
import { FourSteps } from "@/components/home/four-steps";
import { Hero } from "@/components/home/hero";
import { Industries } from "@/components/home/industries";
import { PriceComparison } from "@/components/home/price-comparison";
import { ReportPopup } from "@/components/home/report-popup";
import { Reviews } from "@/components/home/reviews";
import { SOLUTION_STEPS } from "@/components/home/steps";
import { HOME_FONT_CLASS, HomeStyles } from "@/components/home/styles";
import { Tools } from "@/components/home/tools";
import { Navbar } from "@/components/navbar";
import { PlatformUsersStrip } from "@/components/site-page-kit";
import { getHeroVariant } from "@/data/hero-variants";
import { ENTRY_PLAN, toolsOnSale } from "@/data/product";
import { useAiReferral } from "@/lib/ai-referral";
import { HOME_FAQS } from "@/lib/faqs";
import {
	BRAND_SHARE_IMAGE,
	canonicalUrl,
	faqJsonLd,
	homePageJsonLd,
	howToJsonLd,
	ogMeta,
	SITE_NAME,
	softwareApplicationJsonLd,
	trackedEnginesJsonLd,
} from "@/lib/seo";

const title = `${SITE_NAME} · AI Visibility Platform`;
// The shared SITE_DESCRIPTION is a terse fallback for pages without their own
// copy. The homepage takes the largest share of search clicks and is the page
// answer engines cite most, so it gets a full-width description of its own.
const description = `CiteRank.com is an AEO platform: track your brand in ChatGPT, Gemini and Google’s AI, see what to fix, and let our AI agents write your pages. From $${ENTRY_PLAN.monthlyUsd}/mo.`;

const ENGINES = toolsOnSale().map((tool) => ({ model: tool.icon ?? tool.id, label: tool.label }));

// The column every part of this page keeps to, given to the one part drawn for the wider pages.
const HOME_WRAP = "mx-auto w-full max-w-6xl px-4 md:px-6";

export const Route = createFileRoute("/")({
	// Passes every other param through untouched: ad clicks carry gclid and UTM
	// tags that the conversion tags read from the landing URL.
	validateSearch: (search: Record<string, unknown>): { v?: unknown } => search,
	head: () => ({
		meta: [
			{ title },
			{ name: "description", content: description },
			...ogMeta({
				title,
				description,
				path: "/",
				image: BRAND_SHARE_IMAGE,
				imageHeight: 628,
			}),
		],
		links: [{ rel: "canonical", href: canonicalUrl("/") }],
		// The page entity and the engine list come first: they name what this page
		// is about and resolve every engine it mentions to a real product, which is
		// what an answer engine reads before deciding the page answers a question.
		scripts: [
			homePageJsonLd(ENGINES),
			softwareApplicationJsonLd(),
			trackedEnginesJsonLd(ENGINES),
			howToJsonLd({
				name: `How ${SITE_NAME} works`,
				description: `The three steps ${SITE_NAME} repeats every day, from finding the questions to drafting the fix.`,
				steps: SOLUTION_STEPS.map((step) => ({ name: step.title, text: step.body })),
			}),
			faqJsonLd(HOME_FAQS),
		],
	}),
	component: HomePage,
});

function aiReferralHero(assistant: string): ComponentProps<typeof Hero> {
	return {
		title: `Get customers from ${assistant}`,
		lede: `You found us through ${assistant}. CiteRank.com shows how AI tools talk about your brand, which sources they trust, and what to change so they recommend you too.`,
		from: "marketing-ai-referral",
	};
}

/*
 * In order: the promise over the one box that starts a free report, who uses
 * the platform, the way in as four steps, every section of the app by its own
 * name, the pages the agents write, the AI tools covered and what they cost
 * beside other tools, the product inside a visitor's own AI apps, the
 * industries it is used in, what AI tools say about it, the remaining objections, and the box a last time. The
 * free report is offered once more in a window over the page.
 */
function HomePage() {
	const explicit = getHeroVariant(Route.useSearch().v);
	const [referral] = useAiReferral();
	const variant = explicit ?? (referral ? aiReferralHero(referral.assistant) : undefined);
	return (
		<div className={`${HOME_FONT_CLASS} min-h-screen bg-white antialiased`}>
			<HomeStyles />
			<a href="#content" className={SKIP_LINK}>
				Skip to content
			</a>
			<Announcement />
			<Navbar />
			<main id="content">
				<Hero {...variant} />
				<div className="cr-v2">
					<PlatformUsersStrip />
				</div>
				<FourSteps />
				<AppMap />
				<AgentsWrite />
				<Tools />
				<PriceComparison />
				<Connect />
				<Industries />
				<Reviews />
				<div className="cr-v2 border-t border-zinc-200/80">
					<Faq items={HOME_FAQS} wrap={HOME_WRAP} />
				</div>
				<ClosingPanel />
			</main>
			<Footer />
			<ReportPopup />
		</div>
	);
}
