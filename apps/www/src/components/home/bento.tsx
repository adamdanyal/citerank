import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** A card of the grid of screens, and the block that closes it. */
export const BENTO_CARD = "rounded-[20px] bg-white p-[22px] shadow-card ring-1 ring-zinc-200/70";

const LINK_FACE = "inline-flex h-[26px] items-center gap-1 text-[13px] whitespace-nowrap text-zinc-500";

/** The small link over a card's title, naming the feature the card is about. */
export function CardLink({ href, listed, children }: { href: string; listed: boolean; children: ReactNode }) {
	return (
		<p className="flex">
			{listed ? (
				<a
					href={href}
					className={`${LINK_FACE} rounded-sm transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
				>
					{children}
					<ArrowRight className="size-3.5" aria-hidden="true" />
				</a>
			) : (
				<span className={LINK_FACE}>{children}</span>
			)}
		</p>
	);
}

interface CardRow {
	title: string;
	/** Short facts under the title. A line breaks between two of them, never inside one. */
	facts: string[];
	tag: string;
	/** An outlined tag, for a row that is not the one being worked on. */
	quiet?: boolean;
}

/** Rows with a tag at the end. The first row's tag sends out a ring while its block is on screen. */
export function CardRows({ rows }: { rows: CardRow[] }) {
	return (
		<div className="flex flex-col gap-2">
			{rows.map((row, index) => (
				<div
					key={row.title}
					className="flex items-center justify-between gap-2.5 rounded-xl px-3 py-3 ring-1 ring-zinc-200 ring-inset"
				>
					<div className="min-w-0 text-[13px]/[1.5] text-pretty text-zinc-950">
						{row.title}
						<span className="mt-0.5 flex flex-wrap gap-x-1 text-[11.5px]/[1.45] text-zinc-500">
							{row.facts.map((fact, place) => (
								<span key={fact}>{place < row.facts.length - 1 ? `${fact} ·` : fact}</span>
							))}
						</span>
					</div>
					<span className="relative shrink-0">
						{index === 0 ? (
							<span className="bento-pulse absolute -inset-[5px] rounded-[13px] bg-blue-600/20 opacity-0" />
						) : null}
						<span
							className={`relative flex h-9 items-center rounded-lg px-2.5 text-xs font-semibold whitespace-nowrap ${
								row.quiet ? "bg-white text-zinc-950 ring-1 ring-zinc-200 ring-inset" : "bg-blue-600 text-white"
							}`}
						>
							{row.tag}
						</span>
					</span>
				</div>
			))}
		</div>
	);
}

export function Pills({ items }: { items: { label: string; good?: boolean }[] }) {
	return (
		<div className="mt-2.5 flex flex-wrap gap-1.5">
			{items.map((item) => (
				<span
					key={item.label}
					className={`inline-flex h-8 items-center rounded-full px-[9px] text-[11.5px] ring-1 ring-inset ${
						item.good ? "bg-good-tint text-good ring-good/25" : "bg-white text-zinc-950 ring-zinc-200"
					}`}
				>
					{item.label}
				</span>
			))}
		</div>
	);
}

/* The ring's loop, for a block that carries the page's data-phase. */
export const PULSE_CSS = `
@keyframes bento-pulse { 0%, 70%, 100% { opacity: 0; transform: scale(0.84); } 80% { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: no-preference) { [data-phase="run"] .bento-pulse { animation: bento-pulse 3s ease infinite; } }
`;
