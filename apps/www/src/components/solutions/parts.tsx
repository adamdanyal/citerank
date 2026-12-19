import { Link } from "@tanstack/react-router";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { Search } from "lucide-react";
import type { ReactNode } from "react";
import {
	ACTION,
	ACTION_QUIET,
	BODY,
	CARD,
	DISPLAY_S,
	INDEX_CARD,
	LEAD,
	LINK,
	PANEL,
	PANEL_PAD,
	Page,
	PanelHead,
	SMALL,
	SUBHEAD,
} from "@/components/citerank/v2/kit";
import { Rich } from "@/components/features/parts";
import { LABEL, PROSE } from "@/components/pillar";
import { QuickReportForm } from "@/components/report/quick-form";
import { ENTRY_PLAN, planTools, TOP_PLAN, toolNames } from "@/data/product";
import type { Point } from "@/data/solutions";
import { trackEvent } from "@/lib/posthog";
import { BUY_NOW_LINE, TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";

/** The trial button, the way to the prices, and the line that says a card is needed. */
export function TrialActions({
	from,
	centered = false,
	offer = false,
}: {
	from: ReferralSource;
	centered?: boolean;
	/** Adds the buy-now offer to the line under the buttons. */
	offer?: boolean;
}) {
	return (
		<div>
			<div
				className={`flex flex-col items-stretch gap-3 sm:flex-row sm:items-center ${centered ? "sm:justify-center" : ""}`}
			>
				<a href={cloudSignupUrl(from)} onClick={() => trackEvent("signup_click", { from })} className={ACTION}>
					{TRIAL_BUTTON}
				</a>
				<Link to="/pricing" className={ACTION_QUIET}>
					See pricing
				</Link>
			</div>
			<p className={`${SMALL} mt-4 text-zinc-600 ${centered ? "text-center text-balance" : "max-sm:text-center"}`}>
				{TRIAL_NOTE}
				{offer ? ` ${BUY_NOW_LINE}` : null}
			</p>
		</div>
	);
}

/** A page's opening: the h1, one sentence, the two actions, and with children a picture beside them. On a phone the words take the first screen, so they paint first and the picture loads under them. */
export function SolutionHero({
	title,
	lede,
	from,
	children,
}: {
	title: string;
	lede: string;
	from: ReferralSource;
	children?: ReactNode;
}) {
	return (
		<section className={`${PANEL} pt-12 pb-3 sm:pt-16 sm:pb-4 lg:pt-24`}>
			<Page
				className={children ? "grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:items-center lg:gap-16" : ""}
			>
				<div
					className={
						children
							? "min-w-0 max-sm:flex max-sm:min-h-[calc(100svh-6.5625rem)] max-sm:flex-col max-sm:justify-center lg:col-span-5"
							: "min-w-0"
					}
				>
					<h1 className={`${DISPLAY_S} max-w-[20ch] text-ink`}>{title}</h1>
					<p data-speakable className={`${LEAD} mt-6 max-w-[56ch] text-zinc-600`}>
						{lede}
					</p>
					<div className="mt-9 max-w-[34rem]">
						<QuickReportForm place="solution-hero" align="start" source={from} />
					</div>
					<p className={`${SMALL} mt-5`}>
						<Link to="/pricing" className={`font-medium text-ink ${LINK}`}>
							See pricing
						</Link>
					</p>
				</div>
				{children ? <div className="min-w-0 lg:col-span-7">{children}</div> : null}
			</Page>
		</section>
	);
}

/** Example questions on one card. The label says whose questions they are, so nobody reads them as measured data. */
export function PromptCard({
	label,
	prompts,
	className = "",
}: {
	label: string;
	prompts: string[];
	className?: string;
}) {
	return (
		<div className={`${CARD} ${className}`}>
			<p className={LABEL}>{label}</p>
			<ul className="mt-4 space-y-2.5">
				{prompts.map((prompt) => (
					<li key={prompt} className="flex items-start gap-3 rounded-xl bg-paper px-4 py-3 text-ink">
						<Search className="mt-1 size-4 shrink-0 text-zinc-400" aria-hidden="true" />
						<span className={`${BODY} min-w-0 flex-1 [overflow-wrap:anywhere]`}>{prompt}</span>
					</li>
				))}
			</ul>
			<p className={`${SMALL} mt-5 border-t border-zinc-200 pt-4 text-zinc-600`}>
				Asked once a day on {toolNames(planTools(ENTRY_PLAN))}, and on {planTools(TOP_PLAN).length} AI tools with{" "}
				{TOP_PLAN.name}.
			</p>
		</div>
	);
}

/** A section with its head, at most one line under it, and its content. */
export function Section({ title, lede, children }: { title: string; lede?: string; children: ReactNode }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<PanelHead title={title}>
					{lede ? (
						<p className={`${LEAD} text-zinc-600`}>
							<Rich text={lede} />
						</p>
					) : null}
				</PanelHead>
				<div className="mt-10 lg:mt-12">{children}</div>
			</Page>
		</section>
	);
}

