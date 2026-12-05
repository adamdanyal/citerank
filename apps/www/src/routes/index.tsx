import { createFileRoute } from "@tanstack/react-router";
import type { ComponentProps } from "react";
import { SKIP_LINK } from "@/components/citerank/v2/shell";
import { Community } from "@/components/community";
import { Footer } from "@/components/footer";
import { Allowances } from "@/components/home/allowances";
import { Announcement } from "@/components/home/announcement";
import { Closing } from "@/components/home/closing";
import { CtaStrip } from "@/components/home/cta-strip";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Modules } from "@/components/home/modules";
import { OneQuestion } from "@/components/home/one-question";
import { Plans } from "@/components/home/plans";
import { Reviews } from "@/components/home/reviews";
import { Roles } from "@/components/home/roles";
import { SOLUTION_STEPS, Solution } from "@/components/home/solution";
import { HOME_FONT_CLASS, HomeStyles } from "@/components/home/styles";
import { Tools } from "@/components/home/tools";
import { WhyNow } from "@/components/home/why-now";
import { Work } from "@/components/home/work";
import { Navbar } from "@/components/navbar";
import { getHeroVariant } from "@/data/hero-variants";
import { ENTRY_PLAN, toolsOnSale } from "@/data/product";
import { useAiReferral } from "@/lib/ai-referral";
import { HOME_FAQS } from "@/lib/faqs";
import {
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
const description = `CiteRank.com is an AEO platform: track your brand in ChatGPT, Gemini and Google’s AI, see what to do next, and let AI agents draft the pages. Plans from $${ENTRY_PLAN.monthlyUsd}/mo.`;

const ENGINES = toolsOnSale().map((tool) => ({ model: tool.icon ?? tool.id, label: tool.label }));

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
				image: "/og-cover.jpg",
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
 * In order: the offer and the product, what AI tools say about it, why it
 * matters now, the three steps, the AI tools it covers, the screens, the ways
 * to get the work done, the offer again, one question across the AI tools, who
 * uses it, what a plan allows, the price, the remaining objections, a way to
 * ask, and the offer a last time.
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
				<Reviews />
				<WhyNow />
				<Solution />
				<Tools />
				<Modules />
				<Work />
				<CtaStrip />
				<OneQuestion />
				<Roles />
				<Allowances />
				<Plans />
				<Faq items={HOME_FAQS} />
				<Community />
				<Closing />
			</main>
			<Footer />
		</div>
	);
}
