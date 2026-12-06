import { ArrowDownRight, ArrowRight } from "lucide-react";
import { AppShot } from "@/components/app-shot";
import { BAND_PAD, BODY, FOCUS, HEADING, LEAD, PANEL, PANEL_PAD, PANEL_TINT, Page } from "@/components/citerank/v2/kit";
import { Check, PillLabel } from "@/components/site-page-kit";
import type { BlockCard, IndustryBlock } from "@/data/industries";

const CARD = "rounded-[18px] bg-white p-6 ring-1 ring-zinc-200";
const CARD_HEAD = "font-heading text-[1.1875rem] leading-[1.3] font-semibold text-ink";
const CARD_TEXT = "mt-2 text-[0.875rem] leading-[1.6] text-pretty text-zinc-600";

function Intro({ block, className = "" }: { block: IndustryBlock; className?: string }) {
	return (
		<div className={`max-w-[47.5rem] ${className}`}>
			<PillLabel>{block.label}</PillLabel>
			<h2 className={`${HEADING} mt-5 text-ink`}>{block.title}</h2>
			{block.lede ? <p className={`${LEAD} mt-5 max-w-[40rem] text-zinc-600`}>{block.lede}</p> : null}
		</div>
	);
}

function Tag({ children }: { children: string }) {
	return (
		<p className="w-fit rounded-full bg-blue-50 px-2.5 py-1.5 text-[0.75rem] leading-none font-semibold text-blue-800">
			{children}
		</p>
	);
}

function Numbered({ cards }: { cards: BlockCard[] }) {
	return (
		<ol className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-[1.125rem] lg:mt-13 lg:grid-cols-3">
			{cards.map((card, index) => (
				<li key={card.title} className={`${CARD} sm:p-7`}>
					<span
						aria-hidden="true"
						className="grid size-10 place-items-center rounded-[11px] bg-paper-3 text-[0.8125rem] leading-none font-bold text-ink"
					>
						{String(index + 1).padStart(2, "0")}
					</span>
					<h3 className={`${CARD_HEAD} mt-8`}>{card.title}</h3>
					<p className={CARD_TEXT}>{card.text}</p>
				</li>
			))}
		</ol>
	);
}

/* Steps in one joined strip: four or five across on a wide screen, one under another on a phone. */
function Steps({ cards }: { cards: BlockCard[] }) {
	const wide = cards.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
	return (
		<ol
			className={`mt-10 grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[20px] bg-white ring-1 ring-zinc-200 lg:mt-12 ${wide}`}
		>
			{cards.map((card, index) => (
				<li
					key={card.title}
					className="border-zinc-200 p-6 max-lg:border-b max-lg:last:border-b-0 lg:min-h-[12.5rem] lg:border-r lg:last:border-r-0"
				>
					<p aria-hidden="true" className="text-[0.75rem] leading-4 text-zinc-600">
						{String(index + 1).padStart(2, "0")}
						{card.tag ? ` — ${card.tag}` : ""}
					</p>
					<h3 className="mt-6 text-[1.125rem] leading-6 font-semibold text-ink lg:mt-10">{card.title}</h3>
					<p className="mt-2.5 text-[0.8125rem] leading-[1.6] text-pretty text-zinc-600">{card.text}</p>
				</li>
			))}
		</ol>
	);
}

/* Steps that each carry what they cover, one row per step with the items beside it. */
function Timeline({ cards }: { cards: BlockCard[] }) {
	return (
		<ol className="mt-10 grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[20px] bg-white ring-1 ring-zinc-200 lg:mt-12">
			{cards.map((card, index) => (
				<li
					key={card.title}
					className="grid grid-cols-[minmax(0,1fr)] gap-4 border-b border-zinc-200 p-6 last:border-b-0 lg:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-8 lg:px-8"
				>
					<span
						aria-hidden="true"
						className="grid size-10 place-items-center rounded-[11px] bg-paper-3 text-[0.8125rem] leading-none font-bold text-ink"
					>
						{String(index + 1).padStart(2, "0")}
					</span>
					<div className="min-w-0">
						<h3 className="text-[1.125rem] leading-6 font-semibold text-ink">{card.title}</h3>
						<p className="mt-1.5 text-[0.875rem] leading-[1.6] text-pretty text-zinc-600">{card.text}</p>
					</div>
					{card.points ? (
						<ul className="flex min-w-0 flex-wrap gap-2">
							{card.points.map((point) => (
								<li
									key={point}
									className="rounded-full bg-paper-2 px-3 py-1.5 text-[0.8125rem] leading-4 text-zinc-700 ring-1 ring-zinc-200"
								>
									{point}
								</li>
							))}
						</ul>
					) : null}
				</li>
			))}
		</ol>
	);
}