/** Points of one kind, a lifted card each. The caller's `className` sets the columns, and `children` fill one last cell. */
export function PointCards({
	points,
	className = "lg:grid-cols-3",
	children,
}: {
	points: Point[];
	className?: string;
	children?: ReactNode;
}) {
	return (
		<ul className={`grid grid-cols-[minmax(0,1fr)] gap-5 lg:gap-8 ${className}`}>
			{points.map((point) => (
				<li key={point.title} className={CARD}>
					<h3 className={`${SUBHEAD} text-ink`}>{point.title}</h3>
					<p className={`${BODY} mt-3 text-zinc-600`}>{point.text}</p>
				</li>
			))}
			{children ? <li className="flex min-w-0">{children}</li> : null}
		</ul>
	);
}

/** One quiet button under a section, to the prices. */
export function PricingLink({ label = "See pricing" }: { label?: string }) {
	return (
		<div className="mt-8 flex">
			<Link to="/pricing" className={`${ACTION_QUIET} max-sm:w-full`}>
				{label}
			</Link>
		</div>
	);
}

/** The band that asks for the sign-up: one head, one line, the two actions, on a tinted panel. */
export function CtaBand({ title, text, from }: { title: string; text: string; from: ReferralSource }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<div className="rounded-[1.5rem] bg-paper-2 px-6 py-12 text-center text-ink ring-1 ring-zinc-200 sm:px-10 sm:py-16">
					<h2
						className={`${DISPLAY_S} mx-auto max-w-[22ch] text-ink max-sm:text-[length:min(2.25rem,calc((100vw_-_5rem)_/_8.6))]`}
					>
						{title}
					</h2>
					<p className={`${LEAD} mx-auto mt-5 max-w-[46ch] text-zinc-600`}>{text}</p>
					<div className="mt-8">
						<TrialActions from={from} centered offer />
					</div>
				</div>
			</Page>
		</section>
	);
}

/** Background reading at the foot of a page: the head stays beside the text on a wide screen. */
export function Explainer({
	title,
	paragraphs,
	children,
}: {
	title: string;
	paragraphs: string[];
	children?: ReactNode;
}) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page className="grid gap-10 lg:grid-cols-12 lg:gap-8">
				<div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
					<PanelHead title={title} />
				</div>
				<div className={`${PROSE} max-w-[60ch] space-y-4 lg:col-span-8`}>
					{paragraphs.map((paragraph) => (
						<p key={paragraph.slice(0, 32)}>{paragraph}</p>
					))}
					{children}
				</div>
			</Page>
		</section>
	);
}

/** A link index on one lifted card, for a long list of sibling pages. */
export function PageIndex({ label, items }: { label: string; items: { href: string; title: string }[] }) {
	return (
		<section className={`${PANEL} ${PANEL_PAD}`}>
			<Page>
				<h2 className={`${SUBHEAD} text-ink`}>{label}</h2>
				<ul className={`${INDEX_CARD} mt-6 sm:columns-2 lg:columns-3`}>
					{items.map((item) => (
						<li key={item.href} className="break-inside-avoid border-t border-zinc-200">
							<a
								href={item.href}
								className="block rounded-sm py-3.5 text-[1rem] leading-snug text-ink transition-colors duration-200 hover:text-rust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
							>
								{item.title}
							</a>
						</li>
					))}
				</ul>
			</Page>
		</section>
	);
}
