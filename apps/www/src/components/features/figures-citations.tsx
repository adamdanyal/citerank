import type { ReactNode } from "react";
import { BOX, BOX_META, BOX_PAD, BOX_TITLE, Sample } from "./figures";
import { Live, nth } from "./parts";
import { BRAND, QUESTION, RIVALS } from "./sample";

const SOURCE_TYPES = [
	{ name: "News and magazines", text: "Reviews, research and round-ups from trusted publications." },
	{ name: "Forums and communities", text: "Threads where people ask each other what to buy." },
	{ name: "Competitors' pages", text: "Product, pricing and comparison pages of the brands you track." },
	{ name: "Your own pages", text: "Guides, product pages and help articles on your site." },
	{ name: "Video", text: "Reviews, walk-throughs and side-by-side comparisons." },
	{ name: "Review sites", text: "Ratings, marketplaces and customer reviews." },
];

/* Where each card stands round the middle on a wide screen, and the angle of the line that runs to it. */
const SPOTS = [
	{ card: "lg:top-8 lg:left-[9%]", turn: 132 },
	{ card: "lg:top-8 lg:right-[9%]", turn: -132 },
	{ card: "lg:top-1/2 lg:left-[3%] lg:-translate-y-1/2", turn: 90 },
	{ card: "lg:top-1/2 lg:right-[3%] lg:-translate-y-1/2", turn: -90 },
	{ card: "lg:bottom-8 lg:left-[9%]", turn: 48 },
	{ card: "lg:bottom-8 lg:right-[9%]", turn: -48 },
];

function Tabs({ items, on }: { items: string[]; on: number }) {
	return (
		<p className="flex gap-1 rounded-lg bg-paper-2 p-1 text-[0.75rem] leading-5">
			{items.map((item, index) => (
				<span
					key={item}
					className={`rounded-md px-2.5 py-1 ${index === on ? "bg-white font-medium text-ink ring-1 ring-zinc-200" : "text-zinc-600"}`}
				>
					{item}
				</span>
			))}
		</p>
	);
}

function Chip({ children }: { children: ReactNode }) {
	return (
		<span className="rounded-full bg-paper-2 px-2.5 py-0.5 text-[0.75rem] leading-5 text-zinc-700 ring-1 ring-zinc-200">
			{children}
		</span>
	);
}

/** The kinds of site AI answers draw on, round the answers themselves, with a dot running in along each line. */
function SourcesMap() {
	return (
		<Sample
			says="The six kinds of source AI answers draw on: news, forums, competitors' pages, your own pages, video and review sites."
			className="rounded-[1.5rem] bg-paper-2 p-4 ring-1 ring-zinc-200 sm:p-6 lg:p-0"
		>
			<Live className="relative grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:block lg:h-[34rem]">
				<div className="flex justify-center sm:col-span-2 lg:absolute lg:inset-0 lg:items-center">
					<div className="relative z-10 grid size-44 place-items-center rounded-full bg-white text-center shadow-lift ring-1 ring-zinc-200">
						<span aria-hidden="true" className="absolute inset-3 rounded-full ring-1 ring-blue-200" />
						<span>
							<span className="block font-heading text-[1.25rem] leading-6 font-semibold text-ink">AI answers</span>
							<span className="mt-1 block text-[0.75rem] leading-4 text-zinc-600">The sources behind them</span>
						</span>
					</div>
				</div>
				{SPOTS.map((spot) => (
					<span
						key={spot.turn}
						style={{ rotate: `${spot.turn}deg` }}
						className="absolute top-1/2 left-1/2 hidden h-[12.5rem] w-0.5 origin-top bg-gradient-to-b from-zinc-400/60 to-transparent lg:block"
					>
						<span className="fx-flow absolute top-[94%] -left-[2.5px] size-[7px] rounded-full bg-rust opacity-0" />
					</span>
				))}
				{SOURCE_TYPES.map((type, index) => (
					<div
						key={type.name}
						style={nth(index)}
						className={`fx-float z-10 rounded-[13px] bg-white p-4 ring-1 ring-zinc-200 shadow-[0_14px_34px_rgb(26_25_23/0.05)] lg:absolute lg:w-[13rem] ${SPOTS[index]?.card ?? ""}`}
					>
						<p className="text-[0.875rem] leading-5 font-semibold text-ink">{type.name}</p>
						<p className="mt-1.5 text-[0.75rem] leading-[1.55] text-zinc-600">{type.text}</p>
					</div>
				))}
			</Live>
		</Sample>
	);
}

const RIVAL_ROWS = [
	{ name: RIVALS[0], own: 18, other: 62, count: 333 },
	{ name: RIVALS[1], own: 25, other: 40, count: 214 },
	{ name: BRAND, own: 30, other: 8, count: 96 },
	{ name: RIVALS[2], own: 9, other: 18, count: 81 },
];

/** How often each brand's own pages and other sites about it are cited. */
function CiteRivals() {
	return (
		<Sample says={`A sample of citations by brand: ${RIVALS[0]} 333, ${RIVALS[1]} 214, ${BRAND} 96.`}>
			<div className={`${BOX} ${BOX_PAD}`}>
				<Tabs items={["All sources", "Competitors only", "Your site only"]} on={0} />
				<ul className="mt-3 space-y-2">
					{RIVAL_ROWS.map((row) => (
						<li
							key={row.name}
							className="grid grid-cols-[6.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 rounded-lg px-3 py-2.5 ring-1 ring-zinc-200"
						>
							<span
								className={`truncate text-[0.8125rem] leading-5 ${row.name === BRAND ? "font-semibold text-ink" : "text-zinc-700"}`}
							>
								{row.name}
							</span>
							<span className="flex h-1.5 overflow-hidden rounded-full bg-paper-2">
								<span style={{ width: `${row.own}%` }} className="h-full bg-ink" />
								<span style={{ width: `${row.other}%` }} className="ml-auto h-full bg-rust" />
							</span>
							<span className="text-right text-[0.8125rem] leading-5 font-semibold text-ink tabular-nums">
								{row.count}
							</span>
						</li>
					))}
				</ul>
				<p className={`${BOX_META} mt-3 flex gap-4`}>
					<span className="flex items-center gap-1.5">
						<span className="size-2 rounded-full bg-ink" />
						Own pages
					</span>
					<span className="flex items-center gap-1.5">
						<span className="size-2 rounded-full bg-rust" />
						Other sites
					</span>
				</p>
			</div>
		</Sample>
	);
}

