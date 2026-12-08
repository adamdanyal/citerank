import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { ACTION, ACTION_QUIET, BODY, CARD_LIFT, FOCUS, LEAD, LINK, SMALL, SUBHEAD } from "@/components/citerank/v2/kit";
import { type AiTool, toolsOnSale } from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";

/* One container a page kind: the hubs sit narrower than the pages that explain the product. */
const GUTTER = "mx-auto w-full px-4 sm:px-6";
export const WRAP_HUB = `${GUTTER} max-w-[69rem]`;
export const WRAP_MATCHUP = `${GUTTER} max-w-[70.5rem]`;
export const WRAP_EXPLAIN = `${GUTTER} max-w-[75rem]`;
export const WRAP_WIDE = `${GUTTER} max-w-[78rem]`;

const SAFE_HEAD = "[overflow-wrap:break-word] min-w-0 text-balance";
const HEAD_FACE = `font-heading font-bold tracking-[-0.02em] ${SAFE_HEAD}`;
/** A hub's or a matchup's h1: a step under the kit's display size, so a long title holds to two lines. */
export const TITLE = `${HEAD_FACE} text-[clamp(2rem,2.2vw+1rem,2.875rem)] leading-[1.12]`;
/** The h1 of a centred opening. */
export const TITLE_L = `${HEAD_FACE} text-[clamp(2.25rem,3vw+1.1rem,3.5rem)] leading-[1.08]`;
/** A section's question on the pages that explain the product. */
export const QUESTION = `${HEAD_FACE} text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.1]`;

