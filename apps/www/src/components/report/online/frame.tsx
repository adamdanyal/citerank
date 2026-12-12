import { createContext, type ReactNode, type RefObject, useContext, useEffect, useState } from "react";
import { ACTION_QUIET, ACTION_SM, FOCUS, LINK, SMALL, WRAP } from "@/components/citerank/v2/kit";
import { SKIP_LINK } from "@/components/citerank/v2/shell";
import { Logo } from "@/components/logo";
import { REPORT_PATH } from "@/lib/report";

export interface ReportPart {
	id: string;
	label: string;
}

/**
 * A report shown inside another page: what its parts' ids begin with, so two
 * copies on one page never share an id, and the box it scrolls in.
 */
export interface Embedding {
	idPrefix: string;
	scrollRoot?: RefObject<HTMLElement | null>;
}

const IdPrefix = createContext("");

/** A part's id as it stands on the page: its own on the report's page, prefixed inside another page. */
export const usePartId = (id: string): string => `${useContext(IdPrefix)}${id}`;

/* Where a part's top must have passed for it to count as the one being read: under the bar, with a line of room. */
const READING_LINE = 160;

/* The part of the report being read: the last one whose top has passed under the bar, in the window or in the box the report scrolls in. */
function usePartInView(parts: readonly ReportPart[], embedding?: Embedding): string {
	const prefix = embedding?.idPrefix ?? "";
	const scrollRoot = embedding?.scrollRoot;
	const [inView, setInView] = useState(parts[0]?.id ?? "");
	useEffect(() => {
		const root = scrollRoot?.current ?? null;
		let queued = 0;
		const find = () => {
			queued = 0;
			const edge = root?.getBoundingClientRect().top ?? 0;
			let current = parts[0]?.id ?? "";
			for (const part of parts) {
				const top = document.getElementById(`${prefix}${part.id}`)?.getBoundingClientRect().top;
				if (top !== undefined && top - edge <= READING_LINE) current = part.id;
			}
			setInView(current);
		};
		const onScroll = () => {
			queued ||= window.requestAnimationFrame(find);
		};
		const target: HTMLElement | Window = root ?? window;
		find();
		target.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.cancelAnimationFrame(queued);
			target.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, [parts, prefix, scrollRoot]);
	return inView;
}

const PART_LINK = `block rounded-[10px] px-3 py-2 text-[0.9375rem] leading-snug transition-colors duration-200 ${FOCUS}`;
const PART_ON = "bg-white font-medium text-ink shadow-lift ring-1 ring-zinc-200";
const PART_OFF = "text-zinc-600 hover:text-ink";

/**
 * A report's own page. It has no site menu and no footer of links: a slim bar
 * with the one action, the report's parts down the side to jump between, and
 * the report. On a phone the parts run in a row under the bar.
 */
export function ReportFrame({
	parts,
	action,
	extra,
	notice,
	embedding,
	children,
}: {
	parts: readonly ReportPart[];
	/** The bar's one button. `short` is its label where the bar has a phone's width. */
	action: { href: string; label: string; short: string };
	/** A quieter second button, shown where the bar has room. */
	extra?: { href: string; label: string };
	/** A line over the report that says what it is, for a report that is not the visitor's own. */
	notice?: ReactNode;
	/** Set when the report is drawn inside another page, which then owns the window and the skip link. */
	embedding?: Embedding;
	children: ReactNode;
}) {
	const inView = usePartInView(parts, embedding);
	const prefix = embedding?.idPrefix ?? "";
	const Content = embedding ? "div" : "main";
	return (
		<div className={`cr-v2 bg-paper antialiased ${embedding ? "" : "min-h-screen"}`}>
			{embedding ? null : (
				<a href="#content" className={SKIP_LINK}>
					Skip to content
				</a>
			)}
			{notice ? <p className={`${SMALL} bg-paper-2 px-4 py-2 text-center text-zinc-700`}>{notice}</p> : null}
			<header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
				<div className={`${WRAP} flex h-16 items-center justify-between gap-4`}>
					<a href="/" aria-label="CiteRank.com home" className={`shrink-0 rounded-sm ${FOCUS}`}>
						<Logo />
					</a>
					<div className="flex items-center gap-3">
						{extra ? (
							<a href={extra.href} className={`${ACTION_QUIET} h-11 px-4 text-[0.9375rem] max-sm:hidden`}>
								{extra.label}
							</a>
						) : null}
						<a href={action.href} className={`${ACTION_SM} max-sm:px-3`}>
							<span className="sm:hidden">{action.short}</span>
							<span className="max-sm:hidden">{action.label}</span>
						</a>
					</div>
				</div>
				<nav aria-label="Report sections" className="border-t border-zinc-200 lg:hidden">
					<ul className={`${WRAP} flex gap-1 overflow-x-auto py-2 whitespace-nowrap`}>
						{parts.map((part) => (
							<li key={part.id}>
								<a
									href={`#${prefix}${part.id}`}
									aria-current={inView === part.id ? "true" : undefined}
									className={`${PART_LINK} ${inView === part.id ? "bg-paper-2 font-medium text-ink" : PART_OFF}`}
								>
									{part.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</header>

			<div
				className={`${WRAP} grid grid-cols-[minmax(0,1fr)] gap-x-12 py-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:py-16`}
			>
				<nav aria-label="Report sections" className="max-lg:hidden">
					<div className="sticky top-28">
						<p className={`${SMALL} px-3 text-zinc-600`}>Report sections</p>
						<ul className="mt-3 space-y-1">
							{parts.map((part) => (
								<li key={part.id}>
									<a
										href={`#${prefix}${part.id}`}
										aria-current={inView === part.id ? "true" : undefined}
										className={`${PART_LINK} ${inView === part.id ? PART_ON : PART_OFF}`}
									>
										{part.label}
									</a>
								</li>
							))}
						</ul>
					</div>
				</nav>
				<Content id={embedding ? undefined : "content"} className="min-w-0 max-w-[60rem]">
					<IdPrefix value={prefix}>{children}</IdPrefix>
				</Content>
			</div>

			<footer className="border-t border-zinc-200">
				<div
					className={`${WRAP} ${SMALL} flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-zinc-600`}
				>
					<p>A free AI visibility report by CiteRank.com.</p>
					<p className="flex flex-wrap gap-x-6 gap-y-2">
						<a href={REPORT_PATH} className={`${LINK} text-ink`}>
							Get a report for another website
						</a>
						<a href="/legal/privacy" className={`${LINK} text-ink`}>
							Privacy policy
						</a>
					</p>
				</div>
			</footer>
		</div>
	);
}

/** One part of the report: the sentence that states its finding, at most one line under it, then the figures. */
export function Part({
	id,
	title,
	lede,
	children,
}: {
	id: string;
	title: string;
	lede?: ReactNode;
	children: ReactNode;
}) {
	const partId = usePartId(id);
	return (
		<section
			id={partId}
			aria-labelledby={`${partId}-head`}
			className="scroll-mt-32 pt-16 first:pt-0 lg:scroll-mt-24 lg:pt-24"
		>
			<h2
				id={`${partId}-head`}
				className="max-w-[24ch] font-heading text-section leading-[1.1] font-bold tracking-[-0.02em] [overflow-wrap:break-word] text-balance text-ink"
			>
				{title}
			</h2>
			{lede ? <p className="mt-4 max-w-[62ch] text-lead leading-[1.45] text-pretty text-zinc-600">{lede}</p> : null}
			<div className="mt-8">{children}</div>
		</section>
	);
}
