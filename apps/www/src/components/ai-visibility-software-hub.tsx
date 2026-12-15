import { Link } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import type { ReactNode } from "react";
import { ENTRY_PLAN, toolNames, toolsOnSale } from "@/data/product";
import { SIGN_UP_BUTTON } from "@/lib/sign-up";
import { ACTION, ACTION_QUIET, BODY, LINK, LIST_CARD, PANEL, PANEL_PAD_WIDE, Page, SUBHEAD } from "./citerank/v2/kit";

const INLINE_LINK = `${LINK} text-ink`;
const PROSE = "max-w-[66ch]";

const FEATURES = [
	{
		title: "Cross-platform tracking",
		body: "Monitors your brand across the engines that matter: ChatGPT, Perplexity, Gemini, Bing AI Mode, and Google AI Overviews, all at once.",
	},
	{
		title: "Mention & citation analysis",
		body: "Separates being named in an answer from being cited with a link, so you can see which content earns traffic.",
	},
	{
		title: "Prompt monitoring",
		body: "Runs a defined set of prompts on a schedule, because a single check is a snapshot and AI answers shift over time.",
	},
	{
		title: "Competitor benchmarking",
		body: "Shows your share of voice against named rivals on the same prompts, the most actionable metric in AI visibility.",
	},
	{
		title: "Sentiment & accuracy",
		body: "Flags when an engine describes your brand incorrectly, so you can correct the record before buyers see it.",
	},
	{
		title: "Recommendations",
		body: "Shows the prompts and topics where you’re missing, so a vague worry becomes a concrete content to-do list.",
	},
];

function Topic({ title, children }: { title: string; children: ReactNode }) {
	return (
		<li className="grid gap-4 border-t border-zinc-200 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
			<h2 className={`${SUBHEAD} text-ink lg:col-span-4`}>{title}</h2>
			<div className={`${BODY} min-w-0 space-y-5 text-zinc-600 lg:col-span-8`}>{children}</div>
		</li>
	);
}

/*
 * The long read under the directory on /ai-visibility-tools, which provides the
 * page's hero and h1. Its topics are rows of one lifted card: the head on the
 * left, the text at a reading measure on the right.
 */
export function AiVisibilitySoftwareHub() {
	return (
		<section className={`${PANEL} ${PANEL_PAD_WIDE}`}>
			<Page>
				<ul className={LIST_CARD}>
					<Topic title="What AI visibility software does">
						<p className={PROSE}>
							AI visibility software tracks how your brand appears in AI search. It shows how often you’re mentioned,
							cited, and accurately described across ChatGPT, Perplexity, Gemini, and Google AI Overviews. It answers a
							question traditional analytics can’t: when someone asks an AI engine about your category, does it mention
							you, and is it right?
						</p>
						<p className={PROSE}>
							Instead of tracking rankings on a results page, it samples the answers themselves. It runs a defined set
							of prompts across multiple AI engines on a schedule and records what comes back. That means whether your
							brand is mentioned, whether it’s{" "}
							<a className={INLINE_LINK} href="/blog/ai-citations">
								cited with a link
							</a>
							, how it’s described, and how often competitors appear instead. Good tools roll those results into a
							share-of-voice metric and point you to where you’re missing.
						</p>
					</Topic>

					<Topic title="Why AI visibility matters now">
						<p className={PROSE}>
							Search is shifting from a list of blue links to a synthesized answer. Google now shows{" "}
							<a className={INLINE_LINK} href="/ai-search/google-ai-overviews">
								AI Overviews
							</a>{" "}
							above the results for many queries. Tools like Perplexity and ChatGPT Search resolve questions without a
							results page at all. For a growing share of searches, buyers read an answer and never click.
						</p>
						<p className={PROSE}>
							That changes the unit of visibility. There’s often no ranking to hold. There’s one answer, and your brand
							is either named in it or it isn’t. Being cited becomes the win. This is the premise of{" "}
							<a className={INLINE_LINK} href="/answer-engine-optimization">
								answer engine optimization
							</a>
							, and AI visibility software is how you measure whether it’s working.
						</p>
					</Topic>

					<Topic title="How do GEO tools differ from traditional SEO tools like Semrush and Ahrefs?">
						<p className={PROSE}>
							Traditional SEO tools track rankings on a results page. GEO tools sample the AI answers themselves and
							record mentions, citations, and competitor share. Semrush and Ahrefs have added AI tracking, as the
							Semrush AI Toolkit (from $99/mo) and Ahrefs Brand Radar (from $129/mo). Profound, Peec AI, and OtterlyAI
							focus on AI visibility tracking.
						</p>
					</Topic>

					<Topic title="Key features to look for">
						<p className={PROSE}>
							The category is young and tools vary widely. These are the capabilities that separate a genuine AI
							visibility platform from a basic prompt checker.
						</p>
						<ul className="grid gap-x-8 gap-y-6 pt-3 sm:grid-cols-2">
							{FEATURES.map((feature) => (
								<li key={feature.title}>
									<h3 className="font-sans text-lead leading-snug font-medium tracking-normal text-ink">
										{feature.title}
									</h3>
									<p className="mt-1.5">{feature.body}</p>
								</li>
							))}
						</ul>
					</Topic>

					<Topic title="Which tools track brand sentiment in ChatGPT, Perplexity, and Gemini?">
						<p className={PROSE}>
							Look for tools that report how each engine describes your brand, not just whether it names you. On this
							list, ZipTie rolls citations, mentions, and sentiment into one AI Success Score, and Gumshoe reports
							sentiment and citations. CiteRank.com tracks mentions, citations, and competitor share across ChatGPT,
							Gemini, and Perplexity, and keeps every answer in full so you can read how each one describes you.
						</p>
					</Topic>

					<Topic title="CiteRank.com’s approach">
						<p className={PROSE}>
							CiteRank.com is an AI visibility tracker. It tracks mentions, citations, and competitor share across{" "}
							{toolNames(toolsOnSale())}. Because it keeps every answer in full, you can read exactly what every metric
							is based on.
						</p>
						<p className={PROSE}>
							The market is full of opaque scoring and inflated pricing. With CiteRank.com you keep every answer and can
							export your data through the API: plans start at ${ENTRY_PLAN.monthlyUsd}/mo. To see how it compares with
							the rest of the field, read the roundup of the{" "}
							<a className={INLINE_LINK} href="/blog/best-ai-visibility-tools">
								best AI visibility tools
							</a>{" "}
							or learn{" "}
							<a className={INLINE_LINK} href="/answer-engine-optimization">
								how to track your brand in AI search
							</a>
							.
						</p>
						<div className="flex flex-col gap-3 pt-3 sm:flex-row sm:flex-wrap">
							<a href={cloudSignupUrl("marketing-page-cta")} className={ACTION}>
								{SIGN_UP_BUTTON}
							</a>
							<Link to="/pricing" className={ACTION_QUIET}>
								See pricing
							</Link>
						</div>
					</Topic>
				</ul>
			</Page>
		</section>
	);
}