const BUTTON_BASE = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-medium transition-[background-color,color,box-shadow] duration-150 ease-out ${FOCUS}`;
/** The quiet button on a tinted panel, where the kit's own would sink into the paper. */
export const ACTION_WHITE = `${BUTTON_BASE} h-12 bg-white px-5 text-[1rem] text-ink ring-1 ring-inset ring-zinc-300 hover:ring-zinc-500`;
/** A quiet button a step smaller, inside a card. */
export const ACTION_WHITE_SM = `${BUTTON_BASE} h-10 bg-white px-4 text-[0.875rem] text-ink ring-1 ring-inset ring-zinc-300 hover:ring-zinc-500`;

const LABEL_TEXT = "text-[0.8125rem] leading-5 font-medium text-zinc-600";

/** A few words on a pill over a head, naming what the section is. */
export function PillLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
	return (
		<p className={`${LABEL_TEXT} w-fit rounded-full bg-white px-3 py-1 ring-1 ring-zinc-200 ${className}`}>
			{children}
		</p>
	);
}

/** The same words behind a dot, on the pages whose sections are numbered. */
export function DotLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
	return (
		<p className={`${LABEL_TEXT} flex items-center gap-2 ${className}`}>
			<span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-rust" />
			<span className="min-w-0">{children}</span>
		</p>
	);
}

/** The label with no pill and no dot, inside a card or over a head that already stands in one. */
export function PlainLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
	return <p className={`${LABEL_TEXT} ${className}`}>{children}</p>;
}

/** The mark beside a thing that is true of the product. It says nothing a reader needs, so it is hidden from one. */
export function Check({ className = "size-5" }: { className?: string }) {
	return (
		<svg aria-hidden="true" viewBox="0 0 20 20" className={`shrink-0 text-rust ${className}`}>
			<path
				d="M4.5 10.5l3.5 3.5 7.5-8"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export interface CheckItem {
	/** A few words that open the line in the heavier weight. */
	lead?: string;
	text: string;
}

/** Lines that are each true of the product, a check before each. */
export function CheckList({ items, className = "" }: { items: CheckItem[]; className?: string }) {
	return (
		<ul className={`space-y-3 ${className}`}>
			{items.map((item) => (
				<li key={item.text} className={`${BODY} flex items-start gap-3 text-zinc-700`}>
					<Check className="mt-0.5 size-5" />
					<span className="min-w-0">
						{item.lead ? <strong className="font-semibold text-ink">{item.lead} </strong> : null}
						{item.text}
					</span>
				</li>
			))}
		</ul>
	);
}

/** A link that stands on a line of its own under a block of text. */
export function TextLink({
	href,
	children,
	className = "",
}: {
	href: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<a href={href} className={`${LINK} ${BODY} inline-block w-fit font-medium text-ink ${className}`}>
			{children}
		</a>
	);
}

/** The square a card's icon sits in. */
export function IconTile({ children, className = "" }: { children: ReactNode; className?: string }) {
	return (
		<span
			aria-hidden="true"
			className={`grid size-10 shrink-0 place-items-center rounded-[11px] bg-paper-2 text-ink ring-1 ring-zinc-200 [&>svg]:size-5 ${className}`}
		>
			{children}
		</span>
	);
}

/** The trial button. `arrow` adds the arrow the hubs' buttons carry. */
export function TrialLink({
	from,
	arrow = false,
	className = ACTION,
}: {
	from: ReferralSource;
	arrow?: boolean;
	className?: string;
}) {
	return (
		<a href={cloudSignupUrl(from)} onClick={() => trackEvent("signup_click", { from })} className={className}>
			{TRIAL_BUTTON}
			{arrow ? <ArrowRight aria-hidden="true" className="size-4" /> : null}
		</a>
	);
}

/** The trial button beside one quiet button, and the line that says a card is needed. */
export function HeroActions({
	from,
	quiet,
	centered = false,
	quietFirst = false,
	arrow = false,
}: {
	from: ReferralSource;
	quiet: { href: string; label: string };
	centered?: boolean;
	/** Puts the quiet button first, where the page it copies leads with the prices. */
	quietFirst?: boolean;
	arrow?: boolean;
}) {
	const second = (
		<a href={quiet.href} className={ACTION_QUIET}>
			{quiet.label}
			{arrow && quietFirst ? <ArrowRight aria-hidden="true" className="size-4" /> : null}
		</a>
	);
	return (
		<div>
			<div
				className={`flex flex-col items-stretch gap-3 sm:flex-row sm:items-center ${centered ? "sm:justify-center" : ""}`}
			>
				{quietFirst ? second : null}
				<TrialLink from={from} arrow={arrow} />
				{quietFirst ? null : second}
			</div>
			<p className={`${SMALL} mt-4 text-zinc-600 ${centered ? "text-center text-balance" : "max-sm:text-center"}`}>
				{TRIAL_NOTE}
			</p>
		</div>
	);
}

/** The offer again inside a page: a head and a line on one side of a white card, two buttons on the other. */
export function ActionPanel({
	title,
	text,
	children,
	className = "",
}: {
	title: string;
	text: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<div
			className={`${CARD_LIFT} flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 ${className}`}
		>
			<div className="min-w-0">
				<h3 className={`${SUBHEAD} text-ink`}>{title}</h3>
				<p className={`${BODY} mt-1.5 max-w-[60ch] text-zinc-600`}>{text}</p>
			</div>
			<div className="flex shrink-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center">{children}</div>
		</div>
	);
}

/** A fact or a pointer set apart under a section: a sentence or two in a quiet box. */
export function NoteBox({ children, className = "" }: { children: ReactNode; className?: string }) {
	return (
		<p
			className={`${SMALL} max-w-[52rem] rounded-card bg-paper-2 px-5 py-4 text-zinc-700 ring-1 ring-zinc-200 ${className}`}
		>
			{children}
		</p>
	);
}

const SUMMARY = `flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm text-ink select-none [&::-webkit-details-marker]:hidden ${FOCUS}`;

/**
 * Questions as rows parted by hairlines. Each answer is folded under its
 * question and is in the page as sent, so it is there with scripting off.
 */
export function FaqRows({ items, className = "" }: { items: FaqItem[]; className?: string }) {
	return (
		<div className={`border-b border-zinc-200 ${className}`}>
			{items.map((item) => (
				<details key={item.question} className="group border-t border-zinc-200">
					<summary className={`${SUMMARY} py-5 text-[1.125rem] leading-[1.4] font-semibold`}>
						{item.question}
						<Plus
							aria-hidden="true"
							className="size-5 shrink-0 text-zinc-600 transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none"
						/>
					</summary>
					<p className={`${BODY} max-w-[72ch] pb-6 text-zinc-600`}>{item.answer}</p>
				</details>
			))}
		</div>
	);
}

/** Questions as numbered cards, the first one open. */
export function FaqCards({ items }: { items: FaqItem[] }) {
	return (
		<div className="flex flex-col gap-3">
			{items.map((item, index) => (
				<details
					key={item.question}
					open={index === 0}
					className="group rounded-card bg-white ring-1 ring-zinc-200 open:shadow-lift open:ring-zinc-400"
				>
					<summary className={`${SUMMARY} gap-4 px-5 py-5 text-[1.0625rem] leading-[1.35] font-medium`}>
						<span
							aria-hidden="true"
							className="grid h-6 w-7 shrink-0 place-items-center rounded-lg bg-paper-2 font-mono text-[0.75rem] leading-none text-zinc-600 ring-1 ring-zinc-200 group-open:bg-blue-100 group-open:text-blue-800 group-open:ring-blue-200"
						>
							{String(index + 1).padStart(2, "0")}
						</span>
						<span className="min-w-0 flex-1">{item.question}</span>
						<span
							aria-hidden="true"
							className="grid size-7 shrink-0 place-items-center rounded-full text-zinc-600 ring-1 ring-zinc-300"
						>
							<Plus className="size-4 transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none" />
						</span>
					</summary>
					<p className={`${BODY} pr-5 pb-6 pl-[4.25rem] text-zinc-600 max-sm:pl-5`}>{item.answer}</p>
				</details>
			))}
		</div>
	);
}

function ToolMark({ tool, className }: { tool: AiTool; className: string }) {
	if (tool.icon) return <AppLogo id={appIconId(tool.icon)} className={className} />;
	return (
		<span
			aria-hidden="true"
			className={`grid shrink-0 place-items-center rounded-md bg-paper-2 text-[0.6875rem] leading-none font-semibold text-zinc-700 ring-1 ring-zinc-200 ${className}`}
		>
			{tool.label.charAt(0)}
		</span>
	);
}

const STRIP_CSS = `
@keyframes sp-strip { to { transform: translateX(-50%); } }
.sp-strip { animation: sp-strip 44s linear infinite; }
.sp-strip:hover { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
	.sp-strip { animation: none; width: 100%; flex-wrap: wrap; justify-content: center; row-gap: 0.75rem; }
	.sp-strip > [aria-hidden="true"] { display: none; }
}
`;

/*
 * Where a page would line up customers' logos, this lines up the AI tools the
 * product tracks today. The row moves sideways; with motion turned down it
 * stands still and wraps.
 */
export function ToolStrip({ still = false }: { still?: boolean }) {
	const tools = toolsOnSale();
	const item =
		"flex shrink-0 items-center gap-2.5 text-[1.0625rem] leading-6 font-medium whitespace-nowrap text-zinc-700";
	return (
		<section className="relative bg-paper py-10 sm:py-14">
			<p className={`${SMALL} px-4 text-center text-zinc-600`}>
				Trusted by marketers, executives, and builders worldwide.
			</p>
			{still ? (
				<ul className="mx-auto mt-6 flex max-w-[66rem] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4">
					{tools.map((tool) => (
						<li key={tool.id} className={item}>
							<ToolMark tool={tool} className="size-6" />
							{tool.label}
						</li>
					))}
				</ul>
			) : (
				<div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
					<style>{STRIP_CSS}</style>
					<ul className="sp-strip flex w-max items-center">
						{[false, true].flatMap((copy) =>
							tools.map((tool) => (
								<li
									key={`${tool.id}${copy ? "-again" : ""}`}
									aria-hidden={copy || undefined}
									className={`${item} pr-14`}
								>
									<ToolMark tool={tool} className="size-6" />
									{tool.label}
								</li>
							)),
						)}
					</ul>
				</div>
			)}
		</section>
	);
}

const CLOSING_CSS = `
@keyframes sp-twinkle { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
.sp-twinkle { animation: sp-twinkle 3.6s ease-in-out infinite; animation-delay: var(--d, 0s); }
@media (prefers-reduced-motion: reduce) { .sp-twinkle { animation: none; } }
`;

/* Where each tool's name stands around the head, from a wide screen up: three down the left, three down the right. */
const NAME_SPOTS = [
	"left-[6%] top-[13%]",
	"right-[6%] top-[13%]",
	"left-[10%] top-[46%]",
	"right-[10%] top-[46%]",
	"left-[15%] top-[76%]",
	"right-[15%] top-[76%]",
];

const DOTS = [
	[4, 14],
	[9, 62],
	[13, 88],
	[21, 8],
	[27, 71],
	[33, 30],
	[38, 92],
	[44, 12],
	[52, 84],
	[58, 6],
	[63, 66],
	[69, 22],
	[74, 90],
	[81, 10],
	[86, 58],
	[91, 86],
	[96, 28],
	[48, 96],
] as const;

/** The band a page ends on: the head, one line, the two actions, and the names of the AI tools standing round them. */
export function ClosingBand({
	from = "marketing-page-cta",
	title = "See what AI says about your brand",
	text = "Add your website and read your first answers the same day.",
	steps,
}: {
	from?: ReferralSource;
	title?: string;
	text?: string;
	steps?: string[];
}) {
	const names = toolsOnSale()
		.filter((tool) => tool.icon)
		.slice(0, NAME_SPOTS.length);
	return (
		<section className="relative bg-paper py-9 sm:py-12 lg:py-16">
			<style>{CLOSING_CSS}</style>
			<div className={WRAP_WIDE}>
				<div className="relative overflow-hidden rounded-[1.5rem] bg-paper-2 px-6 py-14 text-center ring-1 ring-zinc-200 sm:px-10 sm:py-20">
					<div aria-hidden="true" className="pointer-events-none absolute inset-0">
						{DOTS.map(([x, y], index) => (
							<span
								key={`${x}-${y}`}
								className="sp-twinkle absolute size-1 rounded-full bg-zinc-400"
								style={{ left: `${x}%`, top: `${y}%`, "--d": `${(index % 6) * 0.6}s` } as React.CSSProperties}
							/>
						))}
						{names.map((tool, index) => (
							<span
								key={tool.id}
								className={`absolute hidden items-center gap-2.5 text-[0.875rem] leading-5 font-medium text-zinc-600 xl:flex ${NAME_SPOTS[index]} ${index % 2 ? "flex-row-reverse" : ""}`}
							>
								<span className="grid size-4 place-items-center rounded-full ring-1 ring-zinc-400">
									<span
										className="sp-twinkle size-1.5 rounded-full bg-rust"
										style={{ "--d": `${index * 0.5}s` } as React.CSSProperties}
									/>
								</span>
								{tool.label}
							</span>
						))}
					</div>
					<div className="relative">
						<h2
							className={`${HEAD_FACE} mx-auto max-w-[18ch] text-[clamp(1.875rem,2.6vw+1.1rem,3.125rem)] leading-[1.08] text-ink xl:max-w-none`}
						>
							{title}
						</h2>
						<p className={`${LEAD} mx-auto mt-4 max-w-[40ch] text-zinc-600 xl:max-w-[38rem]`}>{text}</p>
						{steps?.length ? (
							<ol
								className={`${SMALL} mx-auto mt-6 flex max-w-[38rem] flex-col justify-center gap-2 text-zinc-600 sm:flex-row sm:gap-6`}
							>
								{steps.map((step, index) => (
									<li key={step}>
										<span className="font-semibold text-ink tabular-nums">{index + 1}.</span> {step}
									</li>
								))}
							</ol>
						) : null}
						<div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
							<TrialLink from={from} />
							<a href="/pricing" className={ACTION_QUIET}>
								See all plans
							</a>
						</div>
						<p className={`${SMALL} mt-4 text-balance text-zinc-600`}>{TRIAL_NOTE}</p>
					</div>
				</div>
			</div>
		</section>
	);
}
