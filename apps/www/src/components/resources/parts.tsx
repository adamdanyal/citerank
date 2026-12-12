import { DEFAULT_APP_ICON } from "@workspace/config/constants";
import { ArrowRight, Search, Star } from "lucide-react";
import { type RefObject, useEffect } from "react";
import { APP_SCREENS, type AppScreen } from "@/components/app-shot";
import { AppLogo } from "@/components/citerank/v2/app-logo";
import { BODY, CARD_LIFT, FOCUS, PANEL_TINT, SMALL } from "@/components/citerank/v2/kit";
import { ACTION_WHITE_SM, PillLabel, WRAP_HUB } from "@/components/site-page-kit";
import { COVER_WIDTHS, type PostCoverRef, postCoverPath } from "@/lib/post-cover";
import type { CompareBandData } from "@/lib/resource-pages";

export const WRAP = WRAP_HUB;

/** A section's head on these pages: a size under the kit's, as the cards under it carry the weight. */
export const SECTION_HEAD =
	"font-heading text-[clamp(1.75rem,1.2vw+1.2rem,2.25rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-balance text-ink [overflow-wrap:break-word]";

export const TAG =
	"inline-block w-fit rounded-full bg-paper-2 px-2.5 py-1 text-[0.75rem] leading-4 font-medium text-zinc-700";

export const META = "text-[0.8125rem] leading-5 text-zinc-600";

/** The words of a card that is a link take an underline when the card is pointed at. */
export const CARD_HEAD_HOVER = "decoration-1 underline-offset-[3px] group-hover:underline";

export const PILL_BUTTON = `inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[0.875rem] leading-5 whitespace-nowrap ring-1 ring-inset transition-colors duration-200 ${FOCUS}`;
export const PILL_ON = "bg-ink text-paper ring-ink";
export const PILL_OFF = "bg-white text-zinc-700 ring-zinc-300 hover:ring-zinc-500";

/* The head and the first pictures rise into place once, as the page is drawn. */
export const RISE_CSS = `
@keyframes rs-rise { from { opacity: 0; transform: translateY(16px); } }
.rs-rise { animation: rs-rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: var(--rs-d, 0s); }
@media (prefers-reduced-motion: reduce) { .rs-rise { animation: none; } }
`;

/** A post's picture: the screen of the app its subject lives on, cut to the same wide shape everywhere. */
export function Cover({
	screen,
	eager = false,
	sizes = "(min-width: 1024px) 352px, (min-width: 640px) 46vw, 92vw",
	className = "",
}: {
	screen: AppScreen;
	eager?: boolean;
	sizes?: string;
	className?: string;
}) {
	return (
		<div className={`aspect-[1200/656] overflow-hidden rounded-[14px] bg-paper-2 ring-1 ring-zinc-200 ${className}`}>
			<img
				src={`/product/${screen}-780.webp`}
				srcSet={`/product/${screen}-780.webp 780w, /product/${screen}-1440.webp 1440w`}
				sizes={sizes}
				width={1200}
				height={656}
				alt={APP_SCREENS[screen]}
				loading={eager ? undefined : "lazy"}
				decoding="async"
				className="block size-full object-cover object-left-top"
			/>
		</div>
	);
}

/** A post's own cover: its title alone, large and centred. The words beside it say the same, so it is read out by no one. */
export function PostCover({
	cover,
	eager = false,
	sizes = "(min-width: 1024px) 352px, (min-width: 640px) 46vw, 92vw",
	className = "",
}: {
	cover: PostCoverRef;
	eager?: boolean;
	sizes?: string;
	className?: string;
}) {
	return (
		<div className={`aspect-[1200/630] overflow-hidden rounded-[14px] bg-paper-2 ring-1 ring-zinc-200 ${className}`}>
			<img
				src={postCoverPath(cover, 800)}
				srcSet={COVER_WIDTHS.map((width) => `${postCoverPath(cover, width)} ${width}w`).join(", ")}
				sizes={sizes}
				width={1200}
				height={630}
				alt=""
				loading={eager ? undefined : "lazy"}
				fetchPriority={eager ? "high" : undefined}
				decoding="async"
				className="block size-full object-cover"
			/>
		</div>
	);
}

