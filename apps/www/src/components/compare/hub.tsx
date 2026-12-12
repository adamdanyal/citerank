import { DEFAULT_APP_ICON } from "@workspace/config/constants";
import type { ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import { BODY, CARD_LIFT, FOCUS, HEADING, PANEL, PANEL_PAD, PANEL_TINT, SMALL } from "@/components/citerank/v2/kit";
import { ACTION_WHITE_SM, FaqCards, PillLabel, TITLE, TrialLink, WRAP_HUB } from "@/components/site-page-kit";
import type { PageLink, RivalCard } from "@/data/compare";
import type { Point } from "@/data/solutions";
import type { FaqItem } from "@/lib/faqs";
import { TRIAL_NOTE } from "@/lib/sign-up";
import { CARD_TITLE, CONTACT } from "./parts";

/** The index's opening: its label, the h1 on a line of its own, then one sentence with the trial beside it. */
export function HubHero({ count, from }: { count: number; from: ReferralSource }) {
	return (
		<section className={`${PANEL} pt-10 sm:pt-14 lg:pt-16`}>
			<div className={WRAP_HUB}>
				<PillLabel>Compare</PillLabel>
				<h1 className={`${TITLE} mt-4 text-ink`}>CiteRank.com vs other AI visibility tools</h1>
				<div className="mt-4 flex items-end justify-between gap-10">
					<p data-speakable className="max-w-[35rem] text-[1.0625rem] leading-[1.55] text-pretty text-zinc-600">
						Prices, trials and features for {count} tools, side by side, so you can see the differences before you
						choose.
					</p>
					<div className="hidden shrink-0 flex-col items-end gap-2.5 md:flex">
						<TrialLink from={from} arrow />
						<p className={`${SMALL} text-zinc-600`}>{TRIAL_NOTE}</p>
					</div>
				</div>
			</div>
		</section>
	);
}

/* We hold no rival's logo, so its tile carries the first letter of its name. */
function Pair({ name }: { name: string }) {
	const tile = "grid size-9 shrink-0 place-items-center rounded-[11px] ring-1 ring-zinc-200 sm:size-[2.625rem]";
	return (
		<span aria-hidden="true" className="flex items-center gap-2 sm:gap-2.5">
			<span className={`${tile} bg-paper-2`}>
				<img src={DEFAULT_APP_ICON} alt="" width={28} height={28} loading="lazy" decoding="async" className="size-6" />
			</span>
			<span className="text-[0.6875rem] leading-none font-medium text-zinc-500 uppercase">vs</span>
			<span className={`${tile} bg-white font-heading text-[1.0625rem] leading-none font-semibold text-ink`}>
				{name.charAt(0)}
			</span>
		</span>
	);
}

/* The card that asks for a missing tool takes what is left of the last row, and a whole row when the last one is full. */
const REST_OF_ROW_MD = ["md:col-span-3", "md:col-span-2", "md:col-span-1"];
const REST_OF_ROW_LG = ["lg:col-span-4", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"];

function kindsOf(cards: RivalCard[]): { kind: string; count: number }[] {
	const counts = new Map<string, number>();
	for (const card of cards) counts.set(card.tag, (counts.get(card.tag) ?? 0) + 1);
	return [...counts].map(([kind, count]) => ({ kind, count })).sort((a, b) => b.count - a.count);
}

const FILTER = `inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[0.875rem] whitespace-nowrap ring-1 ring-inset transition-colors duration-200 ${FOCUS}`;

/** Every rival as a card, with a box that finds one by name and a row of buttons that keeps one kind of tool. With scripting off all the cards stand. */
export function RivalFinder({ cards }: { cards: RivalCard[] }) {
	const [query, setQuery] = useState("");
	const [kind, setKind] = useState<string>();
	const needle = query.trim().toLowerCase();
	const shown = cards.filter(
		(card) => (!kind || card.tag === kind) && (!needle || card.name.toLowerCase().includes(needle)),
	);
	const filters: { kind?: string; label: string; count: number }[] = [
		{ label: "All", count: cards.length },
		...kindsOf(cards).map((entry) => ({ kind: entry.kind, label: entry.kind, count: entry.count })),
	];

	return (
		<section className={`${PANEL} pt-7 pb-9 sm:pb-12 lg:pb-18`}>
			<div className={WRAP_HUB}>
				<div className="flex items-center gap-3">
					<label
						className={`hidden h-[2.625rem] w-56 shrink-0 items-center gap-2.5 rounded-full bg-white px-4 ring-1 ring-zinc-300 focus-within:ring-2 focus-within:ring-rust md:flex`}
					>
						<Search aria-hidden="true" className="size-4 shrink-0 text-zinc-600" />
						<span className="sr-only">Search tools</span>
						<input
							type="search"
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							placeholder="Search tools"
							className="h-full w-full min-w-0 bg-transparent text-[0.9375rem] text-ink outline-none placeholder:text-zinc-600"
						/>
					</label>
					<fieldset className="-mx-4 min-w-0 sm:mx-0">
						<legend className="sr-only">Kind of tool</legend>
						<div className="flex gap-2 overflow-x-auto px-4 py-1 sm:px-1 md:flex-wrap md:overflow-visible">
							{filters.map((filter) => {
								const on = filter.kind === kind;
								return (
									<button
										key={filter.label}
										type="button"
										aria-pressed={on}
										onClick={() => setKind(filter.kind)}
										className={`${FILTER} ${on ? "bg-blue-100 text-blue-900 ring-blue-300" : "bg-white text-zinc-700 ring-zinc-300 hover:text-ink"}`}
									>
										{filter.label}
										<span className={`text-[0.8125rem] ${on ? "text-blue-900" : "text-zinc-600"}`}>{filter.count}</span>
									</button>
								);
							})}
						</div>
					</fieldset>
				</div>

				<ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
					{shown.map((card) => (
						<li key={card.href} className="flex min-w-0">
							<a
								href={card.href}
								className={`${CARD_LIFT} group flex w-full flex-col p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust sm:p-[1.125rem]`}
							>
								<Pair name={card.name} />
								<h2 className={`${CARD_TITLE} mt-4 transition-colors duration-200 group-hover:text-rust`}>
									{card.title}
								</h2>
								<p className="mt-1.5 text-[0.875rem] leading-[1.45] text-zinc-600">{card.body}</p>
								<span className="mt-auto flex items-center gap-1 pt-4 text-[0.8125rem] leading-5 font-medium text-blue-800">
									Compare
									<ArrowRight aria-hidden="true" className="size-3.5" />
								</span>
							</a>
						</li>
					))}
					<li
						className={`col-span-2 flex min-w-0 ${REST_OF_ROW_MD[shown.length % 3]} ${REST_OF_ROW_LG[shown.length % 4]}`}
					>
						<a
							href={`${CONTACT}?subject=${encodeURIComponent("Please compare CiteRank.com with")}`}
							className={`group flex w-full flex-col rounded-card bg-paper-2 p-4 ring-1 ring-zinc-200 sm:p-[1.125rem] ${FOCUS}`}
						>
							<h2 className={`${CARD_TITLE} transition-colors duration-200 group-hover:text-rust`}>Missing a tool?</h2>
							<p className="mt-1.5 text-[0.875rem] leading-[1.45] text-zinc-600">
								Tell us which tool you want compared and we will add it.
							</p>
							<span className="mt-auto flex items-center gap-1 pt-4 text-[0.8125rem] leading-5 font-medium text-ink">
								Ask for a comparison
								<ArrowRight aria-hidden="true" className="size-3.5" />
							</span>
						</a>
					</li>
				</ul>
				<p aria-live="polite" className={`${SMALL} mt-4 text-zinc-600 ${shown.length === 0 ? "" : "sr-only"}`}>
					{shown.length === 0 ? "No tool matches that search." : `${shown.length} tools shown.`}
				</p>
			</div>
		</section>
	);
}

/** What the product gives whichever tool it stands beside: three cards on a tinted band. */
export function SwitchBand({ points }: { points: (Point & { sign: string })[] }) {
	return (
		<section className={`${PANEL_TINT} py-14 sm:py-16 lg:py-18`}>
			<div className={WRAP_HUB}>
				<PillLabel>Why CiteRank.com</PillLabel>
				<h2 className={`${HEADING} mt-5 text-ink`}>What you get with CiteRank.com</h2>
				<ul className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-3">
					{points.map((point) => (
						<li key={point.title} className={`${CARD_LIFT} p-6`}>
							<span
								aria-hidden="true"
								className="grid size-9 place-items-center rounded-full bg-paper-2 text-[1.0625rem] leading-none text-blue-800 ring-1 ring-zinc-300"
							>
								{point.sign}
							</span>
							<h3 className={`${CARD_TITLE} mt-3`}>{point.title}</h3>
							<p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-zinc-600">{point.text}</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

/** Our own pages that list several tools at once, a pill each. */
export function ToolLists({ links }: { links: PageLink[] }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<div className={WRAP_HUB}>
				<PillLabel>Tool lists</PillLabel>
				<h2 className="mt-5 font-heading text-[clamp(1.5rem,1vw+1.1rem,1.875rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-balance text-ink">
					Compare more tools at once
				</h2>
				<ul className="mt-5 flex flex-wrap gap-2">
					{links.map((link) => (
						<li key={link.href} className="min-w-0">
							<a
								href={link.href}
								className={`inline-block rounded-[1.375rem] bg-white px-4 py-2.5 text-[0.875rem] leading-6 text-zinc-700 ring-1 ring-zinc-300 transition-colors duration-200 hover:text-rust ${FOCUS}`}
							>
								{link.title}
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

/** The index's questions: the head and a way to write to us on the left, the numbered questions on the right. */
export function HubFaq({ items }: { items: FaqItem[] }) {
	return (
		<section id="questions" className={`${PANEL} ${PANEL_PAD}`}>
			<div
				className={`${WRAP_HUB} grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]`}
			>
				<div className="lg:sticky lg:top-28 lg:self-start">
					<PillLabel>FAQ</PillLabel>
					<h2 className={`${HEADING} mt-5 text-ink`}>Frequently asked questions</h2>
					<p className={`${BODY} mt-4 text-zinc-600`}>
						Short answers about choosing an AI visibility tool and trying CiteRank.com.
					</p>
					<div className="mt-7 hidden rounded-card bg-paper-2 p-6 ring-1 ring-zinc-200 lg:block">
						<h3 className={CARD_TITLE}>Still deciding?</h3>
						<p className={`${SMALL} mt-1.5 text-zinc-600`}>Write to our team and get a reply by email.</p>
						<a href={CONTACT} className={`${ACTION_WHITE_SM} mt-4`}>
							Email us
							<ArrowRight aria-hidden="true" className="size-3.5" />
						</a>
					</div>
				</div>
				<FaqCards items={items} />
			</div>
		</section>
	);
}
