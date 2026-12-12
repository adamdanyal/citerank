import { DEFAULT_APP_ICON } from "@workspace/config/constants";
import { ArrowLeft, ArrowRight, ArrowUp, LineChart, ListChecks, MessageCircle, Plus, Sparkles } from "lucide-react";
import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { AppPicture } from "@/components/app-shot";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import {
	ACTION,
	ACTION_QUIET,
	BODY,
	CARD,
	CARD_LIFT,
	FOCUS,
	LINK,
	LIST_CARD,
	PANEL,
	PANEL_TINT,
	SMALL,
	SoonTag,
	StepDisc,
} from "@/components/citerank/v2/kit";
import { Closing } from "@/components/home/closing";
import { DOC_HEAD, PROSE, ROW_ACTION, ROW_LINK } from "@/components/pillar";
import {
	CARD_HEAD_HOVER,
	CompareBand,
	PreferredSourceButton,
	PreferredSourceCard,
	RISE_CSS,
	SECTION_HEAD,
	SearchBox,
	ShowWhenNoScript,
	TAG,
	useSlashFocus,
	WRAP,
} from "@/components/resources/parts";
import { ResourceShell } from "@/components/resources/shell";
import { CheckList, ClosingBand, IconTile, PillLabel, TITLE, TrialLink } from "@/components/site-page-kit";
import { allTools, FIRST_MONTH_OFFER, TOOL_COUNT, TOP_PLAN, TRIAL, usd, usdPerThousandAnswers } from "@/data/product";
import type { GlossaryCard, GlossaryIndexData, GlossaryTermData } from "@/lib/glossary-pages";
import { GLOSSARY_PATH, glossaryPath } from "@/lib/glossary-paths";
import type { CompareBandData } from "@/lib/resource-pages";

const FROM = "marketing-page-cta";
const GLOSSARY_NAME = "AI visibility glossary";
const PRODUCT_HEADING = "Where CiteRank.com shows it";
const CONTACT = "mailto:team@citerank.com?subject=Glossary";
const PER_THOUSAND = `$${usdPerThousandAnswers(TOP_PLAN).toFixed(2)}`;

/* A term page reads down one column, as wide as its head. */
const COLUMN = "mx-auto w-full max-w-[56.25rem] px-4 sm:px-6";
const BLOCK = "mt-12 first:mt-0";

/* A term can be one long word. Under 40rem the head gives way to the screen's width, so the longest of them stays whole on a phone. */
const TERM_HEAD =
	"font-heading text-[clamp(2.25rem,2.4vw+1.4rem,3rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink [overflow-wrap:break-word] max-sm:text-[length:min(2.25rem,calc((100vw_-_2rem)_/_9.4))]";

/** The price in a line under the trial, as the platform's own pages set it. */
function PriceLine() {
	return (
		<p className="text-[0.8125rem] leading-5 text-zinc-600">
			<strong className="font-semibold text-ink">{PER_THOUSAND} per 1,000 AI answers</strong> on {TOP_PLAN.name} ·{" "}
			{TOOL_COUNT} AI tools · {TRIAL.days}-day free trial
		</p>
	);
}

/* The term set on a card beside its definition, the way a slide names a subject. */
function TermCard({ term, aka }: { term: string; aka?: string[] }) {
	return (
		<div
			aria-hidden="true"
			className="relative flex aspect-[338/188] flex-col overflow-hidden rounded-[14px] bg-white p-3 ring-1 ring-zinc-200 max-sm:hidden"
		>
			<span className="absolute inset-y-0 right-0 w-3/5 [mask-image:linear-gradient(115deg,transparent_25%,black_75%)] bg-[repeating-linear-gradient(180deg,rgb(184_77_37/0.16)_0_7px,transparent_7px_14px)]" />
			<span className="relative font-heading text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em] text-ink [overflow-wrap:break-word]">
				{term}
			</span>
			{aka && aka.length > 0 ? (
				<span className="relative mt-1 text-[0.625rem] leading-4 text-zinc-600">({aka.join(", ")})</span>
			) : null}
			<span className="relative mt-auto flex items-center gap-1 text-[0.8125rem] font-semibold text-ink">
				<img src={DEFAULT_APP_ICON} alt="" width={16} height={16} className="size-4" />
				CiteRank.com
			</span>
		</div>
	);
}

