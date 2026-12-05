import { useState } from "react";
import { Faq } from "@/components/citerank/v2/faq";
import {
	ACTION_QUIET,
	BODY,
	CARD,
	CARD_LIFT,
	DISPLAY_S,
	FOCUS,
	HEADING,
	LEAD,
	LINK,
	LIST_CARD,
	LinkCards,
	PANEL,
	PANEL_PAD,
	Page,
	PanelHead,
	SMALL,
	StepDisc,
	SUBHEAD,
} from "@/components/citerank/v2/kit";
import { PageHead, PageShell } from "@/components/citerank/v2/shell";
import { DOC, DOC_HEAD, DOC_RAIL, DOC_TEXT, LABEL, PROSE, ROW_ACTION, ROW_LINK } from "@/components/pillar";
import { CtaBand } from "@/components/solutions/parts";
import type { GlossaryGroup } from "@/data/glossary";
import type { GlossaryCard, GlossaryIndexData, GlossaryTermData } from "@/lib/glossary-pages";
import { GLOSSARY_PATH, glossaryPath } from "@/lib/glossary-paths";

const FROM = "marketing-page-cta";
const GLOSSARY_NAME = "AI visibility glossary";
const PRODUCT_HEADING = "Where CiteRank.com shows it";
const CLOSING = {
	title: "See what AI says about your brand",
	text: "Add your website and read your first answers the same day.",
};

const RAIL_LINK = `${SMALL} rounded-sm text-zinc-600 transition-colors duration-200 hover:text-ink ${FOCUS}`;
const BLOCK = "mt-14 scroll-mt-8 first:mt-0";

/* A term can be one long word. Under 40rem the head gives way to the screen's width, so the longest of them stays whole on a phone. */
const TERM_HEAD = `${DISPLAY_S} max-w-[20ch] text-ink max-sm:text-[length:min(2.25rem,calc((100vw_-_2rem)_/_9.4))]`;

function TermHead({ term, lede }: { term: string; lede: string }) {
	return (
		<section className={`${PANEL} pt-8 pb-3 sm:pt-10 sm:pb-4 lg:pt-14`}>
			<Page>
				<nav aria-label="Breadcrumb">
					<a href={GLOSSARY_PATH} className={`${LINK} ${SMALL} text-zinc-600 hover:text-ink`}>
						{GLOSSARY_NAME}
					</a>
				</nav>
				<h1 className={`${TERM_HEAD} mt-6`}>{term}</h1>
				<p data-speakable className={`${LEAD} mt-6 max-w-[56ch] text-zinc-600`}>
					{lede}
				</p>
			</Page>
		</section>
	);
}

function termCards(cards: GlossaryCard[]) {
	return cards.map((card) => ({ href: glossaryPath(card.slug), title: card.term, body: card.short }));
}

/*
 * One term's page, in order: the term and its one-sentence definition, what it
 * means, why it matters, how to measure and improve it, where the product shows
 * it, the FAQ, the sign-up and the related terms. A section the term has no
 * text for is left out, and so is its line in the rail.
 */
export function GlossaryTermPage({ term, pointer, related }: GlossaryTermData) {
	const meaning = term.group === "tools" ? "What it is" : "What it means";
	const productHeading = pointer?.title ?? PRODUCT_HEADING;
	const sections = [
		{ id: "meaning", label: meaning },
		...(term.why ? [{ id: "why", label: "Why it matters" }] : []),
		...(term.how?.length ? [{ id: "how", label: "How to measure and improve it" }] : []),
		...(pointer ? [{ id: "product", label: productHeading }] : []),
		...(term.seeAlso?.length ? [{ id: "reading", label: "Read more" }] : []),
		{ id: "questions", label: "Frequently asked questions" },
		...(related.length > 0 ? [{ id: "related", label: "Related terms" }] : []),
	];

	return (
		<PageShell>
			<article>
				<TermHead term={term.term} lede={term.short} />

				<section className={`${PANEL} ${PANEL_PAD}`}>
					<Page className={DOC}>
						<nav aria-label="On this page" className={`${DOC_RAIL} max-lg:hidden`}>
							<h2 className={LABEL}>On this page</h2>
							<ol className="mt-3">
								{sections.map((section) => (
									<li key={section.id}>
										<a href={`#${section.id}`} className={`${RAIL_LINK} inline-block py-1.5`}>
											{section.label}
										</a>
									</li>
								))}
							</ol>
						</nav>

						<div className={`${DOC_TEXT} lg:row-start-1`}>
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
					</Page>
				</section>
			</article>

			<Faq items={term.faqs} />
			<CtaBand title={CLOSING.title} text={CLOSING.text} from={FROM} />

			{related.length > 0 ? (
				<section id="related" className={`${PANEL} ${PANEL_PAD}`}>
					<Page>
						<PanelHead title="Related terms" />
						<LinkCards className="mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3" items={termCards(related)} />
					</Page>
				</section>
			) : null}
		</PageShell>
	);
}

/* The index opens on its first terms. Every other term is in the page too, held back until asked for. */
const FIRST = 20;

