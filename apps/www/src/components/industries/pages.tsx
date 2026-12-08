import { Link } from "@tanstack/react-router";
import {
	GitFork,
	Lightbulb,
	Link2,
	type LucideIcon,
	MessageSquareText,
	Minus,
	Plus,
	TrendingUp,
	Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { GrowthPanel } from "@/components/citerank/pricing/growth-panel";
import {
	ACTION_QUIET,
	BAND_PAD,
	BODY,
	DISPLAY_S,
	FOCUS,
	HEADING,
	LEAD,
	PANEL,
	PANEL_PAD,
	PANEL_TINT,
	Page,
	SMALL,
} from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { ClosingBand, HeroActions, PillLabel, PlatformUsersStrip, TrialLink } from "@/components/site-page-kit";
import { Eyebrow, Marked } from "@/components/solutions/blocks";
import type { Industry, StandardIndustry } from "@/data/industries";
import type { FaqItem } from "@/lib/faqs";
import { TRIAL_NOTE } from "@/lib/sign-up";
import { IndustryBlocks } from "./blocks";
import { IndustryVisual } from "./visual";

const FROM = "marketing-page-cta";

/* Every industry's h1 opens on the same three words, and they carry the marker stripe. */
const MARK = "AI search visibility";

/* The five readings stand in one order on every page; the fifth is either the visits or the competitors. */
const READING_ICONS: LucideIcon[] = [MessageSquareText, GitFork, Link2, Lightbulb];
const FIFTH_ICONS: Record<string, LucideIcon> = { "Compare with competitors": Users };

/* One word for each step of the routine, beside its number. */
const STEP_WORDS = ["Find", "Track", "Close", "Watch"];

/* A section's opening on these pages: a pill, the head and at most one line, held to a reading width. */
function Intro({ label, title, lede }: { label: ReactNode; title: string; lede?: string }) {
	return (
		<div className="max-w-[47.5rem]">
			<PillLabel>{label}</PillLabel>
			<h2 className={`${HEADING} mt-5 text-ink`}>{title}</h2>
			{lede ? <p className={`${LEAD} mt-5 max-w-[40rem] text-zinc-600`}>{lede}</p> : null}
		</div>
	);
}

const SUMMARY = `flex cursor-pointer list-none items-start justify-between gap-5 rounded-sm text-[1.0625rem] leading-[1.4] font-semibold text-ink select-none [&::-webkit-details-marker]:hidden ${FOCUS}`;

/* The questions in one centred column, a white card each. Every answer stands open, and a visitor can fold one away. */
function FaqColumn({ items }: { items: FaqItem[] }) {
	if (items.length === 0) return null;
	return (
		<section id="questions" className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<div className="text-center">
					<h2 className={`${HEADING} text-ink`}>FAQ</h2>
					<p className={`${BODY} mt-2 text-zinc-600`}>Frequently asked questions.</p>
				</div>
				<div className="mx-auto mt-10 flex max-w-[39.25rem] flex-col gap-4">
					{items.map((item) => (
						<details
							key={item.question}
							open
							className="group rounded-[10px] bg-white px-5 py-5 ring-1 ring-zinc-200 sm:px-6"
						>
							<summary className={SUMMARY}>
								<h3 className="min-w-0">{item.question}</h3>
								<span
									aria-hidden="true"
									className="grid size-6 shrink-0 place-items-center rounded-full text-zinc-700 ring-1 ring-zinc-400"
								>
									<Plus className="size-3.5 group-open:hidden" />
									<Minus className="hidden size-3.5 group-open:block" />
								</span>
							</summary>
							<p className={`${BODY} mt-3 text-zinc-600 sm:pr-10`}>{item.answer}</p>
						</details>
					))}
				</div>
			</Page>
		</section>
	);
}

/*
 * An industry's page, in order: the offer beside the questions people ask there,
 * why AI answers matter in that field, what the product measures, who it is for,
 * the routine, the offer again, the AI tools it tracks, what grows, the
 * questions, and the sign-up.
 */
export function IndustryPage({ industry }: { industry: Industry }) {
	return (
		<PageShell>
			<section className={`${PANEL} pt-12 pb-12 sm:pt-14 sm:pb-16 lg:pt-18 lg:pb-22`}>
				<Page className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14">
					{/* On a phone the words take the first screen, so they paint first and the picture comes under them. */}
					<div className="min-w-0 max-sm:flex max-sm:min-h-[calc(100svh-6.5625rem)] max-sm:flex-col max-sm:justify-center">
						<Eyebrow>{industry.name}</Eyebrow>
						<h1 className={`${DISPLAY_S} mt-5 max-w-[17ch] text-ink`}>
							<Marked title={industry.title} mark={MARK} />
						</h1>
						<p data-speakable className={`${LEAD} mt-6 max-w-[50ch] text-zinc-600`}>
							{industry.lede}
						</p>
						<div className="mt-8">
							<HeroActions from={FROM} quiet={{ href: "/support", label: "Contact us" }} />
						</div>
						{"audiences" in industry && industry.audiences.length > 0 ? (
							<ul aria-label="Who it is for" className="mt-8 flex flex-wrap gap-2">
								{industry.audiences.map((audience) => (
									<li
										key={audience}
										className="rounded-full bg-white px-3 py-1.5 text-[0.8125rem] leading-4 text-zinc-700 ring-1 ring-zinc-200"
									>
										{audience}
									</li>
								))}
							</ul>
						) : null}
					</div>
					<IndustryVisual industry={industry} />
				</Page>
			</section>

			{"blocks" in industry ? <IndustryBlocks blocks={industry.blocks} /> : <StandardSections industry={industry} />}

			<section className={`${PANEL_TINT} ${BAND_PAD}`}>
				<Page>
					<div className="grid grid-cols-[minmax(0,1fr)] gap-8 rounded-[26px] bg-white p-7 shadow-[0_20px_55px_rgb(26_25_23/0.07)] ring-1 ring-zinc-200 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:p-13">
						<div className="min-w-0">
							<PillLabel>{industry.name}</PillLabel>
							<h2 className={`${HEADING} mt-5 max-w-[24ch] text-ink`}>{industry.closing.title}</h2>
							<p className={`${LEAD} mt-4 max-w-[43rem] text-zinc-600`}>{industry.closing.text}</p>
						</div>
						<div className="min-w-0">
							<div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
								<TrialLink from={FROM} />
								<Link to="/pricing" className={ACTION_QUIET}>
									See pricing
								</Link>
							</div>
							<p className={`${SMALL} mt-3 text-zinc-600 max-sm:text-center`}>{TRIAL_NOTE}</p>
						</div>
					</div>
				</Page>
			</section>

			{"blocks" in industry ? null : <PlatformUsersStrip />}

			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<GrowthPanel from={FROM} />
				</Page>
			</section>

			<FaqColumn items={industry.faqs} />
			<ClosingBand from={FROM} />
		</PageShell>
	);
}

/* The outline most industries share: why it matters, what is measured, who it is for and the routine. */
function StandardSections({ industry }: { industry: StandardIndustry }) {
	return (
		<>
			{industry.opening ? <IndustryBlocks blocks={industry.opening} /> : null}
			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<Intro label="What has changed" title={industry.why.title} lede={industry.why.lede} />
					<ol className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-[1.125rem] lg:mt-13 lg:grid-cols-3">
						{industry.why.cards.map((card, index) => (
							<li
								key={card.title}
								className="rounded-[18px] bg-white p-6 ring-1 ring-zinc-200 sm:p-7 lg:min-h-[15.5rem]"
							>
								<span
									aria-hidden="true"
									className="grid size-10 place-items-center rounded-[11px] bg-paper-3 text-[0.8125rem] leading-none font-bold text-ink"
								>
									{String(index + 1).padStart(2, "0")}
								</span>
								<h3 className="mt-9 font-heading text-[1.3125rem] leading-[1.25] font-semibold text-ink">
									{card.title}
								</h3>
								<p className="mt-3 text-[0.9375rem] leading-[1.65] text-pretty text-zinc-600">{card.text}</p>
							</li>
						))}
					</ol>
				</Page>
			</section>

			<section className={`${PANEL_TINT} ${BAND_PAD}`}>
				<Page className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
					<div className="min-w-0">
						<Eyebrow>How CiteRank.com helps</Eyebrow>
						<h2 className={`${HEADING} mt-5 text-ink`}>{industry.measure.title}</h2>
						<p className={`${LEAD} mt-5 max-w-[32rem] text-zinc-600`}>{industry.measure.lede}</p>
					</div>
					<ul className="grid min-w-0 gap-3">
						{industry.measure.cards.map((card, index) => {
							const Icon = READING_ICONS[index] ?? FIFTH_ICONS[card.title] ?? TrendingUp;
							return (
								<li
									key={card.title}
									className="grid grid-cols-[2.8125rem_minmax(0,1fr)] gap-[0.9375rem] rounded-[15px] bg-white p-[1.1875rem] ring-1 ring-zinc-200"
								>
									<span
										aria-hidden="true"
										className="grid size-[2.8125rem] place-items-center rounded-xl bg-blue-50 text-blue-800"
									>
										<Icon className="size-[1.375rem]" />
									</span>
									<div className="min-w-0">
										<h3 className="mt-px text-[1.0625rem] leading-6 font-semibold text-ink">{card.title}</h3>
										<p className="mt-1.5 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">{card.text}</p>
									</div>
								</li>
							);
						})}
					</ul>
				</Page>
			</section>

			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<Intro label="Who it is for" title={industry.segments.title} lede={industry.segments.lede} />
					<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-[1.0625rem] md:grid-cols-2 lg:mt-12">
						{industry.segments.cards.map((card) => (
							<li key={card.tag} className="rounded-[17px] bg-white p-6 ring-1 ring-zinc-200">
								<p className="w-fit rounded-full bg-blue-50 px-2.5 py-1.5 text-[0.75rem] leading-none font-semibold text-blue-800">
									{card.tag}
								</p>
								<h3 className="mt-6 font-heading text-[1.25rem] leading-[1.25] font-semibold text-ink">{card.title}</h3>
								<p className="mt-2 text-[0.875rem] leading-[1.6] text-pretty text-zinc-600">{card.text}</p>
							</li>
						))}
					</ul>
				</Page>
			</section>

			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<Intro label="From questions to action" title={industry.workflow.title} />
					<ol className="mt-10 grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[20px] bg-white ring-1 ring-zinc-200 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
						{industry.workflow.steps.map((step, index) => (
							<li
								key={step.title}
								className="border-zinc-200 p-6 max-md:border-b max-md:last:border-b-0 md:max-lg:odd:border-r md:max-lg:[&:nth-child(-n+2)]:border-b lg:min-h-[13.75rem] lg:border-r lg:last:border-r-0"
							>
								<p aria-hidden="true" className="text-[0.75rem] leading-4 text-zinc-600">
									{String(index + 1).padStart(2, "0")} — {STEP_WORDS[index]}
								</p>
								<h3 className="mt-6 text-[1.125rem] leading-6 font-semibold text-ink lg:mt-11">{step.title}</h3>
								<p className="mt-2.5 text-[0.8125rem] leading-[1.6] text-pretty text-zinc-600">{step.text}</p>
							</li>
						))}
					</ol>
				</Page>
			</section>
			{industry.more ? <IndustryBlocks blocks={industry.more} /> : null}
		</>
	);
}