function TermHead({ term, topic }: { term: GlossaryTermData["term"]; topic: string }) {
	return (
		<section className={`${PANEL} pt-10 pb-8 sm:pt-[4.5rem] sm:pb-10`}>
			<div className={`${COLUMN} rs-rise`}>
				<div className="flex items-start justify-between gap-6">
					<nav aria-label="Breadcrumb" className={`${SMALL} flex min-w-0 flex-wrap items-center gap-x-2.5 text-ink`}>
						<a href={GLOSSARY_PATH} className={`${LINK} inline-flex items-center gap-1`}>
							<ArrowLeft aria-hidden="true" className="size-3.5" />
							{GLOSSARY_NAME}
						</a>
						<span aria-hidden="true">/</span>
						<span className="font-semibold">{term.term}</span>
					</nav>
					<p className={`${SMALL} shrink-0 text-ink max-sm:hidden`}>{topic}</p>
				</div>
				<h1 className={`${TERM_HEAD} mt-10 sm:mt-[4.5rem]`}>{term.term}</h1>
				<div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-10 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
					<div>
						<p
							data-speakable
							className="rounded-[10px] bg-paper-2 px-5 py-4 text-[1.0625rem] leading-[1.6] text-zinc-700 ring-1 ring-zinc-200"
						>
							{term.short}
						</p>
						<div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
							<TrialLink from={FROM} className={`${ACTION} h-11 rounded-full px-5 text-[0.9375rem]`} />
							<a
								href="/pricing"
								className={`${LINK} inline-flex items-center gap-1 text-[0.9375rem] font-semibold text-ink`}
							>
								See all plans
								<ArrowRight aria-hidden="true" className="size-4" />
							</a>
						</div>
						<div className="mt-4">
							<PriceLine />
						</div>
					</div>
					<TermCard term={term.term} aka={term.aka} />
				</div>
			</div>
		</section>
	);
}

