import type { ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import type { ReactNode } from "react";
import { AppShot } from "@/components/app-shot";
import { ACTION, BODY, CARD_LIFT, FOCUS, HEADING, LINK, PANEL, SMALL } from "@/components/citerank/v2/kit";
import {
	ACTION_WHITE,
	Check,
	FaqRows,
	HeroActions,
	PlainLabel,
	QUESTION,
	TITLE,
	WRAP_MATCHUP,
	WRAP_WIDE,
} from "@/components/site-page-kit";
import type { CompareGroup, CostMatrix, CostRow, MatchupLink, Rival } from "@/data/compare";
import type { Point } from "@/data/solutions";
import { externalRel } from "@/lib/external-link";
import type { FaqItem } from "@/lib/faqs";
import { ARROW_LINK, CARD_TEXT, CARD_TITLE } from "./parts";

function RivalSite({ rival }: { rival: Rival }) {
	return (
		<a href={rival.url} target="_blank" rel={`${externalRel(rival.url)} nofollow`} className={`${LINK} text-ink`}>
			{rival.domain}
		</a>
	);
}

/** One block of a rival's page, in the column the whole page keeps. */
export function Block({ children, className = "" }: { children: ReactNode; className?: string }) {
	return (
		<section className={`${PANEL} py-7 sm:py-8 lg:py-9 ${className}`}>
			<div className={WRAP_MATCHUP}>{children}</div>
		</section>
	);
}

/** A rival's page opens on the matchup, one sentence, the prices and the trial, the day it was written, and the app's own screen. */
export function MatchupHero({
	rival,
	lede,
	checked,
	from,
}: {
	rival: Rival;
	lede: string;
	checked: string;
	from: ReferralSource;
}) {
	return (
		<section className={`${PANEL} pt-10 pb-6 sm:pt-14 lg:pt-20`}>
			<div className={WRAP_WIDE}>
				{/* On a phone the words take the rest of the first screen, so they paint first and the screen below loads as it is scrolled to. */}
				<div className="max-sm:flex max-sm:min-h-[calc(100svh-9.875rem)] max-sm:flex-col max-sm:justify-center lg:px-5">
					<h1 className={`${TITLE} max-w-[24ch] text-ink`}>
						CiteRank.com vs {rival.name}: prices, AI tools and features
					</h1>
					<p data-speakable className="mt-6 max-w-[62rem] text-[1.0625rem] leading-[1.65] text-pretty text-zinc-700">
						{lede}
					</p>
					<div className="mt-8">
						<HeroActions from={from} quiet={{ href: "/pricing", label: "See pricing" }} quietFirst arrow />
					</div>
					<p className={`${SMALL} mt-5 text-zinc-700 max-sm:text-center`}>
						Updated {checked} · By the CiteRank.com team
					</p>
				</div>
				<AppShot screen="actions" priority className="mt-12 lg:mt-16" />
			</div>
		</section>
	);
}

/** The answer in two sentences on one card, with four of our own figures under it. */
export function ShortAnswer({ text, figures }: { text: string; figures: { value: string; label: string }[] }) {
	return (
		<Block>
			<div className={`${CARD_LIFT} p-6 sm:p-7`}>
				<h2 className="font-sans text-[0.8125rem] leading-5 font-medium tracking-normal text-zinc-600">
					The short answer
				</h2>
				<p className="mt-3 max-w-[54rem] text-[1.125rem] leading-[1.55] text-pretty text-ink">{text}</p>
				<dl className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
					{figures.map((figure) => (
						<div
							key={figure.label}
							className="flex min-w-0 flex-col-reverse justify-end rounded-xl bg-paper-2 px-3.5 py-3 ring-1 ring-zinc-200"
						>
							<dt className={`${SMALL} text-zinc-600`}>{figure.label}</dt>
							<dd className="font-heading text-[1.375rem] leading-tight font-semibold tracking-[-0.01em] text-ink">
								{figure.value}
							</dd>
						</div>
					))}
				</dl>
			</div>
		</Block>
	);
}

/** What the product gives, four white cards under a label and a head. */
export function GivesCards({ points }: { points: Point[] }) {
	return (
		<Block>
			<PlainLabel>Why CiteRank.com</PlainLabel>
			<h2 className={`${HEADING} mt-2 text-ink`}>What you get with CiteRank.com</h2>
			<ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
				{points.map((point) => (
					<li key={point.title} className={`${CARD_LIFT} p-5`}>
						<h3 className={CARD_TITLE}>{point.title}</h3>
						<p className={`${CARD_TEXT} mt-1.5`}>{point.text}</p>
					</li>
				))}
			</ul>
		</Block>
	);
}

/** What every plan has: the head, one line and the way to the plans on the left of a tinted panel, five ticked facts on the right. */
export function EveryPlanPanel({ lede, items }: { lede: string; items: Point[] }) {
	return (
		<Block>
			<div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-9 rounded-[1.25rem] bg-paper-2 p-6 ring-1 ring-zinc-200 sm:p-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
				<div className="min-w-0">
					<PlainLabel>Every plan</PlainLabel>
					<h2 className={`${HEADING} mt-2 text-ink`}>What every plan includes</h2>
					<p className={`${BODY} mt-4 max-w-[46ch] text-zinc-700`}>{lede}</p>
					<a href="/pricing" className={`${ACTION_WHITE} mt-6 max-sm:w-full`}>
						Compare the plans
					</a>
				</div>
				<ul className="grid min-w-0 gap-4">
					{items.map((item) => (
						<li key={item.title} className="flex items-start gap-3">
							<Check className="mt-0.5 size-5" />
							<p className="min-w-0 text-[0.9375rem] leading-[1.55] text-zinc-700">
								<strong className="block text-[1rem] font-semibold text-ink">{item.title}</strong>
								{item.text}
							</p>
						</li>
					))}
				</ul>
			</div>
		</Block>
	);
}

/** Where the two products part, four cards that each open on a check. */
export function DifferenceCards({ rival, points }: { rival: Rival; points: Point[] }) {
	return (
		<Block>
			<h2 className={`${HEADING} text-ink`}>How CiteRank.com and {rival.name} differ</h2>
			<ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
				{points.map((point) => (
					<li key={point.title} className={`${CARD_LIFT} p-5`}>
						<span
							aria-hidden="true"
							className="grid size-7 place-items-center rounded-lg bg-blue-50 ring-1 ring-blue-200"
						>
							<Check className="size-4" />
						</span>
						<h3 className={`${CARD_TITLE} mt-3`}>{point.title}</h3>
						<p className={`${CARD_TEXT} mt-1.5`}>{point.text}</p>
					</li>
				))}
			</ul>
		</Block>
	);
}

const TABLE_HEAD = "bg-paper px-4 py-3 text-left align-bottom text-[0.8125rem] leading-5 font-semibold";
const CELL = "px-4 py-3 align-top text-[0.9375rem] leading-[1.5] max-sm:p-0";
/* On a phone the column heads are out of sight, so each answer stands on a line of its own behind the name of whose it is. */
const ANSWER = `${CELL} max-sm:mt-1.5 max-sm:grid max-sm:grid-cols-[6rem_minmax(0,1fr)] max-sm:gap-x-3`;
const CELL_OWNER = "pt-0.5 text-[0.8125rem] leading-5 font-semibold text-zinc-600 sm:hidden";

function OurCell({ value }: { value: string }) {
	const no = value === "No";
	return (
		<span className="flex items-start gap-2 text-ink">
			{no ? (
				<X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-zinc-500" />
			) : (
				<Check className="mt-0.5 size-4" />
			)}
			<span className="min-w-0">{value}</span>
		</span>
	);
}

const UNKNOWN = new Set(["Not seen", "Not stated"]);

/*
 * Both products row by row, on one card. From sm it is a three-column table
 * with our column tinted. On a phone a row becomes a block: the feature, then
 * the two answers one under the other.
 */
export function SideBySide({
	rival,
	groups,
	checked,
	plansChecked,
}: {
	rival: Rival;
	groups: CompareGroup[];
	checked: string;
	plansChecked: string;
}) {
	return (
		<Block>
			<h2 className={`${HEADING} text-ink`}>CiteRank.com vs {rival.name}, side by side</h2>
			<div className={`${CARD_LIFT} mt-6 overflow-hidden`}>
				<table className="w-full border-collapse max-sm:block">
					<caption className="sr-only">CiteRank.com and {rival.name}, feature by feature</caption>
					<thead className="max-sm:sr-only">
						<tr>
							<th scope="col" className={`${TABLE_HEAD} text-zinc-600 sm:w-[30%]`}>
								Feature
							</th>
							<th scope="col" className={`${TABLE_HEAD} text-ink sm:w-[38%]`}>
								CiteRank.com
							</th>
							<th scope="col" className={`${TABLE_HEAD} text-zinc-600 sm:w-[32%]`}>
								{rival.name}
							</th>
						</tr>
					</thead>
					{groups.map((group) => (
						<tbody key={group.label} className="max-sm:block">
							<tr className="max-sm:block">
								<th
									scope="rowgroup"
									colSpan={3}
									className="border-t border-zinc-200 bg-paper-2 px-4 py-2 text-left text-[0.8125rem] leading-5 font-semibold text-zinc-700 max-sm:block"
								>
									{group.label}
								</th>
							</tr>
							{group.rows.map((row) => (
								<tr key={row.label} className="border-t border-zinc-200 max-sm:block max-sm:px-4 max-sm:py-3.5">
									<th scope="row" className={`${CELL} text-left font-medium text-ink max-sm:block`}>
										{row.label}
									</th>
									<td className={`${ANSWER} sm:bg-blue-50`}>
										<span className={CELL_OWNER}>CiteRank.com</span>
										<OurCell value={row.ours} />
									</td>
									<td className={`${ANSWER} ${UNKNOWN.has(row.theirs) ? "text-zinc-500" : "text-zinc-700"}`}>
										<span className={CELL_OWNER}>{rival.name}</span>
										<span className="min-w-0">{row.theirs}</span>
									</td>
								</tr>
							))}
						</tbody>
					))}
				</table>
			</div>
			<p className={`${SMALL} mt-4 max-w-[86ch] text-zinc-600`}>
				The {rival.name} side was read on <RivalSite rival={rival} /> on {checked}, and its plan, team and work rows on{" "}
				{plansChecked}. “Listed” means its own site names the feature. “Not seen” means we found no mention of it on the
				pages we read, and “Not stated” that they gave no figure. AI answers a month are the figure its own pricing page
				gives, and prices are in the currency it showed us. We did not test {rival.name}.
			</p>
			<p className="mt-5">
				<a href="/pricing" className={ARROW_LINK}>
					See every plan and its limits
					<ArrowRight aria-hidden="true" className="size-4" />
				</a>
			</p>
		</Block>
	);
}

/** The AI tools the site lists and cannot track yet, said plainly on one band. */
export function SoonBanner({ tools }: { tools: string }) {
	return (
		<Block className="lg:pt-3">
			<div className="flex flex-col gap-x-5 gap-y-3 rounded-card bg-paper-2 px-6 py-5 ring-1 ring-zinc-200 sm:flex-row sm:items-center">
				<span className="w-fit shrink-0 rounded-full bg-blue-100 px-3 py-1.5 text-[0.75rem] leading-none font-semibold text-blue-900">
					Coming soon
				</span>
				<p className="min-w-0 text-[1rem] leading-[1.55] text-zinc-700">
					<strong className="block text-[1.125rem] leading-snug font-semibold text-ink">Tracking for {tools}</strong>
					This is not tracked yet. Email{" "}
					<a href="mailto:team@citerank.com" className={`${LINK} text-ink`}>
						team@citerank.com
					</a>{" "}
					and we will write when that changes.
				</p>
			</div>
		</Block>
	);
}

const dollars = (value: number) => `$${value.toFixed(2)}`;

function CostBars({ rows }: { rows: CostRow[] }) {
	const highest = Math.max(...rows.map((row) => row.cost ?? 0));
	return (
		<ul className="mt-4 grid gap-2.5">
			{rows.map((row) => (
				<li
					key={row.tool}
					className="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)_3.75rem] items-center gap-x-3 text-[0.875rem] leading-6 sm:grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)_4rem]"
				>
					<span className={`min-w-0 truncate ${row.ours ? "font-semibold text-ink" : "text-ink"}`}>{row.tool}</span>
					{row.cost === undefined ? (
						<span className="col-span-2 text-[0.8125rem] text-zinc-600">No public price</span>
					) : (
						<>
							<span aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-paper-2 ring-1 ring-zinc-200">
								<span
									className={`block h-full rounded-full ${row.ours ? "bg-rust" : "bg-zinc-400"}`}
									style={{ width: `${(row.cost / highest) * 100}%` }}
								/>
							</span>
							<span className={`text-right tabular-nums text-ink ${row.ours ? "font-semibold" : ""}`}>
								{dollars(row.cost)}
								<span className="sr-only"> for 1,000 AI answers</span>
							</span>
						</>
					)}
				</li>
			))}
		</ul>
	);
}

/* The sum behind the bars. From md the tools are the columns; on a phone each line of the sum is a block with a tool's name over its figure. */
function CostTable({ matrix }: { matrix: CostMatrix }) {
	const head = "bg-paper px-3 py-3 text-[0.875rem] leading-5 font-semibold text-ink";
	return (
		<table className="w-full border-collapse max-md:block">
			<caption className="sr-only">What each tool's middle plan gives and costs</caption>
			<thead className="max-md:sr-only">
				<tr>
					<th scope="col" className={`${head} text-left md:w-[22%]`}>
						Middle plans, compared
					</th>
					{matrix.tools.map((tool) => (
						<th key={tool.name} scope="col" className={`${head} text-center ${tool.ours ? "md:bg-blue-50" : ""}`}>
							{tool.name}
						</th>
					))}
				</tr>
			</thead>
			<tbody className="max-md:block">
				{matrix.rows.map((row) => (
					<tr
						key={row.label}
						className="border-t border-zinc-200 max-md:grid max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-3 max-md:px-4 max-md:py-4"
					>
						<th
							scope="row"
							className="px-3 py-3.5 text-left text-[0.875rem] leading-5 font-medium text-ink max-md:col-span-2 max-md:block max-md:p-0"
						>
							{row.label}
						</th>
						{row.cells.map((cell, index) => {
							const tool = matrix.tools[index];
							return (
								<td
									key={tool?.name}
									className={`px-3 py-3.5 text-center text-[0.875rem] leading-5 max-md:block max-md:p-0 max-md:text-left ${tool?.ours ? "font-semibold text-ink md:bg-blue-50" : "text-zinc-700"}`}
								>
									<span className="block text-[0.8125rem] font-medium text-zinc-600 md:hidden">{tool?.name}</span>
									{cell}
								</td>
							);
						})}
					</tr>
				))}
			</tbody>
		</table>
	);
}

/** What 1,000 AI answers cost on each tool: the bars on a card, then the sum behind them, folded under one button. */
export function CostSection({
	rows,
	matrix,
	readIn,
	ourCost,
	plan,
}: {
	rows: CostRow[];
	matrix: CostMatrix;
	readIn: string;
	ourCost: string;
	plan: string;
}) {
	return (
		<Block>
			<PlainLabel>Cost of 1,000 AI answers</PlainLabel>
			<h2 className={`${HEADING} mt-2 text-ink`}>What 1,000 AI answers cost on each tool</h2>
			<p className={`${BODY} mt-4 max-w-[70rem] text-zinc-600`}>
				On {plan}, 1,000 AI answers cost {ourCost}, with tracking, actions and content in one product. The other figures
				come from each tool’s own price list.
			</p>
			<figure className={`${CARD_LIFT} mt-6 p-5 sm:p-6`}>
				<figcaption className="text-[0.9375rem] leading-6 text-zinc-600">
					<strong className="font-semibold text-ink">Cost of 1,000 AI answers on the middle plan</strong> · lower is
					better
				</figcaption>
				<CostBars rows={rows} />
				<p className="mt-4 text-[0.8125rem] leading-5 text-zinc-600">
					AI answers = questions × AI tools × days tracked. List prices, read in {readIn}. We did not test these tools.
				</p>
			</figure>
			<details className="group mt-3">
				<summary
					className={`inline-flex h-12 cursor-pointer list-none items-center gap-2 rounded-full bg-white px-5 text-[0.875rem] font-semibold text-ink ring-1 ring-zinc-300 select-none [&::-webkit-details-marker]:hidden ${FOCUS}`}
				>
					See the {matrix.tools.length} tools side by side
					<ChevronDown
						aria-hidden="true"
						className="size-4 transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none"
					/>
				</summary>
				<div className={`${CARD_LIFT} mt-3 overflow-hidden`}>
					<CostTable matrix={matrix} />
				</div>
			</details>
		</Block>
	);
}

/** What the rival does well, each a fact from its own site. */
export function Strengths({ rival }: { rival: Rival }) {
	return (
		<Block>
			<h2 className={`${HEADING} text-ink`}>Where {rival.name} is strong</h2>
			<ul className="mt-5 grid gap-2">
				{rival.strengths.map((strength) => (
					<li key={strength} className={`${BODY} flex items-start gap-3 text-zinc-700`}>
						<span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-zinc-400" />
						<span className="min-w-0">{strength}</span>
					</li>
				))}
			</ul>
		</Block>
	);
}

/** What to look at in any tool: six points, each under a rule. */
export function Criteria({ points }: { points: Point[] }) {
	return (
		<Block>
			<h2 className={`${HEADING} text-ink`}>What to check in any AI visibility tool</h2>
			<ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
				{points.map((point) => (
					<li key={point.title} className="border-t-2 border-ink pt-3">
						<h3 className={`${CARD_TITLE} text-[1.125rem]`}>{point.title}</h3>
						<p className={`${CARD_TEXT} mt-1`}>{point.text}</p>
					</li>
				))}
			</ul>
		</Block>
	);
}

export function MatchupFaq({ rival, items }: { rival: Rival; items: FaqItem[] }) {
	return (
		<Block>
			<h2 id="questions" className={`${HEADING} text-ink`}>
				CiteRank.com vs {rival.name} FAQ
			</h2>
			<FaqRows items={items} className="mt-4" />
		</Block>
	);
}

/** The prices again: a head, one line and the two places to go, centred on a tinted panel. */
export function PlansPanel({ title, text }: { title: string; text: string }) {
	return (
		<Block>
			<div className="rounded-[1.25rem] bg-paper-2 px-6 py-10 text-center ring-1 ring-zinc-200 sm:px-10">
				<h2 className={`${HEADING} mx-auto text-ink`}>{title}</h2>
				<p className={`${BODY} mx-auto mt-3 max-w-[39rem] text-zinc-600`}>{text}</p>
				<div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
					<a href="/pricing" className={ACTION}>
						See pricing
					</a>
					<a href="/platform" className={ACTION_WHITE}>
						See the platform
					</a>
				</div>
				<p className="mt-6">
					<a href="/pricing" className={ARROW_LINK}>
						See every plan and its limits
						<ArrowRight aria-hidden="true" className="size-4" />
					</a>
				</p>
			</div>
		</Block>
	);
}

/** The other comparisons, a card each, and the way back to the index. */
export function OtherMatchups({ items }: { items: MatchupLink[] }) {
	return (
		<section className={`${PANEL} pt-12 pb-9 sm:pt-16 lg:pt-20`}>
			<div className={WRAP_WIDE}>
				<div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
					<h2 className={`${QUESTION} text-ink`}>More AI visibility tool comparisons</h2>
					<a href="/compare" className={`${LINK} mb-1.5 text-[0.9375rem] font-semibold text-ink`}>
						See all comparisons
					</a>
				</div>
				<ul className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
					{items.map((item) => (
						<li key={item.href} className="flex min-w-0">
							<a
								href={item.href}
								className={`group flex w-full flex-col rounded-xl bg-white px-5 py-5 ring-1 ring-zinc-300 ${FOCUS}`}
							>
								<strong className="text-[1.0625rem] leading-snug font-bold text-ink transition-colors duration-200 group-hover:text-rust">
									{item.title}
								</strong>
								<span className={`${SMALL} mt-1 text-zinc-600`}>{item.kind}</span>
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

/** Where the rival's facts were read, as the last line before the close. */
export function SourceLine({ rival, checked }: { rival: Rival; checked: string }) {
	return (
		<p className="bg-paper px-4 pt-6 pb-2 text-center text-[0.8125rem] leading-5 text-zinc-600">
			Source: <RivalSite rival={rival} />, read on {checked}.
		</p>
	);
}