const QUESTION_ROWS = [
	{ question: QUESTION, count: 42, sources: ["G2", "Reddit", "YouTube", "Review blogs"] },
	{ question: "help desk with the best shared inbox", count: 31, sources: ["News", "Company blogs", "Capterra"] },
	{ question: "which help desk tools offer a free plan", count: 24, sources: ["G2", "Comparison pages", "Reddit"] },
];

/** The sources behind each tracked question. */
function CiteQuestions() {
	return (
		<Sample says="A sample of three tracked questions, each with how many citations its answers had and the kinds of site cited.">
			<ul className={`${BOX} ${BOX_PAD} space-y-2`}>
				{QUESTION_ROWS.map((row) => (
					<li key={row.question} className="rounded-lg px-3.5 py-3 ring-1 ring-zinc-200">
						<p className="flex items-start justify-between gap-3">
							<span className={`${BOX_TITLE} min-w-0`}>{row.question}</span>
							<span className={`${BOX_META} shrink-0 tabular-nums`}>{row.count} citations</span>
						</p>
						<p className="mt-2 flex flex-wrap gap-1.5">
							{row.sources.map((source) => (
								<Chip key={source}>{source}</Chip>
							))}
						</p>
					</li>
				))}
			</ul>
		</Sample>
	);
}

const PAGE_ROWS = [
	{
		mark: "YT",
		title: "Five help desks compared for small teams",
		url: "youtube.com/watch/help-desk-compared",
		cites: 38,
	},
	{ mark: "R", title: "What help desk does your team use?", url: "reddit.com/r/sysadmin/help-desk", cites: 31 },
	{ mark: "G2", title: "Best help desk software", url: "g2.com/categories/help-desk", cites: 26 },
	{ mark: "B", title: "How to choose a help desk in 2026", url: "supportguide.blog/choose-a-help-desk", cites: 19 },
];

/** The pages AI cites most, each with its address and how often. */
function CitePages() {
	return (
		<Sample says="A sample of the four most cited pages, each with how many times AI answers cited it.">
			<div className={`${BOX} ${BOX_PAD}`}>
				<Tabs items={["Domains", "Pages"]} on={1} />
				<ul className="mt-3 space-y-2">
					{PAGE_ROWS.map((row) => (
						<li key={row.url} className="flex items-center gap-3 rounded-lg px-3 py-2.5 ring-1 ring-zinc-200">
							<span className="grid size-8 shrink-0 place-items-center rounded-md bg-paper-2 text-[0.6875rem] font-semibold text-ink">
								{row.mark}
							</span>
							<span className="min-w-0 flex-1">
								<span className="block truncate text-[0.8125rem] leading-5 font-semibold text-ink">{row.title}</span>
								<span className="block truncate text-[0.75rem] leading-4 text-zinc-600">{row.url}</span>
							</span>
							<span className="shrink-0 rounded-full bg-paper-2 px-2.5 py-1 text-[0.75rem] leading-4 text-zinc-700 tabular-nums">
								{row.cites} cites
							</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

const GAP_ROWS = [
	{ domain: "reddit.com", rivals: [RIVALS[0], RIVALS[1]], reach: 92 },
	{ domain: "g2.com", rivals: [RIVALS[1], RIVALS[2]], reach: 78 },
	{ domain: "youtube.com", rivals: [RIVALS[0]], reach: 66 },
	{ domain: "techradar.com", rivals: [RIVALS[2]], reach: 52 },
	{ domain: "supportguide.blog", rivals: [RIVALS[0], RIVALS[2]], reach: 46 },
];

/** Sites that cite a competitor and not you, the strongest first. */
function CiteGaps() {
	return (
		<Sample
			says={`A sample gap list: five sites that cite ${RIVALS[0]}, ${RIVALS[1]} or ${RIVALS[2]} and not ${BRAND}.`}
		>
			<Live className={`${BOX} ${BOX_PAD}`}>
				<Tabs items={["Gap list", "By competitor"]} on={0} />
				<ul className="mt-2">
					{GAP_ROWS.map((row, index) => (
						<li
							key={row.domain}
							className="grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-3 border-b border-zinc-200 py-3 sm:grid-cols-[minmax(0,1fr)_auto_3.5rem]"
						>
							<span className={`${BOX_TITLE} truncate`}>{row.domain}</span>
							<span className="hidden gap-1 sm:flex">
								{row.rivals.map((rival) => (
									<Chip key={rival}>{rival}</Chip>
								))}
							</span>
							<span className="block h-1.5 overflow-hidden rounded-full bg-paper-2">
								<span
									style={{ ...nth(index), width: `${row.reach}%` }}
									className="fx-breathe block h-full origin-left rounded-full bg-ink"
								/>
							</span>
						</li>
					))}
				</ul>
			</Live>
		</Sample>
	);
}

export const CITATION_FIGURES = {
	sources: SourcesMap,
	"cite-rivals": CiteRivals,
	"cite-questions": CiteQuestions,
	"cite-pages": CitePages,
	"cite-gaps": CiteGaps,
};