/* A short answer to the field's main question, with a link to each part of the product that helps. */
function Answer({ block }: { block: IndustryBlock }) {
	return (
		<Page className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
			<div className="min-w-0">
				<Intro block={block} />
				{block.text ? <p className={`${BODY} mt-5 max-w-[40rem] text-zinc-600`}>{block.text}</p> : null}
			</div>
			<ul className="grid min-w-0 gap-3">
				{block.cards.map((card) => (
					<li key={card.title}>
						<a
							href={card.href}
							className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-[15px] bg-white p-5 ring-1 ring-zinc-200 transition-shadow duration-200 hover:ring-zinc-400 ${FOCUS}`}
						>
							<span className="min-w-0">
								<span className="block text-[1.0625rem] leading-6 font-semibold text-ink">{card.title}</span>
								<span className="mt-1 block text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">{card.text}</span>
							</span>
							<ArrowRight
								aria-hidden="true"
								className="size-5 text-zinc-500 transition-colors duration-200 group-hover:text-rust"
							/>
						</a>
					</li>
				))}
			</ul>
		</Page>
	);
}

function Grid({ cards }: { cards: BlockCard[] }) {
	return (
		<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
			{cards.map((card) => (
				<li key={card.title} className={CARD}>
					{card.tag ? <Tag>{card.tag}</Tag> : null}
					<h3 className={`${CARD_HEAD} ${card.tag ? "mt-5" : ""}`}>{card.title}</h3>
					<p className={CARD_TEXT}>{card.text}</p>
				</li>
			))}
		</ul>
	);
}

function Checks({ cards }: { cards: BlockCard[] }) {
	return (
		<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:mt-12">
			{cards.map((card) => (
				<li key={card.title} className={`${CARD} sm:p-7`}>
					{card.tag ? <Tag>{card.tag}</Tag> : null}
					<h3 className={`${CARD_HEAD} ${card.tag ? "mt-5" : ""} text-[1.3125rem]`}>{card.title}</h3>
					<p className={CARD_TEXT}>{card.text}</p>
					{card.points ? (
						<ul className="mt-5 grid gap-2.5 border-t border-zinc-200 pt-5">
							{card.points.map((point) => (
								<li key={point} className="flex items-start gap-2.5 text-[0.875rem] leading-[1.5] text-zinc-700">
									<Check className="mt-px size-[1.125rem]" />
									{point}
								</li>
							))}
						</ul>
					) : null}
				</li>
			))}
		</ul>
	);
}

/* One question and the searches an AI tool may run before it answers, drawn as a tree. */
function FanOut({ block }: { block: IndustryBlock }) {
	return (
		<Page className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
			<Intro block={block} />
			<figure className="min-w-0 rounded-[22px] bg-paper-2 p-3 ring-1 ring-zinc-200">
				<div className="rounded-[16px] bg-white p-5 ring-1 ring-zinc-200">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<h3 className="text-[1rem] leading-6 font-semibold text-ink">{block.figureTitle}</h3>
						{block.figureTag ? <Tag>{block.figureTag}</Tag> : null}
					</div>
					<div className="mt-4 rounded-[13px] bg-paper-3 p-4">
						<p className="text-[0.75rem] leading-4 font-medium text-zinc-600">The question</p>
						<p className="mt-1.5 text-[0.9375rem] leading-[1.45] font-semibold text-ink">{block.question}</p>
					</div>
					<p className="mt-5 text-[0.75rem] leading-4 font-medium text-zinc-600">Searches the AI tool may run</p>
					<ul className="relative mt-3 grid gap-2 pl-7 before:absolute before:top-0 before:bottom-4 before:left-2.5 before:w-px before:bg-zinc-300">
						{block.cards.map((card) => (
							<li
								key={card.title}
								className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-[11px] bg-white px-3.5 py-2.5 text-[0.8125rem] leading-[1.4] text-ink ring-1 ring-zinc-200"
							>
								<ArrowDownRight
									aria-hidden="true"
									className="absolute top-1/2 -left-[1.375rem] size-4 -translate-y-1/2 text-zinc-500"
								/>
								<span className="min-w-0">{card.title}</span>
								{card.tag ? (
									<span className="rounded-full bg-blue-50 px-2 py-1 text-[0.75rem] leading-none font-medium whitespace-nowrap text-blue-800">
										{card.tag}
									</span>
								) : null}
							</li>
						))}
					</ul>
				</div>
			</figure>
		</Page>
	);
}

/* What sits under a section's opening, by its kind. Steps that carry items stand one per row. */
function Body({ block }: { block: IndustryBlock }) {
	const { kind, cards } = block;
	if (kind === "numbered") return <Numbered cards={cards} />;
	if (kind === "steps") return cards.some((card) => card.points) ? <Timeline cards={cards} /> : <Steps cards={cards} />;
	if (kind === "grid") return <Grid cards={cards} />;
	if (kind === "checks") return <Checks cards={cards} />;
	if (kind === "shot" && block.screen) {
		return <AppShot screen={block.screen} sizes="(min-width: 1280px) 1180px, 100vw" className="mt-10 lg:mt-12" />;
	}
	return null;
}

/** The sections of a long industry page, each drawn by its kind. */
export function IndustryBlocks({ blocks }: { blocks: IndustryBlock[] }) {
	return blocks.map((block, index) => {
		const band = index % 2 === 1 ? `${PANEL_TINT} ${BAND_PAD}` : `${PANEL} ${PANEL_PAD}`;
		if (block.kind === "fanout" || block.kind === "answer") {
			return (
				<section key={block.title} className={band}>
					{block.kind === "fanout" ? <FanOut block={block} /> : <Answer block={block} />}
				</section>
			);
		}
		return (
			<section key={block.title} className={band}>
				<Page>
					<Intro block={block} />
					<Body block={block} />
				</Page>
			</section>
		);
	});
}