/** A question folded under a white row, with a round plus that turns to a cross when open. */
function TermFaq({ items }: { items: GlossaryTermData["term"]["faqs"] }) {
	if (items.length === 0) return null;
	return (
		<section id="questions" className={`${PANEL} py-16 sm:py-24`}>
			<div className="mx-auto w-full max-w-[39.25rem] px-4 sm:px-6">
				<h2 className="text-center font-heading text-[1.375rem] leading-[1.2] font-semibold text-ink">FAQ</h2>
				<p className={`${BODY} mt-3 text-center text-zinc-700`}>Frequently asked questions.</p>
				<div className="mt-12 flex flex-col gap-4">
					{items.map((item) => (
						<details key={item.question} className="group rounded-[4px] bg-white ring-1 ring-zinc-200/70">
							<summary
								className={`flex cursor-pointer list-none items-center justify-between gap-5 rounded-[4px] px-6 py-[1.125rem] text-[1.0625rem] leading-[1.4] font-semibold text-ink [&::-webkit-details-marker]:hidden ${FOCUS}`}
							>
								{item.question}
								<span
									aria-hidden="true"
									className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-paper"
								>
									<Plus className="size-4 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" />
								</span>
							</summary>
							<p className={`${BODY} px-6 pb-5 text-zinc-600`}>{item.answer}</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}

const PRODUCT_TILES = [
	{
		icon: MessageCircle,
		name: "Chat",
		text: "Ask about your own AI visibility data and get answers with their sources.",
	},
	{
		icon: LineChart,
		name: "Analytics",
		text: "Questions, visibility, mentions, citations and AI traffic beside your rivals.",
	},
	{
		icon: ListChecks,
		name: "Actions",
		text: "A ranked list of what to do next. Agents draft the changes and you approve them.",
	},
	{
		icon: Sparkles,
		name: "AI agents",
		text: "Agents with skills for reports, site checks and winning citations back.",
	},
];

/** What the product does, on one card: four parts, the AI tools it tracks, the price and the trial. */
function ProductCard() {
	return (
		<section className={`${PANEL} pb-6`}>
			<div className={COLUMN}>
				<div className={`${CARD_LIFT} rounded-[20px] p-6 sm:p-9`}>
					<p className="text-[0.75rem] leading-4 font-medium tracking-[0.08em] text-zinc-600 uppercase">CiteRank.com</p>
					<h2 className="mt-2.5 font-heading text-[clamp(1.5rem,1vw+1.2rem,2rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-ink">
						See how AI talks about you. Then change it.
					</h2>
					<p className={`${BODY} mt-3 max-w-[38rem] text-zinc-600`}>
						Read what AI answers say about your brand, learn why rivals get picked, and close the gaps with AI agents
						that work beside your team.
					</p>
					<ul className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
						{PRODUCT_TILES.map((tile) => (
							<li key={tile.name} className="flex gap-3.5 rounded-[12px] bg-paper-2 p-4 ring-1 ring-zinc-200">
								<IconTile className="bg-white">
									<tile.icon />
								</IconTile>
								<div className="min-w-0">
									<h3 className="text-[1rem] leading-6 font-semibold text-ink">{tile.name}</h3>
									<p className="mt-0.5 text-[0.84375rem] leading-[1.5] text-zinc-600">{tile.text}</p>
								</div>
							</li>
						))}
					</ul>
					<ul className="mt-5 flex flex-wrap gap-2">
						{allTools().map((tool) => (
							<li
								key={tool.id}
								className="flex items-center gap-2 rounded-full bg-white py-1 pr-3 pl-1.5 text-[0.8125rem] leading-5 text-ink ring-1 ring-zinc-200"
							>
								{tool.icon ? <AppLogo id={appIconId(tool.icon)} className="size-5" /> : <span className="size-5" />}
								{tool.label}
								{tool.soon ? (
									<SoonTag />
								) : tool.tier === "extra" ? (
									<span className="rounded-full bg-paper-2 px-1.5 text-[0.6875rem] font-medium text-zinc-600">
										Extra
									</span>
								) : null}
							</li>
						))}
					</ul>
					<div className="mt-6 border-t border-zinc-200 pt-6">
						<p className="text-[0.9375rem] leading-[1.6] text-zinc-700">
							<strong className="font-semibold text-ink">{PER_THOUSAND} per 1,000 AI answers</strong> on {TOP_PLAN.name}
							, {usd(TOP_PLAN.monthlyUsd)} a month.{" "}
							<strong className="font-semibold text-ink">{TRIAL.days}-day free trial</strong> or{" "}
							<strong className="font-semibold text-ink">{FIRST_MONTH_OFFER.percentOff}% off your first month</strong>{" "}
							with code {FIRST_MONTH_OFFER.code}.{" "}
							<a href="/ai-visibility-cost-calculator" className={`${LINK} font-semibold text-ink`}>
								Work out your cost
							</a>
						</p>
						<div className="mt-5 flex flex-col gap-3 sm:flex-row">
							<TrialLink from={FROM} arrow className={`${ACTION} rounded-full`} />
							<a href="/pricing" className={`${ACTION_QUIET} rounded-full bg-white`}>
								See all plans
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function RelatedTerms({ related }: { related: GlossaryCard[] }) {
	if (related.length === 0) return null;
	return (
		<section id="related" className={`${PANEL} pt-16 pb-10 sm:pt-20`}>
			<div className={COLUMN}>
				<div className="flex items-start gap-4">
					<span
						aria-hidden="true"
						className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-rust text-paper"
					>
						<Sparkles className="size-5" />
					</span>
					<div>
						<h2 className={SECTION_HEAD}>Related terms</h2>
						<p className={`${BODY} mt-1.5 text-zinc-700`}>Keep reading about the ideas around this one.</p>
					</div>
				</div>
				<ul className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{related.map((card) => (
						<li key={card.slug} className="flex min-w-0">
							<a
								href={glossaryPath(card.slug)}
								className={`group flex w-full flex-col rounded-[16px] bg-white p-[1.375rem] shadow-[0_4px_0_var(--color-ink)] ring-1 ring-zinc-200 transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-[3px] hover:bg-paper-2 hover:shadow-[0_7px_0_var(--color-ink)] motion-reduce:hover:translate-y-0 ${FOCUS}`}
							>
								<h3 className="font-heading text-[1.0625rem] leading-[1.3] font-semibold tracking-[-0.01em] text-ink">
									{card.term}
								</h3>
								<p className="mt-2.5 mb-4 text-[0.875rem] leading-[1.5] text-zinc-600">{card.short}</p>
								<span className="mt-auto inline-flex items-center gap-1 text-[0.875rem] font-semibold text-ink">
									Read the definition
									<ArrowRight aria-hidden="true" className="size-4" />
								</span>
							</a>
						</li>
					))}
				</ul>
				<p className={`${SMALL} mt-14 text-center text-zinc-600`}>
					We add terms as the field grows.{" "}
					<a href={CONTACT} className={`${LINK} text-ink`}>
						Suggest a term or a fix
					</a>
				</p>
			</div>
		</section>
	);
}

/*
 * One term's page, in order: the way back and the topic, the term, its
 * one-sentence definition beside a card that names it, the trial, the
 * contents, what it means, why it matters, how to measure and improve it,
 * where the product shows it, further reading, the questions, the product
 * card, the moving sign-up card, the related terms, the Google
 * preferred-source card and the closing band. A section the term has no text
 * for is left out, and so is its line in the contents.
 */
export function GlossaryTermPage({ term, pointer, related, topic }: GlossaryTermData) {
	const meaning = term.group === "tools" ? "What it is" : "What it means";
	const productHeading = pointer?.title ?? PRODUCT_HEADING;
	const sections = [
		{ id: "meaning", label: meaning },
		...(term.why ? [{ id: "why", label: "Why it matters" }] : []),
		...(term.how?.length ? [{ id: "how", label: "How to measure and improve it" }] : []),
		...(pointer ? [{ id: "product", label: productHeading }] : []),
		...(term.seeAlso?.length ? [{ id: "reading", label: "Read more" }] : []),
		...(term.faqs.length > 0 ? [{ id: "questions", label: "Frequently asked questions" }] : []),
		...(related.length > 0 ? [{ id: "related", label: "Related terms" }] : []),
	];

	return (
		<ResourceShell>
			<style>{RISE_CSS}</style>
			<article>
				<TermHead term={term} topic={topic} />

				<section className={`${PANEL} pb-12 sm:pb-16`}>
					<div className={COLUMN}>
						<nav
							aria-label="Contents"
							className="rounded-[2px] bg-paper-2 px-6 py-6 ring-1 ring-zinc-200 sm:px-8 sm:py-8"
						>
							<h2 className="text-[1.25rem] leading-[1.3] font-medium text-ink">Contents</h2>
							<div className="mt-5 h-px bg-zinc-300" />
							<details className="group">
								<summary
									className={`mt-3 flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-3 text-[1.0625rem] font-semibold text-ink [&::-webkit-details-marker]:hidden ${FOCUS}`}
								>
									In this article
									<Plus
										aria-hidden="true"
										className="size-5 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
									/>
								</summary>
								<ol className="pt-2 pb-1">
									{sections.map((section) => (
										<li key={section.id}>
											<a
												href={`#${section.id}`}
												className={`block rounded-sm py-1.5 text-[0.9375rem] text-zinc-700 transition-[color,padding] duration-300 hover:pl-2 hover:text-ink motion-reduce:hover:pl-0 ${FOCUS}`}
											>
												{section.label}
											</a>
										</li>
									))}
								</ol>
							</details>
						</nav>

						<div className="mt-8">
							<div id="meaning" className={BLOCK}>
								<h2 className={DOC_HEAD}>{meaning}</h2>
								{term.aka && term.aka.length > 0 ? (
									<p className={`${SMALL} mt-2 text-zinc-600`}>Also known as {term.aka.join(", ")}</p>
								) : null}
								<div className="mt-4 space-y-4">
									{term.body.map((paragraph) => (
										<p key={paragraph.slice(0, 40)} className={PROSE}>
											{paragraph}
										</p>
									))}
								</div>
							</div>

							{term.why ? (
								<div id="why" className={BLOCK}>
									<h2 className={DOC_HEAD}>Why it matters for your brand</h2>
									<p className={`${PROSE} mt-4`}>{term.why}</p>
								</div>
							) : null}

							{term.how?.length ? (
								<div id="how" className={BLOCK}>
									<h2 className={DOC_HEAD}>How to measure and improve it</h2>
									<ol className={`${LIST_CARD} mt-6`}>
										{term.how.map((step, index) => (
											<li key={step.slice(0, 40)} className="flex gap-4 border-t border-zinc-200 py-5">
												<StepDisc step={index + 1} />
												<p className={`${PROSE} min-w-0`}>{step}</p>
											</li>
										))}
									</ol>
								</div>
							) : null}

							{pointer ? (
								<div id="product" className={BLOCK}>
									<h2 className={DOC_HEAD}>{productHeading}</h2>
									<div className={`${CARD} mt-6`}>
										<p className={PROSE}>{pointer.text}</p>
										<a href={pointer.href} className={`${ROW_LINK} mt-4 inline-block py-1.5`}>
											<span className={ROW_ACTION}>{pointer.label}</span>
										</a>
									</div>
								</div>
							) : null}

							{term.seeAlso?.length ? (
								<div id="reading" className={BLOCK}>
									<h2 className={DOC_HEAD}>Read more</h2>
									<ul className="mt-3">
										{term.seeAlso.map((link) => (
											<li key={link.href}>
												<a href={link.href} className={`${ROW_LINK} inline-block py-1.5`}>
													<span className={ROW_ACTION}>{link.label}</span>
												</a>
											</li>
										))}
									</ul>
								</div>
							) : null}
						</div>
					</div>
				</section>
			</article>

			<TermFaq items={term.faqs} />
			<ProductCard />
			<Closing from={FROM} />
			<RelatedTerms related={related} />
			<PreferredSourceCard />
			<ClosingBand from={FROM} />
		</ResourceShell>
	);
}

/* The first six terms a newcomer should read, and the five people look up most. */
const START_HERE = [
	"aeo-answer-engine-optimization",
	"geo-generative-engine-optimization",
	"ai-visibility",
	"ai-citations",
	"share-of-voice",
	"ai-visibility-score",
];
const POPULAR: { slug: string; label: string }[] = [
	{ slug: "aeo-answer-engine-optimization", label: "AEO" },
	{ slug: "geo-generative-engine-optimization", label: "GEO" },
	{ slug: "google-ai-overviews", label: "AI Overviews" },
	{ slug: "llms-txt", label: "llms.txt" },
	{ slug: "query-fan-out", label: "Query fan-out" },
];

const TOPIC_FIRST = 6;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const RESULTS = 8;

const GUIDES = [
	{
		href: "/blog/aeo-vs-seo",
		title: "AEO and SEO compared",
		text: "Where the two kinds of work differ, and where they meet.",
	},
	{
		href: "/answer-engine-optimization",
		title: "What is answer engine optimization?",
		text: "A step-by-step guide to being named and cited in AI answers.",
	},
];

const ADVANTAGE = [
	{ text: "Add your brand, your websites and your competitors" },
	{ text: "Get suggested questions worth tracking" },
	{ text: "Track what AI tools answer about you, every day" },
	{ text: "Follow your citations, mentions and rivals" },
	{ text: "Measure the visits AI tools send to your site" },
	{ text: "Get a ranked list of what to do next" },
	{ text: "Find what on your site stops AI tools reading it" },
	{ text: "Have our AI agents write and update your pages" },
];

function letterOf(card: GlossaryCard): string {
	return card.term.charAt(0).toUpperCase();
}

function letterId(letter: string): string {
	return `letter-${letter.toLowerCase()}`;
}

/* The search box opens a short list of matching terms under it. Arrow keys move through the list and Enter opens the term. */
function TermSearch({ cards }: { cards: GlossaryCard[] }) {
	const input = useRef<HTMLInputElement>(null);
	const box = useRef<HTMLDivElement>(null);
	const [query, setQuery] = useState("");
	const [open, setOpen] = useState(false);
	const [selected, setSelected] = useState(-1);
	useSlashFocus(input);

	useEffect(() => {
		function onClick(event: MouseEvent) {
			if (!box.current?.contains(event.target as Node)) setOpen(false);
		}
		document.addEventListener("click", onClick);
		return () => document.removeEventListener("click", onClick);
	}, []);

	const words = query.trim().toLowerCase();
	const matches = words
		? cards
				.filter((card) => card.term.toLowerCase().includes(words))
				.sort((a, b) => a.term.toLowerCase().indexOf(words) - b.term.toLowerCase().indexOf(words))
				.slice(0, RESULTS)
		: [];

	function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
		if (event.key === "Escape") return setOpen(false);
		if (matches.length === 0) return;
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			const step = event.key === "ArrowDown" ? 1 : -1;
			setSelected((current) => (current + step + matches.length) % matches.length);
		} else if (event.key === "Enter") {
			event.preventDefault();
			const pick = matches[Math.max(selected, 0)];
			if (pick) window.location.href = glossaryPath(pick.slug);
		}
	}

	return (
		<div ref={box} className="relative mt-7 max-w-[35rem]">
			<SearchBox
				inputRef={input}
				value={query}
				onChange={(value) => {
					setQuery(value);
					setOpen(true);
					setSelected(-1);
				}}
				onFocus={() => setOpen(true)}
				onKeyDown={onKeyDown}
				placeholder={`Search ${cards.length} terms, such as "share of voice"`}
				label="Search the glossary"
			/>
			{open && words ? (
				<div className="absolute inset-x-0 top-[3.875rem] z-40 rounded-[16px] bg-white p-1.5 shadow-[0_20px_50px_rgb(28_26_23/0.14)] ring-1 ring-zinc-300">
					{matches.length === 0 ? (
						<span className="block px-3.5 py-2.5 text-[0.875rem] text-zinc-600">
							No term found. Try a shorter word.
						</span>
					) : (
						matches.map((card, index) => (
							<a
								key={card.slug}
								href={glossaryPath(card.slug)}
								className={`block rounded-[10px] px-3.5 py-2.5 text-[0.9375rem] text-ink hover:bg-paper-2 ${index === selected ? "bg-paper-2" : ""} ${FOCUS}`}
							>
								{card.term}
							</a>
						))
					)}
				</div>
			) : null}
		</div>
	);
}

function TopicCard({ topic, cards }: { topic: GlossaryIndexData["topics"][number]; cards: GlossaryCard[] }) {
	const [open, setOpen] = useState(false);
	const rest = cards.length - TOPIC_FIRST;
	return (
		<li
			id={`topic-${topic.key}`}
			className="flex min-w-0 flex-col rounded-[16px] bg-white p-4 ring-1 ring-zinc-200 sm:p-[1.375rem]"
		>
			<h3 className="flex min-h-[3.625rem] flex-col gap-0.5 text-[0.90625rem] leading-[1.3] font-semibold text-ink sm:min-h-11 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2.5 sm:text-[1rem]">
				{topic.heading}
				<span className="text-[0.78125rem] font-normal whitespace-nowrap text-zinc-500">{topic.count} terms</span>
			</h3>
			<ul className="mt-3 flex flex-col items-start gap-1.5">
				{cards.map((card, index) => (
					<li
						key={card.slug}
						data-held={index >= TOPIC_FIRST && !open ? "chip" : undefined}
						className={`max-w-full ${index >= TOPIC_FIRST && !open ? "hidden" : "block"}`}
					>
						<a
							href={glossaryPath(card.slug)}
							className={`block truncate rounded-full bg-paper px-2.5 py-1 text-[0.75rem] leading-4 text-zinc-700 ring-1 ring-zinc-200 hover:ring-zinc-400 sm:text-[0.78125rem] ${FOCUS}`}
						>
							{card.term}
						</a>
					</li>
				))}
			</ul>
			{rest > 0 ? (
				<button
					type="button"
					data-show-more
					aria-expanded={open}
					onClick={() => setOpen((value) => !value)}
					className={`mt-auto inline-flex items-center gap-1 self-start rounded-sm pt-3.5 text-[0.8125rem] font-medium text-ink ${FOCUS}`}
				>
					{open ? (
						<>
							Show less
							<ArrowUp aria-hidden="true" className="size-3.5" />
						</>
					) : (
						<>
							+{rest} more
							<ArrowRight aria-hidden="true" className="size-3.5" />
						</>
					)}
				</button>
			) : null}
		</li>
	);
}

/* The letter bar sticks under the site's bar, marks the letter being read, and on a phone a round button leads back up to it. */
function AToZ({ cards }: { cards: GlossaryCard[] }) {
	const bar = useRef<HTMLElement>(null);
	const [current, setCurrent] = useState<string | null>(null);
	const [stuck, setStuck] = useState(false);
	const present = useMemo(() => new Set(cards.map(letterOf)), [cards]);
	const letters = useMemo(() => ALPHABET.filter((letter) => present.has(letter)), [present]);

	useEffect(() => {
		function onScroll() {
			const barBox = bar.current?.getBoundingClientRect();
			if (!barBox) return;
			let reading: string | null = null;
			for (const letter of letters) {
				const section = document.getElementById(letterId(letter));
				if (section && section.getBoundingClientRect().top < barBox.bottom + 60) reading = letter;
			}
			setCurrent(reading);
			setStuck(barBox.top <= 90);
		}
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, [letters]);

	useEffect(() => {
		function onClick(event: MouseEvent) {
			const link = (event.target as Element | null)?.closest?.("a[data-jump]");
			const id = link?.getAttribute("href")?.slice(1);
			const target = id ? document.getElementById(id) : null;
			if (!target) return;
			event.preventDefault();
			const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
			history.replaceState(null, "", `#${id}`);
		}
		document.addEventListener("click", onClick);
		return () => document.removeEventListener("click", onClick);
	}, []);

	return (
		<section className={`${PANEL} pt-10 pb-14 sm:pb-20`}>
			<div className={WRAP}>
				<span id="a-z">
					<PillLabel>A to Z</PillLabel>
				</span>
				<h2 className={`${SECTION_HEAD} mt-5 mb-6`}>All {cards.length} terms</h2>
				<nav
					ref={bar}
					aria-label="Jump to a letter"
					className="sticky top-[4.3rem] z-20 flex justify-between gap-0.5 overflow-x-auto rounded-[14px] bg-white p-1.5 shadow-[0_10px_30px_rgb(28_26_23/0.06)] ring-1 ring-zinc-200 [scrollbar-width:none] max-md:justify-start"
				>
					{ALPHABET.map((letter) =>
						present.has(letter) ? (
							<a
								key={letter}
								href={`#${letterId(letter)}`}
								data-jump
								aria-current={current === letter ? "location" : undefined}
								className={`grid size-[2.125rem] shrink-0 place-items-center rounded-[9px] text-[0.875rem] font-medium transition-colors duration-150 ${current === letter ? "bg-rust text-paper" : "text-ink hover:bg-paper-2"} ${FOCUS}`}
							>
								{letter}
							</a>
						) : (
							<span
								key={letter}
								aria-hidden="true"
								className="grid size-[2.125rem] shrink-0 place-items-center text-[0.875rem] font-medium text-zinc-300"
							>
								{letter}
							</span>
						),
					)}
				</nav>
				<div className="mt-7">
					{letters.map((letter) => {
						const group = cards.filter((card) => letterOf(card) === letter);
						return (
							<section
								key={letter}
								id={letterId(letter)}
								aria-labelledby={`${letterId(letter)}-head`}
								className="scroll-mt-[3.5rem] border-t border-zinc-300 pt-[1.625rem] pb-[1.125rem] first:border-t-0"
							>
								<h3
									id={`${letterId(letter)}-head`}
									className="mb-3.5 flex items-baseline gap-2.5 font-heading text-[1.875rem] leading-none font-semibold tracking-[-0.03em] text-ink"
								>
									{letter}
									<span className="font-sans text-[0.8125rem] font-normal tracking-normal text-zinc-500">
										{group.length} {group.length === 1 ? "term" : "terms"}
									</span>
								</h3>
								<ul className="grid grid-cols-2 gap-x-3.5 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
									{group.map((card) => (
										<li key={card.slug} className="min-w-0">
											<a
												href={glossaryPath(card.slug)}
												className={`block truncate rounded-sm py-1.5 text-[0.875rem] text-zinc-800 underline-offset-[3px] hover:underline sm:text-[0.9375rem] ${FOCUS}`}
											>
												{card.term}
											</a>
										</li>
									))}
								</ul>
								<a
									href="#a-z"
									data-jump
									className={`mt-2.5 inline-block rounded-sm text-[0.78125rem] text-zinc-500 hover:text-ink ${FOCUS}`}
								>
									↑ Back to A to Z
								</a>
							</section>
						);
					})}
				</div>
			</div>
			<a
				href="#a-z"
				data-jump
				aria-label="Back to the letters"
				tabIndex={stuck ? undefined : -1}
				className={`fixed right-4 bottom-[1.125rem] z-30 grid size-[2.875rem] place-items-center rounded-full bg-rust text-paper shadow-[0_8px_24px_rgb(28_26_23/0.25)] transition-opacity duration-200 md:hidden ${stuck ? "opacity-100" : "pointer-events-none opacity-0"} ${FOCUS}`}
			>
				<ArrowUp aria-hidden="true" className="size-5" />
			</a>
		</section>
	);
}

/*
 * The index, in order: the head with the search box beside a screen of the
 * app, six terms to start with, the topics with their first terms, every term
 * from A to Z under a letter bar that stays in view, two guides, the
 * comparisons, what the product does, and the closing band.
 */
export function GlossaryIndexPage({ cards, topics, compare }: GlossaryIndexData & { compare: CompareBandData }) {
	const bySlug = new Map(cards.map((card) => [card.slug, card]));
	const starters = START_HERE.flatMap((slug) => bySlug.get(slug) ?? []);
	const popular = POPULAR.filter((entry) => bySlug.has(entry.slug));

	return (
		<ResourceShell>
			<style>{RISE_CSS}</style>
			<section className={`${PANEL} pt-11 pb-10 sm:pt-[4.5rem] sm:pb-16`}>
				<div
					className={`${WRAP} grid grid-cols-[minmax(0,1fr)] items-center gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]`}
				>
					<div className="rs-rise">
						<PillLabel>AI visibility glossary</PillLabel>
						<h1 className={`${TITLE} mt-5 max-w-[16ch] text-ink`}>
							The AI search words marketers meet, in plain English
						</h1>
						<p
							data-speakable
							className="mt-[1.125rem] max-w-[42.5rem] text-[1.03125rem] leading-[1.55] text-zinc-600 sm:text-[1.1875rem]"
						>
							{cards.length} terms from AI search, AEO and GEO, from citations and mentions to share of voice, for
							marketing and SEO teams.
						</p>
						<TermSearch cards={cards} />
						<p className="mt-3.5 text-[0.8125rem] leading-5 text-zinc-600">
							Popular:{" "}
							{popular.map((entry, index) => (
								<span key={entry.slug}>
									{index > 0 ? " · " : null}
									<a href={glossaryPath(entry.slug)} className={`${LINK} text-zinc-700`}>
										{entry.label}
									</a>
								</span>
							))}
						</p>
						<div className="mt-[1.125rem]">
							<PreferredSourceButton />
						</div>
					</div>
					<div className="rs-rise overflow-hidden rounded-[18px] shadow-[0_30px_80px_rgb(28_26_23/0.14)] ring-1 ring-zinc-200 [--rs-d:0.12s] max-md:hidden">
						<AppPicture screen="prompts" shape="beside" sizes="(min-width: 1024px) 470px, 40vw" />
					</div>
				</div>
			</section>

			<section className={`${PANEL_TINT} py-14 sm:py-[4.5rem]`}>
				<div className={WRAP}>
					<PillLabel>Start here</PillLabel>
					<h2 className={`${SECTION_HEAD} mt-5 mb-7`}>Six terms to learn first</h2>
					<ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
						{starters.map((card) => (
							<li key={card.slug} className="flex min-w-0">
								<a
									href={glossaryPath(card.slug)}
									className={`group relative flex w-full flex-col overflow-hidden rounded-[18px] bg-white p-5 ring-1 ring-zinc-200 transition-colors duration-150 hover:ring-zinc-400 sm:p-6 ${FOCUS}`}
								>
									<span
										aria-hidden="true"
										className="pointer-events-none absolute -top-[70px] -right-[70px] size-[200px] rounded-full bg-[radial-gradient(circle,rgb(184_77_37/0.12),transparent_65%)]"
									/>
									<h3
										className={`relative mb-2 text-[1.1875rem] leading-[1.3] font-semibold text-ink ${CARD_HEAD_HOVER}`}
									>
										{card.term}
									</h3>
									<p className="relative line-clamp-3 text-[0.90625rem] leading-[1.6] text-zinc-600">{card.short}</p>
									<span className="relative mt-auto inline-flex items-center gap-1 pt-3.5 text-[0.84375rem] font-medium text-blue-800">
										Read the definition
										<ArrowRight aria-hidden="true" className="size-3.5" />
									</span>
								</a>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className={`${PANEL} pt-14 pb-10 sm:pt-[5.5rem]`}>
				<div className={WRAP}>
					<PillLabel>Browse by topic</PillLabel>
					<h2 className={`${SECTION_HEAD} mt-5 mb-7`}>Find terms by what you are working on</h2>
					<ul className="grid grid-cols-2 items-stretch gap-2.5 sm:gap-3.5 lg:grid-cols-4">
						{topics.map((topic) => (
							<TopicCard key={topic.key} topic={topic} cards={cards.filter((card) => card.group === topic.key)} />
						))}
					</ul>
					<ShowWhenNoScript css='[data-held="chip"]{display:block!important}[data-show-more]{display:none!important}' />
				</div>
			</section>

			<AToZ cards={cards} />

			<section className={`${PANEL} pb-14 sm:pb-20`}>
				<div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] gap-3.5 md:grid-cols-2`}>
					{GUIDES.map((guide) => (
						<a
							key={guide.href}
							href={guide.href}
							className={`group block rounded-[18px] bg-white p-7 ring-1 ring-zinc-200 transition-colors duration-150 hover:ring-zinc-400 ${FOCUS}`}
						>
							<span className={TAG}>Guide</span>
							<h3 className={`mt-3.5 mb-2 text-[1.125rem] leading-[1.3] font-semibold text-ink ${CARD_HEAD_HOVER}`}>
								{guide.title}
							</h3>
							<p className={`${BODY} text-zinc-600`}>{guide.text}</p>
							<span className="mt-4 inline-flex h-[2.375rem] items-center gap-1.5 rounded-full bg-white px-[1.125rem] text-[0.875rem] font-medium text-ink ring-1 ring-zinc-300">
								Read the guide
								<ArrowRight aria-hidden="true" className="size-4" />
							</span>
						</a>
					))}
				</div>
			</section>

			<CompareBand data={compare} />

			<section className={`${PANEL} py-14 sm:py-20`}>
				<div className={WRAP}>
					<div
						className={`${CARD_LIFT} grid grid-cols-[minmax(0,1fr)] items-center gap-8 overflow-hidden rounded-[20px] p-6 sm:p-10 lg:grid-cols-2 lg:gap-12`}
					>
						<div className="overflow-hidden rounded-[14px] ring-1 ring-zinc-200 max-lg:order-2">
							<AppPicture screen="overview" shape="beside" sizes="(min-width: 1024px) 520px, 90vw" />
						</div>
						<div>
							<h2 className="font-heading text-[clamp(1.75rem,1.4vw+1.2rem,2.5rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink">
								Get ahead in AI answers
							</h2>
							<p className={`${BODY} mt-3 text-zinc-600`}>
								See, measure and improve how AI tools talk about your brand.
							</p>
							<CheckList items={ADVANTAGE} className="mt-5" />
							<div className="mt-7 flex flex-col gap-3 sm:flex-row">
								<TrialLink from={FROM} />
								<a href="/pricing" className={ACTION_QUIET}>
									See all plans
								</a>
							</div>
						</div>
					</div>
				</div>
			</section>

			<ClosingBand from={FROM} />
		</ResourceShell>
	);
}