/** "/" from anywhere on the page puts the cursor in the search box, unless the visitor is already typing. */
export function useSlashFocus(input: RefObject<HTMLInputElement | null>) {
	useEffect(() => {
		function onKey(event: KeyboardEvent) {
			const active = document.activeElement as HTMLElement | null;
			if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
			if (active && (/INPUT|TEXTAREA|SELECT/.test(active.tagName) || active.isContentEditable)) return;
			event.preventDefault();
			input.current?.focus();
		}
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [input]);
}

/** The rounded search box with its "/" key hint. */
export function SearchBox({
	inputRef,
	value,
	onChange,
	placeholder,
	label,
	onFocus,
	onKeyDown,
}: {
	inputRef: RefObject<HTMLInputElement | null>;
	value: string;
	onChange: (value: string) => void;
	placeholder: string;
	label: string;
	onFocus?: () => void;
	onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}) {
	return (
		<label className="flex h-[3.25rem] w-full min-w-0 items-center gap-3 rounded-full bg-white px-5 shadow-[0_10px_30px_rgb(28_26_23/0.05)] ring-1 ring-zinc-300 focus-within:ring-2 focus-within:ring-rust sm:h-14 sm:max-w-[35rem] sm:px-[1.375rem]">
			<Search aria-hidden="true" className="size-[1.125rem] shrink-0 text-ink" />
			<input
				ref={inputRef}
				type="search"
				value={value}
				onChange={(event) => onChange(event.target.value)}
				onFocus={onFocus}
				onKeyDown={onKeyDown}
				placeholder={placeholder}
				aria-label={label}
				autoComplete="off"
				className="h-full min-w-0 flex-1 bg-transparent text-[0.96875rem] text-ink outline-none placeholder:text-zinc-500"
			/>
			<kbd className="hidden rounded-md px-[0.4375rem] py-0.5 font-mono text-[0.75rem] text-zinc-500 ring-1 ring-zinc-300 sm:inline-block">
				/
			</kbd>
		</label>
	);
}

const PREFERRED_SOURCE = "https://www.google.com/preferences/source?q=citerank.com";

/** Google's own page for choosing the sites a reader sees more of in Top stories. */
export function PreferredSourceButton() {
	return (
		<a href={PREFERRED_SOURCE} target="_blank" rel="noopener noreferrer" className={`${ACTION_WHITE_SM} rounded-full`}>
			<AppLogo id="google" className="size-5" />
			Add as a preferred source
		</a>
	);
}

/** The same choice set out on a card at the foot of a post or a term. */
export function PreferredSourceCard() {
	return (
		<section className="bg-paper py-10 sm:py-14">
			<div className={WRAP}>
				<div
					className={`${CARD_LIFT} grid grid-cols-[minmax(0,1fr)] items-center gap-5 p-6 sm:grid-cols-[3.25rem_minmax(0,1fr)_auto] sm:gap-5 sm:px-7`}
				>
					<span
						aria-hidden="true"
						className="grid size-[3.25rem] place-items-center rounded-[14px] bg-paper-2 text-ink ring-1 ring-zinc-200"
					>
						<Star className="size-5" />
					</span>
					<div className="min-w-0">
						<p className="text-[0.75rem] leading-4 font-medium tracking-[0.06em] text-zinc-600 uppercase">
							Google preferred sources
						</p>
						<h2 className="mt-1.5 font-heading text-[1.25rem] leading-[1.3] font-semibold text-ink">
							See more of our guides in Google
						</h2>
						<p className={`${SMALL} mt-1 max-w-[52ch] text-zinc-600`}>
							Pick CiteRank.com as a preferred source and Google shows more of our posts on AI search in your results.
						</p>
					</div>
					<div>
						<PreferredSourceButton />
					</div>
				</div>
			</div>
		</section>
	);
}

/* We hold no rival's logo, so its tile carries the first letter of its name. */
function Pair({ name }: { name: string }) {
	const tile = "grid size-10 shrink-0 place-items-center rounded-[12px] ring-1 ring-zinc-200 sm:size-11";
	return (
		<span aria-hidden="true" className="flex items-center gap-2">
			<span className={`${tile} bg-paper-2`}>
				<img src={DEFAULT_APP_ICON} alt="" width={28} height={28} loading="lazy" decoding="async" className="size-6" />
			</span>
			<span className="text-[0.6875rem] leading-none font-medium tracking-[0.06em] text-zinc-500 uppercase">vs</span>
			<span className={`${tile} bg-white font-heading text-[1rem] leading-none font-semibold text-ink`}>
				{name.charAt(0)}
			</span>
		</span>
	);
}

/** Eight comparisons on cards, the way to all of them, and the tool lists on pills. */
export function CompareBand({ data }: { data: CompareBandData }) {
	return (
		<section className={`${PANEL_TINT} py-14 sm:py-20`}>
			<div className={WRAP}>
				<div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
					<div>
						<PillLabel>Compare</PillLabel>
						<h2 className={`${SECTION_HEAD} mt-5`}>How CiteRank.com compares</h2>
						<p className={`${BODY} mt-2.5 text-zinc-600`}>Features and prices beside other AI visibility tools.</p>
					</div>
					<a href="/compare" className={`${ACTION_WHITE_SM} shrink-0 rounded-full`}>
						All {data.count} comparisons
						<ArrowRight aria-hidden="true" className="size-4" />
					</a>
				</div>
				<ul className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
					{data.cards.map((card) => (
						<li key={card.href} className="flex min-w-0">
							<a
								href={card.href}
								className={`group relative flex min-h-[12.5rem] w-full flex-col overflow-hidden rounded-[18px] bg-white p-4 ring-1 ring-zinc-200 transition-[box-shadow,transform] duration-150 hover:-translate-y-0.5 hover:ring-zinc-400 motion-reduce:hover:translate-y-0 sm:p-[1.375rem] ${FOCUS}`}
							>
								<span
									aria-hidden="true"
									className="pointer-events-none absolute -top-[70px] -right-[70px] size-[190px] rounded-full bg-[radial-gradient(circle,rgb(184_77_37/0.12),transparent_65%)]"
								/>
								<Pair name={card.name} />
								<h3 className="mt-[1.125rem] text-[0.9375rem] leading-[1.3] font-semibold text-ink sm:text-[1.0625rem]">
									{card.title}
								</h3>
								<p className="mt-1.5 line-clamp-3 text-[0.8125rem] leading-[1.5] text-zinc-600 sm:text-[0.84375rem]">
									{card.body}
								</p>
								<span className="mt-auto inline-flex items-center gap-1 pt-3.5 text-[0.84375rem] font-medium text-ink">
									Compare
									<ArrowRight
										aria-hidden="true"
										className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
									/>
								</span>
							</a>
						</li>
					))}
				</ul>
				<div className="mt-5 flex flex-wrap items-center gap-2">
					<span className={`${SMALL} px-1 py-1.5 text-zinc-600`}>Tool lists:</span>
					{data.lists.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className={`rounded-full bg-white px-3 py-1.5 text-[0.8125rem] leading-5 text-zinc-700 ring-1 ring-zinc-300 transition-colors duration-200 hover:ring-zinc-500 ${FOCUS}`}
						>
							{link.title}
						</a>
					))}
				</div>
			</div>
		</section>
	);
}

/** What a list holds back for a button is shown whole when scripts do not run. */
export function ShowWhenNoScript({ css }: { css: string }) {
	return (
		<noscript>
			<style>{css}</style>
		</noscript>
	);
}
