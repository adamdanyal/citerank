import { createFileRoute, notFound } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { ACTION, CARD, LINK, PANEL, PANEL_PAD, Page } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { Faq } from "@/components/faq";
import { CiteRankCta, DOC, DOC_HEAD, DOC_TEXT, GuideHead, PROSE, RailNav, Steps } from "@/components/pillar";
import { type AiSearchEngine, aiSearchEngines, getAiSearchEngine } from "@/data/ai-search-engines";
import { allTools } from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import { breadcrumbJsonLd, canonicalUrl, faqJsonLd, howToJsonLd, ogMeta } from "@/lib/seo";
import { SIGN_UP_BUTTON } from "@/lib/sign-up";
import { useSiteMenu } from "@/lib/site-menu";

/* A guide's address names its engine as the product names its AI tool, so a guide knows whether that tool runs today. */
function isSoon(e: AiSearchEngine): boolean {
	return allTools().some((tool) => tool.id === e.slug && tool.soon);
}

/*
 * What a guide says about our tracking while its engine is not running yet: the
 * answer to "do you track it", the text of the tracking card, and the AI tool
 * whose tracker page the card links to. Copilot and Claude can each be tracked
 * another way today, so theirs differ.
 */
function untilTracked(e: AiSearchEngine): { answer: string; card: string; tracker: string } {
	if (e.slug === "copilot") {
		return {
			answer:
				"No. The Copilot app now asks visitors to sign in, so CiteRank.com tracks Bing AI Mode instead. That is Microsoft's AI answer in Bing, built on the same index. You see how it mentions and cites your brand.",
			card: e.tracking,
			tracker: "bing-ai-mode",
		};
	}
	if (e.slug === "claude") {
		return {
			answer:
				"Yes, on the Custom plan only. There CiteRank.com asks Claude through Anthropic's own API, with web search on, and records whether it names and cites your brand. Tracking for the Claude app itself is coming soon.",
			card: "On the Custom plan, CiteRank.com asks Claude your prompts through Anthropic's own API, with web search on, and records its mentions, citations and sentiment toward your brand. Tracking for the Claude app itself is coming soon, and it is not available today.",
			tracker: e.slug,
		};
	}
	return {
		answer: `Not yet: CiteRank.com does not track ${e.name} today, and tracking for it is coming soon. Its tracker page on this site has a button that asks us to tell you when it is ready. The steps in this guide work without it.`,
		card: `CiteRank.com does not track ${e.name} yet. Tracking is coming soon, and it is not available today. On the ${e.name} tracker page you can ask us to tell you when it is ready.`,
		tracker: e.slug,
	};
}

function engineFaqs(e: AiSearchEngine): FaqItem[] {
	const [first, second, third] = e.steps.map((step) =>
		step.name.replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase()),
	);
	return [
		{
			question: `How do I get my brand mentioned in ${e.name}?`,
			answer: `To get your brand mentioned in ${e.name}, the first of ${e.steps.length} steps is to ${first}. The second step is to ${second}. The third step is to ${third}.`,
		},
		{
			question: `Does CiteRank.com track ${e.name}?`,
			answer: isSoon(e)
				? untilTracked(e).answer
				: `Yes. CiteRank.com tracks ${e.name} for the prompts you choose. It records whether each answer mentions your brand and whether it cites your website. You see where your brand appears and where it is missing.`,
		},
	];
}

export const Route = createFileRoute("/ai-search/$slug")({
	loader: ({ params }) => {
		const e = getAiSearchEngine(params.slug);
		if (!e) throw notFound();
		const related = (e.related ?? [])
			.map((slug) => aiSearchEngines.find((x) => x.slug === slug))
			.filter((x): x is AiSearchEngine => Boolean(x));
		return { engine: e, related };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const e = loaderData.engine;
		const title = `How to Appear in ${e.name} · CiteRank.com`;
		const description = e.short;
		const path = `/ai-search/${e.slug}`;
		return {
			meta: [{ title }, { name: "description", content: description }, ...ogMeta({ title, description, path })],
			links: [{ rel: "canonical", href: canonicalUrl(path) }],
			scripts: [
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "AI Search", path: "/ai-search" },
					{ name: e.name, path },
				]),
				howToJsonLd({
					name: `How to appear in ${e.name}`,
					description: e.short,
					steps: e.steps,
				}),
				faqJsonLd(engineFaqs(e)),
			],
		};
	},
	component: EnginePage,
});

function EnginePage() {
	const { engine, related } = Route.useLoaderData() as {
		engine: AiSearchEngine;
		related: AiSearchEngine[];
	};
	const signupUrl = cloudSignupUrl("marketing-page-cta");
	const { trackers } = useSiteMenu();
	const until = isSoon(engine) ? untilTracked(engine) : undefined;
	const tracker = until ? allTools().find((tool) => tool.id === until.tracker) : undefined;
	const trackerHref = tracker ? trackers[tracker.id] : undefined;
	/* An engine that runs offers sign-up. One that does not offers its tracker page, and nothing where that page is not listed. */
	const cardLink = until
		? tracker && trackerHref && { href: trackerHref, label: `${tracker.label} tracker` }
		: { href: signupUrl, label: SIGN_UP_BUTTON };
	return (
		<PageShell>
			<article>
				<GuideHead
					back={{ href: "/ai-search", label: "AI search guides" }}
					title={`How to appear in ${engine.name}`}
					lede={engine.short}
				>
					<a href={signupUrl} className={ACTION}>
						{SIGN_UP_BUTTON}
					</a>
				</GuideHead>

				<section className={`${PANEL} ${PANEL_PAD}`}>
					<Page className={DOC}>
						<div className={`${DOC_TEXT} lg:row-start-1`}>
							<div className="space-y-4">
								{engine.intro.map((p) => (
									<p key={p.slice(0, 32)} className={PROSE}>
										{p}
									</p>
								))}
							</div>

							<h2 className={`${DOC_HEAD} mt-14`}>How to improve your odds</h2>
							<Steps steps={engine.steps} />

							<div className={`${CARD} mt-14`}>
								<h2 className={DOC_HEAD}>Tracking your visibility in {engine.name}</h2>
								<p className={`${PROSE} mt-3`}>{until ? until.card : engine.tracking}</p>
								{cardLink ? (
									<p className="mt-5">
										<a href={cardLink.href} className={`${LINK} font-medium text-ink`}>
											{cardLink.label}
										</a>
									</p>
								) : null}
							</div>
						</div>

						<RailNav
							label="Other engines"
							links={related.map((r) => ({ href: `/ai-search/${r.slug}`, label: r.name }))}
						/>
					</Page>
				</section>
			</article>

			<Faq items={engineFaqs(engine)} />
			<CiteRankCta />
		</PageShell>
	);
}