const CHIP = `h-11 rounded-[10px] px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-200 ${FOCUS}`;
const CHIP_ON = "bg-blue-100 text-blue-800";
const CHIP_OFF = "bg-paper-2 text-zinc-700 hover:text-ink";
const LETTER_LINK = `grid size-11 place-items-center rounded-[10px] text-[0.9375rem] font-medium text-zinc-700 transition-colors duration-200 hover:bg-paper-2 hover:text-ink ${FOCUS}`;

function letterOf(card: GlossaryCard): string {
	return card.term.charAt(0).toUpperCase();
}

function letterId(letter: string): string {
	return `letter-${letter.toLowerCase()}`;
}

/*
 * The index, in order: the head, the topics to filter by, the terms from A to Z
 * under their letters, and the sign-up. A letter's links show once the whole
 * list does, so none of them leads to a term that is still held back.
 */
export function GlossaryIndexPage({ cards, topics }: GlossaryIndexData) {
	const [topic, setTopic] = useState<GlossaryGroup | "all">("all");
	const [showAll, setShowAll] = useState(false);

	const shown = topic === "all" ? cards : cards.filter((card) => card.group === topic);
	const held = !showAll && shown.length > FIRST;
	const rows = shown.map((card, index) => ({ card, held: held && index >= FIRST }));
	const letters = [...new Set(shown.map(letterOf))];
	const headings = new Map(topics.map((entry) => [entry.key, entry.heading]));
	const picked = topics.find((entry) => entry.key === topic);

	function pick(next: GlossaryGroup | "all") {
		setTopic(next);
		setShowAll(false);
	}

	return (
		<PageShell>
			<PageHead
				title="AI visibility glossary"
				lede={`${cards.length} terms from AI search and answer engine optimization, each explained in plain words.`}
			/>

			<section className={`${PANEL} ${PANEL_PAD}`}>
				<Page>
					<h2 className={LABEL}>Filter by topic</h2>
					<fieldset className="mt-3 flex flex-wrap gap-2">
						<legend className="sr-only">Topic</legend>
						<button
							type="button"
							aria-pressed={topic === "all"}
							onClick={() => pick("all")}
							className={`${CHIP} ${topic === "all" ? CHIP_ON : CHIP_OFF}`}
						>
							All topics
						</button>
						{topics.map((entry) => (
							<button
								type="button"
								key={entry.key}
								aria-pressed={topic === entry.key}
								onClick={() => pick(entry.key)}
								className={`${CHIP} ${topic === entry.key ? CHIP_ON : CHIP_OFF}`}
							>
								{entry.heading}
							</button>
						))}
					</fieldset>

					<p className={`${SMALL} mt-5 text-zinc-600 tabular-nums`} aria-live="polite">
						{shown.length} {shown.length === 1 ? "term" : "terms"}
						{picked ? `. ${picked.lede}` : null}
					</p>

					{held ? null : (
						<nav aria-label="Jump to a letter" className="mt-3 flex flex-wrap gap-1">
							{letters.map((letter) => (
								<a key={letter} href={`#${letterId(letter)}`} className={LETTER_LINK}>
									{letter}
								</a>
							))}
						</nav>
					)}

					<div className="mt-10 flex flex-col gap-12">
						{letters.map((letter) => {
							const group = rows.filter((row) => letterOf(row.card) === letter);
							const letterHeld = group.every((row) => row.held);
							return (
								<section
									key={letter}
									aria-labelledby={letterId(letter)}
									data-held={letterHeld ? "letter" : undefined}
									className={letterHeld ? "hidden" : undefined}
								>
									<h2 id={letterId(letter)} className={`${HEADING} scroll-mt-8 text-ink`}>
										{letter}
									</h2>
									<ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
										{group.map((row) => (
											<li
												key={row.card.slug}
												data-held={row.held ? "card" : undefined}
												className={`min-w-0 ${row.held ? "hidden" : "flex"}`}
											>
												<a
													href={glossaryPath(row.card.slug)}
													className={`${CARD_LIFT} group flex w-full flex-col p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust sm:p-6`}
												>
													<h3 className={`${SUBHEAD} text-ink transition-colors duration-200 group-hover:text-rust`}>
														{row.card.term}
													</h3>
													<p className={`${BODY} mt-2 text-zinc-600`}>{row.card.short}</p>
													{topic === "all" ? (
														<span className={`${SMALL} mt-auto pt-4 text-zinc-600`}>
															{headings.get(row.card.group)}
														</span>
													) : null}
												</a>
											</li>
										))}
									</ul>
								</section>
							);
						})}
					</div>

					{held ? (
						<p className="mt-8" data-show-all>
							<button type="button" onClick={() => setShowAll(true)} className={`${ACTION_QUIET} max-sm:w-full`}>
								Show all {shown.length} terms
							</button>
						</p>
					) : null}
					{/* With scripting off the button cannot answer, so the held terms are simply shown. */}
					<noscript>
						<style>
							{
								'[data-held="card"]{display:flex!important}[data-held="letter"]{display:block!important}[data-show-all]{display:none}'
							}
						</style>
					</noscript>
				</Page>
			</section>

			<CtaBand title={CLOSING.title} text={CLOSING.text} from={FROM} />
		</PageShell>
	);
}
