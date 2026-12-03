import { createFileRoute } from "@tanstack/react-router";
import { getModelMeta } from "@workspace/config/models";
import { CLOUD_ENTRY_PRICE_USD, CLOUD_PLATFORMS } from "@workspace/config/plans";
import type { ComponentProps } from "react";
import { SKIP_LINK } from "@/components/citerank/v2/shell";
import { Community } from "@/components/community";
import { Footer } from "@/components/footer";
import { Closing } from "@/components/home/closing";
import { Faq } from "@/components/home/faq";
import { Founders } from "@/components/home/founders";
import { Hero } from "@/components/home/hero";
import { HOW_IT_WORKS_STEPS, HowItWorks } from "@/components/home/how-it-works";
import { LogoStrip } from "@/components/home/logos";
import { ModelCoverage } from "@/components/home/models";
import { Pricing } from "@/components/home/pricing";
import { Reviews } from "@/components/home/reviews";
import { HOME_FONT_CLASS, HomeStyles } from "@/components/home/styles";
import { WhySwitch } from "@/components/home/why-switch";
import { Navbar } from "@/components/navbar";
import { getHeroVariant } from "@/data/hero-variants";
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

const title = `${SITE_NAME} · AI Visibility Tracker and Off-Site AEO`;
// The shared SITE_DESCRIPTION is a terse fallback for pages without their own
// copy. The homepage takes the largest share of search clicks and is the page
// answer engines cite most, so it gets a full-width description of its own.
const description = `CiteRank.com is an AEO platform: track your brand in ChatGPT, Perplexity and Gemini and see what to fix. Plans from $${CLOUD_ENTRY_PRICE_USD}/mo, plus off-site AEO done for you.`;

const ENGINES = Object.keys(CLOUD_PLATFORMS).map((model) => ({ model, label: getModelMeta(model).label }));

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
				name: `How ${SITE_NAME} tracks a brand in AI search`,
				description: `The three steps ${SITE_NAME} runs every day, from asking the engines to ranking what to fix.`,
				steps: HOW_IT_WORKS_STEPS.map((step) => ({ name: step.title, text: step.body })),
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
 * In order: the offer and the product, who uses it, the AI tools it covers,
 * what those tools say about it, the three steps, why it over a rival, the
 * price, the remaining objections, the founders' case, a way to ask, and the
 * offer again.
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
			<Navbar />
			<main id="content">
				<Hero {...variant} />
				<LogoStrip />
				<ModelCoverage />
				<Reviews />
				<HowItWorks />
				<WhySwitch />
				<Pricing />
				<Faq items={HOME_FAQS} />
				<Founders />
				<Community />
				<Closing />
			</main>
			<Footer />
		</div>
	);
}
