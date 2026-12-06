import { DEFAULT_APP_ICON } from "@workspace/config/constants";
import { ArrowRight, Bot, Globe, ListChecks, Scale, Tag } from "lucide-react";
import type { ReactNode } from "react";
import {
	ACTION_QUIET,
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
import { TrialLink } from "@/components/site-page-kit";
import type { Point } from "@/data/solutions";
import { TRIAL_NOTE } from "@/lib/sign-up";
import { Eyebrow, KICKER } from "./blocks";

const FROM = "marketing-page-cta";

export interface HubCard {
	href: string;
	tag: string;
	title: string;
	body: string;
	more: string;
}

export interface HubLink {
	href: string;
	title: string;
	text: string;
}

/** A page's name inside a sentence: "Content teams" reads "content teams", while "SaaS and technology" and "AI companies" keep their capitals. */
export function inSentence(name: string): string {
	const [first = ""] = name.split(" ");
	return /^[A-Z][^A-Z]*$/.test(first) ? name.charAt(0).toLowerCase() + name.slice(1) : name;
}

/** A hub's centred opening: the pill, the h1, one sentence, the trial and the platform. On a phone it fills the first screen. */
export function HubHero({ label, title, lede }: { label: string; title: string; lede: string }) {
	return (
		<section className={`${PANEL} border-b border-zinc-200 pt-12 pb-14 sm:pt-16 sm:pb-18 lg:pt-22 lg:pb-22`}>
			<Page className="flex flex-col items-center text-center max-sm:min-h-[calc(100svh-6.5625rem)] max-sm:justify-center">
				<Eyebrow>{label}</Eyebrow>
				<h1 className={`${DISPLAY_S} mt-6 max-w-[20ch] text-ink`}>{title}</h1>
				<p data-speakable className={`${LEAD} mt-6 max-w-[54ch] text-zinc-600`}>
					{lede}
				</p>
				<div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
					<TrialLink from={FROM} />
					<a href="/platform" className={ACTION_QUIET}>
						Explore the platform
						<ArrowRight aria-hidden="true" className="size-4" />
					</a>
				</div>
				<p className={`${SMALL} mt-4 text-balance text-zinc-600`}>{TRIAL_NOTE}</p>
			</Page>
		</section>
	);
}

/** A section's opening on a hub: the few words, the head and one line, held to a reading width. */
export function HubIntro({ label, title, lede }: { label: string; title: string; lede: string }) {
	return (
		<div className="max-w-[46rem]">
			<p className={KICKER}>{label}</p>
			<h2 className={`${HEADING} mt-3 text-ink`}>{title}</h2>
			<p className={`${LEAD} mt-5 text-zinc-600`}>{lede}</p>
		</div>
	);
}

/** Six numbered readings in one ruled table, three to a row from a wide screen up. A reading with an address opens its feature page. */
export function NumberedGrid({ points }: { points: (Point & { href?: string })[] }) {
	return (
		<ol className="mt-10 grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[18px] bg-white ring-1 ring-zinc-200 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
			{points.map((point, index) => {
				const body = (
					<>
						<p aria-hidden="true" className="text-[0.75rem] leading-4 text-zinc-600 tabular-nums">
							{String(index + 1).padStart(2, "0")}
						</p>
						<h3 className="mt-6 text-[1.1875rem] leading-6 font-semibold text-ink transition-colors duration-200 group-hover:text-rust motion-reduce:transition-none lg:mt-10">
							{point.title}
						</h3>
						<p className="mt-2.5 text-[0.9375rem] leading-[1.55] text-pretty text-zinc-600">{point.text}</p>
					</>
				);
				return (
					<li
						key={point.title}
						className="flex border-zinc-200 max-md:border-b max-md:last:border-b-0 md:max-lg:odd:border-r md:max-lg:[&:nth-last-child(n+3)]:border-b lg:min-h-[13rem] lg:[&:nth-child(-n+3)]:border-b lg:[&:not(:nth-child(3n))]:border-r"
					>
						{point.href ? (
							<a
								href={point.href}
								className={`group block w-full p-6 transition-colors duration-200 hover:bg-paper motion-reduce:transition-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-rust sm:p-7`}
							>
								{body}
							</a>
						) : (
							<div className="w-full p-6 sm:p-7">{body}</div>
						)}
					</li>
				);
			})}
		</ol>
	);
}

const MORE = "inline-flex w-fit items-center gap-1 text-[0.875rem] font-semibold text-ink";

/** One card a page: its few words, its name, one sentence and the way in. A last card alone on its row runs the full width. */
export function TagCards({ cards }: { cards: HubCard[] }) {
	const lone = cards.length % 3 === 1;
	return (
		<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
			{cards.map((card, index) => {
				const wide = lone && index === cards.length - 1;
				return (
					<li key={card.href} className={`flex min-w-0 ${wide ? "md:col-span-2 lg:col-span-3" : ""}`}>
						<a
							href={card.href}
							className={`group flex w-full flex-col rounded-[18px] bg-white p-6 ring-1 ring-zinc-200 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgb(26_25_23/0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 ${FOCUS} ${wide ? "lg:flex-row lg:items-end lg:justify-between lg:gap-10" : ""}`}
						>
							<div className="min-w-0">
								<span className="block text-[0.75rem] leading-4 font-medium text-zinc-600">{card.tag}</span>
								<h3 className="mt-6 font-heading text-[1.375rem] leading-[1.25] font-semibold text-ink">
									{card.title}
								</h3>
								<span
									className={`mt-2.5 block text-[0.9375rem] leading-[1.55] text-pretty text-zinc-600 ${wide ? "lg:max-w-[34rem]" : ""}`}
								>
									{card.body}
								</span>
							</div>
							<span className={`${MORE} mt-6 ${wide ? "lg:shrink-0" : ""}`}>
								{card.more}
								<ArrowRight
									aria-hidden="true"
									className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
								/>
							</span>
						</a>
					</li>
				);
			})}
		</ul>
	);
}

/** The other ways into the site, three to a ruled row. */
export function LinkRow({ links }: { links: HubLink[] }) {
	return (
		<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[18px] bg-white ring-1 ring-zinc-200 md:grid-cols-3 lg:mt-12">
			{links.map((link) => (
				<li
					key={link.href}
					className="flex border-zinc-200 max-md:border-b max-md:last:border-b-0 md:border-r md:last:border-r-0"
				>
					<a
						href={link.href}
						className={`group flex w-full flex-col p-6 transition-colors duration-200 hover:bg-paper motion-reduce:transition-none ${FOCUS}`}
					>
						<span className="inline-flex items-center gap-1 text-[1.0625rem] leading-6 font-semibold text-ink">
							{link.title}
							<ArrowRight
								aria-hidden="true"
								className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
							/>
						</span>
						<span className="mt-3 text-[0.875rem] leading-[1.55] text-pretty text-zinc-600">{link.text}</span>
					</a>
				</li>
			))}
		</ul>
	);
}

/** A hub section on plain paper with its opening and its content. */
export function HubSection({
	label,
	title,
	lede,
	children,
	ruled = false,
}: {
	label: string;
	title: string;
	lede: string;
	children: ReactNode;
	ruled?: boolean;
}) {
	return (
		<section className={`${PANEL} ${PANEL_PAD} ${ruled ? "border-b border-zinc-200" : ""}`}>
			<Page>
				<HubIntro label={label} title={title} lede={lede} />
				{children}
			</Page>
		</section>
	);
}

/** The head and its few words on the left, the background on the right, on tinted paper. */
export function JourneySplit({ label, title, children }: { label: string; title: string; children: ReactNode }) {
	return (
		<section className={`${PANEL_TINT} py-14 sm:py-18 lg:py-24`}>
			<Page className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2 lg:gap-16">
				<div className="min-w-0">
					<p className={KICKER}>{label}</p>
					<h2 className={`${HEADING} mt-3 max-w-[16ch] text-ink`}>{title}</h2>
				</div>
				<div className={`${BODY} min-w-0 space-y-4 text-zinc-700 [&_strong]:font-semibold [&_strong]:text-ink`}>
					{children}
				</div>
			</Page>
		</section>
	);
}

/** The prices once more on a white card, with two rings drawn behind its corner. */
export function PlanBand({ title, text }: { title: string; text: string }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<div className="relative overflow-hidden rounded-[24px] bg-white px-6 py-10 shadow-[0_20px_55px_rgb(26_25_23/0.07)] ring-1 ring-zinc-200 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
					<div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 max-sm:hidden">
						<span className="block size-[22rem] rounded-full ring-1 ring-zinc-200" />
						<span className="absolute inset-10 rounded-full ring-1 ring-zinc-200" />
					</div>
					<div className="relative max-w-[40rem]">
						<p className={KICKER}>Plans and pricing</p>
						<h2 className={`${HEADING} mt-3 text-ink`}>{title}</h2>
						<p className={`${LEAD} mt-5 text-zinc-600`}>{text}</p>
						<div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
							<a href="/pricing" className={ACTION_QUIET}>
								See pricing
								<ArrowRight aria-hidden="true" className="size-4" />
							</a>
							<TrialLink from={FROM} />
						</div>
						<p className={`${SMALL} mt-4 text-zinc-600 max-sm:text-center`}>{TRIAL_NOTE}</p>
					</div>
				</div>
			</Page>
		</section>
	);
}

const TILE_ICONS = [Tag, Bot, ListChecks, Globe, Scale];
/* Which cells of the five-by-four grid hold a mark: the product at the top right, the questions a buyer compares on down the left. */
const MARKED: Record<number, number> = { 5: 0, 6: 1, 10: 2, 11: 3, 15: 4 };
const CELLS = Array.from({ length: 20 }, (_, cell) => `cell-${cell}`);

/** Where to compare tools side by side: the words on the left, a grid of the questions a buyer weighs on the right. */
export function CompareBand() {
	return (
		<section className={`${PANEL_TINT} py-14 sm:py-18 lg:py-24`}>
			<Page className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-16">
				<div className="min-w-0">
					<h2 className={`${HEADING} max-w-[16ch] text-ink`}>Compare before you choose</h2>
					<p className={`${LEAD} mt-5 max-w-[30rem] text-zinc-600`}>
						See CiteRank.com beside other AI visibility tools: the price, the trial, the AI tools tracked and what each
						one does.
					</p>
					<a href="/compare" className={`${ACTION_QUIET} mt-8 max-sm:w-full`}>
						Compare tools
						<ArrowRight aria-hidden="true" className="size-4" />
					</a>
				</div>
				<ul aria-hidden="true" className="grid min-w-0 grid-cols-5 gap-2 sm:gap-3">
					{CELLS.map((id, cell) => {
						const Icon = MARKED[cell] === undefined ? null : TILE_ICONS[MARKED[cell]];
						const ours = cell === 4;
						return (
							<li
								key={id}
								className={`grid aspect-square place-items-center rounded-[12px] ${
									ours || Icon
										? "bg-white shadow-[0_10px_24px_-16px_rgb(26_25_23/0.4)] ring-1 ring-zinc-200"
										: "bg-paper/70"
								}`}
							>
								{ours ? <img src={DEFAULT_APP_ICON} alt="" width={32} height={32} className="size-1/2" /> : null}
								{Icon ? <Icon className="size-[38%] text-zinc-700" /> : null}
							</li>
						);
					})}
				</ul>
			</Page>
		</section>
	);
}
